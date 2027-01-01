'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import type {
  ActiveEngineeringProject,
  AuditRecord,
  ComponentAllocation,
  CoreTeamMember,
  EngineeringQuotation,
  Order,
  Product,
  ProjectRequest,
} from '@/types/ecosystem';

interface AdminOverviewProps {
  products: Product[];
  orders: Order[];
  teamMembers: CoreTeamMember[];
  audits: AuditRecord[];
  projectRequests: ProjectRequest[];
  activeProjects: ActiveEngineeringProject[];
  quotations: EngineeringQuotation[];
  allocations: ComponentAllocation[];
}

type DateRangeKey = 'today' | '7d' | '30d' | '90d' | 'year' | 'all';

function Sparkline({ values, color }: { values: number[]; color: string }) {
  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const range = max - min || 1;
  const pts = values
    .map((v, i) => {
      const x = (i / Math.max(values.length - 1, 1)) * 100;
      const y = 28 - ((v - min) / range) * 24;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg viewBox="0 0 100 32" preserveAspectRatio="none" className="w-full h-8 overflow-visible" aria-hidden="true">
      <polyline fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" points={pts} />
    </svg>
  );
}

export function AdminOverviewClient({
  products,
  orders,
  teamMembers,
  audits,
  projectRequests,
  activeProjects,
  quotations,
  allocations,
}: AdminOverviewProps) {
  const [range, setRange] = useState<DateRangeKey>('all');

  const cutoffMs = useMemo(() => {
    const now = Date.now();
    switch (range) {
      case 'today': return now - 86400000;
      case '7d': return now - 7 * 86400000;
      case '30d': return now - 30 * 86400000;
      case '90d': return now - 90 * 86400000;
      case 'year': return now - 365 * 86400000;
      default: return 0;
    }
  }, [range]);

  const filteredOrders = useMemo(() => {
    if (!cutoffMs) return orders;
    const hit = orders.filter((o) => new Date(o.created_at).getTime() >= cutoffMs);
    return hit.length > 0 ? hit : orders;
  }, [orders, cutoffMs]);

  const ecomRevenue = filteredOrders
    .filter((o) => o.payment_status === 'captured')
    .reduce((sum, o) => sum + o.total_inr, 0);
  const engRevenue = quotations
    .filter((q) => q.status === 'approved')
    .reduce((sum, q) => sum + q.paid_inr, 0);
  const totalRevenue = ecomRevenue + engRevenue;

  const activeProducts = products.filter((p) => !p.is_archived);
  const lowStock = activeProducts.filter((p) => p.stock_available <= p.reorder_level);
  const outOfStock = activeProducts.filter((p) => p.stock_available <= 0);
  const inventoryValuation = activeProducts.reduce(
    (sum, p) => sum + p.stock_available * p.price_inr,
    0
  );
  const pendingOrders = filteredOrders.filter(
    (o) => !['delivered', 'cancelled', 'refunded'].includes(o.status)
  ).length;
  const pendingAllocs = allocations.filter((a) => a.status === 'requested').length;

  const kpiDefs = [
    {
      label: 'Collected Revenue',
      n: `₹${totalRevenue.toLocaleString('en-IN')}`,
      sub: `E-Com ₹${ecomRevenue.toLocaleString('en-IN')} · Eng ₹${engRevenue.toLocaleString('en-IN')}`,
      trend: 'Dual Vertical',
      color: 'var(--accent)',
      href: '/admin/payments',
    },
    {
      label: 'E-Commerce Orders',
      n: String(filteredOrders.length),
      sub: `${pendingOrders} active / pending fulfillment`,
      trend: `${filteredOrders.filter((o) => o.status === 'delivered').length} delivered`,
      color: 'var(--blue)',
      href: '/admin/orders',
    },
    {
      label: 'Engineering Projects',
      n: String(activeProjects.length),
      sub: `${projectRequests.length} requests · ${pendingAllocs} BOM pending`,
      trend: 'Live Lab',
      color: 'var(--purple)',
      href: '/admin/projects',
    },
    {
      label: 'Inventory Valuation',
      n: `₹${inventoryValuation.toLocaleString('en-IN')}`,
      sub: `${activeProducts.length} SKUs · ${lowStock.length} low (${outOfStock.length} out)`,
      trend: lowStock.length > 0 ? `${lowStock.length} alerts` : 'Healthy',
      color: 'var(--green)',
      href: '/admin/inventory',
    },
  ];

  // Category stock breakdown
  const catMap = new Map<string, number>();
  activeProducts.forEach((p) => {
    catMap.set(p.category_name, (catMap.get(p.category_name) || 0) + p.stock_available);
  });
  const topCategories = [...catMap.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
  const maxCatStock = Math.max(...topCategories.map((c) => c[1]), 1);
  const catColors = ['var(--accent)', 'var(--blue)', 'var(--green)', 'var(--purple)', 'var(--orange)'];

  // Skills breakdown
  const skillMap = new Map<string, number>();
  teamMembers.forEach((m) => {
    (m.skills || []).forEach((sp: string) => {
      skillMap.set(sp, (skillMap.get(sp) || 0) + 1);
    });
  });
  const topSkills = [...skillMap.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
  const maxSkillCount = Math.max(...topSkills.map((s) => s[1]), 1);

  // Order status donut
  const statusBuckets = [
    { label: 'Pending / Review', count: filteredOrders.filter((o) => ['pending', 'assigned', 'in_progress'].includes(o.status)).length, color: 'var(--orange)' },
    { label: 'Approved', count: filteredOrders.filter((o) => o.status === 'approved').length, color: 'var(--accent)' },
    { label: 'Shipped', count: filteredOrders.filter((o) => o.status === 'shipped').length, color: 'var(--blue)' },
    { label: 'Delivered', count: filteredOrders.filter((o) => o.status === 'delivered').length, color: 'var(--green)' },
  ];
  const totalStatus = Math.max(statusBuckets.reduce((s, b) => s + b.count, 0), 1);

  let accAngle = 0;
  const donutSegments = statusBuckets.map((b) => {
    const frac = b.count / totalStatus;
    const dash = frac * 251.2;
    const offset = -accAngle * 251.2;
    accAngle += frac;
    return { ...b, dash, offset };
  });

  const revSeries = [14, 22, 19, 31, 28, 42, Math.max(Math.round(totalRevenue / 1000), 25)];
  const engSeries = [2, 3, 2, 4, 5, 4, Math.max(activeProjects.length + projectRequests.length, 3)];
  const maxRev = Math.max(...revSeries, 1);
  const maxEng = Math.max(...engSeries, 1);
  const revLinePts = revSeries
    .map((v, i) => `${(16 + (i / 6) * 368).toFixed(1)},${(148 - (v / maxRev) * 116).toFixed(1)}`)
    .join(' ');
  const engLinePts = engSeries
    .map((v, i) => `${(16 + (i / 6) * 368).toFixed(1)},${(148 - (v / maxEng) * 116).toFixed(1)}`)
    .join(' ');

  return (
    <div>
      {/* Date Filter Bar */}
      <div className="ym-view-hdr">
        <div>
          <div className="ym-view-hdr-title">Executive Business Intelligence</div>
          <div className="ym-view-hdr-count">E-Commerce Storefront + Engineering Services</div>
        </div>
        <div className="ym-vhdr-right">
          {([
            ['today', 'Today'],
            ['7d', '7 Days'],
            ['30d', '30 Days'],
            ['90d', '90 Days'],
            ['year', 'This Year'],
            ['all', 'All Time'],
          ] as Array<[DateRangeKey, string]>).map(([key, lbl]) => (
            <button
              key={key}
              type="button"
              onClick={() => setRange(key)}
              className={`ym-btn-sm ${range === key ? 'active' : ''}`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      {/* ROW 1: 4 Primary KPI cards */}
      <div className="ym-stat-grid">
        {kpiDefs.map((k) => (
          <Link key={k.label} href={k.href} className="ym-scard">
            <div className="flex items-start justify-between mb-2.5">
              <div className="ym-scard-lbl !mb-0">{k.label}</div>
              <span
                className="text-[11px] font-bold px-2 py-0.5 rounded-full"
                style={{ color: k.color, background: 'rgba(128,128,128,0.12)' }}
              >
                {k.trend}
              </span>
            </div>
            <div className="ym-scard-n" style={{ color: k.color }}>{k.n}</div>
            <div className="ym-scard-sub">{k.sub}</div>
          </Link>
        ))}
      </div>

      {/* ROW 2: Activity Overview (2fr) + Order Status Donut (1fr) */}
      <div className="grid lg:grid-cols-3 gap-3 mb-3.5">
        <div className="lg:col-span-2 ym-ov-card">
          <div className="ym-ov-card-header" style={{ padding: '14px 18px' }}>
            <div>
              <span className="ym-ov-card-title">Dual-Vertical Activity</span>
              <div className="text-[11px] text-[var(--muted3)] mt-0.5">E-Commerce Revenue vs Engineering Pipeline</div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[11px] text-[var(--muted3)] flex items-center gap-1.5">
                <span className="w-2.5 h-[3px] bg-[var(--accent)] rounded inline-block" />
                E-Commerce
              </span>
              <span className="text-[11px] text-[var(--muted3)] flex items-center gap-1.5">
                <span className="w-2.5 h-[3px] bg-[var(--blue)] rounded inline-block" />
                Engineering
              </span>
            </div>
          </div>
          <div className="p-4 h-[200px]">
            <svg viewBox="0 0 400 165" preserveAspectRatio="none" className="w-full h-full">
              {[32, 68, 104, 140].map((y) => (
                <line key={y} x1="12" y1={y} x2="388" y2={y} stroke="var(--border)" strokeDasharray="3 3" />
              ))}
              <polyline fill="none" stroke="var(--blue)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" points={engLinePts} />
              <polyline fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" points={revLinePts} />
            </svg>
          </div>
        </div>

        <div className="ym-ov-card">
          <div className="ym-ov-card-header" style={{ padding: '14px 18px' }}>
            <span className="ym-ov-card-title">Order Status</span>
            <Link href="/admin/orders" className="ym-ov-card-see">Manage →</Link>
          </div>
          <div className="p-4 flex items-center justify-center gap-5 h-[200px]">
            <svg viewBox="0 0 100 100" className="w-28 h-28 shrink-0 -rotate-90">
              <circle cx="50" cy="50" r="40" fill="none" stroke="var(--border)" strokeWidth="12" />
              {donutSegments.map((seg) =>
                seg.count > 0 ? (
                  <circle
                    key={seg.label}
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke={seg.color}
                    strokeWidth="12"
                    strokeDasharray={`${seg.dash} 251.2`}
                    strokeDashoffset={seg.offset}
                  />
                ) : null
              )}
            </svg>
            <div className="space-y-2 text-xs">
              {statusBuckets.map((b) => (
                <div key={b.label} className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: b.color }} />
                  <span className="text-[var(--muted3)] truncate">{b.label}</span>
                  <span className="font-bold ml-auto pl-2">{b.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ROW 3: 4 mini-stat sparkline cards */}
      <div className="ym-stat-grid">
        <Link href="/admin/products" className="ym-scard">
          <div className="ym-scard-lbl">Active 3D Products</div>
          <div className="ym-scard-n" style={{ color: 'var(--accent)' }}>{activeProducts.length}</div>
          <div className="ym-scard-sub">Verified 3D hardware SKUs</div>
          <div className="mt-2.5"><Sparkline values={[18, 22, 26, 30, 34, 38, activeProducts.length]} color="var(--accent)" /></div>
        </Link>
        <Link href="/admin/project-requests" className="ym-scard">
          <div className="ym-scard-lbl">Project Requests</div>
          <div className="ym-scard-n" style={{ color: 'var(--blue)' }}>{projectRequests.length}</div>
          <div className="ym-scard-sub">Custom engineering intake</div>
          <div className="mt-2.5"><Sparkline values={[2, 3, 2, 4, 3, 5, projectRequests.length]} color="var(--blue)" /></div>
        </Link>
        <Link href="/admin/team" className="ym-scard">
          <div className="ym-scard-lbl">Engineering Community</div>
          <div className="ym-scard-n" style={{ color: 'var(--green)' }}>{teamMembers.length}</div>
          <div className="ym-scard-sub">Internal &amp; community engineers</div>
          <div className="mt-2.5"><Sparkline values={[3, 4, 4, 5, 5, 6, teamMembers.length]} color="var(--green)" /></div>
        </Link>
        <Link href="/admin/audits" className="ym-scard">
          <div className="ym-scard-lbl">Pending Audits</div>
          <div className="ym-scard-n" style={{ color: 'var(--orange)' }}>{audits.filter((a) => a.status === 'pending_review').length}</div>
          <div className="ym-scard-sub">Quality verification queue</div>
          <div className="mt-2.5"><Sparkline values={[4, 3, 5, 2, 3, 1, audits.length]} color="var(--orange)" /></div>
        </Link>
      </div>

      {/* ROW 4: Skills + Category Stock + Pipeline */}
      <div className="grid lg:grid-cols-12 gap-3 mb-3.5">
        <div className="lg:col-span-3 ym-ov-card">
          <div className="ym-ov-card-header"><span className="ym-ov-card-title">Engineering Skills</span></div>
          <div className="p-4 space-y-3">
            {topSkills.map(([skill, cnt], i) => (
              <div key={skill}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[var(--muted3)] truncate pr-2">{skill}</span>
                  <span className="font-mono">{cnt}</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${Math.round((cnt / maxSkillCount) * 100)}%`, background: catColors[i % catColors.length] }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 ym-ov-card">
          <div className="ym-ov-card-header"><span className="ym-ov-card-title">Inventory by Category</span></div>
          <div className="p-4 space-y-3">
            {topCategories.map(([cat, stock], i) => (
              <div key={cat}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[var(--muted3)] truncate pr-2">{cat}</span>
                  <span className="font-mono">{stock}</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${Math.round((stock / maxCatStock) * 100)}%`, background: catColors[(i + 1) % catColors.length] }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 ym-ov-card">
          <div className="ym-ov-card-header">
            <span className="ym-ov-card-title">Active Engineering Projects</span>
            <Link href="/admin/projects" className="ym-ov-card-see">Details →</Link>
          </div>
          <div>
            {activeProjects.slice(0, 4).map((p) => (
              <Link key={p.id} href="/admin/projects" className="ym-ov-row">
                <div>
                  <div className="ym-ov-row-name">{p.project_code} · {p.title}</div>
                  <div className="ym-ov-row-sub">{p.customer_name} · {p.progress_percent}% complete</div>
                </div>
                <span className="ym-badge inprogress">{p.status}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* ROW 5: Recent Orders + Recent Project Requests */}
      <div className="ym-ov-sections">
        <div className="ym-ov-card">
          <div className="ym-ov-card-header">
            <span className="ym-ov-card-title">Recent E-Commerce Orders</span>
            <Link href="/admin/orders" className="ym-ov-card-see">See all →</Link>
          </div>
          <div>
            {filteredOrders.slice(0, 5).map((o) => (
              <Link key={o.id} href="/admin/orders" className="ym-ov-row">
                <div>
                  <div className="ym-ov-row-name">{o.order_number} · {o.customer_name}</div>
                  <div className="ym-ov-row-sub">{o.items.length} item(s) · ₹{o.total_inr.toLocaleString('en-IN')}</div>
                </div>
                <span className="ym-badge reviewing">{o.status}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="ym-ov-card">
          <div className="ym-ov-card-header">
            <span className="ym-ov-card-title">Recent Project Requests</span>
            <Link href="/admin/project-requests" className="ym-ov-card-see">See all →</Link>
          </div>
          <div>
            {projectRequests.slice(0, 5).map((r) => (
              <Link key={r.id} href="/admin/project-requests" className="ym-ov-row">
                <div>
                  <div className="ym-ov-row-name">{r.request_code} · {r.title}</div>
                  <div className="ym-ov-row-sub">{r.contact_name} · Budget ₹{r.budget_inr.toLocaleString('en-IN')}</div>
                </div>
                <span className="ym-badge new">{r.status}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
