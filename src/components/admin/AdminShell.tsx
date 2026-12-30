'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  Boxes,
  ShoppingCart,
  Users,
  CheckSquare,
  Bot,
  ScrollText,
  LogOut,
  Menu,
  RefreshCw,
  ExternalLink,
} from 'lucide-react';
import '@/app/admin/admin-ym.css';

interface SidebarCounts {
  pendingOrders: number;
  totalProducts: number;
  lowStock: number;
  teamCount: number;
  pendingAudits: number;
}

const ROUTE_TITLES: Record<string, string> = {
  '/admin': 'Overview',
  '/admin/orders': 'Revenue & Orders',
  '/admin/products': 'Products & 3D Catalogue',
  '/admin/inventory': 'Inventory & CSV',
  '/admin/team': 'Board of Engineers',
  '/admin/audits': 'Audit Approvals',
  '/admin/intelligence': 'Z-Intelligence & Health',
  '/admin/logs': 'Immutable Logs',
};

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [apiOk, setApiOk] = useState<boolean | null>(null);
  const [counts, setCounts] = useState<SidebarCounts>({
    pendingOrders: 0,
    totalProducts: 0,
    lowStock: 0,
    teamCount: 0,
    pendingAudits: 0,
  });

  const loadMeta = async () => {
    try {
      const [hRes, oRes, pRes, tRes, aRes] = await Promise.all([
        fetch('/api/health').catch(() => null),
        fetch('/api/orders').catch(() => null),
        fetch('/api/products').catch(() => null),
        fetch('/api/team').catch(() => null),
        fetch('/api/audits').catch(() => null),
      ]);
      setApiOk(Boolean(hRes && hRes.ok));

      const orders = oRes && oRes.ok ? await oRes.json() : [];
      const products = pRes && pRes.ok ? await pRes.json() : [];
      const team = tRes && tRes.ok ? await tRes.json() : [];
      const audits = aRes && aRes.ok ? await aRes.json() : [];

      const oList = Array.isArray(orders) ? orders : orders.orders || [];
      const pList = Array.isArray(products) ? products : products.products || [];
      const tList = Array.isArray(team) ? team : team.members || [];
      const aList = Array.isArray(audits) ? audits : audits.audits || [];

      setCounts({
        pendingOrders: oList.filter(
          (o: { status?: string }) =>
            !['delivered', 'cancelled', 'refunded'].includes(o.status || '')
        ).length,
        totalProducts: pList.filter(
          (p: { is_archived?: boolean }) => !p.is_archived
        ).length,
        lowStock: pList.filter(
          (p: {
            is_archived?: boolean;
            stock_available?: number;
            reorder_level?: number;
          }) =>
            !p.is_archived &&
            (p.stock_available ?? 0) <= (p.reorder_level ?? 0)
        ).length,
        teamCount: tList.length,
        pendingAudits: aList.filter(
          (a: { status?: string }) => a.status === 'pending_review'
        ).length,
      });
    } catch {
      setApiOk(false);
    }
  };

  useEffect(() => {
    loadMeta();
  }, [pathname]);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  const generalNav = [
    {
      href: '/admin',
      label: 'Overview',
      icon: LayoutDashboard,
      count: undefined,
      alert: false,
    },
    {
      href: '/admin/orders',
      label: 'Revenue & Orders',
      icon: ShoppingCart,
      count: counts.pendingOrders,
      alert: counts.pendingOrders > 0,
    },
    {
      href: '/admin/products',
      label: 'Products & 3D',
      icon: Package,
      count: counts.totalProducts,
      alert: false,
    },
    {
      href: '/admin/inventory',
      label: 'Inventory & CSV',
      icon: Boxes,
      count: counts.lowStock,
      alert: counts.lowStock > 0,
    },
  ];

  const opsNav = [
    {
      href: '/admin/team',
      label: 'Core Team',
      icon: Users,
      count: counts.teamCount,
      alert: false,
    },
    {
      href: '/admin/audits',
      label: 'Audit Approvals',
      icon: CheckSquare,
      count: counts.pendingAudits,
      alert: counts.pendingAudits > 0,
    },
    {
      href: '/admin/intelligence',
      label: 'Z-Intelligence',
      icon: Bot,
      count: undefined,
      alert: false,
    },
    {
      href: '/admin/logs',
      label: 'Immutable Logs',
      icon: ScrollText,
      count: undefined,
      alert: false,
    },
  ];

  const pageTitle = ROUTE_TITLES[pathname] || 'Admin Command';

  return (
    <div className="ym-admin">
      <div
        className={`ym-sb-overlay ${sidebarOpen ? 'open' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      <aside className={`ym-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="ym-sb-header">
          <div className="ym-sb-dot">Z</div>
          <div>
            <div className="ym-sb-brand">Z-Electronics</div>
            <div className="ym-sb-tag">Admin Panel</div>
          </div>
        </div>

        <nav className="ym-sb-nav" aria-label="Admin Navigation">
          <div className="ym-sb-sec">General</div>
          {generalNav.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`ym-sb-item ${active ? 'active' : ''}`}
              >
                <span className="ym-sb-il">
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="ym-sb-label">{item.label}</span>
                </span>
                {item.count !== undefined && (
                  <span className={`ym-sb-count ${item.alert ? 'alert' : ''}`}>
                    {item.count}
                  </span>
                )}
              </Link>
            );
          })}

          <div className="ym-sb-sec">Operations</div>
          {opsNav.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`ym-sb-item ${active ? 'active' : ''}`}
              >
                <span className="ym-sb-il">
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="ym-sb-label">{item.label}</span>
                </span>
                {item.count !== undefined && (
                  <span className={`ym-sb-count ${item.alert ? 'alert' : ''}`}>
                    {item.count}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="ym-sb-footer">
          <button type="button" onClick={handleLogout} className="ym-sb-out">
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      <div className="ym-main">
        <header className="ym-topbar">
          <div className="ym-tb-left">
            <button
              type="button"
              className="ym-tb-ham"
              aria-label="Toggle sidebar"
              onClick={() => setSidebarOpen((v) => !v)}
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="ym-tb-title">{pageTitle}</div>
          </div>

          <div className="ym-tb-r">
            <span
              className={`ym-api-dot ${apiOk ? 'ok' : ''}`}
              title={apiOk ? 'API Healthy' : 'Checking API'}
            />
            <Link href="/" className="ym-tb-btn hide-sm">
              <span>Public Website</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
            <Link href="/components" className="ym-tb-btn hide-sm">
              <span>3D Store</span>
            </Link>
            <Link href="/team" className="ym-tb-btn hide-sm">
              <span>Team Portal</span>
            </Link>
            <div className="ym-tb-user">
              <span>Sujith</span>
            </div>
            <button
              type="button"
              onClick={() => {
                loadMeta();
                router.refresh();
              }}
              className="ym-tb-btn"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Refresh</span>
            </button>
          </div>
        </header>

        <main className="ym-content">{children}</main>
      </div>
    </div>
  );
}
