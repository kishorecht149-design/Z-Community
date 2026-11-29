'use client';

import React from 'react';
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
  Store,
} from 'lucide-react';
import { ZLogo } from '@/components/brand/ZLogo';

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  const navItems = [
    { href: '/admin', label: 'Command Overview', icon: LayoutDashboard },
    { href: '/admin/orders', label: 'Orders & AI Assign', icon: ShoppingCart },
    { href: '/admin/products', label: 'Products & Pricing', icon: Package },
    { href: '/admin/inventory', label: 'Inventory & CSV', icon: Boxes },
    { href: '/admin/team', label: 'Core Team & Scores', icon: Users },
    { href: '/admin/audits', label: 'Audit Approvals', icon: CheckSquare },
    { href: '/admin/intelligence', label: 'Z-Intelligence & Health', icon: Bot },
    { href: '/admin/logs', label: 'Immutable Logs', icon: ScrollText },
  ];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#101D2B] text-[#F3EDE0]">
      <aside className="lg:w-72 shrink-0 bg-[#0b1520] border-b lg:border-b-0 lg:border-r border-[#F3EDE0]/10 p-6 flex flex-col justify-between">
        <div>
          <Link href="/" className="block mb-8">
            <ZLogo variant="light" size="sm" />
          </Link>

          <div className="mb-6 rounded-[8px] bg-[#192A3D] p-3.5 border border-[#A86C3B]/45">
            <p className="text-[10px] uppercase tracking-[0.14em] text-[#A86C3B]">
              Super Admin Command
            </p>
            <p className="font-semibold text-sm mt-0.5">Sujith</p>
            <p className="text-xs text-[#9FB0C2]">Full Ecosystem Control</p>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-[6px] text-sm transition-colors ${
                    active
                      ? 'bg-[#A86C3B] text-[#FFFFFF] font-semibold'
                      : 'text-[#9FB0C2] hover:bg-[#192A3D] hover:text-[#F3EDE0]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="pt-6 border-t border-[#F3EDE0]/10 space-y-2 mt-8">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs text-[#9FB0C2] hover:text-[#F3EDE0] px-2 py-1.5"
          >
            <Store className="w-3.5 h-3.5" />
            <span>Customer Storefront</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 text-xs text-[#00A6C7] hover:text-[#F3EDE0] px-2 py-1.5 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 p-6 md:p-10 overflow-y-auto">{children}</main>
    </div>
  );
}
