import { NextResponse } from 'next/server';
import { z } from 'zod';
import { adjustStockTransactional, appendActivityLog, readDb, writeDb } from '@/lib/data/ecosystem-store';
import { getServerSession, isAdminRole } from '@/lib/auth/session';

const adjustSchema = z.object({
  product_id: z.string(),
  delta: z.number().int().refine((n) => n !== 0, 'Delta cannot be 0'),
  movement_type: z.enum(['stock_in', 'stock_out', 'adjustment']),
  reason: z.string().min(3),
});

export async function GET() {
  const session = await getServerSession();
  if (!session || !isAdminRole(session.role)) {
    return NextResponse.json({ error: 'Admin authorization required' }, { status: 403 });
  }

  const db = readDb();
  return NextResponse.json({
    products: db.products.filter((p) => !p.is_archived),
    movements: db.stock_movements.slice(0, 100),
  });
}

export async function POST(req: Request) {
  const session = await getServerSession();
  if (!session || !isAdminRole(session.role)) {
    return NextResponse.json({ error: 'Admin authorization required' }, { status: 403 });
  }

  try {
    const body = await req.json();
    const parsed = adjustSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid stock adjustment payload' }, { status: 400 });
    }

    const db = readDb();
    const { previous, next } = adjustStockTransactional(
      db,
      parsed.data.product_id,
      parsed.data.delta,
      parsed.data.movement_type,
      parsed.data.reason,
      session.name
    );

    const product = db.products.find((p) => p.id === parsed.data.product_id)!;
    appendActivityLog(db, {
      actor_name: session.name,
      action: 'ADJUST_STOCK',
      entity_type: 'inventory',
      entity_id: product.sku,
      previous_value: { stock_available: previous },
      new_value: { stock_available: next, reason: parsed.data.reason },
    });
    writeDb(db);

    return NextResponse.json({ product, previous, next });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Stock adjustment failed' },
      { status: 400 }
    );
  }
}
