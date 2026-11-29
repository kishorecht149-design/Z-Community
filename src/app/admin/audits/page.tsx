'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { AdminShell } from '@/components/admin/AdminShell';
import type { AuditRecord } from '@/types/ecosystem';

export default function AdminAuditsPage() {
  const [audits, setAudits] = useState<AuditRecord[]>([]);
  const [msg, setMsg] = useState<string | null>(null);

  const load = async () => {
    const res = await fetch('/api/audits');
    if (res.status === 403) {
      window.location.href = '/admin/login';
      return;
    }
    const data = await res.json();
    setAudits(data.audits || []);
  };

  useEffect(() => {
    load();
  }, []);

  const reviewAudit = async (auditId: string, status: 'approved' | 'revision_required') => {
    const res = await fetch('/api/audits', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        audit_id: auditId,
        status,
        reviewer_notes:
          status === 'approved'
            ? 'Verified and approved by Sujith for customer dispatch.'
            : 'Please re-verify measurements and attach updated plot.',
      }),
    });
    if (res.ok) {
      setMsg(`Audit updated to ${status.replace('_', ' ')}.`);
      load();
    }
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-[#A86C3B]">
            Quality Gate & Dispatch Sign-Off
          </p>
          <h1 className="font-[family-name:var(--font-kalnia)] text-3xl sm:text-4xl font-light mt-1">
            Audit Approvals
          </h1>
        </div>

        {msg && (
          <div className="rounded bg-[#192A3D] border border-[#00A6C7] p-3 text-xs text-[#00A6C7]">
            {msg}
          </div>
        )}

        <div className="space-y-4">
          {audits.map((a) => (
            <div
              key={a.id}
              className="rounded-[12px] bg-[#192A3D] border border-[#F3EDE0]/15 p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-mono text-[#00A6C7]">
                    {a.audit_code} · Order {a.order_number}
                  </p>
                  <h2 className="font-[family-name:var(--font-kalnia)] text-2xl mt-1">
                    {a.team_member_name}
                  </h2>
                </div>
                <span className="z-badge bg-[#101D2B] text-[#F3EDE0] border border-[#F3EDE0]/20">
                  {a.status.replace(/_/g, ' ')}
                </span>
              </div>

              <p className="text-sm text-[#F3EDE0]/90">{a.findings}</p>

              {a.status === 'pending_review' && (
                <div className="flex flex-wrap gap-3 pt-2 border-t border-[#F3EDE0]/10">
                  <button
                    type="button"
                    onClick={() => reviewAudit(a.id, 'approved')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#00A6C7] text-[#101D2B] text-xs font-semibold uppercase cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Approve & Release Order</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => reviewAudit(a.id, 'revision_required')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-[#A86C3B] text-[#A86C3B] text-xs font-semibold uppercase cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Request Revision</span>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
