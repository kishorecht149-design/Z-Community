import { NextResponse } from 'next/server';
import { appendActivityLog, readDb, writeDb } from '@/lib/data/ecosystem-store';
import { getServerSession, isAdminRole } from '@/lib/auth/session';

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession();
  if (!session || !isAdminRole(session.role)) {
    return NextResponse.json({ error: 'Admin authorization required' }, { status: 403 });
  }

  const { id } = await context.params;
  const body = await req.json();
  const db = readDb();
  const idx = db.products.findIndex((p) => p.id === id);
  if (idx === -1) {
    return NextResponse.json({ error: 'Product not found' }, { status: 404 });
  }

  const prev = { ...db.products[idx] };
  db.products[idx] = {
    ...db.products[idx],
    ...body,
    id: prev.id,
  };

  appendActivityLog(db, {
    actor_name: session.name,
    action: 'UPDATE_PRODUCT',
    entity_type: 'product',
    entity_id: prev.sku,
    previous_value: { price_inr: prev.price_inr, discount_percent: prev.discount_percent, is_archived: prev.is_archived },
    new_value: { price_inr: db.products[idx].price_inr, discount_percent: db.products[idx].discount_percent, is_archived: db.products[idx].is_archived },
  });
  writeDb(db);

  return NextResponse.json({ product: db.products[idx] });
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession();
  if (!session || !isAdminRole(session.role)) {
    return NextResponse.json({ error: 'Admin authorization required' }, { status: 403 });
  }

  const { id } = await context.params;
  const db = readDb();
  const product = db.products.find((p) => p.id === id);
  if (!product) {
    return NextResponse.json({ error: 'Product not found' }, { status: 404 });
  }

  product.is_archived = true;
  appendActivityLog(db, {
    actor_name: session.name,
    action: 'ARCHIVE_PRODUCT',
    entity_type: 'product',
    entity_id: product.sku,
    previous_value: { is_archived: false },
    new_value: { is_archived: true },
  });
  writeDb(db);

  return NextResponse.json({ ok: true, archived_id: id });
}
