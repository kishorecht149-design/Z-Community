'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/storefront/Navbar';
import { Footer } from '@/components/storefront/Footer';

export default function CustomProjectPage() {
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [category, setCategory] = useState('Custom PCB & Embedded Firmware');
  const [title, setTitle] = useState('');
  const [requirements, setRequirements] = useState('');
  const [budget, setBudget] = useState('45000');
  const [docName, setDocName] = useState('');
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch('/api/projects/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contact_name: contactName,
          contact_email: contactEmail,
          organization,
          category,
          title,
          requirements,
          budget_inr: Number(budget),
          reference_doc_name: docName || undefined,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setSubmittedCode(data.project_request.request_code);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#101D2B] text-[#F3EDE0]">
      <Navbar />
      <main className="flex-1 z-gutter py-12 max-w-4xl">
        <p className="text-xs uppercase tracking-[0.18em] text-[#A86C3B] mb-2">
          Z-Electronics Custom Hardware Lab
        </p>
        <h1 className="font-[family-name:var(--font-kalnia)] text-4xl sm:text-5xl font-light mb-4">
          Request a Custom Engineering Project
        </h1>
        <p className="text-sm text-[#9FB0C2] mb-8">
          Submit your electrical requirements, target budget, and reference schematic or BOM.
          Sujith and our Core Team will review and issue a formal quotation within 48 hours.
        </p>

        {submittedCode ? (
          <div className="rounded-[12px] bg-[#192A3D] border border-[#00A6C7] p-8 space-y-3">
            <p className="text-xs uppercase tracking-[0.14em] text-[#00A6C7]">Quotation Request Logged</p>
            <h2 className="font-[family-name:var(--font-kalnia)] text-3xl">{submittedCode}</h2>
            <p className="text-sm text-[#9FB0C2]">
              Your project request has been routed directly to the Admin Command Centre for technical
              feasibility review and quotation.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-[12px] bg-[#192A3D] border border-[#F3EDE0]/15 p-6 md:p-8 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                required
                placeholder="Your Full Name"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                className="bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2.5 text-sm"
              />
              <input
                required
                type="email"
                placeholder="Email Address"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                className="bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <input
                placeholder="Organization / University Lab (Optional)"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                className="bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2.5 text-sm"
              />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2.5 text-sm"
              >
                <option>Custom PCB & Embedded Firmware</option>
                <option>RF & LoRa Telemetry System</option>
                <option>Power Electronics & BMS</option>
                <option>Automated Test & QA Jig</option>
              </select>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <input
                required
                placeholder="Project Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2.5 text-sm"
              />
              <input
                required
                type="number"
                placeholder="Target Budget (INR)"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2.5 text-sm"
              />
            </div>

            <textarea
              required
              rows={5}
              placeholder="Describe operating voltage, sensor interfaces, enclosure constraints, and deliverables..."
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              className="w-full bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2.5 text-sm"
            />

            <div>
              <label className="block text-xs text-[#9FB0C2] mb-1.5">
                Attach Reference Document / Schematic (PDF, Gerber ZIP)
              </label>
              <input
                type="file"
                onChange={(e) => setDocName(e.target.files?.[0]?.name || '')}
                className="text-xs text-[#9FB0C2]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="z-btn-primary"
            >
              <span>{submitting ? 'Submitting…' : 'Submit Quotation Request'}</span>
              <span className="z-btn-dot" />
            </button>
          </form>
        )}
      </main>
      <Footer />
    </div>
  );
}
