import { NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/data/ecosystem-store';
import { getServerSession, isAdminRole } from '@/lib/auth/session';
import {
  answerTechnicalQuestion,
  forecastInventoryDemand,
  recommendCoreMemberForOrder,
} from '@/lib/ai/z-intelligence';

export async function GET() {
  const session = await getServerSession();
  if (!session || !isAdminRole(session.role)) {
    return NextResponse.json({ error: 'Admin authorization required' }, { status: 403 });
  }

  const db = readDb();
  const paidUnassigned = db.orders.filter((o) => o.status === 'paid' && !o.assigned_member_id);
  const assignmentSuggestions = paidUnassigned.map((order) => ({
    order_id: order.id,
    order_number: order.order_number,
    candidates: recommendCoreMemberForOrder(db, order).slice(0, 3),
  }));

  const inventoryForecast = forecastInventoryDemand(db);

  return NextResponse.json({
    recommendations: db.ai_recommendations,
    assignment_suggestions: assignmentSuggestions,
    inventory_forecast: inventoryForecast,
    activity_logs: db.activity_logs.slice(0, 50),
  });
}

export async function POST(req: Request) {
  const body = await req.json();
  const db = readDb();

  if (body.action === 'dismiss_recommendation') {
    const session = await getServerSession();
    if (!session || !isAdminRole(session.role)) {
      return NextResponse.json({ error: 'Admin authorization required' }, { status: 403 });
    }
    const rec = db.ai_recommendations.find((r) => r.id === body.recommendation_id);
    if (rec) {
      rec.status = 'dismissed';
      writeDb(db);
    }
    return NextResponse.json({ ok: true });
  }

  const question = String(body.question || '').trim();
  if (!question) {
    return NextResponse.json({ error: 'Question is required' }, { status: 400 });
  }

  const result = await answerTechnicalQuestion(db, question, body.order_number);
  return NextResponse.json(result);
}
