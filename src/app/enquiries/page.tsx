'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/storefront/Navbar';
import { Footer } from '@/components/storefront/Footer';

export default function EnquiriesPage() {
  const [enquiryType, setEnquiryType] = useState<'college' | 'bulk' | 'institutional'>('college');
  const [org, setOrg] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [qty, setQty] = useState('100');
  const [details, setDetails] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/projects/requests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        kind: 'institutional_enquiry',
        enquiry_type: enquiryType,
        organization_name: org,
        contact_name: name,
        contact_email: email,
        estimated_quantity: Number(qty),
        details,
      }),
    });
    if (res.ok) setSent(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#101D2B] text-[#F3EDE0]">
      <Navbar />
      <main className="flex-1 z-gutter py-12 max-w-3xl">
        <p className="text-xs uppercase tracking-[0.18em] text-[#A86C3B] mb-2">
          Universities, R&D Labs & Volume OEMs
        </p>
        <h1 className="font-[family-name:var(--font-kalnia)] text-4xl sm:text-5xl font-light mb-6">
          Bulk & Institutional Enquiries
        </h1>

        {sent ? (
          <div className="rounded-[12px] bg-[#192A3D] border border-[#00A6C7] p-8">
            <h2 className="font-[family-name:var(--font-kalnia)] text-2xl text-[#00A6C7]">
              Institutional Enquiry Received
            </h2>
            <p className="text-sm text-[#9FB0C2] mt-2">
              Our Bengaluru procurement team will respond with tiered volume pricing and GST
              proforma invoice details.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-[12px] bg-[#192A3D] border border-[#F3EDE0]/15 p-6 md:p-8 space-y-4"
          >
            <select
              value={enquiryType}
              onChange={(e) => setEnquiryType(e.target.value as 'college' | 'bulk' | 'institutional')}
              className="w-full bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2.5 text-sm"
            >
              <option value="college">College / University Electronics Lab</option>
              <option value="bulk">Bulk Component Reel / Tray Order</option>
              <option value="institutional">Government / R&D Institution</option>
            </select>
            <input
              required
              placeholder="College / Institution / Company Name"
              value={org}
              onChange={(e) => setOrg(e.target.value)}
              className="w-full bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2.5 text-sm"
            />
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                required
                placeholder="Contact Person"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2.5 text-sm"
              />
              <input
                required
                type="email"
                placeholder="Official Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2.5 text-sm"
              />
            </div>
            <input
              type="number"
              placeholder="Estimated Total Units"
              value={qty}
              onChange={(e) => setQty(e.target.value)}
              className="w-full bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2.5 text-sm"
            />
            <textarea
              required
              rows={4}
              placeholder="List SKUs, lab kit requirements, or tender specifications..."
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              className="w-full bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2.5 text-sm"
            />
            <button type="submit" className="z-btn-primary">
              <span>Submit Institutional Enquiry</span>
              <span className="z-btn-dot" />
            </button>
          </form>
        )}
      </main>
      <Footer />
    </div>
  );
}
