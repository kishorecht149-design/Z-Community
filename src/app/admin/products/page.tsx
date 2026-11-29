'use client';

import React, { useEffect, useState } from 'react';
import { Plus, Archive } from 'lucide-react';
import { AdminShell } from '@/components/admin/AdminShell';
import type { Category, Product } from '@/types/ecosystem';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [sku, setSku] = useState('');
  const [name, setName] = useState('');
  const [categoryId, setCategoryId] = useState('cat-mcu');
  const [manufacturer, setManufacturer] = useState('');
  const [price, setPrice] = useState('950');
  const [stock, setStock] = useState('25');
  const [shortDesc, setShortDesc] = useState('');

  const load = async () => {
    const res = await fetch('/api/products?includeArchived=true');
    const data = await res.json();
    setProducts(data.products || []);
    setCategories(data.categories || []);
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sku,
        name,
        category_id: categoryId,
        manufacturer,
        short_description: shortDesc,
        description: shortDesc,
        price_inr: Number(price),
        stock_available: Number(stock),
      }),
    });
    if (res.status === 403) {
      window.location.href = '/admin/login';
      return;
    }
    if (res.ok) {
      setShowAdd(false);
      setSku('');
      setName('');
      setManufacturer('');
      setShortDesc('');
      load();
    }
  };

  const archiveProduct = async (id: string) => {
    const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
    if (res.ok) load();
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#A86C3B]">
              Catalogue Administration
            </p>
            <h1 className="font-[family-name:var(--font-kalnia)] text-3xl sm:text-4xl font-light mt-1">
              Products & Pricing
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setShowAdd((s) => !s)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-[#00A6C7] text-[#101D2B] text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Component</span>
          </button>
        </div>

        {showAdd && (
          <form
            onSubmit={handleCreate}
            className="rounded-[12px] bg-[#192A3D] border border-[#00A6C7]/45 p-6 grid sm:grid-cols-2 gap-4"
          >
            <input
              required
              placeholder="SKU (e.g. ZE-SEN-BME280)"
              value={sku}
              onChange={(e) => setSku(e.target.value)}
              className="bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2 text-sm"
            />
            <input
              required
              placeholder="Component Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2 text-sm"
            />
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2 text-sm"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <input
              required
              placeholder="Manufacturer"
              value={manufacturer}
              onChange={(e) => setManufacturer(e.target.value)}
              className="bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2 text-sm"
            />
            <input
              required
              type="number"
              placeholder="Price (INR)"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2 text-sm"
            />
            <input
              required
              type="number"
              placeholder="Initial Stock"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className="bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2 text-sm"
            />
            <input
              required
              placeholder="Short Technical Summary"
              value={shortDesc}
              onChange={(e) => setShortDesc(e.target.value)}
              className="sm:col-span-2 bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2 text-sm"
            />
            <button
              type="submit"
              className="sm:col-span-2 py-2.5 rounded bg-[#00A6C7] text-[#101D2B] text-xs font-semibold uppercase cursor-pointer"
            >
              Save Component to Database
            </button>
          </form>
        )}

        <div className="rounded-[12px] bg-[#192A3D] border border-[#F3EDE0]/15 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#F3EDE0]/15 text-left text-xs uppercase tracking-[0.08em] text-[#9FB0C2]">
                <th className="p-4">SKU</th>
                <th className="p-4">Name</th>
                <th className="p-4">Category</th>
                <th className="p-4 text-right">Price</th>
                <th className="p-4 text-right">Stock</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3EDE0]/10">
              {products.map((p) => (
                <tr key={p.id} className={p.is_archived ? 'opacity-45' : ''}>
                  <td className="p-4 font-mono text-xs text-[#00A6C7]">{p.sku}</td>
                  <td className="p-4 font-medium">{p.name}</td>
                  <td className="p-4 text-xs text-[#9FB0C2]">{p.category_name}</td>
                  <td className="p-4 text-right">₹{p.price_inr.toLocaleString('en-IN')}</td>
                  <td className="p-4 text-right">{p.stock_available}</td>
                  <td className="p-4 text-right">
                    {!p.is_archived && (
                      <button
                        type="button"
                        onClick={() => archiveProduct(p.id)}
                        className="inline-flex items-center gap-1 text-xs text-[#A86C3B] hover:text-red-400 cursor-pointer"
                      >
                        <Archive className="w-3.5 h-3.5" />
                        <span>Archive</span>
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
