import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { adjustStockTransactional, appendActivityLog, readDb, writeDb } from '@/lib/data/ecosystem-store';
import { verifyRazorpayWebhookSignature } from '@/lib/payments/razorpay';

export async function POST(req: Request) {
  const rawBody = await req.text();
  const signature = req.headers.get('x-razorpay-signature');

  if (!verifyRazorpayWebhookSignature(rawBody, signature)) {
    return NextResponse.json({ error: 'Invalid webhook signature' }, { status: 401 });
  }

  try {
    const event = JSON.parse(rawBody);
    const eventId = event?.payload?.payment?.entity?.id || crypto.createHash('sha256').update(rawBody).digest('hex');

    const db = readDb();
    if (db.processed_webhook_events.includes(eventId)) {
      return NextResponse.json({ ok: true, deduplicated: true });
    }

    if (event.event === 'payment.captured') {
      const rzpOrderId = event?.payload?.payment?.entity?.order_id;
      const rzpPaymentId = event?.payload?.payment?.entity?.id;
      const order = db.orders.find((o) => o.razorpay_order_id === rzpOrderId);

      if (order && order.payment_status !== 'captured') {
        for (const item of order.items) {
          adjustStockTransactional(
            db,
            item.product_id,
            -item.quantity,
            'order_deduction',
            `Razorpay webhook ${eventId} for ${order.order_number}`,
            'Razorpay Webhook'
          );
        }
        order.status = 'paid';
        order.payment_status = 'captured';
        order.razorpay_payment_id = rzpPaymentId;
        order.updated_at = new Date().toISOString();

        appendActivityLog(db, {
          actor_name: 'Razorpay Webhook',
          action: 'WEBHOOK_PAYMENT_CAPTURED',
          entity_type: 'order',
          entity_id: order.order_number,
          previous_value: { status: 'pending_payment' },
          new_value: { status: 'paid', payment_id: rzpPaymentId },
        });
      }
    }

    db.processed_webhook_events.push(eventId);
    writeDb(db);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Webhook processing error' }, { status: 500 });
  }
}
