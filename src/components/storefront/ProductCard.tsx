'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Heart, ShoppingBag, Check } from 'lucide-react';
import type { Product } from '@/types/ecosystem';
import { useCart } from '@/components/storefront/CartProvider';
import { GlbModelViewer } from '@/components/three/GlbModelViewer';

export function ProductCard({ product }: { product: Product }) {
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
  const effectivePrice = Math.round(product.price_inr * (1 - product.discount_percent / 100));

  const handleAdd = () => {
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article className="group flex flex-col justify-between rounded-[10px] bg-[#F3EDE0] text-[#101D2B] p-4 border border-[#101D2B]/10 hover:border-[#A86C3B] transition-colors">
      <div>
        {/* Default-rendered 3D Spotlight Stage (viewport-managed WebGL contexts) */}
        <div
          ref={stageRef}
          className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] bg-[#07090d] border border-[#101D2B]/20"
        >
          {inView && product.model_3d_url ? (
            <GlbModelViewer
              url={product.model_3d_url}
              title={product.sku}
              compact
              className="!min-h-full"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[11px] uppercase tracking-[0.14em] text-[#9FB0C2]">
              {product.sku}
            </div>
          )}

          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
            className="absolute top-2.5 right-2.5 z-10 h-8 w-8 rounded-full bg-[#101D2B]/80 text-[#F3EDE0] flex items-center justify-center hover:bg-[#00A6C7] hover:text-[#101D2B] transition-colors cursor-pointer"
          >
            <Heart className={`w-4 h-4 ${inWishlist ? 'fill-[#00A6C7] text-[#00A6C7]' : ''}`} />
          </button>
        </div>

        <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.08em] text-[#5C5349]">
          <span>{product.category_name}</span>
          <span className={product.stock_available > 0 ? 'text-[#007B94] font-semibold' : 'text-red-700 font-semibold'}>
            {product.stock_available > 0 ? `${product.stock_available} in stock` : 'Out of stock'}
          </span>
        </div>

        <Link href={`/components/${product.slug}`} className="block mt-1.5">
          <h3 className="font-[family-name:var(--font-kalnia)] text-lg font-normal leading-snug group-hover:text-[#007B94] transition-colors">
            {product.name}
          </h3>
        </Link>

        <dl className="mt-3 divide-y divide-[#101D2B]/12 text-xs border-t border-b border-[#101D2B]/12">
          <div className="py-1.5 flex justify-between gap-2">
            <dt className="text-[#5C5349]">Voltage</dt>
            <dd className="font-medium text-right truncate">{product.operating_voltage}</dd>
          </div>
          <div className="py-1.5 flex justify-between gap-2">
            <dt className="text-[#5C5349]">Interface</dt>
            <dd className="font-medium text-right truncate">{product.interface_type}</dd>
          </div>
          <div className="py-1.5 flex justify-between gap-2">
            <dt className="text-[#5C5349]">Maker</dt>
            <dd className="font-medium text-right truncate">{product.manufacturer}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        <div>
          <span className="font-[family-name:var(--font-kalnia)] text-xl font-normal">
            ₹{effectivePrice.toLocaleString('en-IN')}
          </span>
          {product.discount_percent > 0 && (
            <span className="ml-2 text-xs line-through text-[#5C5349]">
              ₹{product.price_inr.toLocaleString('en-IN')}
            </span>
          )}
        </div>

        <button
          type="button"
          disabled={product.stock_available <= 0}
          onClick={handleAdd}
          className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#101D2B] text-[#F3EDE0] px-3 py-2 text-xs font-medium uppercase tracking-[0.06em] hover:bg-[#00A6C7] hover:text-[#101D2B] disabled:opacity-40 transition-colors cursor-pointer"
        >
          {added ? <Check className="w-3.5 h-3.5" /> : <ShoppingBag className="w-3.5 h-3.5" />}
          <span>{added ? 'Added' : 'Add'}</span>
        </button>
      </div>
    </article>
  );
}
