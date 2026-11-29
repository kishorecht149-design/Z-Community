'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, ClipboardList, MessageSquare, CheckSquare, LogOut, Store } from 'lucide-react';
import { ZLogo } from '@/components/brand/ZLogo';

export function TeamShell({
  memberName,
  roleTitle,
  children,
}: {
  memberName: string;
  roleTitle: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/team/login');
  };

  const navItems = [
    { href: '/team', label: 'Overview & Score', icon: LayoutDashboard },
    { href: '/team/orders', label: 'Assigned Orders', icon: ClipboardList },
    { href: '/team/messages', label: 'Core Channels', icon: MessageSquare },
    { href: '/team/audits', label: 'Quality Audits', icon: CheckSquare },
  ];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#101D2B] text-[#F3EDE0]">
      <aside className="lg:w-68 shrink-0 bg-[#0c1622] border-b lg:border-b-0 lg:border-r border-[#F3EDE0]/10 p-6 flex flex-col justify-between">
        <div>
          <Link href="/" className="block mb-8">
            <ZLogo variant="light" size="sm" />
          </Link>

          <div className="mb-6 rounded-[8px] bg-[#192A3D] p-3.5 border border-[#00A6C7]/25">
            <p className="text-[10px] uppercase tracking-[0.14em] text-[#00A6C7]">Core Community</p>
            <p className="font-medium text-sm mt-0.5">{memberName}</p>
            <p className="text-xs text-[#9FB0C2]">{roleTitle}</p>
          </div>

          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-[6px] text-sm transition-colors ${
                    active
                      ? 'bg-[#00A6C7] text-[#101D2B] font-semibold'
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
            className="w-full flex items-center gap-2 text-xs text-[#A86C3B] hover:text-[#F3EDE0] px-2 py-1.5 cursor-pointer"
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
