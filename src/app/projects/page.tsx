import React from 'react';
import Link from 'next/link';
import { readDb } from '@/lib/data/ecosystem-store';
import { Navbar } from '@/components/storefront/Navbar';
import { Footer } from '@/components/storefront/Footer';
import { ZAssistantWidget } from '@/components/storefront/ZAssistantWidget';

export const dynamic = 'force-dynamic';

export default function ProjectsPage() {
  const db = readDb();

  return (
    <div className="min-h-screen flex flex-col bg-[#101D2B] text-[#F3EDE0]">
      <Navbar />
      <main className="flex-1 z-gutter py-12">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#A86C3B] mb-2">
              Z-Electronics Reference Architectures
            </p>
            <h1 className="font-[family-name:var(--font-kalnia)] text-4xl sm:text-6xl font-light">
              Engineering Projects
            </h1>
          </div>
          <Link href="/projects/custom" className="z-btn-primary">
            <span>Commission Custom Project</span>
            <span className="z-btn-dot" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {db.projects.map((prj) => {
            const bomProducts = db.products.filter((p) => prj.bom_product_ids.includes(p.id));
            return (
              <article
                key={prj.id}
                className="rounded-[12px] bg-[#192A3D] border border-[#F3EDE0]/15 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <img
                    src={prj.image_url}
                    alt={prj.title}
                    className="w-full aspect-[16/10] object-cover"
                  />
                  <div className="p-6">
                    <div className="flex justify-between text-[11px] uppercase tracking-[0.1em] text-[#00A6C7]">
                      <span>{prj.category}</span>
                      <span>{prj.difficulty}</span>
                    </div>
                    <h2 className="font-[family-name:var(--font-kalnia)] text-2xl mt-2">
                      {prj.title}
                    </h2>
                    <p className="text-sm text-[#9FB0C2] mt-2 leading-relaxed">{prj.summary}</p>
                    <p className="text-xs text-[#F3EDE0]/80 mt-3 p-3 rounded bg-[#101D2B] border border-[#F3EDE0]/10">
                      {prj.architecture_notes}
                    </p>

                    <div className="mt-4">
                      <p className="text-[11px] uppercase tracking-[0.1em] text-[#A86C3B] mb-2">
                        Verified Bill of Materials
                      </p>
                      <ul className="space-y-1.5 text-xs">
                        {bomProducts.map((bp) => (
                          <li key={bp.id}>
                            <Link
                              href={`/components/${bp.slug}`}
                              className="text-[#00A6C7] hover:underline"
                            >
                              {bp.sku} — {bp.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="px-6 py-4 border-t border-[#F3EDE0]/10 flex items-center justify-between text-xs">
                  <span className="text-[#9FB0C2]">
                    Est. BOM: <strong className="text-[#F3EDE0]">₹{prj.estimated_cost_inr.toLocaleString('en-IN')}</strong>
                  </span>
                  <Link href="/projects/custom" className="text-[#A86C3B] hover:underline">
                    Request Turnkey Build →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </main>
      <Footer />
      <ZAssistantWidget />
    </div>
  );
}
