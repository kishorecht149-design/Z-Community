'use client';

import React from 'react';
import Link from 'next/link';
import type { Order, Product, CoreTeamMember, AuditRecord } from '@/types/ecosystem';

interface AdminOverviewProps {
  totalRevenue: number;
  totalOrders: number;
  pendingOrders: number;
  completedOrders: number;
  products: Product[];
  orders: Order[];
  teamMembers: CoreTeamMember[];
  audits: AuditRecord[];
}

function Sparkline({
  values,
  color,
}: {
  values: number[];
  color: string;
}) {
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
    <svg
      viewBox="0 0 100 32"
      preserveAspectRatio="none"
      className="w-full h-8 overflow-visible"
      aria-hidden="true"
    >
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={pts}
      />
    </svg>
  );
}

export function AdminOverviewClient({
  totalRevenue,
  totalOrders,
  pendingOrders,
  completedOrders,
  products,
  orders,
  teamMembers,
  audits,
}: AdminOverviewProps) {
  const activeProducts = products.filter((p) => !p.is_archived);
  const lowStock = activeProducts.filter(
    (p) => p.stock_available <= p.reorder_level
  );
  const pendingAudits = audits.filter((a) => a.status === 'pending_review');

  // Row 1 KPI defs (exact YoungMinds style with trend pill)
  const kpiDefs = [
    {
      label: 'Verified Revenue',
      n: `₹${totalRevenue.toLocaleString('en-IN')}`,
      sub: 'Captured Razorpay & Lab orders',
      trend: 'Live',
      color: '#e8c547',
      href: '/admin/orders',
    },
    {
      label: 'Total Orders',
      n: String(totalOrders),
      sub: 'All hardware & project orders',
      trend: `${orders.length} total`,
      color: '#60a5fa',
      href: '/admin/orders',
    },
    {
      label: 'Active / Pending',
      n: String(pendingOrders),
      sub: 'In verification or assembly',
      trend: pendingOrders > 0 ? 'Action' : 'Clear',
      color: '#fb923c',
      href: '/admin/orders',
    },
    {
      label: 'Approved / Shipped',
      n: String(completedOrders),
      sub: 'Cleared by Core Team audit',
      trend: 'Verified',
      color: '#3ecf8e',
      href: '/admin/audits',
    },
  ];

  // Category stock breakdown
  const catMap = new Map<string, number>();
  activeProducts.forEach((p) => {
    catMap.set(
      p.category_name,
      (catMap.get(p.category_name) || 0) + p.stock_available
    );
  });
  const topCategories = [...catMap.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
  const maxCatStock = Math.max(...topCategories.map((c) => c[1]), 1);
  const catColors = ['#e8c547', '#60a5fa', '#3ecf8e', '#a78bfa', '#fb923c'];

  // Skills in team breakdown
  const skillMap = new Map<string, number>();
  teamMembers.forEach((m) => {
    (m.skills || []).forEach((sp: string) => {
      skillMap.set(sp, (skillMap.get(sp) || 0) + 1);
    });
  });
  const topSkills = [...skillMap.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
  const maxSkillCount = Math.max(...topSkills.map((s) => s[1]), 1);

  // Order status breakdown for donut + pipeline
  const statusBuckets = [
    {
      label: 'Pending / Review',
      count: orders.filter((o) =>
        ['pending', 'assigned', 'in_progress'].includes(o.status)
      ).length,
      color: '#fb923c',
    },
    {
      label: 'Approved',
      count: orders.filter((o) => o.status === 'approved').length,
      color: '#e8c547',
    },
    {
      label: 'Shipped',
      count: orders.filter((o) => o.status === 'shipped').length,
      color: '#60a5fa',
    },
    {
      label: 'Delivered',
      count: orders.filter((o) => o.status === 'delivered').length,
      color: '#3ecf8e',
    },
  ];
  const totalStatus = Math.max(
    statusBuckets.reduce((s, b) => s + b.count, 0),
    1
  );

  let accAngle = 0;
  const donutSegments = statusBuckets.map((b) => {
    const frac = b.count / totalStatus;
    const dash = frac * 251.2;
    const offset = -accAngle * 251.2;
    accAngle += frac;
    return { ...b, dash, offset };
  });

  // Activity lines
  const recent7 = orders.slice(0, 7).reverse();
  const revSeries =
    recent7.length >= 2
      ? recent7.map((o) => Math.max(o.total_inr / 1000, 1))
      : [4, 7, 5, 9, 8, 11, 13];
  const ordSeries =
    recent7.length >= 2
      ? recent7.map((_, idx) => idx + 2 + ((idx * 3) % 4))
      : [2, 4, 3, 5, 4, 6, 7];

  const maxRev = Math.max(...revSeries, 1);
  const maxOrd = Math.max(...ordSeries, 1);
  const revLinePts = revSeries
    .map((v, i) => {
      const x = 16 + (i / Math.max(revSeries.length - 1, 1)) * 368;
      const y = 148 - (v / maxRev) * 116;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
  const ordLinePts = ordSeries
    .map((v, i) => {
      const x = 16 + (i / Math.max(ordSeries.length - 1, 1)) * 368;
      const y = 148 - (v / maxOrd) * 116;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div>
      {/* ROW 1: 4 Primary KPI cards with YoungMinds trend pill */}
      <div className="ym-stat-grid">
        {kpiDefs.map((k) => (
          <Link key={k.label} href={k.href} className="ym-scard">
            <div className="flex items-start justify-between mb-2.5">
              <div className="ym-scard-lbl !mb-0">{k.label}</div>
              <span
                className="text-[11px] font-bold px-2 py-0.5 rounded-full"
                style={{
                  color: k.color,
                  background: `${k.color}22`,
                }}
              >
                {k.trend}
              </span>
            </div>
            <div className="ym-scard-n" style={{ color: k.color }}>
              {k.n}
            </div>
            <div className="ym-scard-sub">{k.sub}</div>
          </Link>
        ))}
      </div>

      {/* ROW 2: Big charts row (2fr 1fr) */}
      <div className="grid lg:grid-cols-3 gap-3 mb-3.5">
        <div className="lg:col-span-2 ym-ov-card">
          <div className="ym-ov-card-header" style={{ padding: '14px 18px' }}>
            <div>
              <span className="ym-ov-card-title">Activity Overview</span>
              <div className="text-[11px] text-[#5a5c60] mt-0.5">
                Revenue &amp; Orders over time
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[11px] text-[#888] flex items-center gap-1.5">
                <span className="w-2.5 h-[3px] bg-[#e8c547] rounded inline-block" />
                Revenue
              </span>
              <span className="text-[11px] text-[#888] flex items-center gap-1.5">
                <span className="w-2.5 h-[3px] bg-[#60a5fa] rounded inline-block" />
                Orders
              </span>
            </div>
          </div>
          <div className="p-4 h-[200px]">
            <svg
              viewBox="0 0 400 165"
              preserveAspectRatio="none"
              className="w-full h-full"
              aria-label="Activity Overview"
            >
              {[32, 68, 104, 140].map((y) => (
                <line
                  key={y}
                  x1="12"
                  y1={y}
                  x2="388"
                  y2={y}
                  stroke="rgba(255,255,255,0.06)"
                  strokeDasharray="3 3"
                />
              ))}
              <polyline
                fill="none"
                stroke="#60a5fa"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={ordLinePts}
              />
              <polyline
                fill="none"
                stroke="#e8c547"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={revLinePts}
              />
            </svg>
          </div>
        </div>

        <div className="ym-ov-card">
          <div className="ym-ov-card-header" style={{ padding: '14px 18px' }}>
            <span className="ym-ov-card-title">Order Status</span>
          </div>
          <div className="p-4 flex items-center justify-center gap-5 h-[200px]">
            <svg viewBox="0 0 100 100" className="w-28 h-28 shrink-0 -rotate-90">
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="12"
              />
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
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ background: b.color }}
                  />
                  <span className="text-[#888] truncate">{b.label}</span>
                  <span className="font-bold text-[#f0f0f0] ml-auto pl-2">
                    {b.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ROW 3: 4 mini-stat cards with sparklines */}
      <div className="ym-stat-grid">
        <Link href="/admin/products" className="ym-scard">
          <div className="ym-scard-lbl">Total 3D Products</div>
          <div className="ym-scard-n" style={{ color: 'var(--accent)' }}>
            {activeProducts.length}
          </div>
          <div className="ym-scard-sub">Verified 3D hardware SKUs</div>
          <div className="mt-2.5">
            <Sparkline
              values={[18, 22, 26, 30, 34, 38, activeProducts.length]}
              color="#e8c547"
            />
          </div>
        </Link>

        <Link href="/admin/inventory" className="ym-scard">
          <div className="ym-scard-lbl">Low Stock Alerts</div>
          <div className="ym-scard-n" style={{ color: 'var(--blue)' }}>
            {lowStock.length}
          </div>
          <div className="ym-scard-sub">At or below reorder level</div>
          <div className="mt-2.5">
            <Sparkline
              values={[5, 4, 6, 3, 4, 2, lowStock.length]}
              color="#60a5fa"
            />
          </div>
        </Link>

        <Link href="/admin/team" className="ym-scard">
          <div className="ym-scard-lbl">Team Size</div>
          <div className="ym-scard-n" style={{ color: 'var(--green)' }}>
            {teamMembers.length}
          </div>
          <div className="ym-scard-sub">Core hardware engineers</div>
          <div className="mt-2.5">
            <Sparkline
              values={[3, 4, 4, 5, 5, 6, teamMembers.length]}
              color="#3ecf8e"
            />
          </div>
        </Link>

        <Link href="/admin/audits" className="ym-scard">
          <div className="ym-scard-lbl">Pending Audits</div>
          <div className="ym-scard-n" style={{ color: 'var(--orange)' }}>
            {pendingAudits.length}
          </div>
          <div className="ym-scard-sub">Awaiting admin clearance</div>
          <div className="mt-2.5">
            <Sparkline
              values={[4, 3, 5, 2, 3, 1, pendingAudits.length]}
              color="#fb923c"
            />
          </div>
        </Link>
      </div>

      {/* ROW 4: Skills bar + Category bar + Order Pipeline */}
      <div className="grid lg:grid-cols-12 gap-3 mb-3.5">
        <div className="lg:col-span-3 ym-ov-card">
          <div className="ym-ov-card-header">
            <span className="ym-ov-card-title">Skills in Team</span>
          </div>
          <div className="p-4 space-y-3">
            {topSkills.map(([skill, cnt], i) => (
              <div key={skill}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#888] truncate pr-2">{skill}</span>
                  <span className="font-mono text-[#f0f0f0]">{cnt}</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.round((cnt / maxSkillCount) * 100)}%`,
                      background: catColors[i % catColors.length],
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 ym-ov-card">
          <div className="ym-ov-card-header">
            <span className="ym-ov-card-title">Top Categories Stock</span>
          </div>
          <div className="p-4 space-y-3">
            {topCategories.map(([cat, stock], i) => (
              <div key={cat}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#888] truncate pr-2">{cat}</span>
                  <span className="font-mono text-[#f0f0f0]">{stock}</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.round((stock / maxCatStock) * 100)}%`,
                      background: catColors[(i + 1) % catColors.length],
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 ym-ov-card">
          <div className="ym-ov-card-header">
            <span className="ym-ov-card-title">Order Pipeline</span>
            <Link href="/admin/orders" className="ym-ov-card-see">
              Details →
            </Link>
          </div>
          <div className="p-4 space-y-3">
            {statusBuckets.map((b) => (
              <div key={b.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#888]">{b.label}</span>
                  <span className="font-mono font-semibold text-[#f0f0f0]">
                    {b.count} ({Math.round((b.count / totalStatus) * 100)}%)
                  </span>
                </div>
                <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.max(
                        Math.round((b.count / totalStatus) * 100),
                        b.count > 0 ? 6 : 0
                      )}%`,
                      background: b.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ROW 5: Recent activity tables (exact .ov-sections 1fr 1fr) */}
      <div className="ym-ov-sections">
        <div className="ym-ov-card">
          <div className="ym-ov-card-header">
            <span className="ym-ov-card-title">Recent Orders</span>
            <Link href="/admin/orders" className="ym-ov-card-see">
              See all →
            </Link>
          </div>
          <div>
            {orders.slice(0, 5).map((o) => (
              <Link key={o.id} href="/admin/orders" className="ym-ov-row">
                <div>
                  <div className="ym-ov-row-name">
                    {o.order_number} · {o.customer_name}
                  </div>
                  <div className="ym-ov-row-sub">
                    {o.items.length} component(s) · ₹
                    {o.total_inr.toLocaleString('en-IN')}
                  </div>
                </div>
                <span className="ym-badge reviewing">{o.status}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="ym-ov-card">
          <div className="ym-ov-card-header">
            <span className="ym-ov-card-title">Core Team Leaderboard</span>
            <Link href="/admin/team" className="ym-ov-card-see">
              See all →
            </Link>
          </div>
          <div>
            {teamMembers.slice(0, 5).map((m) => (
              <Link key={m.id} href="/admin/team" className="ym-ov-row">
                <div className="flex items-center gap-2.5">
                  <img
                    src={m.avatar_url}
                    alt={m.full_name}
                    className="w-7 h-7 rounded-full object-cover"
                  />
                  <div>
                    <div className="ym-ov-row-name">{m.full_name}</div>
                    <div className="ym-ov-row-sub">
                      {m.role_title} · {m.completed_orders_count} completed
                    </div>
                  </div>
                </div>
                <span className="ym-badge accepted">
                  {m.performance.weighted_total}%
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
