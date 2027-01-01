'use client';

import React, { useMemo, useState } from 'react';
import type {
  ActiveEngineeringProject,
  Brand,
  Category,
  EngineeringQuotation,
  Order,
  Product,
  PurchaseOrder,
} from '@/types/ecosystem';

export type EcomModuleMode = 'categories' | 'customers' | 'payments' | 'reports';

export function EcommerceModulesClient({
  mode,
  initialCategories,
  initialBrands,
  orders,
  products,
  quotations,
  purchaseOrders,
  activeProjects,
}: {
  mode: EcomModuleMode;
  initialCategories: Category[];
  initialBrands: Brand[];
  orders: Order[];
  products: Product[];
  quotations: EngineeringQuotation[];
  purchaseOrders: PurchaseOrder[];
  activeProjects: ActiveEngineeringProject[];
}) {
  const [categories, setCategories] = useState(initialCategories);
  const [brands, setBrands] = useState(initialBrands);
  const [search, setSearch] = useState('');
  const [payTab, setPayTab] = useState<'all' | 'captured' | 'pending' | 'tax'>('all');
  const [selectedCustomer, setSelectedCustomer] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // Forms for Categories & Brands
  const [catName, setCatName] = useState('');
  const [catDesc, setCatDesc] = useState('');
  const [brandName, setBrandName] = useState('');
  const [brandWeb, setBrandWeb] = useState('');

  const postOp = async (action: string, payload: Record<string, unknown>) => {
    setBusy(true);
    try {
      const res = await fetch('/api/admin/operations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, payload }),
      });
      const data = await res.json();
      if (data.ok && data.db) {
        setCategories(data.db.categories);
        setBrands(data.db.brands);
      }
    } finally {
      setBusy(false);
    }
  };

  // Aggregated customers from orders
  const customers = useMemo(() => {
    const map = new Map<
      string,
      {
        email: string;
        name: string;
        phone: string;
        ordersCount: number;
        totalSpent: number;
        lastOrder: string;
        history: Order[];
      }
    >();
    orders.forEach((o) => {
      const key = o.customer_email.toLowerCase();
      const existing = map.get(key);
      if (existing) {
        existing.ordersCount += 1;
        if (o.payment_status === 'captured') existing.totalSpent += o.total_inr;
        existing.history.push(o);
      } else {
        map.set(key, {
          email: o.customer_email,
          name: o.customer_name,
          phone: o.shipping_address?.phone || '—',
          ordersCount: 1,
          totalSpent: o.payment_status === 'captured' ? o.total_inr : 0,
          lastOrder: o.created_at,
          history: [o],
        });
      }
    });
    return [...map.values()].filter((c) =>
      `${c.name} ${c.email} ${c.phone}`.toLowerCase().includes(search.toLowerCase())
    );
  }, [orders, search]);

  if (mode === 'categories') {
    return (
      <div className="space-y-5">
        <div className="ym-view-hdr">
          <div>
            <div className="ym-view-hdr-title">Categories &amp; Brands</div>
            <div className="ym-view-hdr-count">
              {categories.length} Categories · {brands.length} Manufacturers
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-4">
          {/* Categories */}
          <div className="ym-ov-card p-4 space-y-4">
            <div className="ym-ov-card-title">Product Categories</div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!catName.trim()) return;
                postOp('create_category', { name: catName, description: catDesc });
                setCatName('');
                setCatDesc('');
              }}
              className="grid sm:grid-cols-3 gap-2"
            >
              <input
                type="text"
                value={catName}
                onChange={(e) => setCatName(e.target.value)}
                placeholder="Category name"
                className="ym-f-search !w-full"
              />
              <input
                type="text"
                value={catDesc}
                onChange={(e) => setCatDesc(e.target.value)}
                placeholder="Short description"
                className="ym-f-search !w-full"
              />
              <button type="submit" disabled={busy} className="ym-btn-sm primary">
                + Add Category
              </button>
            </form>

            <div className="ym-tbl-wrap">
              <div className="ym-tbl-head" style={{ gridTemplateColumns: '1.5fr 1fr 80px', minWidth: 0 }}>
                <div className="ym-th">Category</div>
                <div className="ym-th">Slug</div>
                <div className="ym-th">Action</div>
              </div>
              {categories.map((c) => (
                <div key={c.id} className="ym-trow" style={{ gridTemplateColumns: '1.5fr 1fr 80px', minWidth: 0 }}>
                  <div className="ym-td font-semibold">{c.name}</div>
                  <div className="ym-td mono">{c.slug}</div>
                  <div>
                    <button
                      type="button"
                      onClick={() => postOp('delete_category', { id: c.id })}
                      className="ym-btn-sm !text-[var(--red)] !py-1 !px-2"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Brands */}
          <div className="ym-ov-card p-4 space-y-4">
            <div className="ym-ov-card-title">Hardware Brands &amp; Makers</div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!brandName.trim()) return;
                postOp('create_brand', { name: brandName, website: brandWeb });
                setBrandName('');
                setBrandWeb('');
              }}
              className="grid sm:grid-cols-3 gap-2"
            >
              <input
                type="text"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="Brand name"
                className="ym-f-search !w-full"
              />
              <input
                type="text"
                value={brandWeb}
                onChange={(e) => setBrandWeb(e.target.value)}
                placeholder="Website URL"
                className="ym-f-search !w-full"
              />
              <button type="submit" disabled={busy} className="ym-btn-sm primary">
                + Add Brand
              </button>
            </form>

            <div className="ym-tbl-wrap">
              <div className="ym-tbl-head" style={{ gridTemplateColumns: '1.4fr 1fr 110px', minWidth: 0 }}>
                <div className="ym-th">Brand</div>
                <div className="ym-th">Status</div>
                <div className="ym-th">Actions</div>
              </div>
              {brands.map((b) => (
                <div key={b.id} className="ym-trow" style={{ gridTemplateColumns: '1.4fr 1fr 110px', minWidth: 0 }}>
                  <div className="ym-td font-semibold">{b.name}</div>
                  <div>
                    <span className={`ym-badge ${b.status === 'active' ? 'accepted' : 'rejected'}`}>
                      {b.status}
                    </span>
                  </div>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => postOp('toggle_brand', { id: b.id })}
                      className="ym-btn-sm !py-1 !px-2"
                    >
                      Toggle
                    </button>
                    <button
                      type="button"
                      onClick={() => postOp('delete_brand', { id: b.id })}
                      className="ym-btn-sm !text-[var(--red)] !py-1 !px-2"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'customers') {
    const activeCust = customers.find((c) => c.email === selectedCustomer);
    return (
      <div>
        <div className="ym-view-hdr">
          <div>
            <div className="ym-view-hdr-title">Customer Directory</div>
            <div className="ym-view-hdr-count">{customers.length} verified buyers</div>
          </div>
          <div className="ym-vhdr-right">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, phone..."
              className="ym-f-search"
            />
          </div>
        </div>

        <div className="ym-tbl-wrap">
          <div className="ym-tbl-head" style={{ gridTemplateColumns: '1.4fr 1.6fr 1fr 90px 120px' }}>
            <div className="ym-th">Customer</div>
            <div className="ym-th">Email</div>
            <div className="ym-th">Phone</div>
            <div className="ym-th">Orders</div>
            <div className="ym-th">Total Spent</div>
          </div>
          {customers.map((c) => (
            <div
              key={c.email}
              onClick={() => setSelectedCustomer(c.email)}
              className="ym-trow"
              style={{ gridTemplateColumns: '1.4fr 1.6fr 1fr 90px 120px' }}
            >
              <div className="ym-td font-semibold">{c.name}</div>
              <div className="ym-td muted">{c.email}</div>
              <div className="ym-td mono">{c.phone}</div>
              <div className="ym-td">{c.ordersCount}</div>
              <div className="ym-td font-bold text-[var(--accent)]">
                ₹{c.totalSpent.toLocaleString('en-IN')}
              </div>
            </div>
          ))}
        </div>

        {activeCust && (
          <>
            <div className="ym-panel-overlay" onClick={() => setSelectedCustomer(null)} />
            <div className="ym-detail-panel">
              <div className="ym-dp-header">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-[var(--muted3)]">Customer Profile</div>
                  <div className="text-lg font-extrabold">{activeCust.name}</div>
                  <div className="text-xs text-[var(--muted3)]">{activeCust.email}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCustomer(null)}
                  className="ym-btn-sm"
                >
                  ✕
                </button>
              </div>
              <div className="ym-dp-body space-y-4">
                <div className="ym-stat-grid !grid-cols-2 !mb-0">
                  <div className="ym-scard">
                    <div className="ym-scard-lbl">Orders</div>
                    <div className="ym-scard-n">{activeCust.ordersCount}</div>
                  </div>
                  <div className="ym-scard">
                    <div className="ym-scard-lbl">Lifetime Spend</div>
                    <div className="ym-scard-n text-[var(--accent)]">
                      ₹{activeCust.totalSpent.toLocaleString('en-IN')}
                    </div>
                  </div>
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--muted3)]">
                  Order History
                </div>
                {activeCust.history.map((o) => (
                  <div key={o.id} className="ym-ov-card p-3 flex justify-between items-center text-xs">
                    <div>
                      <div className="font-mono font-bold text-[var(--accent)]">{o.order_number}</div>
                      <div className="text-[var(--muted3)]">{o.items.length} item(s) · {o.status}</div>
                    </div>
                    <div className="font-bold">₹{o.total_inr.toLocaleString('en-IN')}</div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    );
  }

  if (mode === 'payments') {
    const collected = orders.filter((o) => o.payment_status === 'captured').reduce((s, o) => s + o.total_inr, 0);
    const pending = orders.filter((o) => o.payment_status === 'created' || o.payment_status === 'authorized').reduce((s, o) => s + o.total_inr, 0);
    const refunded = orders.filter((o) => o.payment_status === 'refunded').reduce((s, o) => s + o.total_inr, 0);
    const taxCollected = orders.filter((o) => o.payment_status === 'captured').reduce((s, o) => s + o.gst_amount_inr, 0);
    const engCollected = quotations.reduce((s, q) => s + q.paid_inr, 0);

    const visibleOrders = orders.filter((o) => {
      if (payTab === 'captured') return o.payment_status === 'captured';
      if (payTab === 'pending') return o.payment_status === 'created' || o.payment_status === 'authorized';
      return true;
    });

    return (
      <div className="space-y-4">
        <div className="ym-stat-grid">
          <div className="ym-scard">
            <div className="ym-scard-lbl">Collected E-Com</div>
            <div className="ym-scard-n" style={{ color: 'var(--green)' }}>₹{collected.toLocaleString('en-IN')}</div>
            <div className="ym-scard-sub">Captured Razorpay settlements</div>
          </div>
          <div className="ym-scard">
            <div className="ym-scard-lbl">Engineering Revenue</div>
            <div className="ym-scard-n" style={{ color: 'var(--accent)' }}>₹{engCollected.toLocaleString('en-IN')}</div>
            <div className="ym-scard-sub">Milestone &amp; advance payments</div>
          </div>
          <div className="ym-scard">
            <div className="ym-scard-lbl">Pending / Unpaid</div>
            <div className="ym-scard-n" style={{ color: 'var(--orange)' }}>₹{pending.toLocaleString('en-IN')}</div>
            <div className="ym-scard-sub">Awaiting payment confirmation</div>
          </div>
          <div className="ym-scard">
            <div className="ym-scard-lbl">GST Tax Collected</div>
            <div className="ym-scard-n" style={{ color: 'var(--blue)' }}>₹{taxCollected.toLocaleString('en-IN')}</div>
            <div className="ym-scard-sub">Refunds: ₹{refunded.toLocaleString('en-IN')}</div>
          </div>
        </div>

        <div className="ym-view-hdr">
          <div className="ym-view-hdr-title">Financial Transactions</div>
          <div className="ym-vhdr-right">
            {(['all', 'captured', 'pending', 'tax'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setPayTab(t)}
                className={`ym-btn-sm ${payTab === t ? 'active' : ''}`}
              >
                {t === 'all' ? 'All Payments' : t === 'captured' ? 'Captured' : t === 'pending' ? 'Pending' : 'Tax Records'}
              </button>
            ))}
          </div>
        </div>

        <div className="ym-tbl-wrap">
          <div className="ym-tbl-head" style={{ gridTemplateColumns: '1fr 1.3fr 1fr 100px 100px 110px' }}>
            <div className="ym-th">Order</div>
            <div className="ym-th">Customer</div>
            <div className="ym-th">Razorpay Ref</div>
            <div className="ym-th">GST</div>
            <div className="ym-th">Total</div>
            <div className="ym-th">Status</div>
          </div>
          {visibleOrders.map((o) => (
            <div key={o.id} className="ym-trow" style={{ gridTemplateColumns: '1fr 1.3fr 1fr 100px 100px 110px' }}>
              <div className="ym-td mono font-bold">{o.order_number}</div>
              <div className="ym-td">{o.customer_name}</div>
              <div className="ym-td mono">{o.razorpay_payment_id || 'COD / Pending'}</div>
              <div className="ym-td">₹{o.gst_amount_inr.toLocaleString('en-IN')}</div>
              <div className="ym-td font-bold">₹{o.total_inr.toLocaleString('en-IN')}</div>
              <div>
                <span className={`ym-badge ${o.payment_status === 'captured' ? 'accepted' : 'inprogress'}`}>
                  {o.payment_status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Reports & Analytics
  const invValue = products.filter((p) => !p.is_archived).reduce((s, p) => s + p.stock_available * p.price_inr, 0);
  const procurementSpend = purchaseOrders.reduce((s, po) => s + po.total_cost_inr, 0);
  const engBudgetTotal = activeProjects.reduce((s, p) => s + p.budget_inr, 0);
  const exportCsv = () => {
    const rows = [
      ['Metric', 'Value'],
      ['Total Orders', String(orders.length)],
      ['Active Products', String(products.filter((p) => !p.is_archived).length)],
      ['Inventory Valuation INR', String(invValue)],
      ['Procurement Spend INR', String(procurementSpend)],
      ['Active Engineering Budget INR', String(engBudgetTotal)],
    ];
    const csv = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'z-electronics-report.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="ym-view-hdr">
        <div>
          <div className="ym-view-hdr-title">Executive Reports &amp; Profitability</div>
          <div className="ym-view-hdr-count">Cross-vertical E-Commerce, Procurement &amp; Engineering metrics</div>
        </div>
        <div className="ym-vhdr-right">
          <button type="button" onClick={exportCsv} className="ym-btn-sm primary">
            ↓ Export CSV Report
          </button>
        </div>
      </div>

      <div className="ym-stat-grid">
        <div className="ym-scard">
          <div className="ym-scard-lbl">Inventory Valuation</div>
          <div className="ym-scard-n" style={{ color: 'var(--accent)' }}>₹{invValue.toLocaleString('en-IN')}</div>
          <div className="ym-scard-sub">Current warehouse retail value</div>
        </div>
        <div className="ym-scard">
          <div className="ym-scard-lbl">Procurement Spend</div>
          <div className="ym-scard-n" style={{ color: 'var(--orange)' }}>₹{procurementSpend.toLocaleString('en-IN')}</div>
          <div className="ym-scard-sub">{purchaseOrders.length} purchase orders</div>
        </div>
        <div className="ym-scard">
          <div className="ym-scard-lbl">Engineering Pipeline</div>
          <div className="ym-scard-n" style={{ color: 'var(--purple)' }}>₹{engBudgetTotal.toLocaleString('en-IN')}</div>
          <div className="ym-scard-sub">{activeProjects.length} active engineering projects</div>
        </div>
        <div className="ym-scard">
          <div className="ym-scard-lbl">Order Fulfillment</div>
          <div className="ym-scard-n" style={{ color: 'var(--green)' }}>
            {orders.filter((o) => ['shipped', 'delivered', 'approved'].includes(o.status)).length}/{orders.length}
          </div>
          <div className="ym-scard-sub">Cleared or dispatched</div>
        </div>
      </div>
    </div>
  );
}
