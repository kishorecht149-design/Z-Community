'use client';

import React from 'react';
import Link from 'next/link';
import { Trash2, ArrowRight } from 'lucide-react';
import { Navbar } from '@/components/storefront/Navbar';
import { Footer } from '@/components/storefront/Footer';
import { useCart } from '@/components/storefront/CartProvider';

export default function CartPage() {
  const { items, subtotalInr, updateQty, removeFromCart } = useCart();
  const gst = Number((subtotalInr * 0.18).toFixed(2));
  const shipping = subtotalInr >= 3000 || subtotalInr === 0 ? 0 : 120;
  const total = Number((subtotalInr + gst + shipping).toFixed(2));

  return (
    <div className="min-h-screen flex flex-col bg-[#101D2B] text-[#F3EDE0]">
      <Navbar />
      <main className="flex-1 z-gutter py-12">
        <p className="text-xs uppercase tracking-[0.18em] text-[#A86C3B] mb-2">
          Bill of Materials & Cart
        </p>
        <h1 className="font-[family-name:var(--font-kalnia)] text-4xl sm:text-5xl font-light mb-8">
          Your Component Cart
        </h1>

        {items.length === 0 ? (
          <div className="rounded-[12px] border border-[#F3EDE0]/15 bg-[#192A3D]/60 p-12 text-center">
            <p className="text-[#9FB0C2] mb-6">Your engineering cart is currently empty.</p>
            <Link href="/components" className="z-btn-primary">
              <span>Browse Components</span>
              <span className="z-btn-dot" />
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              {items.map(({ product, quantity }) => {
                const unit = Math.round(product.price_inr * (1 - product.discount_percent / 100));
                return (
                  <div
                    key={product.id}
                    className="rounded-[10px] bg-[#192A3D] border border-[#F3EDE0]/15 p-5 flex flex-wrap items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-14 rounded-[6px] bg-[#0b1520] border border-[#00A6C7]/40 flex items-center justify-center text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00A6C7]">
                        3D
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.1em] text-[#00A6C7]">
                          {product.sku}
                        </p>
                        <Link
                          href={`/components/${product.slug}`}
                          className="font-[family-name:var(--font-kalnia)] text-lg hover:text-[#00A6C7]"
                        >
                          {product.name}
                        </Link>
                        <p className="text-xs text-[#9FB0C2]">
                          ₹{unit.toLocaleString('en-IN')} / unit · {product.stock_available} in stock
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex items-center border border-[#F3EDE0]/20 rounded bg-[#101D2B]">
                        <button
                          type="button"
                          onClick={() => updateQty(product.id, quantity - 1)}
                          className="px-3 py-1.5 text-sm cursor-pointer"
                        >
                          −
                        </button>
                        <span className="px-3 text-sm">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(product.id, quantity + 1)}
                          className="px-3 py-1.5 text-sm cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                      <span className="font-semibold w-24 text-right">
                        ₹{(unit * quantity).toLocaleString('en-IN')}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        className="p-2 text-[#9FB0C2] hover:text-red-400 cursor-pointer"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="lg:col-span-4 rounded-[12px] bg-[#F3EDE0] text-[#101D2B] p-6 space-y-4">
              <h2 className="font-[family-name:var(--font-kalnia)] text-2xl">Order Summary</h2>
              <div className="space-y-2 text-sm border-t border-b border-[#101D2B]/15 py-4">
                <div className="flex justify-between">
                  <span className="text-[#5C5349]">Subtotal</span>
                  <span>₹{subtotalInr.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5C5349]">GST (18%)</span>
                  <span>₹{gst.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5C5349]">ESD Courier Shipping</span>
                  <span>{shipping === 0 ? 'Free (≥ ₹3,000)' : `₹${shipping}`}</span>
                </div>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-sm font-semibold uppercase tracking-[0.08em]">Total</span>
                <span className="font-[family-name:var(--font-kalnia)] text-3xl">
                  ₹{total.toLocaleString('en-IN')}
                </span>
              </div>

              <Link
                href="/checkout"
                className="w-full inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#101D2B] text-[#F3EDE0] py-3.5 text-xs font-semibold uppercase tracking-[0.08em] hover:bg-[#00A6C7] hover:text-[#101D2B] transition-colors"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
