import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { appendActivityLog, readDb, writeDb } from '@/lib/data/ecosystem-store';
import { getServerSession, isAdminRole, isCoreTeamRole } from '@/lib/auth/session';

export async function GET() {
  const session = await getServerSession();
  if (!session || !isCoreTeamRole(session.role)) {
    return NextResponse.json({ error: 'Core Team authorization required' }, { status: 403 });
  }

  const db = readDb();
  const assignments = isAdminRole(session.role)
    ? db.assignments
    : db.assignments.filter((a) => a.team_member_id === session.team_member_id);

  return NextResponse.json({ assignments });
}

export async function POST(req: Request) {
  const session = await getServerSession();
  if (!session || !isAdminRole(session.role)) {
    return NextResponse.json({ error: 'Admin authorization required to assign orders' }, { status: 403 });
  }

  const body = await req.json();
  const db = readDb();
  const order = db.orders.find((o) => o.id === body.order_id);
  const member = db.team_members.find((m) => m.id === body.team_member_id && m.is_active);

  if (!order || !member) {
    return NextResponse.json({ error: 'Order or Core Member not found' }, { status: 404 });
  }

  const prevOrderStatus = order.status;
  order.status = 'assigned';
  order.assigned_member_id = member.id;
  order.assigned_member_name = member.full_name;
  order.updated_at = new Date().toISOString();

  const assignment = {
    id: `asg-${crypto.randomUUID().slice(0, 8)}`,
    order_id: order.id,
    order_number: order.order_number,
    team_member_id: member.id,
    team_member_name: member.full_name,
    status: 'assigned' as const,
    technical_notes: body.technical_notes || 'Standard bench verification & ESD kitting required.',
    due_at: new Date(Date.now() + 48 * 3600 * 1000).toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  db.assignments.unshift(assignment);
  member.assigned_orders_count += 1;
  member.pending_assignments_count += 1;

  // Mark matching AI recommendation approved if present
  if (body.recommendation_id) {
    const rec = db.ai_recommendations.find((r) => r.id === body.recommendation_id);
    if (rec) rec.status = 'approved';
  }

  // Notify Core Member immediately
  db.notifications.unshift({
    id: `notif-${crypto.randomUUID().slice(0, 8)}`,
    recipient_id: member.id,
    title: `New Assignment: ${order.order_number}`,
    body: `Assigned by ${session.name}. ${assignment.technical_notes}`,
    category: 'assignment',
    link_url: '/team/orders',
    is_read: false,
    created_at: new Date().toISOString(),
  });

  // Ensure an order-specific conversation exists
  const existingConv = db.conversations.find((c) => c.order_number === order.order_number);
  if (!existingConv) {
    db.conversations.unshift({
      id: `conv-${order.order_number.toLowerCase()}`,
      channel_type: 'order_thread',
      title: `Order ${order.order_number} — Assembly Thread`,
      order_number: order.order_number,
      participant_ids: ['sujith', member.id],
      unread_count: 1,
      updated_at: new Date().toISOString(),
    });
  }

  appendActivityLog(db, {
    actor_name: session.name,
    action: 'ASSIGN_ORDER',
    entity_type: 'order',
    entity_id: order.order_number,
    previous_value: { status: prevOrderStatus },
    new_value: { status: 'assigned', assigned_member: member.full_name },
  });
  writeDb(db);

  return NextResponse.json({ assignment, order }, { status: 201 });
}

export async function PATCH(req: Request) {
  const session = await getServerSession();
  if (!session || !isCoreTeamRole(session.role)) {
    return NextResponse.json({ error: 'Core Team authorization required' }, { status: 403 });
  }

  const body = await req.json();
  const db = readDb();
  const assignment = db.assignments.find((a) => a.id === body.assignment_id);
  if (!assignment) {
    return NextResponse.json({ error: 'Assignment not found' }, { status: 404 });
  }

  if (!isAdminRole(session.role) && assignment.team_member_id !== session.team_member_id) {
    return NextResponse.json({ error: 'Cannot modify another member assignment' }, { status: 403 });
  }

  assignment.status = body.status;
  assignment.updated_at = new Date().toISOString();

  const order = db.orders.find((o) => o.id === assignment.order_id);
  if (order) {
    if (body.status === 'in_progress') order.status = 'in_assembly';
    if (body.status === 'ready_for_audit') order.status = 'audit_submitted';
    order.updated_at = new Date().toISOString();
  }

  writeDb(db);
  return NextResponse.json({ assignment, order });
}
