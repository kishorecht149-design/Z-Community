'use client';

import React, { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { AdminShell } from '@/components/admin/AdminShell';
import type { Product, StockMovement } from '@/types/ecosystem';

export default function AdminInventoryPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [movements, setMovements] = useState<StockMovement[]>([]);
  const [selectedId, setSelectedId] = useState('');
  const [delta, setDelta] = useState('25');
  const [reason, setReason] = useState('Supplier restock PO');
  const [msg, setMsg] = useState<string | null>(null);

  const load = async () => {
    const res = await fetch('/api/inventory');
    if (res.status === 403) {
      window.location.href = '/admin/login';
      return;
    }
    const data = await res.json();
    setProducts(data.products || []);
    setMovements(data.movements || []);
    if (!selectedId && data.products?.[0]?.id) {
      setSelectedId(data.products[0].id);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdjust = async (e: React.FormEvent) => {
    e.preventDefault();
    const numDelta = Number(delta);
    const res = await fetch('/api/inventory', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        product_id: selectedId,
        delta: numDelta,
        movement_type: numDelta > 0 ? 'stock_in' : 'stock_out',
        reason,
      }),
    });
    const data = await res.json();
    if (res.ok) {
      setMsg(`Transactional stock update: ${data.previous} → ${data.next}`);
      load();
    } else {
      setMsg(data.error || 'Adjustment failed');
    }
  };

  const exportCsv = () => {
    const header = 'SKU,Name,Category,StockAvailable,ReorderLevel,Supplier,Bin\n';
    const rows = products
      .map(
        (p) =>
          `"${p.sku}","${p.name}","${p.category_name}",${p.stock_available},${p.reorder_level},"${p.supplier_name}","${p.warehouse_bin}"`
      )
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `z-electronics-inventory-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AdminShell>
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#A86C3B]">
              Transactional Stock Control
            </p>
            <h1 className="font-[family-name:var(--font-kalnia)] text-3xl sm:text-4xl font-light mt-1">
              Inventory & Stock Movements
            </h1>
          </div>
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-[#F3EDE0] text-[#101D2B] text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
        </div>

        {msg && (
          <div className="rounded bg-[#192A3D] border border-[#00A6C7] p-3 text-xs text-[#00A6C7]">
            {msg}
          </div>
        )}

        <form
          onSubmit={handleAdjust}
          className="rounded-[12px] bg-[#192A3D] border border-[#F3EDE0]/15 p-6 grid sm:grid-cols-4 gap-4 items-end"
        >
          <div className="sm:col-span-2">
            <label className="block text-xs text-[#9FB0C2] mb-1">Component SKU</label>
            <select
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              className="w-full bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3 py-2 text-sm"
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.sku} — {p.name} ({p.stock_available} left)
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs text-[#9FB0C2] mb-1">Quantity Delta (+ / -)</label>
            <input
              required
              type="number"
              value={delta}
              onChange={(e) => setDelta(e.target.value)}
              className="w-full bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3 py-2 text-sm"
            />
          </div>
          <div>
            <button
              type="submit"
              className="w-full py-2.5 rounded bg-[#00A6C7] text-[#101D2B] text-xs font-semibold uppercase cursor-pointer"
            >
              Apply Stock Adjustment
            </button>
          </div>
          <div className="sm:col-span-4">
            <input
              required
              placeholder="Reason for stock movement (recorded in immutable log)"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3 py-2 text-sm"
            />
          </div>
        </form>

        <div className="rounded-[12px] bg-[#192A3D] border border-[#F3EDE0]/15 p-6">
          <h2 className="font-[family-name:var(--font-kalnia)] text-2xl mb-4">
            Recent Stock Movements
          </h2>
          <div className="space-y-2 text-xs">
            {movements.map((m) => (
              <div
                key={m.id}
                className="rounded bg-[#101D2B] p-3 flex flex-wrap justify-between gap-3"
              >
                <div>
                  <span className="font-mono text-[#00A6C7]">{m.sku}</span> · {m.reason}
                  <p className="text-[#9FB0C2]">By {m.performed_by}</p>
                </div>
                <div className="text-right">
                  <span className={m.quantity_delta >= 0 ? 'text-[#00A6C7]' : 'text-[#A86C3B]'}>
                    {m.quantity_delta >= 0 ? `+${m.quantity_delta}` : m.quantity_delta}
                  </span>
                  <p className="text-[#9FB0C2]">
                    {m.previous_quantity} → {m.new_quantity}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
