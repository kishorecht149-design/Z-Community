import React from 'react';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { getServerSession, isAdminRole } from '@/lib/auth/session';
import { readDb } from '@/lib/data/ecosystem-store';
import { AdminShell } from '@/components/admin/AdminShell';

export const dynamic = 'force-dynamic';

export default async function AdminOverviewPage() {
  const session = await getServerSession();
  if (!session || !isAdminRole(session.role)) {
    redirect('/admin/login');
  }

  const db = readDb();
  const totalRevenue = db.orders
    .filter((o) => o.payment_status === 'captured')
    .reduce((sum, o) => sum + o.total_inr, 0);
  const pendingOrders = db.orders.filter(
    (o) => !['delivered', 'cancelled', 'refunded'].includes(o.status)
  ).length;
  const completedOrders = db.orders.filter((o) =>
    ['approved', 'shipped', 'delivered'].includes(o.status)
  ).length;
  const lowStockProducts = db.products.filter(
    (p) => !p.is_archived && p.stock_available <= p.reorder_level
  );
  const bestsellers = db.products.filter((p) => !p.is_archived && p.is_bestseller);

  return (
    <AdminShell>
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#A86C3B]">
              Z-Electronics Executive Telemetry
            </p>
            <h1 className="font-[family-name:var(--font-kalnia)] text-3xl sm:text-4xl font-light mt-1">
              Admin Command Centre
            </h1>
          </div>
          <Link href="/admin/orders" className="z-btn-primary">
            <span>Manage Orders & AI</span>
            <span className="z-btn-dot" />
          </Link>
        </div>

        {/* Revenue & Order KPIs */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-[10px] bg-[#192A3D] border border-[#F3EDE0]/15 p-5">
            <p className="text-[11px] uppercase tracking-[0.1em] text-[#9FB0C2]">Verified Revenue</p>
            <p className="font-[family-name:var(--font-kalnia)] text-3xl text-[#00A6C7] mt-2">
              ₹{totalRevenue.toLocaleString('en-IN')}
            </p>
          </div>
          <div className="rounded-[10px] bg-[#192A3D] border border-[#F3EDE0]/15 p-5">
            <p className="text-[11px] uppercase tracking-[0.1em] text-[#9FB0C2]">Total Orders</p>
            <p className="font-[family-name:var(--font-kalnia)] text-3xl mt-2">{db.orders.length}</p>
          </div>
          <div className="rounded-[10px] bg-[#192A3D] border border-[#F3EDE0]/15 p-5">
            <p className="text-[11px] uppercase tracking-[0.1em] text-[#9FB0C2]">Active / Pending</p>
            <p className="font-[family-name:var(--font-kalnia)] text-3xl text-[#A86C3B] mt-2">
              {pendingOrders}
            </p>
          </div>
          <div className="rounded-[10px] bg-[#192A3D] border border-[#F3EDE0]/15 p-5">
            <p className="text-[11px] uppercase tracking-[0.1em] text-[#9FB0C2]">Approved / Shipped</p>
            <p className="font-[family-name:var(--font-kalnia)] text-3xl mt-2">{completedOrders}</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Core Team Performance Leaderboard */}
          <div className="lg:col-span-7 rounded-[12px] bg-[#192A3D] border border-[#F3EDE0]/15 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-[family-name:var(--font-kalnia)] text-2xl">
                Core Team Performance
              </h2>
              <Link href="/admin/team" className="text-xs text-[#00A6C7] hover:underline">
                Manage Core Team →
              </Link>
            </div>
            <div className="space-y-3">
              {db.team_members.map((m) => (
                <div
                  key={m.id}
                  className="rounded bg-[#101D2B] p-3.5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={m.avatar_url}
                      alt={m.full_name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-sm font-medium">{m.full_name}</p>
                      <p className="text-xs text-[#9FB0C2]">
                        {m.role_title} · {m.completed_orders_count} completed
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-[#00A6C7]">
                      {m.performance.weighted_total}%
                    </p>
                    <p className="text-[11px] text-[#9FB0C2]">Weighted Score</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Low Stock Alerts & Best Sellers */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-[12px] bg-[#192A3D] border border-[#A86C3B]/45 p-6">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-[family-name:var(--font-kalnia)] text-xl text-[#A86C3B]">
                  Low-Stock Alerts ({lowStockProducts.length})
                </h2>
                <Link href="/admin/inventory" className="text-xs text-[#00A6C7] hover:underline">
                  Restock →
                </Link>
              </div>
              <div className="space-y-2 text-xs">
                {lowStockProducts.map((p) => (
                  <div key={p.id} className="rounded bg-[#101D2B] p-3 flex justify-between">
                    <span>{p.name}</span>
                    <strong className="text-[#A86C3B]">{p.stock_available} left</strong>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[12px] bg-[#192A3D] border border-[#F3EDE0]/15 p-6">
              <h2 className="font-[family-name:var(--font-kalnia)] text-xl mb-3">
                Best-Selling SKUs
              </h2>
              <div className="space-y-2 text-xs">
                {bestsellers.map((p) => (
                  <div key={p.id} className="rounded bg-[#101D2B] p-3 flex justify-between">
                    <span>{p.sku}</span>
                    <span className="text-[#00A6C7]">₹{p.price_inr.toLocaleString('en-IN')}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
