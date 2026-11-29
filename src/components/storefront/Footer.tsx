import React from 'react';
import Link from 'next/link';
import { ZLogo } from '@/components/brand/ZLogo';

export function Footer() {
  return (
    <footer className="bg-[#101D2B] text-[#F3EDE0] z-gutter pt-16 pb-12">
      <div className="relative rounded-[22px] bg-[#FFFFFF] text-[#101D2B] p-8 md:p-12 overflow-hidden">
        {/* Hairline Copper SVG Thread */}
        <svg
          className="pointer-events-none absolute top-0 right-0 w-[420px] h-[220px] opacity-40"
          viewBox="0 0 420 220"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M10 180 C120 180, 140 30, 260 60 C340 80, 360 150, 415 25"
            stroke="#A86C3B"
            strokeWidth="1.2"
          />
        </svg>

        <div className="relative z-10 grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <ZLogo variant="dark" size="lg" showTagline />
              <p className="mt-5 text-sm text-[#5C5349] max-w-sm leading-relaxed">
                A precision electronics laboratory and component supply house in Bengaluru.
                Every module is bench-verified, ESD-packed, and backed by full datasheet transparency.
              </p>
            </div>
            <div className="text-xs text-[#5C5349] space-y-1">
              <p className="font-medium text-[#101D2B]">Z-Electronics Engineering Labs Pvt. Ltd.</p>
              <p>42 Precision Way, Peenya Industrial Estate, Bengaluru 560058</p>
              <p>lab@z-electronics.in · +91 80 4120 8890</p>
            </div>
          </div>

          <div className="md:col-span-7 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-2">
              {[
                { label: 'Component Catalogue', href: '/components' },
                { label: 'Engineering Projects', href: '/projects' },
                { label: 'Custom Hardware Lab', href: '/projects/custom' },
                { label: 'Institutional & Bulk', href: '/enquiries' },
                { label: 'Core Team & Admin', href: '/team' },
              ].map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="font-[family-name:var(--font-kalnia)] text-2xl sm:text-4xl font-light tracking-tight hover:text-[#00A6C7] transition-colors"
                  style={{ paddingLeft: `${idx * 16}px` }}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#101D2B]/15 pt-5 text-xs text-[#5C5349]">
              <span>© 2026 Z-Electronics. All rights reserved.</span>
              <div className="flex items-center gap-4">
                <Link href="/tutorials" className="hover:text-[#101D2B]">
                  Datasheets & Tutorials
                </Link>
                <Link href="/orders" className="hover:text-[#101D2B]">
                  Order Tracking
                </Link>
                <Link href="/admin" className="hover:text-[#101D2B]">
                  Admin Command Centre
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
