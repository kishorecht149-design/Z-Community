'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { TeamShell } from '@/components/team/TeamShell';
import type { AuditRecord } from '@/types/ecosystem';

export default function TeamAuditsPage() {
  const [audits, setAudits] = useState<AuditRecord[]>([]);
  const [memberName, setMemberName] = useState('Core Member');

  useEffect(() => {
    fetch('/api/team')
      .then((r) => {
        if (r.status === 403) window.location.href = '/team/login';
        return r.json();
      })
      .then((d) => {
        if (d.self) setMemberName(d.self.full_name);
      });

    fetch('/api/audits')
      .then((r) => r.json())
      .then((d) => setAudits(d.audits || []));
  }, []);

  return (
    <TeamShell memberName={memberName} roleTitle="Quality Audits">
      <div className="space-y-6">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-[#A86C3B]">
            Audit & Verification History
          </p>
          <h1 className="font-[family-name:var(--font-kalnia)] text-3xl sm:text-4xl font-light mt-1">
            Submitted Quality Audits
          </h1>
        </div>

        <div className="space-y-4">
          {audits.map((aud) => (
            <article
              key={aud.id}
              className="rounded-[12px] bg-[#192A3D] border border-[#F3EDE0]/15 p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-mono text-[#00A6C7]">
                    {aud.audit_code} · Order {aud.order_number}
                  </p>
                  <h2 className="font-[family-name:var(--font-kalnia)] text-xl mt-1">
                    Assigned Member: {aud.team_member_name}
                  </h2>
                </div>
                <span className="z-badge bg-[#101D2B] text-[#F3EDE0] border border-[#F3EDE0]/20">
                  {aud.status === 'approved' ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00A6C7]" />
                  ) : aud.status === 'revision_required' ? (
                    <AlertCircle className="w-3.5 h-3.5 text-red-400" />
                  ) : (
                    <Clock className="w-3.5 h-3.5 text-[#A86C3B]" />
                  )}
                  {aud.status.replace(/_/g, ' ')}
                </span>
              </div>

              <p className="text-sm text-[#F3EDE0]/90">{aud.findings}</p>

              <ul className="grid sm:grid-cols-2 gap-2 text-xs">
                {aud.checklist.map((c, idx) => (
                  <li
                    key={idx}
                    className="rounded bg-[#101D2B] px-3 py-2 flex items-center gap-2 text-[#9FB0C2]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00A6C7] shrink-0" />
                    <span>{c.item}</span>
                  </li>
                ))}
              </ul>

              {aud.reviewer_name && (
                <p className="text-xs text-[#9FB0C2] pt-2 border-t border-[#F3EDE0]/10">
                  Reviewed by <strong className="text-[#F3EDE0]">{aud.reviewer_name}</strong>
                  {aud.approved_at ? ` on ${new Date(aud.approved_at).toLocaleDateString('en-IN')}` : ''}
                  {aud.reviewer_notes ? ` — "${aud.reviewer_notes}"` : ''}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </TeamShell>
  );
}
