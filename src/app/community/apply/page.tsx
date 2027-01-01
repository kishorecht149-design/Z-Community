'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { KineticShell } from '@/components/storefront/KineticShell';
import '@/app/kinetic-home.css';

export default function CommunityApplyPage() {
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    education_or_background: '',
    specialisation: 'Embedded Firmware & ESP32',
    skills: 'ESP32, Embedded C, KiCad, Python',
    experience_years: 2,
    portfolio_url: '',
    github_url: '',
    linkedin_url: '',
    availability: 'part_time',
    areas_of_interest: 'IoT Projects, Robotics, PCB Design',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/community/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Failed to submit application');
        return;
      }
      setSubmittedCode(data.application.id);
    } catch {
      setError('Network error submitting application.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KineticShell activeRoute="/community">
      <section className="max-w-3xl mx-auto px-[var(--space-1)] py-12">
        <Link href="/community" className="k-pill mb-6 inline-flex">
          ← Back to Engineering Community
        </Link>

        <div className="k-panel p-7 sm:p-9 space-y-6">
          <div>
            <span className="k-badge bg-[#d8df3d] text-[#111014] mb-3">
              Community Onboarding
            </span>
            <h1 className="k-display-title text-3xl sm:text-5xl">
              Apply to Join Z-Electronics Engineers
            </h1>
            <p className="text-sm text-[#111014]/75 mt-2">
              Approved applicants receive authenticated workspace access to collaborate
              on client hardware &amp; IoT engineering projects.
            </p>
          </div>

          {submittedCode ? (
            <div className="rounded-[10px] border-2 border-[#111014] bg-[#d8df3d] p-6 space-y-3">
              <h2 className="k-display-title text-2xl">Application Received!</h2>
              <p className="text-sm font-medium">
                Reference ID: <strong className="font-mono">{submittedCode}</strong>.
                Our Admin &amp; Engineering Lead will review your profile and notify
                you once provisioned.
              </p>
              <Link href="/community" className="m-btn-2 inline-flex">
                <span className="m-btn__dot" aria-hidden="true" />
                <span className="m-btn__label">Return to Community</span>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 rounded-[8px] border-2 border-[#111014] bg-[#eda2cf] text-xs font-bold">
                  {error}
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase mb-1.5">
                    Full Name *
                  </label>
                  <input
                    required
                    value={form.full_name}
                    onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                    className="k-input px-3 py-2.5"
                    placeholder="e.g., Siddharth Rao"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="k-input px-3 py-2.5"
                    placeholder="you@domain.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase mb-1.5">
                    Phone / WhatsApp
                  </label>
                  <input
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="k-input px-3 py-2.5"
                    placeholder="+91 98..."
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase mb-1.5">
                    Primary Specialisation *
                  </label>
                  <input
                    required
                    value={form.specialisation}
                    onChange={(e) => setForm({ ...form, specialisation: e.target.value })}
                    className="k-input px-3 py-2.5"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase mb-1.5">
                  Education / Engineering Background
                </label>
                <input
                  value={form.education_or_background}
                  onChange={(e) =>
                    setForm({ ...form, education_or_background: e.target.value })
                  }
                  className="k-input px-3 py-2.5"
                  placeholder="Degree, lab, or industry experience"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase mb-1.5">
                    Technical Skills (comma-separated)
                  </label>
                  <input
                    value={form.skills}
                    onChange={(e) => setForm({ ...form, skills: e.target.value })}
                    className="k-input px-3 py-2.5"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase mb-1.5">
                    Availability
                  </label>
                  <select
                    value={form.availability}
                    onChange={(e) => setForm({ ...form, availability: e.target.value })}
                    className="k-input px-3 py-2.5"
                  >
                    <option value="part_time">Part-Time / Project Basis</option>
                    <option value="full_time">Full-Time</option>
                    <option value="weekends">Weekends Only</option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase mb-1.5">
                    Portfolio URL
                  </label>
                  <input
                    value={form.portfolio_url}
                    onChange={(e) => setForm({ ...form, portfolio_url: e.target.value })}
                    className="k-input px-3 py-2.5"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase mb-1.5">
                    GitHub URL
                  </label>
                  <input
                    value={form.github_url}
                    onChange={(e) => setForm({ ...form, github_url: e.target.value })}
                    className="k-input px-3 py-2.5"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase mb-1.5">
                    Experience (Years)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={form.experience_years}
                    onChange={(e) =>
                      setForm({ ...form, experience_years: Number(e.target.value) })
                    }
                    className="k-input px-3 py-2.5"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="m-btn w-full justify-center"
              >
                <span>{submitting ? 'Submitting...' : 'Submit Engineer Application'}</span>
              </button>
            </form>
          )}
        </div>
      </section>
    </KineticShell>
  );
}
