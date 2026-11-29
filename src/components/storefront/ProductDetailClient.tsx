'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, FileText, Heart, ShoppingBag, Cpu } from 'lucide-react';
import type { Product } from '@/types/ecosystem';
import { useCart } from '@/components/storefront/CartProvider';
import { CircuitBoard3D } from '@/components/three/CircuitBoard3D';
import { GlbModelViewer } from '@/components/three/GlbModelViewer';

export function ProductDetailClient({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const { addToCart, toggleWishlist, wishlistIds } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const inWishlist = wishlistIds.includes(product.id);
  const effectivePrice = Math.round(product.price_inr * (1 - product.discount_percent / 100));

  const handleAdd = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div className="space-y-16">
      <div className="grid lg:grid-cols-12 gap-10 items-start">
        {/* Left: Visual & Interactive 3D Hardware Inspector */}
        <div className="lg:col-span-6 space-y-4">
          <div className="aspect-[4/3] rounded-[12px] overflow-hidden border border-[#F3EDE0]/15 bg-[#192A3D]">
            <img
              src={product.image_url}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="h-[340px] rounded-[12px] overflow-hidden border border-[#A86C3B]/40 bg-[#0b1520]">
            {product.model_3d_url ? (
              <GlbModelViewer url={product.model_3d_url} title={product.sku} />
            ) : (
              <CircuitBoard3D variant="product" />
            )}
          </div>
        </div>

        {/* Right: Technical Specifications & Ordering */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="z-badge bg-[#192A3D] text-[#00A6C7] border border-[#00A6C7]/40">
                {product.category_name}
              </span>
              <span className="z-badge bg-[#192A3D] text-[#F3EDE0] border border-[#F3EDE0]/20">
                SKU: {product.sku}
              </span>
              <span className="z-badge bg-[#192A3D] text-[#A86C3B] border border-[#A86C3B]/40">
                Bin: {product.warehouse_bin}
              </span>
            </div>

            <h1 className="font-[family-name:var(--font-kalnia)] text-3xl sm:text-5xl font-light leading-tight">
              {product.name}
            </h1>
            <p className="mt-2 text-sm text-[#9FB0C2]">
              Manufacturer: <strong className="text-[#F3EDE0]">{product.manufacturer}</strong>
            </p>
          </div>

          <p className="z-body text-[#F3EDE0]/90">{product.description}</p>

          {/* Pricing & Live Stock */}
          <div className="rounded-[10px] bg-[#F3EDE0] text-[#101D2B] p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <span className="font-[family-name:var(--font-kalnia)] text-4xl">
                  ₹{effectivePrice.toLocaleString('en-IN')}
                </span>
                {product.discount_percent > 0 && (
                  <span className="ml-3 text-sm line-through text-[#5C5349]">
                    ₹{product.price_inr.toLocaleString('en-IN')}
                  </span>
                )}
                <p className="text-xs text-[#5C5349] mt-1">
                  + {product.gst_rate}% GST (Tax invoice included)
                </p>
              </div>
              <span
                className={`z-badge ${
                  product.stock_available > 0
                    ? 'bg-[#101D2B] text-[#00A6C7]'
                    : 'bg-red-900 text-white'
                }`}
              >
                {product.stock_available > 0
                  ? `${product.stock_available} units available`
                  : 'Out of Stock'}
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <div className="flex items-center border border-[#101D2B]/25 rounded-[4px] bg-[#FFFFFF]">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-3 py-2 text-sm font-bold cursor-pointer"
                >
                  −
                </button>
                <span className="px-4 py-2 text-sm font-medium">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(product.stock_available, q + 1))}
                  className="px-3 py-2 text-sm font-bold cursor-pointer"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                disabled={product.stock_available <= 0}
                onClick={handleAdd}
                className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#101D2B] text-[#F3EDE0] px-5 py-3 text-xs font-semibold uppercase tracking-[0.08em] hover:bg-[#00A6C7] hover:text-[#101D2B] transition-colors cursor-pointer"
              >
                {added ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
                <span>{added ? 'Added to Cart' : 'Add to Cart'}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className="inline-flex items-center justify-center h-11 w-11 rounded-[4px] border border-[#101D2B]/25 bg-[#FFFFFF] hover:border-[#00A6C7] cursor-pointer"
                aria-label="Toggle wishlist"
              >
                <Heart className={`w-4 h-4 ${inWishlist ? 'fill-[#00A6C7] text-[#00A6C7]' : ''}`} />
              </button>
            </div>
          </div>

          {/* Core Electrical Parameters */}
          <div className="rounded-[10px] border border-[#F3EDE0]/15 bg-[#192A3D]/60 p-6">
            <h2 className="text-xs uppercase tracking-[0.16em] text-[#A86C3B] mb-4">
              Electrical & Interface Specifications
            </h2>
            <dl className="divide-y divide-[#F3EDE0]/10 text-sm">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#9FB0C2]">Operating Voltage</dt>
                <dd className="font-medium text-right">{product.operating_voltage}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#9FB0C2]">Current Rating</dt>
                <dd className="font-medium text-right">{product.current_rating}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#9FB0C2]">Interfaces</dt>
                <dd className="font-medium text-right">{product.interface_type}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#9FB0C2]">Package</dt>
                <dd className="font-medium text-right">{product.package_type}</dd>
              </div>
              {product.specifications.map((s) => (
                <div key={s.spec_key} className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#9FB0C2]">{s.spec_key}</dt>
                  <dd className="font-medium text-right">{s.spec_value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-5 pt-4 border-t border-[#F3EDE0]/10 flex flex-wrap items-center justify-between gap-4">
              <a
                href={product.datasheet_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#00A6C7] hover:underline"
              >
                <FileText className="w-4 h-4" />
                <span>Open Manufacturer Datasheet (PDF)</span>
              </a>

              <div className="flex flex-wrap gap-1.5">
                {product.compatibility_tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 rounded bg-[#101D2B] px-2.5 py-1 text-[11px] text-[#9FB0C2]"
                  >
                    <Cpu className="w-3 h-3 text-[#A86C3B]" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Components */}
      {related.length > 0 && (
        <section className="pt-8 border-t border-[#F3EDE0]/10">
          <h2 className="font-[family-name:var(--font-kalnia)] text-3xl font-light mb-6">
            Compatible & Related Hardware
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((r) => (
              <Link
                key={r.id}
                href={`/components/${r.slug}`}
                className="rounded-[8px] bg-[#192A3D] border border-[#F3EDE0]/15 p-5 hover:border-[#00A6C7] transition-colors"
              >
                <p className="text-[11px] uppercase tracking-[0.1em] text-[#A86C3B]">{r.sku}</p>
                <h3 className="font-[family-name:var(--font-kalnia)] text-xl mt-1">{r.name}</h3>
                <p className="text-xs text-[#9FB0C2] mt-2">
                  ₹{r.price_inr.toLocaleString('en-IN')} · {r.operating_voltage}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
