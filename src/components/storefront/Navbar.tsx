'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, ShoppingBag, X, ShieldCheck, Users } from 'lucide-react';
import { ZLogo } from '@/components/brand/ZLogo';
import { useCart } from '@/components/storefront/CartProvider';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalItems } = useCart();

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#101D2B]/92 backdrop-blur-md border-b border-[#F3EDE0]/10">
        <div className="z-gutter flex items-center justify-between h-[74px]">
          <Link href="/" className="shrink-0" aria-label="Z-Electronics Home">
            <ZLogo variant="light" size="md" />
          </Link>

          <nav className="hidden lg:flex items-center gap-2" aria-label="Primary Navigation">
            <Link href="/components" className="z-nav-pill">
              Components
            </Link>
            <Link href="/projects" className="z-nav-pill">
              Projects
            </Link>
            <Link href="/projects/custom" className="z-nav-pill">
              Custom Lab
            </Link>
            <Link href="/compatibility" className="z-nav-pill">
              Compatibility
            </Link>
            <Link href="/orders" className="z-nav-pill">
              Track Order
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/team"
              className="hidden sm:inline-flex z-nav-pill border border-[#00A6C7]/30"
              title="Core Team Portal"
            >
              <Users className="w-3.5 h-3.5 text-[#00A6C7]" />
              <span>Core Team</span>
            </Link>
            <Link
              href="/admin"
              className="hidden sm:inline-flex z-nav-pill border border-[#A86C3B]/40"
              title="Admin Command Centre"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#A86C3B]" />
              <span>Admin</span>
            </Link>

            <Link
              href="/cart"
              className="z-nav-pill bg-[#F3EDE0] !text-[#101D2B] font-semibold"
              aria-label={`Shopping cart with ${totalItems} items`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Cart ({totalItems})</span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="inline-flex items-center justify-center h-[34px] px-3 rounded-[4px] bg-[#FFFFFF] text-[#101D2B] text-xs font-medium uppercase tracking-[0.08em] cursor-pointer"
              aria-label="Open navigation menu"
            >
              <Menu className="w-4 h-4 mr-1.5" />
              Menu
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Midnight Navy Editorial Menu Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#101D2B] text-[#F3EDE0] flex flex-col justify-between p-6 md:p-14 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Site directory"
        >
          <div className="flex items-center justify-between">
            <ZLogo variant="light" size="md" showTagline />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-2 h-10 px-4 rounded-[4px] bg-[#FFFFFF] text-[#101D2B] text-xs font-medium uppercase tracking-[0.08em] cursor-pointer"
            >
              <X className="w-4 h-4" />
              Close
            </button>
          </div>

          <div className="grid md:grid-cols-12 gap-10 my-10">
            <div className="md:col-span-7 flex flex-col gap-3">
              {[
                { label: 'Components Catalogue', href: '/components' },
                { label: 'Engineering Projects', href: '/projects' },
                { label: 'Custom Project Lab', href: '/projects/custom' },
                { label: 'Compatibility Finder', href: '/compatibility' },
                { label: 'Tutorials & Datasheets', href: '/tutorials' },
                { label: 'Bulk & Institutional', href: '/enquiries' },
              ].map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-[family-name:var(--font-kalnia)] text-3xl sm:text-5xl font-light tracking-tight hover:text-[#00A6C7] transition-colors"
                  style={{ paddingLeft: `${idx * 14}px` }}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="md:col-span-5 flex flex-col justify-end gap-6 border-t md:border-t-0 md:border-l border-[#F3EDE0]/15 pt-8 md:pt-0 md:pl-10">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#A86C3B] mb-2">
                  Connected Ecosystem Workspaces
                </p>
                <div className="flex flex-col gap-2">
                  <Link
                    href="/team"
                    onClick={() => setMenuOpen(false)}
                    className="text-lg hover:text-[#00A6C7]"
                  >
                    → Core Team Portal (Invite-Only)
                  </Link>
                  <Link
                    href="/admin"
                    onClick={() => setMenuOpen(false)}
                    className="text-lg hover:text-[#A86C3B]"
                  >
                    → Admin Command Centre (Sujith)
                  </Link>
                  <Link
                    href="/login"
                    onClick={() => setMenuOpen(false)}
                    className="text-lg text-[#9FB0C2] hover:text-[#F3EDE0]"
                  >
                    → Customer Sign In / Orders
                  </Link>
                </div>
              </div>

              <div className="text-sm text-[#9FB0C2] space-y-1">
                <p className="text-[#F3EDE0] font-medium">Z-Electronics Engineering Labs</p>
                <p>42 Precision Way, Peenya Industrial Estate, Bengaluru 560058</p>
                <p>Mon – Sat · 09:30 to 18:30 IST · lab@z-electronics.in</p>
              </div>
            </div>
          </div>

          <div className="text-xs text-[#9FB0C2] flex flex-wrap justify-between gap-4 border-t border-[#F3EDE0]/10 pt-5">
            <span>Z-ELECTRONICS · FROM COMPONENTS TO CREATIONS.</span>
            <span>GSTIN: 29AAACZ1234F1Z5</span>
          </div>
        </div>
      )}
    </>
  );
}
