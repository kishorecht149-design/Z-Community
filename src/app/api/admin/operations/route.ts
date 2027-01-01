import { NextRequest, NextResponse } from 'next/server';
import crypto from 'node:crypto';
import { getServerSession, isAdminRole } from '@/lib/auth/session';
import {
  readDb,
  writeDb,
  appendActivityLog,
  adjustStockTransactional,
} from '@/lib/data/ecosystem-store';
import { dispatchAutomationEvent } from '@/lib/automations/engine';

export async function GET() {
  const session = await getServerSession();
  if (!session || !isAdminRole(session.role)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const db = readDb();
  return NextResponse.json(db);
}

export async function POST(req: NextRequest) {
  const session = await getServerSession();
  if (!session || !isAdminRole(session.role)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { action, payload } = body as {
      action: string;
      payload: Record<string, unknown>;
    };
    const db = readDb();
    const actor = session.name || 'Sujith';

    switch (action) {
      case 'create_category': {
        const name = String(payload.name || '').trim();
        if (!name) throw new Error('Category name is required');
        const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        const cat = {
          id: `cat-${crypto.randomUUID().slice(0, 6)}`,
          name,
          slug,
          description: String(payload.description || ''),
          sort_order: db.categories.length + 1,
        };
        db.categories.push(cat);
        appendActivityLog(db, {
          actor_name: actor,
          action: 'created_category',
          entity_type: 'category',
          entity_id: cat.id,
          previous_value: null,
          new_value: { name },
        });
        break;
      }

      case 'delete_category': {
        const id = String(payload.id || '');
        db.categories = db.categories.filter((c) => c.id !== id);
        break;
      }

      case 'create_brand': {
        const name = String(payload.name || '').trim();
        if (!name) throw new Error('Brand name is required');
        db.brands.unshift({
          id: `br-${crypto.randomUUID().slice(0, 6)}`,
          name,
          slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          website: String(payload.website || ''),
          description: String(payload.description || ''),
          status: 'active',
        });
        break;
      }

      case 'toggle_brand': {
        const br = db.brands.find((b) => b.id === payload.id);
        if (br) br.status = br.status === 'active' ? 'inactive' : 'active';
        break;
      }

      case 'delete_brand': {
        db.brands = db.brands.filter((b) => b.id !== payload.id);
        break;
      }

      case 'adjust_stock': {
        const productId = String(payload.product_id || '');
        const delta = Number(payload.delta || 0);
        const reason = String(payload.reason || 'Admin stock adjustment');
        const resStock = adjustStockTransactional(
          db,
          productId,
          delta,
          delta >= 0 ? 'stock_in' : 'stock_out',
          reason,
          actor
        );
        const prod = db.products.find((p) => p.id === productId);
        if (prod && resStock.next <= prod.reorder_level) {
          await dispatchAutomationEvent(db, {
            eventType: 'LOW_STOCK_ALERT',
            inAppRecipientId: 'sujith',
            subject: `Low Stock Alert: ${prod.sku} (${resStock.next} left)`,
            body: `${prod.name} reached reorder threshold (${prod.reorder_level}). Please issue a Purchase Order.`,
            linkUrl: '/admin/purchase-orders',
          });
        }
        appendActivityLog(db, {
          actor_name: actor,
          action: 'adjusted_stock',
          entity_type: 'product',
          entity_id: productId,
          previous_value: null,
          new_value: { delta, reason },
        });
        break;
      }

      case 'update_order_status': {
        const order = db.orders.find((o) => o.id === payload.order_id);
        if (!order) throw new Error('Order not found');
        const prevStatus = order.status;
        const nextStatus = String(payload.status || order.status);
        order.status = nextStatus as typeof order.status;
        if (payload.tracking_code !== undefined) {
          order.tracking_number = String(payload.tracking_code);
        }
        if (payload.payment_status !== undefined) {
          order.payment_status = String(
            payload.payment_status
          ) as typeof order.payment_status;
        }
        // Restore stock once when moving to cancelled/refunded
        if (
          ['cancelled', 'refunded'].includes(nextStatus) &&
          !['cancelled', 'refunded'].includes(prevStatus)
        ) {
          for (const item of order.items) {
            adjustStockTransactional(
              db,
              item.product_id,
              item.quantity,
              'order_restore',
              `Restored from ${order.order_number} (${nextStatus})`,
              actor
            );
          }
        }
        appendActivityLog(db, {
          actor_name: actor,
          action: 'updated_order_status',
          entity_type: 'order',
          entity_id: order.id,
          previous_value: { status: prevStatus },
          new_value: { status: nextStatus },
        });
        break;
      }

      case 'create_supplier': {
        db.suppliers.unshift({
          id: `sup-${crypto.randomUUID().slice(0, 6)}`,
          name: String(payload.name || ''),
          contact_person: String(payload.contact_person || ''),
          email: String(payload.email || ''),
          phone: String(payload.phone || ''),
          address: String(payload.address || ''),
          supplied_brands: String(payload.supplied_brands || '')
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
          supplied_categories: String(payload.supplied_categories || '')
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
          payment_terms: String(payload.payment_terms || 'Net 30 Days'),
          status: 'active',
          notes: String(payload.notes || ''),
        });
        break;
      }

      case 'create_purchase_order': {
        const supplier = db.suppliers.find((s) => s.id === payload.supplier_id);
        const product = db.products.find((p) => p.id === payload.product_id);
        if (!supplier || !product) throw new Error('Invalid supplier or product');
        const qty = Math.max(1, Number(payload.qty || 1));
        const unitCost = Math.max(1, Number(payload.unit_cost_inr || product.price_inr * 0.7));
        const poNum = `PO-ZE-2026-${String(db.purchase_orders.length + 15).padStart(3, '0')}`;
        db.purchase_orders.unshift({
          id: `po-${crypto.randomUUID().slice(0, 6)}`,
          po_number: poNum,
          supplier_id: supplier.id,
          supplier_name: supplier.name,
          items: [
            {
              product_id: product.id,
              sku: product.sku,
              product_name: product.name,
              ordered_qty: qty,
              received_qty: 0,
              unit_cost_inr: unitCost,
            },
          ],
          total_cost_inr: qty * unitCost,
          status: 'ordered',
          payment_status: 'unpaid',
          expected_date: String(payload.expected_date || '2026-12-15'),
          created_at: new Date().toISOString(),
        });
        break;
      }

      case 'receive_purchase_order': {
        const po = db.purchase_orders.find((p) => p.id === payload.po_id);
        if (!po) throw new Error('Purchase order not found');
        if (po.status === 'received') throw new Error('PO already received');
        for (const item of po.items) {
          const remaining = item.ordered_qty - item.received_qty;
          if (remaining > 0) {
            adjustStockTransactional(
              db,
              item.product_id,
              remaining,
              'stock_in',
              `Goods received via ${po.po_number}`,
              actor
            );
            item.received_qty = item.ordered_qty;
          }
        }
        po.status = 'received';
        po.payment_status = 'paid';
        appendActivityLog(db, {
          actor_name: actor,
          action: 'received_purchase_order',
          entity_type: 'purchase_order',
          entity_id: po.id,
          previous_value: null,
          new_value: { po_number: po.po_number },
        });
        break;
      }

      case 'update_project_request': {
        const reqItem = db.project_requests.find((r) => r.id === payload.id);
        if (!reqItem) throw new Error('Project request not found');
        if (payload.status) {
          reqItem.status = String(payload.status) as typeof reqItem.status;
        }
        if (payload.quoted_amount_inr !== undefined) {
          reqItem.quoted_amount_inr = Number(payload.quoted_amount_inr);
        }
        if (payload.admin_notes !== undefined) {
          reqItem.admin_notes = String(payload.admin_notes);
        }
        break;
      }

      case 'convert_request_to_project': {
        const reqItem = db.project_requests.find((r) => r.id === payload.request_id);
        if (!reqItem) throw new Error('Project request not found');
        reqItem.status = 'approved';
        const code = `ZEP-2026-${String(db.active_projects.length + 11).padStart(3, '0')}`;
        const newProjId = `engp-${crypto.randomUUID().slice(0, 6)}`;
        db.active_projects.unshift({
          id: newProjId,
          project_code: code,
          request_id: reqItem.id,
          title: reqItem.title,
          customer_name: reqItem.contact_name,
          customer_email: reqItem.contact_email,
          category: reqItem.category,
          description: reqItem.requirements,
          budget_inr: reqItem.quoted_amount_inr || reqItem.budget_inr,
          status: 'approved',
          priority: 'high',
          progress_percent: 10,
          assigned_engineers: [],
          expected_completion: '2027-01-20',
          notes: reqItem.admin_notes || 'Converted from customer project request.',
          created_at: new Date().toISOString(),
        });
        break;
      }

      case 'update_active_project': {
        const proj = db.active_projects.find((p) => p.id === payload.id);
        if (!proj) throw new Error('Project not found');
        if (payload.status) proj.status = String(payload.status) as typeof proj.status;
        if (payload.progress_percent !== undefined) {
          proj.progress_percent = Math.min(100, Math.max(0, Number(payload.progress_percent)));
        }
        if (payload.notes !== undefined) proj.notes = String(payload.notes);
        break;
      }

      case 'assign_project_engineer': {
        const proj = db.active_projects.find((p) => p.id === payload.project_id);
        const member = db.team_members.find((m) => m.id === payload.member_id);
        if (!proj || !member) throw new Error('Project or engineer not found');
        const role = String(payload.role || 'Embedded Engineer');
        if (!proj.assigned_engineers.some((e) => e.member_id === member.id)) {
          proj.assigned_engineers.push({
            member_id: member.id,
            name: member.full_name,
            role,
          });
        }
        if (proj.status === 'approved' || proj.status === 'team_assignment') {
          proj.status = 'assigned';
        }
        await dispatchAutomationEvent(db, {
          eventType: 'ENGINEER_ASSIGNED',
          inAppRecipientId: member.id,
          emailTo: member.email,
          subject: `Project Assigned: ${proj.project_code} — ${proj.title}`,
          body: `You have been assigned as ${role} on ${proj.title}. Target completion: ${proj.expected_completion}.`,
          linkUrl: '/team',
        });
        break;
      }

      case 'create_task': {
        const proj = db.active_projects.find((p) => p.id === payload.project_id);
        if (!proj) throw new Error('Project not found');
        const member = db.team_members.find(
          (m) => m.id === payload.assigned_engineer_id
        );
        const title = String(payload.title || 'New Engineering Task');
        const dueDate = String(payload.due_date || '2027-01-15');
        db.project_tasks.unshift({
          id: `tsk-${crypto.randomUUID().slice(0, 6)}`,
          project_id: proj.id,
          project_code: proj.project_code,
          title,
          description: String(payload.description || ''),
          assigned_engineer_id: member?.id,
          assigned_engineer_name: member?.full_name,
          priority: (payload.priority as 'low' | 'medium' | 'high') || 'medium',
          status: 'todo',
          progress_percent: 0,
          due_date: dueDate,
          milestone_order: db.project_tasks.length + 1,
        });
        if (member) {
          await dispatchAutomationEvent(db, {
            eventType: 'TASK_ASSIGNED',
            inAppRecipientId: member.id,
            emailTo: member.email,
            subject: `New Task (${proj.project_code}): ${title}`,
            body: `Task "${title}" assigned on ${proj.title}. Due: ${dueDate}.`,
            linkUrl: '/team',
          });
        }
        break;
      }

      case 'review_application': {
        const app = db.engineer_applications.find((a) => a.id === payload.id);
        if (!app) throw new Error('Application not found');
        const decision = payload.decision === 'approved' ? 'approved' : 'rejected';
        app.status = decision;
        app.reviewed_by = actor;
        app.review_notes = String(payload.review_notes || '');

        if (decision === 'approved') {
          const exists = db.team_members.some(
            (m) => m.email.toLowerCase() === app.email.toLowerCase()
          );
          if (!exists) {
            const code = `ZC-0${db.team_members.length + 1}`;
            db.team_members.push({
              id: `tm-${crypto.randomUUID().slice(0, 6)}`,
              member_code: code,
              full_name: app.full_name,
              email: app.email,
              role_title: app.specialisation,
              skills: app.skills,
              expertise_summary: app.education_or_background || app.specialisation,
              avatar_url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
              join_date: new Date().toISOString().slice(0, 10),
              availability_status: 'available',
              max_concurrent_assignments: 3,
              assigned_orders_count: 0,
              completed_orders_count: 0,
              pending_assignments_count: 0,
              audits_completed_count: 0,
              achievements: ['Community Approved Engineer'],
              performance: {
                quality_score: 90,
                timeliness_score: 90,
                audit_score: 90,
                admin_review_score: 90,
                weighted_total: 90,
              },
              admin_feedback: [],
              is_active: true,
            });
          }
          await dispatchAutomationEvent(db, {
            eventType: 'APPLICATION_APPROVED',
            inAppRecipientId: 'sujith',
            emailTo: app.email,
            whatsappTo: app.phone,
            whatsappOptIn: true,
            subject: 'Welcome to Z-Electronics Engineering Community!',
            body: `Hi ${app.full_name}, your application (${app.specialisation}) has been approved. Sign in at /team/login to access your engineering workspace.`,
            linkUrl: '/team/login',
          });
        } else {
          await dispatchAutomationEvent(db, {
            eventType: 'APPLICATION_REJECTED',
            inAppRecipientId: 'sujith',
            emailTo: app.email,
            subject: 'Z-Electronics Engineering Community Application Update',
            body: `Hi ${app.full_name}, thank you for applying. ${app.review_notes || 'We will keep your profile on file for future openings.'}`,
          });
        }
        break;
      }

      case 'create_payout': {
        const proj = db.active_projects.find((p) => p.id === payload.project_id);
        const member = db.team_members.find((m) => m.id === payload.member_id);
        if (!proj || !member) throw new Error('Project or engineer not found');
        db.engineer_payouts.unshift({
          id: `pay-${crypto.randomUUID().slice(0, 6)}`,
          payout_code: `PAY-ZE-2026-${String(db.engineer_payouts.length + 5).padStart(3, '0')}`,
          project_id: proj.id,
          project_code: proj.project_code,
          member_id: member.id,
          member_name: member.full_name,
          milestone_title: String(payload.milestone_title || 'Milestone Delivery'),
          amount_inr: Math.max(500, Number(payload.amount_inr || 5000)),
          status: 'pending',
          created_at: new Date().toISOString(),
        });
        break;
      }

      case 'approve_payout': {
        const pay = db.engineer_payouts.find((p) => p.id === payload.id);
        if (pay) pay.status = pay.status === 'pending' ? 'approved' : 'paid';
        break;
      }

      case 'update_task_status': {
        const task = db.project_tasks.find((t) => t.id === payload.id);
        if (!task) throw new Error('Task not found');
        task.status = String(payload.status) as typeof task.status;
        task.progress_percent =
          task.status === 'completed'
            ? 100
            : task.status === 'under_review'
            ? 85
            : task.status === 'in_progress'
            ? 50
            : 0;
        break;
      }

      case 'create_quotation': {
        const dev = Number(payload.development_charge_inr || 0);
        const labour = Number(payload.labour_charge_inr || 0);
        const hw = Number(payload.hardware_cost_inr || 0);
        const pcb = Number(payload.pcb_cost_inr || 0);
        const sw = Number(payload.software_charge_inr || 0);
        const test = Number(payload.testing_charge_inr || 0);
        const discount = Number(payload.discount_inr || 0);
        const subtotal = dev + labour + hw + pcb + sw + test - discount;
        const tax = Math.round(subtotal * 0.18);
        db.quotations.unshift({
          id: `qt-${crypto.randomUUID().slice(0, 6)}`,
          quote_number: `QT-ZE-2026-${String(db.quotations.length + 42).padStart(3, '0')}`,
          project_id: payload.project_id ? String(payload.project_id) : undefined,
          customer_name: String(payload.customer_name || ''),
          customer_email: String(payload.customer_email || ''),
          project_title: String(payload.project_title || ''),
          development_charge_inr: dev,
          labour_charge_inr: labour,
          hardware_cost_inr: hw,
          pcb_cost_inr: pcb,
          software_charge_inr: sw,
          testing_charge_inr: test,
          tax_inr: tax,
          discount_inr: discount,
          total_inr: subtotal + tax,
          paid_inr: 0,
          status: 'sent',
          created_at: new Date().toISOString(),
        });
        break;
      }

      case 'update_quotation': {
        const qt = db.quotations.find((q) => q.id === payload.id);
        if (!qt) throw new Error('Quotation not found');
        if (payload.status) qt.status = String(payload.status) as typeof qt.status;
        if (payload.paid_inr !== undefined) qt.paid_inr = Number(payload.paid_inr);
        break;
      }

      case 'request_allocation': {
        const proj = db.active_projects.find((p) => p.id === payload.project_id);
        const prod = db.products.find((p) => p.id === payload.product_id);
        if (!proj || !prod) throw new Error('Project or product not found');
        const qty = Math.max(1, Number(payload.qty || 1));
        db.component_allocations.unshift({
          id: `alc-${crypto.randomUUID().slice(0, 6)}`,
          allocation_code: `ALC-2026-${String(db.component_allocations.length + 11).padStart(3, '0')}`,
          project_id: proj.id,
          project_code: proj.project_code,
          project_title: proj.title,
          product_id: prod.id,
          sku: prod.sku,
          product_name: prod.name,
          requested_qty: qty,
          allocated_qty: 0,
          consumed_qty: 0,
          returned_qty: 0,
          unit_cost_inr: prod.price_inr,
          status: 'requested',
          requested_by: actor,
          created_at: new Date().toISOString(),
        });
        break;
      }

      case 'approve_allocation': {
        const alc = db.component_allocations.find((a) => a.id === payload.id);
        if (!alc) throw new Error('Allocation not found');
        if (alc.status !== 'requested') throw new Error('Allocation already processed');
        adjustStockTransactional(
          db,
          alc.product_id,
          -alc.requested_qty,
          'stock_out',
          `Allocated to engineering project ${alc.project_code} (${alc.allocation_code})`,
          actor
        );
        alc.allocated_qty = alc.requested_qty;
        alc.status = 'allocated';
        break;
      }

      case 'return_allocation': {
        const alc = db.component_allocations.find((a) => a.id === payload.id);
        if (!alc) throw new Error('Allocation not found');
        const returnQty = Math.min(
          alc.allocated_qty - alc.consumed_qty - alc.returned_qty,
          Math.max(1, Number(payload.qty || 1))
        );
        if (returnQty <= 0) throw new Error('No remaining allocated units to return');
        adjustStockTransactional(
          db,
          alc.product_id,
          returnQty,
          'stock_in',
          `Returned unused from ${alc.project_code} (${alc.allocation_code})`,
          actor
        );
        alc.returned_qty += returnQty;
        if (alc.consumed_qty + alc.returned_qty >= alc.allocated_qty) {
          alc.status = 'returned';
        }
        break;
      }

      case 'add_deliverable': {
        const proj = db.active_projects.find((p) => p.id === payload.project_id);
        if (!proj) throw new Error('Project not found');
        db.workspace_deliverables.unshift({
          id: `del-${crypto.randomUUID().slice(0, 6)}`,
          project_id: proj.id,
          project_code: proj.project_code,
          title: String(payload.title || 'Deliverable'),
          file_type: (payload.file_type as 'circuit' | 'firmware' | 'pcb' | 'datasheet' | 'test_report' | 'note') || 'note',
          url_or_ref: String(payload.url_or_ref || ''),
          uploaded_by: actor,
          visibility: (payload.visibility as 'internal' | 'customer') || 'internal',
          created_at: new Date().toISOString(),
        });
        break;
      }

      case 'create_promotion': {
        db.promotions.unshift({
          id: `promo-${crypto.randomUUID().slice(0, 6)}`,
          code: String(payload.code || 'ZE10').toUpperCase(),
          title: String(payload.title || 'Promotion'),
          discount_type: (payload.discount_type as 'percent' | 'fixed') || 'percent',
          discount_value: Number(payload.discount_value || 10),
          min_order_inr: Number(payload.min_order_inr || 1000),
          max_discount_inr: Number(payload.max_discount_inr || 500),
          scope: 'all',
          usage_limit: Number(payload.usage_limit || 100),
          used_count: 0,
          expires_at: String(payload.expires_at || '2027-06-30'),
          is_active: true,
        });
        break;
      }

      case 'toggle_promotion': {
        const promo = db.promotions.find((p) => p.id === payload.id);
        if (promo) promo.is_active = !promo.is_active;
        break;
      }

      case 'update_ticket': {
        const tkt = db.support_tickets.find((t) => t.id === payload.id);
        if (!tkt) throw new Error('Ticket not found');
        if (payload.status) tkt.status = String(payload.status) as typeof tkt.status;
        if (payload.reply !== undefined) tkt.reply = String(payload.reply);
        if (payload.internal_notes !== undefined) {
          tkt.internal_notes = String(payload.internal_notes);
        }
        break;
      }

      case 'broadcast_notification': {
        db.notifications.unshift({
          id: `notif-${crypto.randomUUID().slice(0, 6)}`,
          recipient_id: String(payload.recipient_id || 'all'),
          title: String(payload.title || 'Announcement'),
          body: String(payload.body || ''),
          category: String(payload.category || 'announcement'),
          is_read: false,
          created_at: new Date().toISOString(),
        });
        break;
      }

      case 'update_site_settings': {
        db.site_settings = {
          ...db.site_settings,
          ...payload,
        } as typeof db.site_settings;
        appendActivityLog(db, {
          actor_name: actor,
          action: 'updated_site_settings',
          entity_type: 'settings',
          entity_id: 'site_settings',
          previous_value: null,
          new_value: payload,
        });
        break;
      }

      default:
        return NextResponse.json(
          { error: `Unknown action: ${action}` },
          { status: 400 }
        );
    }

    writeDb(db);
    return NextResponse.json({ ok: true, db });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Operation failed' },
      { status: 400 }
    );
  }
}
