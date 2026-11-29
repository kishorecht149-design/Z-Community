'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/components/storefront/CartProvider';

export function KineticShell({
  children,
  activeRoute = '/components',
}: {
  children: React.ReactNode;
  activeRoute?: string;
}) {
  const { totalItems } = useCart();
  const rootRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [navHidden, setNavHidden] = useState(false);

  useEffect(() => {
    // Enable Kinetic motion rules on <html>
    const live =
      window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
    if (live) {
      document.documentElement.setAttribute('data-8b-live', '');
    }

    // Hide-on-scroll-down header behavior matching homepage
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > last + 2 && y > 120) setNavHidden(true);
      else if (y < last - 2) setNavHidden(false);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    // Staggered [data-8b-motion] reveal observer
    const root = rootRef.current;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );

    const observeMotion = () => {
      if (!root) return;
      root.querySelectorAll('[data-8b-motion]:not(.is-in)').forEach((el) => {
        obs.observe(el);
      });
    };

    observeMotion();
    const mutObs = root
      ? new MutationObserver(() => observeMotion())
      : null;
    if (root && mutObs) {
      mutObs.observe(root, { childList: true, subtree: true });
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      obs.disconnect();
      mutObs?.disconnect();
      document.documentElement.removeAttribute('data-8b-live');
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div ref={rootRef} className="kinetic-root min-h-screen flex flex-col">
      {/* Shared Kinetic Lab SVG Sprite */}
      <svg className="sprite" aria-hidden="true" focusable="false">
        <defs>
          <symbol id="st-bolt" viewBox="0 0 100 100">
            <path
              d="M58 6 20 56h26L38 94l42-52H53Z"
              strokeLinejoin="round"
              strokeWidth="4"
              stroke="var(--color-2)"
            />
          </symbol>
          <symbol id="st-tri" viewBox="0 0 100 100">
            <polygon
              points="50,8 94,88 6,88"
              strokeLinejoin="round"
              strokeWidth="4"
              stroke="var(--color-2)"
            />
          </symbol>
          <symbol id="st-arc" viewBox="0 0 100 100">
            <path
              d="M14 78 A36 36 0 0 1 86 78"
              fill="none"
              stroke="var(--color-2)"
              strokeWidth="16"
              strokeLinecap="round"
            />
            <circle cx="50" cy="78" r="9" fill="var(--color-2)" />
          </symbol>
          <symbol id="st-zig" viewBox="0 0 100 100">
            <polyline
              points="8,70 30,30 50,70 70,30 92,70"
              fill="none"
              stroke="var(--color-2)"
              strokeWidth="14"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </symbol>
          <symbol id="st-disc" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="44"
              stroke="var(--color-2)"
              strokeWidth="4"
            />
            <text
              x="50"
              y="60"
              textAnchor="middle"
              fontFamily="var(--font-1)"
              fontWeight="700"
              fontSize="30"
              fill="var(--color-2)"
            >
              ZE
            </text>
          </symbol>
        </defs>
      </svg>

      {/* Kinetic Lab Header */}
      <header
        id="nav"
        className={`nav ${navHidden ? 'is-hidden' : ''}`}
        data-8b-section="navigation"
      >
        <div className="nav__bar">
          <Link className="nav__brand" href="/">
            Z-Electronics
          </Link>
          <nav className="nav__links" aria-label="Main">
            <Link
              className={`nav__link ${
                activeRoute === '/components' ? 'k-nav-active' : ''
              }`}
              href="/components"
            >
              Components
            </Link>
            <Link
              className={`nav__link ${
                activeRoute === '/projects' ? 'k-nav-active' : ''
              }`}
              href="/projects"
            >
              Projects
            </Link>
            <Link
              className={`nav__link ${
                activeRoute === '/compatibility' ? 'k-nav-active' : ''
              }`}
              href="/compatibility"
            >
              Compatibility
            </Link>
            <Link
              className={`nav__link ${
                activeRoute === '/team' ? 'k-nav-active' : ''
              }`}
              href="/team"
            >
              Core Team
            </Link>
            <Link
              className={`nav__link ${
                activeRoute === '/admin' ? 'k-nav-active' : ''
              }`}
              href="/admin"
            >
              Admin
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/cart" className="m-btn k-cart-btn">
              <span>Cart ({totalItems})</span>
            </Link>
            <button
              className="nav__menu"
              type="button"
              aria-expanded={menuOpen}
              aria-controls="menu"
              onClick={() => setMenuOpen(true)}
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <div className="menu" id="menu" hidden={!menuOpen}>
        <button
          className="menu__close"
          type="button"
          onClick={() => setMenuOpen(false)}
        >
          Close
        </button>
        <nav className="menu__links" aria-label="Mobile">
          <Link href="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>
          <Link href="/components" onClick={() => setMenuOpen(false)}>
            Components
          </Link>
          <Link href="/projects" onClick={() => setMenuOpen(false)}>
            Projects
          </Link>
          <Link href="/compatibility" onClick={() => setMenuOpen(false)}>
            Compatibility
          </Link>
          <Link href="/orders" onClick={() => setMenuOpen(false)}>
            Track Order
          </Link>
          <Link href="/cart" onClick={() => setMenuOpen(false)}>
            Cart ({totalItems})
          </Link>
          <Link href="/team" onClick={() => setMenuOpen(false)}>
            Core Team
          </Link>
          <Link href="/admin" onClick={() => setMenuOpen(false)}>
            Admin
          </Link>
        </nav>
      </div>

      {/* Main Page Content */}
      <main className="flex-1 pt-[88px]">{children}</main>

      {/* Kinetic Lab Footer */}
      <footer id="footer" className="ft" data-8b-section="footer">
        <div className="ft__in">
          <div className="ft__top">
            <p className="ft__brand">
              Z-Electronics <em>Precision hardware, verified in 3D</em>
            </p>
            <p className="ft__note">
              Every module in our Peenya lab is bench-tested, documented with
              verified electrical specs, and rendered in real-time interactive 3D.
            </p>
          </div>
          <div className="ft__cols">
            <div>
              <p className="m-text-3">Catalogue</p>
              <Link href="/components">All Components</Link>
              <Link href="/compatibility">Compatibility Lab</Link>
              <Link href="/projects">Custom Projects</Link>
              <Link href="/orders">Track Order</Link>
            </div>
            <div>
              <p className="m-text-3">Engineering Lab</p>
              <p>Plot 42, Peenya Industrial Area</p>
              <p>Bengaluru 560058</p>
              <p>Mon – Sat, 9:30 – 18:30</p>
            </div>
            <div>
              <p className="m-text-3">Operations</p>
              <Link href="/team">Core Team Portal</Link>
              <Link href="/admin">Admin Command</Link>
              <Link href="/cart">Cart ({totalItems})</Link>
            </div>
          </div>
          <div className="ft__base">
            <span>© 2026 Z-Electronics Engineering Lab</span>
            <span>Kinetic Lab Edition</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
