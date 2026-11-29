import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { adjustStockTransactional, appendActivityLog, readDb, writeDb } from '@/lib/data/ecosystem-store';
import { verifyRazorpayPaymentSignature } from '@/lib/payments/razorpay';
import { recommendCoreMemberForOrder } from '@/lib/ai/z-intelligence';

const verifySchema = z.object({
  order_id: z.string(),
  razorpay_order_id: z.string(),
  razorpay_payment_id: z.string(),
  razorpay_signature: z.string(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = verifySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Missing payment verification fields' }, { status: 400 });
    }

    const isValid = verifyRazorpayPaymentSignature({
      razorpayOrderId: parsed.data.razorpay_order_id,
      razorpayPaymentId: parsed.data.razorpay_payment_id,
      razorpaySignature: parsed.data.razorpay_signature,
    });

    if (!isValid) {
      return NextResponse.json(
        { error: 'Payment signature verification failed. Order remains unpaid.' },
        { status: 400 }
      );
    }

    const db = readDb();
    const order = db.orders.find((o) => o.id === parsed.data.order_id);
    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    // Prevent duplicate processing
    if (order.payment_status === 'captured') {
      return NextResponse.json({ order, already_verified: true });
    }

    // Transactional stock deduction
    for (const item of order.items) {
      adjustStockTransactional(
        db,
        item.product_id,
        -item.quantity,
        'order_deduction',
        `Verified Razorpay payment for ${order.order_number}`,
        'Razorpay Verifier'
      );
    }

    order.status = 'paid';
    order.payment_status = 'captured';
    order.razorpay_order_id = parsed.data.razorpay_order_id;
    order.razorpay_payment_id = parsed.data.razorpay_payment_id;
    order.updated_at = new Date().toISOString();

    // Generate Z-Intelligence assignment recommendation for Sujith
    const candidates = recommendCoreMemberForOrder(db, order);
    if (candidates[0]) {
      db.ai_recommendations.unshift({
        id: `ai-rec-${crypto.randomUUID().slice(0, 8)}`,
        recommendation_type: 'assignment',
        target_entity_id: order.id,
        summary: `Recommend ${candidates[0].member.full_name} (${candidates[0].member.member_code}) for Order ${order.order_number}`,
        confidence_score: Math.min(0.99, Number((candidates[0].score / 100).toFixed(2))),
        payload: {
          order_id: order.id,
          order_number: order.order_number,
          recommended_member_id: candidates[0].member.id,
          recommended_member_name: candidates[0].member.full_name,
          reasons: candidates[0].reasons,
        },
        status: 'pending_approval',
        created_at: new Date().toISOString(),
      });

      db.notifications.unshift({
        id: `notif-${crypto.randomUUID().slice(0, 8)}`,
        recipient_id: 'sujith',
        title: `Paid Order ${order.order_number} Ready for Assignment`,
        body: `Z-Intelligence recommends ${candidates[0].member.full_name}. Click to approve.`,
        category: 'ai_recommendation',
        link_url: '/admin/orders',
        is_read: false,
        created_at: new Date().toISOString(),
      });
    }

    appendActivityLog(db, {
      actor_name: 'Razorpay Payment Verifier',
      action: 'VERIFY_PAYMENT_AND_DEDUCT_STOCK',
      entity_type: 'order',
      entity_id: order.order_number,
      previous_value: { status: 'pending_payment' },
      new_value: { status: 'paid', payment_id: parsed.data.razorpay_payment_id },
    });

    writeDb(db);
    return NextResponse.json({ order, verified: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Verification failed' },
      { status: 500 }
    );
  }
}
