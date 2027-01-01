'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import '@/app/admin/admin-ym.css';

interface SidebarCounts {
  pendingOrders: number;
  totalProducts: number;
  lowStock: number;
  projectRequests: number;
  activeProjects: number;
  pendingApps: number;
  allocationsPending: number;
  openTickets: number;
  pendingPOs: number;
  teamCount: number;
}

const ROUTE_TITLES: Record<string, string> = {
  '/admin': 'Overview',
  '/admin/reports': 'Reports & Analytics',
  '/admin/products': 'Products',
  '/admin/categories': 'Categories & Brands',
  '/admin/inventory': 'Inventory Management',
  '/admin/orders': 'Orders',
  '/admin/customers': 'Customers',
  '/admin/payments': 'Payments & Revenue',
  '/admin/project-requests': 'Project Requests',
  '/admin/projects': 'Projects',
  '/admin/applications': 'Engineer Applications',
  '/admin/team': 'Engineering Community',
  '/admin/assignments': 'Project Assignment',
  '/admin/tasks': 'Tasks & Milestones',
  '/admin/workspace': 'Engineering Workspace',
  '/admin/quotations': 'Quotations & Billing',
  '/admin/allocations': 'Component Allocation',
  '/admin/suppliers': 'Suppliers',
  '/admin/purchase-orders': 'Purchase Orders',
  '/admin/support': 'Support & Enquiries',
  '/admin/promotions': 'Promotions',
  '/admin/communications': 'Communications',
  '/admin/permissions': 'Team & Permissions',
  '/admin/website': 'Website Management',
  '/admin/settings': 'Settings',
  '/admin/audits': 'Audit Approvals',
  '/admin/intelligence': 'Z-Intelligence',
  '/admin/logs': 'Immutable Logs',
};

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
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
      text: 'Z-Intelligence Admin ready. Ask about E-Commerce orders, low-stock SKUs, Engineering project requests, or component allocations.',
    },
  ]);

  const [counts, setCounts] = useState<SidebarCounts>({
    pendingOrders: 0,
    totalProducts: 0,
    lowStock: 0,
    projectRequests: 0,
    activeProjects: 0,
    pendingApps: 0,
    allocationsPending: 0,
    openTickets: 0,
    pendingPOs: 0,
    teamCount: 0,
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem('ze-admin-theme');
      if (saved === 'light' || saved === 'dark') setTheme(saved);
    } catch {
      // ignore
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem('ze-admin-theme', next);
    } catch {
      // ignore
    }
  };

  const loadMeta = async () => {
    try {
      const [hRes, opRes] = await Promise.all([
        fetch('/api/health').catch(() => null),
        fetch('/api/admin/operations').catch(() => null),
      ]);
      setApiOk(Boolean(hRes && hRes.ok));
      setLastSync(
        new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      );

      if (opRes && opRes.ok) {
        const db = await opRes.json();
        const products = db.products || [];
        const orders = db.orders || [];
        const reqs = db.project_requests || [];
        const projs = db.active_projects || [];
        const allocs = db.component_allocations || [];
        const tickets = db.support_tickets || [];
        const pos = db.purchase_orders || [];
        const team = db.team_members || [];

        setCounts({
          pendingOrders: orders.filter(
            (o: { status?: string }) =>
              !['delivered', 'cancelled', 'refunded'].includes(o.status || '')
          ).length,
          totalProducts: products.filter(
            (p: { is_archived?: boolean }) => !p.is_archived
          ).length,
          lowStock: products.filter(
            (p: {
              is_archived?: boolean;
              stock_available?: number;
              reorder_level?: number;
            }) =>
              !p.is_archived &&
              (p.stock_available ?? 0) <= (p.reorder_level ?? 0)
          ).length,
          projectRequests: reqs.filter(
            (r: { status?: string }) =>
              ['submitted', 'under_review'].includes(r.status || '')
          ).length,
          activeProjects: projs.filter(
            (p: { status?: string }) =>
              !['completed', 'cancelled'].includes(p.status || '')
          ).length,
          pendingApps: (db.engineer_applications || []).filter(
            (a: { status?: string }) => a.status === 'pending'
          ).length,
          allocationsPending: allocs.filter(
            (a: { status?: string }) => a.status === 'requested'
          ).length,
          openTickets: tickets.filter(
            (t: { status?: string }) =>
              ['open', 'in_progress'].includes(t.status || '')
          ).length,
          pendingPOs: pos.filter(
            (p: { status?: string }) => p.status !== 'received' && p.status !== 'cancelled'
          ).length,
          teamCount: team.length,
        });
      }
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

  const sections: Array<{
    title: string;
    items: Array<{
      href: string;
      label: string;
      icon: string;
      count?: number;
      alert?: boolean;
    }>;
  }> = [
    {
      title: 'GENERAL',
      items: [
        { href: '/admin', label: 'Overview', icon: '⬛' },
        { href: '/admin/reports', label: 'Reports & Analytics', icon: '◔' },
      ],
    },
    {
      title: 'E-COMMERCE',
      items: [
        {
          href: '/admin/products',
          label: 'Products',
          icon: '◫',
          count: counts.totalProducts,
        },
        { href: '/admin/categories', label: 'Categories & Brands', icon: '◌' },
        {
          href: '/admin/inventory',
          label: 'Inventory',
          icon: '▣',
          count: counts.lowStock,
          alert: counts.lowStock > 0,
        },
        {
          href: '/admin/orders',
          label: 'Orders',
          icon: '⚡',
          count: counts.pendingOrders,
          alert: counts.pendingOrders > 0,
        },
        { href: '/admin/customers', label: 'Customers', icon: '👤' },
        { href: '/admin/payments', label: 'Payments & Revenue', icon: '₹' },
      ],
    },
    {
      title: 'ENGINEERING & PROJECTS',
      items: [
        {
          href: '/admin/project-requests',
          label: 'Project Requests',
          icon: '📨',
          count: counts.projectRequests,
          alert: counts.projectRequests > 0,
        },
        {
          href: '/admin/projects',
          label: 'Projects',
          icon: '◉',
          count: counts.activeProjects,
        },
        {
          href: '/admin/team',
          label: 'Engineering Community',
          icon: '👥',
          count: counts.teamCount,
        },
        {
          href: '/admin/applications',
          label: 'Engineer Applications',
          icon: '📝',
          count: counts.pendingApps,
          alert: counts.pendingApps > 0,
        },
        { href: '/admin/assignments', label: 'Project Assignment', icon: '📌' },
        { href: '/admin/tasks', label: 'Tasks & Milestones', icon: '✓' },
        { href: '/admin/workspace', label: 'Engineering Workspace', icon: '⌘' },
        { href: '/admin/quotations', label: 'Quotations & Billing', icon: '◭' },
        {
          href: '/admin/allocations',
          label: 'Component Allocation',
          icon: '⛁',
          count: counts.allocationsPending,
          alert: counts.allocationsPending > 0,
        },
      ],
    },
    {
      title: 'PROCUREMENT',
      items: [
        { href: '/admin/suppliers', label: 'Suppliers', icon: '🏭' },
        {
          href: '/admin/purchase-orders',
          label: 'Purchase Orders',
          icon: '📦',
          count: counts.pendingPOs,
          alert: counts.pendingPOs > 0,
        },
      ],
    },
    {
      title: 'CUSTOMER EXPERIENCE',
      items: [
        {
          href: '/admin/support',
          label: 'Support & Enquiries',
          icon: '💬',
          count: counts.openTickets,
          alert: counts.openTickets > 0,
        },
        { href: '/admin/promotions', label: 'Promotions', icon: '★' },
        { href: '/admin/communications', label: 'Communications', icon: '📣' },
      ],
    },
    {
      title: 'ADMINISTRATION',
      items: [
        { href: '/admin/permissions', label: 'Team & Permissions', icon: '🛡' },
        { href: '/admin/website', label: 'Website Management', icon: '🌐' },
        { href: '/admin/settings', label: 'Settings', icon: '⚙' },
      ],
    },
  ];

  const pageTitle = ROUTE_TITLES[pathname] || 'Overview';

  return (
    <div className="ym-admin" data-ym-theme={theme}>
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
          {sections.map((sec) => (
            <div key={sec.title}>
              <div className="ym-sb-sec">{sec.title}</div>
              {sec.items.map((item) => {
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
                      <span
                        className={`ym-sb-count ${item.alert ? 'alert' : ''}`}
                      >
                        {item.count}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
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
              Engineering Portal
            </Link>
            <div className="ym-tb-user">👤 Sujith</div>
            <button
              type="button"
              onClick={toggleTheme}
              className="ym-tb-btn"
              title="Toggle Light / Dark Theme"
            >
              {theme === 'dark' ? '☀ Light' : '☾ Dark'}
            </button>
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
              className="text-sm text-[#888] hover:text-current cursor-pointer"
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
              placeholder="Ask about orders, stock, projects..."
              className="flex-1 bg-[var(--bg3)] border border-[var(--border2)] rounded-[6px] px-2.5 py-1.5 text-xs text-[var(--text)] outline-none"
            />
            <button
              type="submit"
              disabled={aiBusy}
              className="bg-[var(--accent)] text-black text-xs font-bold px-3 py-1.5 rounded-[6px] cursor-pointer disabled:opacity-50"
            >
              {aiBusy ? '...' : 'Ask'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
