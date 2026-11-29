import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { appendActivityLog, readDb, writeDb } from '@/lib/data/ecosystem-store';
import { getServerSession, isAdminRole } from '@/lib/auth/session';

const createProductSchema = z.object({
  sku: z.string().min(3),
  name: z.string().min(3),
  category_id: z.string().min(2),
  manufacturer: z.string().min(2),
  short_description: z.string().min(5),
  description: z.string().min(5),
  price_inr: z.number().nonnegative(),
  discount_percent: z.number().min(0).max(90).default(0),
  operating_voltage: z.string().default('3.3V – 5V'),
  current_rating: z.string().default('100 mA'),
  interface_type: z.string().default('SPI / I2C'),
  package_type: z.string().default('Module'),
  datasheet_url: z.string().default('#'),
  stock_available: z.number().int().nonnegative().default(0),
  reorder_level: z.number().int().nonnegative().default(15),
  supplier_name: z.string().default('Z-Labs Direct'),
  warehouse_bin: z.string().default('A-01'),
  image_url: z.string().default('https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80'),
});

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get('q')?.toLowerCase().trim() || '';
  const category = searchParams.get('category')?.toLowerCase().trim() || '';
  const inStockOnly = searchParams.get('inStock') === 'true';
  const includeArchived = searchParams.get('includeArchived') === 'true';

  const db = readDb();
  const session = await getServerSession();
  const allowArchived = includeArchived && isAdminRole(session?.role);

  const products = db.products.filter((p) => {
    if (!allowArchived && p.is_archived) return false;
    if (category && p.category_slug !== category && p.category_id !== category) return false;
    if (inStockOnly && p.stock_available <= 0) return false;
    if (q) {
      const hay = `${p.name} ${p.sku} ${p.manufacturer} ${p.category_name} ${p.interface_type} ${p.compatibility_tags.join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  return NextResponse.json({
    categories: db.categories,
    products,
  });
}

export async function POST(req: Request) {
  const session = await getServerSession();
  if (!session || !isAdminRole(session.role)) {
    return NextResponse.json({ error: 'Admin authorization required' }, { status: 403 });
  }

  try {
    const body = await req.json();
    const parsed = createProductSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid product payload', details: parsed.error.flatten() }, { status: 400 });
    }

    const db = readDb();
    const category = db.categories.find((c) => c.id === parsed.data.category_id) || db.categories[0];
    const slug = parsed.data.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const newProduct = {
      id: `prod-${crypto.randomUUID().slice(0, 8)}`,
      ...parsed.data,
      slug: `${slug}-${Date.now().toString().slice(-4)}`,
      category_name: category.name,
      category_slug: category.slug,
      gst_rate: 18,
      model_3d_type: 'dev_board' as const,
      gallery_urls: [parsed.data.image_url],
      is_featured: false,
      is_bestseller: false,
      is_archived: false,
      compatibility_tags: [parsed.data.operating_voltage, parsed.data.interface_type],
      related_product_ids: [],
      specifications: [
        { spec_key: 'Operating Voltage', spec_value: parsed.data.operating_voltage },
        { spec_key: 'Current Rating', spec_value: parsed.data.current_rating },
        { spec_key: 'Interface', spec_value: parsed.data.interface_type },
      ],
      rating_avg: 5.0,
      review_count: 0,
    };

    db.products.unshift(newProduct);
    appendActivityLog(db, {
      actor_name: session.name,
      action: 'CREATE_PRODUCT',
      entity_type: 'product',
      entity_id: newProduct.sku,
      previous_value: null,
      new_value: { name: newProduct.name, price_inr: newProduct.price_inr, stock: newProduct.stock_available },
    });
    writeDb(db);

    return NextResponse.json({ product: newProduct }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}
