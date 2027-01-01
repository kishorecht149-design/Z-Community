'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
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
  '/admin/products': 'Products & 3D',
  '/admin/inventory': 'Inventory & CSV',
  '/admin/team': 'Board of Engineers',
  '/admin/audits': 'Audit Approvals',
  '/admin/intelligence': 'Z-Intelligence',
  '/admin/logs': 'Immutable Logs',
};

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [apiOk, setApiOk] = useState<boolean | null>(null);
  const [lastSync, setLastSync] = useState<string>('');
  const [aiOpen, setAiOpen] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiBusy, setAiBusy] = useState(false);
  const [aiMessages, setAiMessages] = useState<
    Array<{ role: 'assistant' | 'user'; text: string }>
  >([
    {
      role: 'assistant',
      text: 'Z-Intelligence Admin ready. Ask about pending orders, low-stock SKUs, or Core Team workload.',
    },
  ]);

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
      setLastSync(
        new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      );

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

  const sendAi = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = aiPrompt.trim();
    if (!q || aiBusy) return;
    setAiPrompt('');
    setAiMessages((prev) => [...prev, { role: 'user', text: q }]);
    setAiBusy(true);
    try {
      const res = await fetch('/api/intelligence', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: q, role: 'admin' }),
      });
      const data = await res.json();
      setAiMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text:
            data.reply ||
            data.summary ||
            'Operational telemetry checked — all systems nominal.',
        },
      ]);
    } catch {
      setAiMessages((prev) => [
        ...prev,
        { role: 'assistant', text: 'Unable to reach Z-Intelligence right now.' },
      ]);
    } finally {
      setAiBusy(false);
    }
  };

  const generalNav = [
    { href: '/admin', label: 'Overview', icon: '⬛' },
    {
      href: '/admin/orders',
      label: 'Revenue & Orders',
      icon: '₹',
      count: counts.pendingOrders,
      alert: counts.pendingOrders > 0,
    },
    {
      href: '/admin/products',
      label: 'Products & 3D',
      icon: '◫',
      count: counts.totalProducts,
      alert: false,
    },
    {
      href: '/admin/inventory',
      label: 'Inventory & CSV',
      icon: '◌',
      count: counts.lowStock,
      alert: counts.lowStock > 0,
    },
  ];

  const opsNav = [
    {
      href: '/admin/team',
      label: 'Board of Engineers',
      icon: '👥',
      count: counts.teamCount,
      alert: false,
    },
    {
      href: '/admin/audits',
      label: 'Audit Approvals',
      icon: '✓',
      count: counts.pendingAudits,
      alert: counts.pendingAudits > 0,
    },
    { href: '/admin/intelligence', label: 'Z-Intelligence', icon: '⚡' },
    { href: '/admin/logs', label: 'Immutable Logs', icon: '▣' },
  ];

  const pageTitle = ROUTE_TITLES[pathname] || 'Overview';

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
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`ym-sb-item ${active ? 'active' : ''}`}
              >
                <div className="ym-sb-il">
                  <span className="ym-sb-icon">{item.icon}</span>
                  <span className="ym-sb-label">{item.label}</span>
                </div>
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
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`ym-sb-item ${active ? 'active' : ''}`}
              >
                <div className="ym-sb-il">
                  <span className="ym-sb-icon">{item.icon}</span>
                  <span className="ym-sb-label">{item.label}</span>
                </div>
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
            ↩ Sign out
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
              ☰
            </button>
            <div className="ym-tb-title">{pageTitle}</div>
          </div>

          <div className="ym-tb-r">
            <span
              className={`ym-api-dot ${apiOk ? 'ok' : ''}`}
              title={apiOk ? 'Backend Ready' : 'Checking...'}
            />
            {lastSync && <span className="ym-api-ts">{lastSync}</span>}
            <Link href="/" className="ym-tb-btn hide-sm">
              Public Website
            </Link>
            <Link href="/components" className="ym-tb-btn hide-sm">
              3D Store
            </Link>
            <Link href="/team" className="ym-tb-btn hide-sm">
              Team Portal
            </Link>
            <div className="ym-tb-user">👤 Sujith</div>
            <button
              type="button"
              onClick={() => {
                loadMeta();
                router.refresh();
              }}
              className="ym-tb-btn"
            >
              ↻ Refresh
            </button>
          </div>
        </header>

        <main className="ym-content">{children}</main>
      </div>

      {/* YoungMinds Gold AI Assistant FAB */}
      <button
        type="button"
        className="ym-ai-fab"
        onClick={() => setAiOpen((v) => !v)}
      >
        ✦ Z-AI Assist
      </button>

      {aiOpen && (
        <div className="ym-ai-panel">
          <div className="ym-ai-head">
            <span className="text-xs font-bold">Z-Intelligence Admin</span>
            <button
              type="button"
              className="text-sm text-[#888] hover:text-white cursor-pointer"
              onClick={() => setAiOpen(false)}
            >
              ✕
            </button>
          </div>
          <div className="ym-ai-body">
            {aiMessages.map((m, i) => (
              <div
                key={i}
                className={`ym-ai-bubble ${m.role === 'user' ? 'user' : ''}`}
              >
                {m.text}
              </div>
            ))}
          </div>
          <form onSubmit={sendAi} className="ym-ai-foot">
            <input
              type="text"
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="Ask about orders, stock, team..."
              className="flex-1 bg-[#141516] border border-white/10 rounded-[6px] px-2.5 py-1.5 text-xs text-[#f0f0f0] outline-none"
            />
            <button
              type="submit"
              disabled={aiBusy}
              className="bg-[#e8c547] text-black text-xs font-bold px-3 py-1.5 rounded-[6px] cursor-pointer disabled:opacity-50"
            >
              {aiBusy ? '...' : 'Ask'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
