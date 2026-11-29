import React from 'react';
import Link from 'next/link';
import { ArrowRight, Cpu, Layers, ShieldCheck, BookOpen, Wrench } from 'lucide-react';
import { readDb } from '@/lib/data/ecosystem-store';
import { Navbar } from '@/components/storefront/Navbar';
import { Footer } from '@/components/storefront/Footer';
import { CircuitBoard3D } from '@/components/three/CircuitBoard3D';
import { ProductCard } from '@/components/storefront/ProductCard';
import { ZAssistantWidget } from '@/components/storefront/ZAssistantWidget';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  const db = readDb();
  const bestsellers = db.products.filter((p) => !p.is_archived && p.is_bestseller).slice(0, 4);
  const featuredProjects = db.projects.filter((p) => p.is_featured).slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-[#101D2B] text-[#F3EDE0]">
      <Navbar />

      <main className="flex-1">
        {/* 1. CINEMATIC HERO + INTERACTIVE 3D CIRCUIT BOARD */}
        <section className="relative z-gutter pt-12 pb-20 md:pt-20 md:pb-28 bg-gradient-to-b from-[#101D2B] via-[#192A3D] to-[#101D2B] overflow-hidden">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 z-badge border border-[#A86C3B]/50 text-[#F3EDE0] mb-6">
                <span className="h-2 w-2 rounded-full bg-[#00A6C7]" />
                <span>Z-Electronics Laboratory · Bengaluru</span>
              </div>

              <h1 className="z-display text-[#F3EDE0]">
                <span className="block">Engineering</span>
                <span className="block pl-6 sm:pl-14 text-[#00A6C7]">Begins With</span>
                <span className="block pl-12 sm:pl-28">Possibility.</span>
              </h1>

              <p className="mt-6 text-xs uppercase tracking-[0.22em] text-[#A86C3B] font-medium">
                FROM COMPONENTS TO CREATIONS.
              </p>

              <p className="mt-4 z-body text-[#9FB0C2] max-w-xl">
                A precision electronics laboratory and component supply house. From 0.1% thin-film
                passives and ARM Cortex-M7 carriers to bespoke 4-layer PCBA engineering—every module
                is bench-verified, datasheet-backed, and audited before dispatch.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link href="/components" className="z-btn-primary">
                  <span>Explore Components</span>
                  <span className="z-btn-dot" />
                </Link>
                <Link
                  href="/projects"
                  className="z-btn-secondary !border-[#F3EDE0]/35"
                >
                  <span>Explore Projects</span>
                  <span className="z-btn-dot" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="h-[360px] md:h-[420px] rounded-2xl overflow-hidden border border-[#A86C3B]/40 bg-[#0b1520] shadow-2xl">
                <CircuitBoard3D variant="hero" />
              </div>

              {/* 4 Numbered Engineering Strips (honouring template blind-strip motif) */}
              <div className="grid grid-cols-4 gap-2">
                {[
                  { no: '01', label: 'Silicon', href: '/components?category=microcontrollers' },
                  { no: '02', label: 'Sensors', href: '/components?category=sensors' },
                  { no: '03', label: 'RF Mesh', href: '/components?category=communication-modules' },
                  { no: '04', label: 'Power', href: '/components?category=power-supplies' },
                ].map((strip) => (
                  <Link
                    key={strip.no}
                    href={strip.href}
                    className="rounded-[4px] bg-[#F3EDE0] text-[#101D2B] p-3 hover:bg-[#00A6C7] transition-colors flex flex-col justify-between h-20"
                  >
                    <span className="text-[10px] font-semibold tracking-[0.14em] text-[#5C5349]">
                      {strip.no}
                    </span>
                    <span className="font-[family-name:var(--font-kalnia)] text-base">
                      {strip.label}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 2. FEATURED COMPONENT CATEGORIES (6-TILE EDITORIAL GRID) */}
        <section className="z-gutter py-20 bg-[#101D2B] border-t border-[#F3EDE0]/10">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#A86C3B] mb-2">
                14 Verified Disciplines
              </p>
              <h2 className="font-[family-name:var(--font-kalnia)] text-4xl sm:text-6xl font-light">
                Component Architecture
              </h2>
            </div>
            <Link
              href="/components"
              className="inline-flex items-center gap-2 text-sm text-[#00A6C7] hover:text-[#F3EDE0] transition-colors"
            >
              <span>View all 14 categories</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                title: 'Microcontrollers & Silicon',
                slug: 'microcontrollers',
                detail: 'STM32H7, RISC-V, ARM Cortex-M4/M7',
                count: '24+ SKUs',
              },
              {
                title: 'ESP32 & Arduino Boards',
                slug: 'esp32-boards',
                detail: 'ESP32-S3, UNO R4 WiFi, Matter & BLE',
                count: '18+ SKUs',
              },
              {
                title: 'Precision MEMS Sensors',
                slug: 'sensors',
                detail: '6-Axis IMU, LiDAR ToF, Current & Gas',
                count: '30+ SKUs',
              },
              {
                title: 'LoRa & RF Communication',
                slug: 'communication-modules',
                detail: 'SX1262 868 MHz, CAN-FD, RS-485',
                count: '15+ SKUs',
              },
              {
                title: 'Passives & Power Semiconductors',
                slug: 'resistors',
                detail: '0.1% Thin-Film, MLCC, Schottky & MOSFETs',
                count: '120+ SKUs',
              },
              {
                title: 'Power Supplies & Raspberry Pi',
                slug: 'power-supplies',
                detail: 'Low-Ripple Buck, PoE+ & NVMe HAT+',
                count: '22+ SKUs',
              },
            ].map((cat) => (
              <Link
                key={cat.slug}
                href={`/components?category=${cat.slug}`}
                className="group rounded-[8px] border border-[#F3EDE0]/15 bg-[#192A3D]/60 p-6 hover:border-[#00A6C7] transition-colors flex flex-col justify-between min-h-[168px]"
              >
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.12em] text-[#A86C3B]">
                  <span>{cat.count}</span>
                  <ArrowRight className="w-4 h-4 text-[#9FB0C2] group-hover:text-[#00A6C7] group-hover:translate-x-1 transition-all" />
                </div>
                <div>
                  <h3 className="font-[family-name:var(--font-kalnia)] text-2xl font-normal text-[#F3EDE0] group-hover:text-[#00A6C7] transition-colors">
                    {cat.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#9FB0C2]">{cat.detail}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 3. BEST-SELLING COMPONENTS (TECHNICAL WHITE SECTION) */}
        <section className="z-gutter py-20 bg-[#FFFFFF] text-[#101D2B]">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#A86C3B] mb-2">
                Bench-Verified Hardware
              </p>
              <h2 className="font-[family-name:var(--font-kalnia)] text-4xl sm:text-6xl font-light">
                Best-Selling Components
              </h2>
            </div>
            <Link href="/components" className="z-btn-secondary">
              <span>Full Catalogue</span>
              <span className="z-btn-dot" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* 4. FEATURED ENGINEERING PROJECTS (WARM IVORY + COPPER THREAD) */}
        <section className="relative z-gutter py-20 bg-[#F3EDE0] text-[#101D2B] overflow-hidden">
          <svg
            className="pointer-events-none absolute top-0 left-0 w-full h-40 opacity-35"
            viewBox="0 0 1200 160"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M0 120 C240 20, 480 150, 720 60 C920 -10, 1080 110, 1200 40"
              stroke="#A86C3B"
              strokeWidth="1.2"
            />
          </svg>

          <div className="relative z-10 flex flex-wrap items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#A86C3B] mb-2">
                Reference Architectures
              </p>
              <h2 className="font-[family-name:var(--font-kalnia)] text-4xl sm:text-6xl font-light">
                Featured Projects
              </h2>
            </div>
            <Link href="/projects" className="z-btn-secondary">
              <span>Explore Projects</span>
              <span className="z-btn-dot" />
            </Link>
          </div>

          <div className="relative z-10 grid md:grid-cols-3 gap-6">
            {featuredProjects.map((prj) => (
              <article
                key={prj.id}
                className="rounded-[10px] bg-[#FFFFFF] border border-[#101D2B]/10 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] bg-[#101D2B] overflow-hidden">
                    <img
                      src={prj.image_url}
                      alt={prj.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.1em] text-[#A86C3B] font-semibold">
                      <span>{prj.category}</span>
                      <span>{prj.difficulty}</span>
                    </div>
                    <h3 className="mt-2 font-[family-name:var(--font-kalnia)] text-2xl leading-snug">
                      {prj.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#5C5349] leading-relaxed">{prj.summary}</p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-3 border-t border-[#101D2B]/10 flex items-center justify-between">
                  <span className="text-xs text-[#5C5349]">
                    Est. BOM: <strong className="text-[#101D2B]">₹{prj.estimated_cost_inr.toLocaleString('en-IN')}</strong>
                  </span>
                  <Link
                    href="/projects"
                    className="text-xs font-semibold uppercase tracking-[0.08em] text-[#007B94] hover:text-[#101D2B]"
                  >
                    Inspect BOM →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 5. CUSTOM PROJECT DEVELOPMENT & BRAND LEGACY */}
        <section className="z-gutter py-20 bg-[#192A3D] text-[#F3EDE0]">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="z-arch border border-[#A86C3B]/40 bg-[#101D2B] aspect-[3/4] max-w-md mx-auto">
                <img
                  src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80"
                  alt="Z-Electronics Engineering Laboratory"
                  className="w-full h-full object-cover opacity-90"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs uppercase tracking-[0.18em] text-[#00A6C7] mb-3">
                Custom Engineering Lab & Brand Legacy
              </p>
              <h2 className="font-[family-name:var(--font-kalnia)] text-4xl sm:text-5xl font-light leading-tight">
                Built on Traditional Craftsmanship & Modern Silicon Rigor.
              </h2>
              <p className="mt-5 z-body text-[#9FB0C2] leading-relaxed">
                Every Z-Electronics shipment passes through our Core Team’s internal audit
                checklist—from impedance checks and VNA sweeps to IPC-A-610 solder verification.
                Need bespoke hardware? Submit schematics, target budgets, and environmental specs
                to commission our Bengaluru laboratory.
              </p>

              <div className="mt-8 grid sm:grid-cols-3 gap-4 border-t border-[#F3EDE0]/15 pt-8">
                <div>
                  <p className="font-[family-name:var(--font-kalnia)] text-3xl text-[#F3EDE0]">100%</p>
                  <p className="text-xs text-[#9FB0C2] mt-1">Audit-verified shipments before dispatch</p>
                </div>
                <div>
                  <p className="font-[family-name:var(--font-kalnia)] text-3xl text-[#00A6C7]">48h</p>
                  <p className="text-xs text-[#9FB0C2] mt-1">Custom PCBA & BOM quotation SLA</p>
                </div>
                <div>
                  <p className="font-[family-name:var(--font-kalnia)] text-3xl text-[#A86C3B]">GST</p>
                  <p className="text-xs text-[#9FB0C2] mt-1">Compliant tax invoices for labs & OEMs</p>
                </div>
              </div>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link href="/projects/custom" className="z-btn-primary">
                  <span>Request Custom Project</span>
                  <span className="z-btn-dot" />
                </Link>
                <Link href="/enquiries" className="z-btn-secondary !border-[#F3EDE0]/35">
                  <span>College & Bulk Enquiries</span>
                  <span className="z-btn-dot" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 6. CUSTOMER TESTIMONIALS & TECHNICAL KNOWLEDGE */}
        <section className="z-gutter py-20 bg-[#F3EDE0] text-[#101D2B]">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6">
              <p className="text-xs uppercase tracking-[0.18em] text-[#A86C3B] mb-2">
                Verified Engineering Community
              </p>
              <h2 className="font-[family-name:var(--font-kalnia)] text-4xl font-light mb-8">
                Trusted by Research Labs & Hardware Teams
              </h2>

              <div className="space-y-4">
                {[
                  {
                    quote:
                      'The STM32H743 carriers arrived with full ADC calibration logs and ESD-sealed packaging. Zero dead-on-arrival boards across 40 units.',
                    author: 'Dr. Siddharth Verma — IIT Madras Robotics Lab',
                  },
                  {
                    quote:
                      'Having VNA S11 return-loss plots attached to our SX1262 LoRa shipment saved our RF team two days of bench validation.',
                    author: 'Pranav Kulkarni — AeroGrid Systems, Pune',
                  },
                ].map((t, i) => (
                  <blockquote
                    key={i}
                    className="rounded-[8px] bg-[#FFFFFF] p-6 border border-[#101D2B]/10"
                  >
                    <p className="text-sm leading-relaxed text-[#101D2B]">“{t.quote}”</p>
                    <footer className="mt-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#5C5349]">
                      {t.author}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs uppercase tracking-[0.18em] text-[#007B94] mb-2">
                Technical Knowledge Base
              </p>
              <h2 className="font-[family-name:var(--font-kalnia)] text-4xl font-light mb-8">
                Tools for Builders
              </h2>

              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  {
                    icon: Cpu,
                    title: 'Compatibility Finder',
                    desc: 'Match 3.3V/5V logic levels, SPI/I2C buses, and power budgets.',
                    href: '/compatibility',
                  },
                  {
                    icon: BookOpen,
                    title: 'Engineering Tutorials',
                    desc: 'Step-by-step guides for STM32 FOC, LoRa 868 MHz, and NVMe.',
                    href: '/tutorials',
                  },
                  {
                    icon: Layers,
                    title: 'Datasheet Vault',
                    desc: 'Direct manufacturer PDFs and electrical ratings for every SKU.',
                    href: '/components',
                  },
                  {
                    icon: Wrench,
                    title: 'Custom Lab Portal',
                    desc: 'Upload schematics and track custom quotation milestones.',
                    href: '/projects/custom',
                  },
                ].map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <Link
                      key={tool.title}
                      href={tool.href}
                      className="rounded-[8px] bg-[#FFFFFF] p-5 border border-[#101D2B]/10 hover:border-[#00A6C7] transition-colors flex flex-col justify-between"
                    >
                      <Icon className="w-5 h-5 text-[#A86C3B] mb-3" />
                      <div>
                        <h3 className="font-[family-name:var(--font-kalnia)] text-xl">
                          {tool.title}
                        </h3>
                        <p className="mt-1 text-xs text-[#5C5349] leading-relaxed">{tool.desc}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 7. CONNECTED ECOSYSTEM BAND */}
        <section className="z-gutter py-14 bg-[#101D2B] border-t border-[#F3EDE0]/10">
          <div className="rounded-[12px] border border-[#A86C3B]/35 bg-[#192A3D]/60 p-8 flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <ShieldCheck className="w-7 h-7 text-[#00A6C7] shrink-0 mt-1" />
              <div>
                <h3 className="font-[family-name:var(--font-kalnia)] text-2xl text-[#F3EDE0]">
                  Three Interconnected Applications. One Source of Truth.
                </h3>
                <p className="text-sm text-[#9FB0C2] mt-1">
                  Every order placed here flows into Sujith’s Admin Command Centre, receives
                  Z-Intelligence Core Team assignment recommendations, and enters our Core Team
                  audit pipeline in real time.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/team" className="z-nav-pill border border-[#00A6C7]/40">
                Core Team Portal →
              </Link>
              <Link href="/admin" className="z-nav-pill border border-[#A86C3B]/50">
                Admin Command Centre →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <ZAssistantWidget />
    </div>
  );
}
