'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Heart, ShoppingBag, Check } from 'lucide-react';
import type { Product } from '@/types/ecosystem';
import { useCart } from '@/components/storefront/CartProvider';
import { GlbModelViewer } from '@/components/three/GlbModelViewer';

const KINETIC_ACCENTS = [
  'bg-[#e7d9ea]',
  'bg-[#84ade0]',
  'bg-[#eda2cf]',
  'bg-[#f2913e]',
];

export function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  const { addToCart, toggleWishlist, wishlistIds } = useCart();
  const [added, setAdded] = useState(false);
  const [inView, setInView] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setInView(entry.isIntersecting);
        });
      },
      { rootMargin: '80px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const inWishlist = wishlistIds.includes(product.id);
  const effectivePrice = Math.round(
    product.price_inr * (1 - product.discount_percent / 100)
  );
  const accentBg = KINETIC_ACCENTS[index % KINETIC_ACCENTS.length];

  const handleAdd = () => {
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article
      className="k-card group flex flex-col justify-between p-4"
      data-8b-motion=""
      style={{ '--i': index % 8 } as React.CSSProperties}
    >
      <div>
        {/* Default-rendered 3D Spotlight Stage (viewport-managed WebGL contexts) */}
        <div ref={stageRef} className="k-stage aspect-[4/3] w-full">
          {inView && product.model_3d_url ? (
            <GlbModelViewer
              url={product.model_3d_url}
              title={product.sku}
              compact
              className="!min-h-full"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[11px] font-bold uppercase tracking-[0.14em] text-[#f3f3f2]/65">
              {product.sku}
            </div>
          )}

          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
            className={`absolute top-2.5 right-2.5 z-10 h-8 w-8 rounded-full border-2 border-[#111014] shadow-[2px_2px_0_0_#111014] flex items-center justify-center transition-transform hover:-translate-y-0.5 cursor-pointer ${
              inWishlist
                ? 'bg-[#eda2cf] text-[#111014]'
                : 'bg-[#ffffff] text-[#111014] hover:bg-[#d8df3d]'
            }`}
          >
            <Heart
              className={`w-4 h-4 ${inWishlist ? 'fill-[#111014]' : ''}`}
            />
          </button>
        </div>

        <div className="mt-3.5 flex items-center justify-between gap-2">
          <span
            className={`inline-block px-2.5 py-0.5 rounded-full border border-[#111014] text-[10px] font-bold uppercase tracking-[0.06em] text-[#111014] truncate ${accentBg}`}
          >
            {product.category_name}
          </span>
          <span
            className={`text-[11px] font-bold uppercase tracking-[0.05em] whitespace-nowrap ${
              product.stock_available > 0 ? 'text-[#0b8f6c]' : 'text-[#c92a2a]'
            }`}
          >
            {product.stock_available > 0
              ? `${product.stock_available} in stock`
              : 'Out of stock'}
          </span>
        </div>

        <Link href={`/components/${product.slug}`} className="block mt-2.5">
          <h3 className="font-[family-name:var(--font-1)] text-[22px] font-bold uppercase leading-[1.02] tracking-tight text-[#111014] group-hover:text-[#0b8f6c] transition-colors">
            {product.name}
          </h3>
        </Link>

        <dl className="mt-3 divide-y divide-[#111014]/15 text-xs border-t-2 border-b-2 border-[#111014]/15">
          <div className="py-1.5 flex justify-between gap-2">
            <dt className="text-[#111014]/65 font-semibold uppercase tracking-wider text-[10px]">
              Voltage
            </dt>
            <dd className="font-semibold text-right truncate text-[#111014]">
              {product.operating_voltage}
            </dd>
          </div>
          <div className="py-1.5 flex justify-between gap-2">
            <dt className="text-[#111014]/65 font-semibold uppercase tracking-wider text-[10px]">
              Interface
            </dt>
            <dd className="font-semibold text-right truncate text-[#111014]">
              {product.interface_type}
            </dd>
          </div>
          <div className="py-1.5 flex justify-between gap-2">
            <dt className="text-[#111014]/65 font-semibold uppercase tracking-wider text-[10px]">
              Maker
            </dt>
            <dd className="font-semibold text-right truncate text-[#111014]">
              {product.manufacturer}
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        <div>
          <span className="font-[family-name:var(--font-1)] text-2xl font-bold text-[#111014]">
            ₹{effectivePrice.toLocaleString('en-IN')}
          </span>
          {product.discount_percent > 0 && (
            <span className="ml-2 text-xs line-through text-[#111014]/50">
              ₹{product.price_inr.toLocaleString('en-IN')}
            </span>
          )}
        </div>

        <button
          type="button"
          disabled={product.stock_available <= 0}
          onClick={handleAdd}
          className={`m-btn k-btn-sm disabled:opacity-40 ${
            added ? 'k-btn-added' : ''
          }`}
        >
          <span className="inline-flex items-center gap-1.5">
            {added ? (
              <Check className="w-3.5 h-3.5" />
            ) : (
              <ShoppingBag className="w-3.5 h-3.5" />
            )}
            <span>{added ? 'Added' : 'Add'}</span>
          </span>
        </button>
      </div>
    </article>
  );
}
