import React from 'react';
import Link from 'next/link';
import { readDb } from '@/lib/data/ecosystem-store';
import { KineticShell } from '@/components/storefront/KineticShell';
import { ZAssistantWidget } from '@/components/storefront/ZAssistantWidget';
import '@/app/kinetic-home.css';

export const dynamic = 'force-dynamic';

export default function CommunityPage() {
  const db = readDb();
  const publicMembers = db.team_members.filter((m) => m.is_active);
  const openProjects = db.active_projects.filter(
    (p) => !['completed', 'cancelled'].includes(p.status)
  );

  return (
    <KineticShell activeRoute="/community">
      {/* Kinetic Lab Community Hero */}
      <section className="k-shop-hero">
        <div className="max-w-[1380px] mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 k-badge bg-[#d8df3d] text-[#111014] mb-4">
            <span>Z-Electronics Engineering Network</span>
          </div>

          <h1 className="k-display-title text-[clamp(42px,6.2vw,88px)] max-w-4xl">
            Build Real{' '}
            <span className="k-accent-italic inline-block px-3 py-0.5 bg-[#eda2cf] border-2 border-[#111014] rounded-[10px] shadow-[4px_4px_0_0_#111014] -rotate-1">
              Hardware
            </span>{' '}
            Together
          </h1>

          <p className="m-text-5 mt-4 text-[#111014]/80 max-w-2xl">
            Join an active community of embedded firmware engineers, PCB designers,
            robotics builders, and IoT architects shipping real client hardware.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/community/apply" className="m-btn">
              <span>Join the Community</span>
            </Link>
            <Link href="/team/login" className="m-btn-2">
              <span className="m-btn__dot" aria-hidden="true" />
              <span className="m-btn__label">Member Portal Login</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-[1380px] mx-auto px-[var(--space-1)] py-12 space-y-14">
        {/* Open Engineering Opportunities */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <span className="k-badge bg-[#84ade0] text-[#111014] mb-2">
                Live Project Intake
              </span>
              <h2 className="k-display-title text-3xl sm:text-4xl">
                Active Engineering Opportunities
              </h2>
            </div>
            <Link href="/community/apply" className="k-pill !bg-[#d8df3d]">
              Apply to Participate →
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {openProjects.map((proj, i) => (
              <div
                key={proj.id}
                className="k-card p-6"
                data-8b-motion=""
                style={{ '--i': i } as React.CSSProperties}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="k-badge bg-[#e7d9ea] text-[#111014]">
                    {proj.category}
                  </span>
                  <span className="font-mono text-xs font-bold text-[#0b8f6c]">
                    {proj.project_code}
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-1)] text-2xl font-bold uppercase text-[#111014]">
                  {proj.title}
                </h3>
                <p className="text-sm text-[#111014]/75 mt-2">{proj.description}</p>
                <div className="mt-4 pt-3 border-t-2 border-[#111014]/15 flex items-center justify-between text-xs font-bold">
                  <span>Budget: ₹{proj.budget_inr.toLocaleString('en-IN')}</span>
                  <span>Target: {proj.expected_completion}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Public Verified Engineer Profiles */}
        <div>
          <span className="k-badge bg-[#f2913e] text-[#111014] mb-2">
            Verified Contributors
          </span>
          <h2 className="k-display-title text-3xl sm:text-4xl mb-6">
            Engineering Community Roster
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {publicMembers.map((m, i) => (
              <article
                key={m.id}
                className="k-card p-5"
                data-8b-motion=""
                style={{ '--i': i % 6 } as React.CSSProperties}
              >
                <div className="flex items-center gap-3.5 mb-3">
                  <img
                    src={m.avatar_url}
                    alt={m.full_name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-[#111014]"
                  />
                  <div>
                    <h3 className="font-[family-name:var(--font-1)] text-xl font-bold uppercase">
                      {m.full_name}
                    </h3>
                    <p className="text-xs font-semibold text-[#111014]/70">
                      {m.role_title}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-[#111014]/80 mb-3">
                  {m.expertise_summary}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {m.skills.slice(0, 5).map((s) => (
                    <span
                      key={s}
                      className="px-2 py-0.5 rounded-full border border-[#111014] bg-[#f3f3f2] text-[10px] font-bold uppercase"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ZAssistantWidget />
    </KineticShell>
  );
}
