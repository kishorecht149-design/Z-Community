'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Check, FileText, Heart, ShoppingBag, Cpu } from 'lucide-react';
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
  const effectivePrice = Math.round(
    product.price_inr * (1 - product.discount_percent / 100)
  );

  const handleAdd = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div className="space-y-16">
      <div>
        <Link href="/components" className="k-pill mb-6 inline-flex">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Catalogue</span>
        </Link>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left: 3D Component Showcase in Kinetic Frame */}
          <div className="lg:col-span-6" data-8b-motion="">
            <div className="k-stage h-[460px] md:h-[540px] !rounded-[12px] shadow-[9px_9px_0_0_#111014]">
              {product.model_3d_url ? (
                <GlbModelViewer url={product.model_3d_url} title={product.sku} />
              ) : (
                <CircuitBoard3D variant="product" />
              )}
            </div>
          </div>

          {/* Right: Technical Specifications & Ordering */}
          <div className="lg:col-span-6 space-y-6" data-8b-motion="">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="k-badge bg-[#e7d9ea] text-[#111014]">
                  {product.category_name}
                </span>
                <span className="k-badge bg-[#d8df3d] text-[#111014]">
                  SKU: {product.sku}
                </span>
                <span className="k-badge bg-[#84ade0] text-[#111014]">
                  Bin: {product.warehouse_bin}
                </span>
              </div>

              <h1 className="k-display-title text-[clamp(34px,4.6vw,60px)]">
                {product.name}
              </h1>
              <p className="mt-2.5 text-sm text-[#111014]/75">
                Manufacturer:{' '}
                <strong className="text-[#111014]">{product.manufacturer}</strong>
              </p>
            </div>

            <p className="m-text text-[#111014]/85">{product.description}</p>

            {/* Pricing & Live Stock */}
            <div className="k-panel p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <span className="font-[family-name:var(--font-1)] text-4xl font-bold text-[#111014]">
                    ₹{effectivePrice.toLocaleString('en-IN')}
                  </span>
                  {product.discount_percent > 0 && (
                    <span className="ml-3 text-sm line-through text-[#111014]/50">
                      ₹{product.price_inr.toLocaleString('en-IN')}
                    </span>
                  )}
                  <p className="text-xs text-[#111014]/65 mt-1 font-medium">
                    + {product.gst_rate}% GST (Tax invoice included)
                  </p>
                </div>
                <span
                  className={`k-badge ${
                    product.stock_available > 0
                      ? 'bg-[#0b8f6c] text-[#ffffff]'
                      : 'bg-[#eda2cf] text-[#111014]'
                  }`}
                >
                  {product.stock_available > 0
                    ? `${product.stock_available} units available`
                    : 'Out of Stock'}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <div className="flex items-center border-2 border-[#111014] rounded-[10px] bg-[#f3f3f2] shadow-[2px_2px_0_0_#111014]">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="px-3.5 py-2.5 text-sm font-bold cursor-pointer hover:bg-[#e7d9ea] rounded-l-[8px]"
                  >
                    −
                  </button>
                  <span className="px-4 py-2.5 text-sm font-bold">{qty}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setQty((q) => Math.min(product.stock_available, q + 1))
                    }
                    className="px-3.5 py-2.5 text-sm font-bold cursor-pointer hover:bg-[#e7d9ea] rounded-r-[8px]"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  disabled={product.stock_available <= 0}
                  onClick={handleAdd}
                  className={`m-btn flex-1 min-w-[180px] disabled:opacity-40 ${
                    added ? 'k-btn-added' : ''
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    {added ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <ShoppingBag className="w-4 h-4" />
                    )}
                    <span>{added ? 'Added to Cart' : 'Add to Cart'}</span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  className={`inline-flex items-center justify-center h-[50px] w-[50px] rounded-[10px] border-2 border-[#111014] shadow-[3px_3px_0_0_#111014] transition-transform hover:-translate-y-0.5 cursor-pointer ${
                    inWishlist
                      ? 'bg-[#eda2cf] text-[#111014]'
                      : 'bg-[#ffffff] text-[#111014] hover:bg-[#d8df3d]'
                  }`}
                  aria-label="Toggle wishlist"
                >
                  <Heart
                    className={`w-4 h-4 ${inWishlist ? 'fill-[#111014]' : ''}`}
                  />
                </button>
              </div>
            </div>

            {/* Core Electrical Parameters */}
            <div className="k-panel p-6 !bg-[#f3f3f2]">
              <h2 className="m-text-3 text-[#111014] mb-4">
                Electrical &amp; Interface Specifications
              </h2>
              <dl className="divide-y-2 divide-[#111014]/15 text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#111014]/65 font-semibold">
                    Operating Voltage
                  </dt>
                  <dd className="font-bold text-right text-[#111014]">
                    {product.operating_voltage}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#111014]/65 font-semibold">
                    Current Rating
                  </dt>
                  <dd className="font-bold text-right text-[#111014]">
                    {product.current_rating}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#111014]/65 font-semibold">Interfaces</dt>
                  <dd className="font-bold text-right text-[#111014]">
                    {product.interface_type}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#111014]/65 font-semibold">Package</dt>
                  <dd className="font-bold text-right text-[#111014]">
                    {product.package_type}
                  </dd>
                </div>
                {product.specifications.map((s) => (
                  <div
                    key={s.spec_key}
                    className="py-2.5 flex justify-between gap-4"
                  >
                    <dt className="text-[#111014]/65 font-semibold">
                      {s.spec_key}
                    </dt>
                    <dd className="font-bold text-right text-[#111014]">
                      {s.spec_value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 pt-4 border-t-2 border-[#111014]/15 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={product.datasheet_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="k-pill !bg-[#d8df3d]"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Open Datasheet (PDF)</span>
                </a>

                <div className="flex flex-wrap gap-1.5">
                  {product.compatibility_tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 rounded-full border border-[#111014] bg-[#ffffff] px-2.5 py-1 text-[11px] font-semibold text-[#111014]"
                    >
                      <Cpu className="w-3 h-3 text-[#f2913e]" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Components */}
      {related.length > 0 && (
        <section className="pt-10 border-t-2 border-[#111014]">
          <h2 className="k-display-title text-3xl sm:text-4xl mb-6">
            Compatible &amp; Related Hardware
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((r, i) => (
              <Link
                key={r.id}
                href={`/components/${r.slug}`}
                className="k-card p-5 block"
                data-8b-motion=""
                style={{ '--i': i } as React.CSSProperties}
              >
                <span className="k-badge bg-[#e7d9ea] text-[#111014] mb-2">
                  {r.sku}
                </span>
                <h3 className="font-[family-name:var(--font-1)] text-2xl font-bold uppercase leading-tight text-[#111014] mt-1">
                  {r.name}
                </h3>
                <p className="text-xs font-semibold text-[#111014]/70 mt-2">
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
