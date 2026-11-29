'use client';

import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import type { Category, Product } from '@/types/ecosystem';
import { ProductCard } from '@/components/storefront/ProductCard';

export function CatalogueClient({
  categories,
  initialProducts,
  initialCategory = '',
}: {
  categories: Category[];
  initialProducts: Product[];
  initialCategory?: string;
}) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [voltageFilter, setVoltageFilter] = useState('');

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return initialProducts.filter((p) => {
      if (selectedCategory && p.category_slug !== selectedCategory) return false;
      if (inStockOnly && p.stock_available <= 0) return false;
      if (voltageFilter && !p.operating_voltage.toLowerCase().includes(voltageFilter)) return false;
      if (q) {
        const hay = `${p.name} ${p.sku} ${p.manufacturer} ${p.interface_type} ${p.category_name}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [initialProducts, query, selectedCategory, inStockOnly, voltageFilter]);

  return (
    <div>
      {/* Filter & Search Bar */}
      <div className="rounded-[10px] bg-[#192A3D] border border-[#F3EDE0]/15 p-5 mb-8 grid md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-5 relative">
          <Search className="w-4 h-4 text-[#9FB0C2] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search SKU, STM32, LoRa, MOSFET, SPI..."
            className="w-full bg-[#101D2B] border border-[#F3EDE0]/15 rounded-[4px] pl-9 pr-3 py-2.5 text-sm text-[#F3EDE0] placeholder:text-[#9FB0C2]/60 focus:outline-none focus:border-[#00A6C7]"
          />
        </div>

        <div className="md:col-span-3">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full bg-[#101D2B] border border-[#F3EDE0]/15 rounded-[4px] px-3 py-2.5 text-sm text-[#F3EDE0] focus:outline-none focus:border-[#00A6C7]"
            aria-label="Filter by category"
          >
            <option value="">All 14 Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <select
            value={voltageFilter}
            onChange={(e) => setVoltageFilter(e.target.value)}
            className="w-full bg-[#101D2B] border border-[#F3EDE0]/15 rounded-[4px] px-3 py-2.5 text-sm text-[#F3EDE0] focus:outline-none focus:border-[#00A6C7]"
            aria-label="Filter by voltage"
          >
            <option value="">All Voltages</option>
            <option value="3.3v">3.3V Logic</option>
            <option value="5v">5V Logic</option>
            <option value="24v">12V–40V Power</option>
          </select>
        </div>

        <div className="md:col-span-2 flex items-center justify-end">
          <label className="inline-flex items-center gap-2 text-xs text-[#F3EDE0] cursor-pointer">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="accent-[#00A6C7]"
            />
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#00A6C7]" />
            <span>In Stock Only</span>
          </label>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          type="button"
          onClick={() => setSelectedCategory('')}
          className={`z-nav-pill cursor-pointer ${
            selectedCategory === '' ? '!bg-[#00A6C7] !text-[#101D2B] font-semibold' : ''
          }`}
        >
          All ({initialProducts.length})
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setSelectedCategory(c.slug)}
            className={`z-nav-pill cursor-pointer ${
              selectedCategory === c.slug ? '!bg-[#00A6C7] !text-[#101D2B] font-semibold' : ''
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[10px] border border-[#F3EDE0]/15 p-12 text-center text-[#9FB0C2]">
          No components matched your filter criteria. Try clearing your search or voltage filter.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
