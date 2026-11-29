import React from 'react';
import { readDb } from '@/lib/data/ecosystem-store';
import { KineticShell } from '@/components/storefront/KineticShell';
import { CatalogueClient } from '@/components/storefront/CatalogueClient';
import { ZAssistantWidget } from '@/components/storefront/ZAssistantWidget';
import '@/app/kinetic-home.css';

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
    <KineticShell activeRoute="/components">
      {/* Kinetic Lab Catalogue Hero */}
      <section className="k-shop-hero">
        {/* Floating Transparent Component SVGs matching Homepage Hero */}
        <img
          src="/images/components-svg/esp32-module.svg"
          alt=""
          aria-hidden="true"
          className="k-hero-float hidden lg:block right-[6%] top-[14%] w-24 h-24"
          style={{ '--k-rot': '-8deg', animationDelay: '0s' } as React.CSSProperties}
        />
        <img
          src="/images/components-svg/arduino-board.svg"
          alt=""
          aria-hidden="true"
          className="k-hero-float hidden lg:block right-[15%] bottom-[10%] w-28 h-28"
          style={{ '--k-rot': '10deg', animationDelay: '0.8s' } as React.CSSProperties}
        />
        <img
          src="/images/components-svg/stm32-ic.svg"
          alt=""
          aria-hidden="true"
          className="k-hero-float hidden xl:block right-[26%] top-[18%] w-20 h-20"
          style={{ '--k-rot': '-14deg', animationDelay: '1.4s' } as React.CSSProperties}
        />
        <img
          src="/images/components-svg/imu-sensor.svg"
          alt=""
          aria-hidden="true"
          className="k-hero-float hidden xl:block right-[3%] bottom-[22%] w-16 h-16"
          style={{ '--k-rot': '16deg', animationDelay: '2.1s' } as React.CSSProperties}
        />

        {/* Kinetic Geometric Stickers */}
        <svg
          className="k-sticker hidden md:block right-[34%] top-[16%] w-10 h-10"
          style={{ fill: 'var(--color-6)', '--k-rot': '-12deg' } as React.CSSProperties}
          aria-hidden="true"
        >
          <use href="#st-bolt" />
        </svg>
        <svg
          className="k-sticker hidden md:block right-[22%] bottom-[16%] w-11 h-11"
          style={{ fill: 'var(--color-4)', '--k-rot': '14deg', animationDelay: '1.1s' } as React.CSSProperties}
          aria-hidden="true"
        >
          <use href="#st-disc" />
        </svg>

        <div className="max-w-[1380px] mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 k-badge bg-[#d8df3d] text-[#111014] mb-4">
            <span>Z-Electronics Component Catalogue</span>
          </div>

          <h1 className="k-display-title text-[clamp(42px,6.2vw,88px)] max-w-4xl">
            Precision{' '}
            <span className="k-accent-italic inline-block px-3 py-0.5 bg-[#f2913e] border-2 border-[#111014] rounded-[10px] shadow-[4px_4px_0_0_#111014] -rotate-1">
              Silicon
            </span>{' '}
            &amp; Hardware
          </h1>

          <p className="m-text-5 mt-4 text-[#111014]/80 max-w-2xl">
            Every listed component is verified in interactive 3D with live Peenya
            warehouse stock, electrical ratings, and manufacturer datasheets.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <span className="k-badge bg-[#ffffff] text-[#111014]">
              {activeProducts.length} Live 3D Models
            </span>
            <span className="k-badge bg-[#e7d9ea] text-[#111014]">
              {db.categories.length} Engineering Categories
            </span>
            <span className="k-badge bg-[#84ade0] text-[#111014]">
              Interactive Spotlight Stage
            </span>
          </div>
        </div>
      </section>

      {/* Catalogue Grid & Filters */}
      <section className="max-w-[1380px] mx-auto px-[var(--space-1)] py-10 sm:py-14">
        <CatalogueClient
          categories={db.categories}
          initialProducts={activeProducts}
          initialCategory={sp.category || ''}
        />
      </section>

      <ZAssistantWidget />
    </KineticShell>
  );
}
