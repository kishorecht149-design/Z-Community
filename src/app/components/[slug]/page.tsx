import React from 'react';
import { notFound } from 'next/navigation';
import { readDb } from '@/lib/data/ecosystem-store';
import { Navbar } from '@/components/storefront/Navbar';
import { Footer } from '@/components/storefront/Footer';
import { ProductDetailClient } from '@/components/storefront/ProductDetailClient';
import { ZAssistantWidget } from '@/components/storefront/ZAssistantWidget';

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
    <div className="min-h-screen flex flex-col bg-[#101D2B] text-[#F3EDE0]">
      <Navbar />
      <main className="flex-1 z-gutter py-12">
        <ProductDetailClient product={product} related={related} />
      </main>
      <Footer />
      <ZAssistantWidget />
    </div>
  );
}
