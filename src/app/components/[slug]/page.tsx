import React from 'react';
import { notFound } from 'next/navigation';
import { readDb } from '@/lib/data/ecosystem-store';
import { KineticShell } from '@/components/storefront/KineticShell';
import { ProductDetailClient } from '@/components/storefront/ProductDetailClient';
import { ZAssistantWidget } from '@/components/storefront/ZAssistantWidget';
import '@/app/kinetic-home.css';

export const dynamic = 'force-dynamic';

export default async function ComponentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = readDb();
  const product = db.products.find((p) => p.slug === slug && !p.is_archived);
  if (!product) {
    notFound();
  }

  const related = db.products.filter(
    (p) => !p.is_archived && product.related_product_ids.includes(p.id)
  );

  return (
    <KineticShell activeRoute="/components">
      <section className="max-w-[1380px] mx-auto px-[var(--space-1)] py-10 sm:py-14">
        <ProductDetailClient product={product} related={related} />
      </section>
      <ZAssistantWidget />
    </KineticShell>
  );
}
