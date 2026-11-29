import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { appendActivityLog, readDb, writeDb } from '@/lib/data/ecosystem-store';
import { getServerSession, isAdminRole, isCoreTeamRole } from '@/lib/auth/session';
import { createRazorpayOrder, getRazorpayConfig } from '@/lib/payments/razorpay';
import type { Order, OrderItem } from '@/types/ecosystem';

const createOrderSchema = z.object({
  customer_name: z.string().min(2),
  customer_email: z.string().email(),
  billing_gstin: z.string().optional(),
  shipping_address: z.object({
    line1: z.string().min(4),
    city: z.string().min(2),
    state: z.string().min(2),
    pincode: z.string().min(5),
    phone: z.string().min(8),
  }),
  items: z
    .array(
      z.object({
        product_id: z.string(),
        quantity: z.number().int().positive(),
      })
    )
    .min(1),
});

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const orderNumber = searchParams.get('order_number')?.trim();

  const db = readDb();
  const session = await getServerSession();

  // Order tracking lookup by exact order number
  if (orderNumber) {
    const order = db.orders.find(
      (o) => o.order_number.toLowerCase() === orderNumber.toLowerCase()
    );
    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }
    return NextResponse.json({ order });
  }

  if (!session) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  }

  if (isAdminRole(session.role)) {
    return NextResponse.json({ orders: db.orders });
  }

  if (isCoreTeamRole(session.role) && session.team_member_id) {
    const assigned = db.orders.filter((o) => o.assigned_member_id === session.team_member_id);
    return NextResponse.json({ orders: assigned });
  }

  // Customer sees only their own orders
  const ownOrders = db.orders.filter(
    (o) => o.customer_email.toLowerCase() === session.email.toLowerCase()
  );
  return NextResponse.json({ orders: ownOrders });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = createOrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid order payload', details: parsed.error.flatten() }, { status: 400 });
    }

    const db = readDb();
    const orderItems: OrderItem[] = [];
    let subtotal = 0;

    for (const reqItem of parsed.data.items) {
      const product = db.products.find((p) => p.id === reqItem.product_id && !p.is_archived);
      if (!product) {
        return NextResponse.json({ error: `Product ${reqItem.product_id} not found` }, { status: 404 });
      }
      if (product.stock_available < reqItem.quantity) {
        return NextResponse.json(
          { error: `Insufficient stock for ${product.name} (${product.stock_available} available)` },
          { status: 409 }
        );
      }

      const discountedUnit = Number(
        (product.price_inr * (1 - product.discount_percent / 100)).toFixed(2)
      );
      const lineTotal = Number((discountedUnit * reqItem.quantity).toFixed(2));
      subtotal += lineTotal;

      orderItems.push({
        id: `oi-${crypto.randomUUID().slice(0, 8)}`,
        product_id: product.id,
        sku: product.sku,
        product_name: product.name,
        quantity: reqItem.quantity,
        unit_price_inr: discountedUnit,
        gst_rate: product.gst_rate,
        line_total_inr: lineTotal,
      });
    }

    const gstAmount = Number((subtotal * 0.18).toFixed(2));
    const shipping = subtotal >= 3000 ? 0 : 120;
    const total = Number((subtotal + gstAmount + shipping).toFixed(2));
    const seq = 1003 + db.orders.length;
    const orderNumber = `ZE-2026-${seq}`;

    const razorpayConfig = getRazorpayConfig();
    let razorpayOrderId: string | undefined;

    if (razorpayConfig.configured) {
      const rzp = await createRazorpayOrder({
        amountInr: total,
        receipt: orderNumber,
        notes: { customer_email: parsed.data.customer_email },
      });
      razorpayOrderId = rzp.id;
    }

    const newOrder: Order = {
      id: `ord-${crypto.randomUUID().slice(0, 8)}`,
      order_number: orderNumber,
      customer_name: parsed.data.customer_name,
      customer_email: parsed.data.customer_email,
      status: 'pending_payment',
      subtotal_inr: subtotal,
      gst_amount_inr: gstAmount,
      shipping_inr: shipping,
      total_inr: total,
      shipping_address: parsed.data.shipping_address,
      billing_gstin: parsed.data.billing_gstin,
      invoice_number: `INV-${orderNumber}`,
      payment_status: 'created',
      razorpay_order_id: razorpayOrderId,
      items: orderItems,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    db.orders.unshift(newOrder);
    appendActivityLog(db, {
      actor_name: parsed.data.customer_name,
      action: 'CREATE_ORDER_PENDING_PAYMENT',
      entity_type: 'order',
      entity_id: orderNumber,
      previous_value: null,
      new_value: { total_inr: total, razorpay_configured: razorpayConfig.configured },
    });
    writeDb(db);

    return NextResponse.json(
      {
        order: newOrder,
        razorpay: {
          configured: razorpayConfig.configured,
          key_id: razorpayConfig.keyId,
          razorpay_order_id: razorpayOrderId ?? null,
          amount_paise: Math.round(total * 100),
          currency: 'INR',
        },
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Order creation failed' },
      { status: 500 }
    );
  }
}
