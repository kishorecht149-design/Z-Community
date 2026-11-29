import React from 'react';
import { readDb } from '@/lib/data/ecosystem-store';
import { Navbar } from '@/components/storefront/Navbar';
import { Footer } from '@/components/storefront/Footer';
import { CatalogueClient } from '@/components/storefront/CatalogueClient';
import { ZAssistantWidget } from '@/components/storefront/ZAssistantWidget';

export const dynamic = 'force-dynamic';

export default async function ComponentsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const sp = await searchParams;
  const db = readDb();
  const activeProducts = db.products.filter((p) => !p.is_archived);

  return (
    <div className="min-h-screen flex flex-col bg-[#101D2B] text-[#F3EDE0]">
      <Navbar />
      <main className="flex-1 z-gutter py-12">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.18em] text-[#A86C3B] mb-2">
            Z-Electronics Component Catalogue
          </p>
          <h1 className="font-[family-name:var(--font-kalnia)] text-4xl sm:text-6xl font-light">
            Precision Silicon & Hardware
          </h1>
          <p className="mt-3 text-sm text-[#9FB0C2] max-w-2xl">
            14 engineering categories with live warehouse stock levels, verified operating voltages,
            interface ratings, and manufacturer datasheets.
          </p>
        </div>

        <CatalogueClient
          categories={db.categories}
          initialProducts={activeProducts}
          initialCategory={sp.category || ''}
        />
      </main>
      <Footer />
      <ZAssistantWidget />
    </div>
  );
}
