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
      if (voltageFilter && !p.operating_voltage.toLowerCase().includes(voltageFilter))
        return false;
      if (q) {
        const hay = `${p.name} ${p.sku} ${p.manufacturer} ${p.interface_type} ${p.category_name}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [initialProducts, query, selectedCategory, inStockOnly, voltageFilter]);

  return (
    <div>
      {/* Kinetic Filter & Search Panel */}
      <div className="k-panel p-5 mb-7 grid md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-5 relative">
          <Search className="w-4 h-4 text-[#111014] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search SKU, Arduino, ESP32, Sensor, Relay..."
            className="k-input pl-10 pr-3 py-2.5"
          />
        </div>

        <div className="md:col-span-3">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="k-input px-3 py-2.5 cursor-pointer"
            aria-label="Filter by category"
          >
            <option value="">All {categories.length} Categories</option>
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
            className="k-input px-3 py-2.5 cursor-pointer"
            aria-label="Filter by voltage"
          >
            <option value="">All Voltages</option>
            <option value="3.3v">3.3V Logic</option>
            <option value="5v">5V Logic</option>
            <option value="24v">12V–40V Power</option>
          </select>
        </div>

        <div className="md:col-span-2 flex items-center md:justify-end">
          <label className="k-pill !py-2 !px-3.5 select-none">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="accent-[#111014] w-3.5 h-3.5 cursor-pointer"
            />
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>In Stock</span>
          </label>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2.5 mb-8">
        <button
          type="button"
          onClick={() => setSelectedCategory('')}
          className={`k-pill ${selectedCategory === '' ? 'is-active' : ''}`}
        >
          All ({initialProducts.length})
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setSelectedCategory(c.slug)}
            className={`k-pill ${selectedCategory === c.slug ? 'is-active' : ''}`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="k-panel p-12 text-center">
          <p className="k-display-title text-2xl mb-2">No matching hardware</p>
          <p className="text-sm text-[#111014]/70 mb-5">
            No components matched your filter criteria. Try clearing your search or voltage filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('');
              setVoltageFilter('');
              setInStockOnly(false);
            }}
            className="m-btn k-btn-sm"
          >
            <span>Reset Filters</span>
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      )}
    </div>
  );
}
