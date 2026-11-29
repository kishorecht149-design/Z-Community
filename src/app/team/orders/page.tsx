'use client';

import React, { useEffect, useState } from 'react';
import { TeamShell } from '@/components/team/TeamShell';
import type { Assignment } from '@/types/ecosystem';

export default function TeamOrdersPage() {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [memberName, setMemberName] = useState('Core Member');
  const [roleTitle, setRoleTitle] = useState('Engineering Operations');
  const [findings, setFindings] = useState('');
  const [activeSubmitId, setActiveSubmitId] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const loadData = async () => {
    const [teamRes, asgRes] = await Promise.all([
      fetch('/api/team'),
      fetch('/api/assignments'),
    ]);
    if (teamRes.status === 403) {
      window.location.href = '/team/login';
      return;
    }
    const teamData = await teamRes.json();
    const asgData = await asgRes.json();
    if (teamData.self) {
      setMemberName(teamData.self.full_name);
      setRoleTitle(teamData.self.role_title);
    }
    setAssignments(asgData.assignments || []);
  };

  useEffect(() => {
    loadData();
  }, []);

  const updateStatus = async (assignmentId: string, status: string) => {
    const res = await fetch('/api/assignments', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ assignment_id: assignmentId, status }),
    });
    if (res.ok) {
      setStatusMsg(`Assignment updated to ${status.replace(/_/g, ' ')}.`);
      loadData();
    }
  };

  const submitAudit = async (e: React.FormEvent, assignmentId: string) => {
    e.preventDefault();
    const res = await fetch('/api/audits', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        assignment_id: assignmentId,
        findings,
        checklist: [
          { item: 'Electrical continuity & power rail ripple verified', passed: true },
          { item: 'ESD-safe packaging & batch label verified', passed: true },
          { item: 'Firmware / hardware bench self-test passed', passed: true },
        ],
      }),
    });
    if (res.ok) {
      setActiveSubmitId(null);
      setFindings('');
      setStatusMsg('Audit submitted to Sujith for Admin approval.');
      loadData();
    }
  };

  return (
    <TeamShell memberName={memberName} roleTitle={roleTitle}>
      <div className="space-y-6">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-[#A86C3B]">
            Core Team Operations
          </p>
          <h1 className="font-[family-name:var(--font-kalnia)] text-3xl sm:text-4xl font-light mt-1">
            Assigned Orders & Execution
          </h1>
        </div>

        {statusMsg && (
          <div className="rounded bg-[#192A3D] border border-[#00A6C7] p-3 text-xs text-[#00A6C7]">
            {statusMsg}
          </div>
        )}

        {assignments.length === 0 ? (
          <div className="rounded-[12px] bg-[#192A3D] border border-[#F3EDE0]/15 p-8 text-sm text-[#9FB0C2]">
            No assignments currently queued for your account.
          </div>
        ) : (
          <div className="space-y-4">
            {assignments.map((a) => (
              <div
                key={a.id}
                className="rounded-[12px] bg-[#192A3D] border border-[#F3EDE0]/15 p-6 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-mono text-[#00A6C7]">
                      {a.order_number} · Assigned to {a.team_member_name}
                    </p>
                    <p className="text-sm mt-1">{a.technical_notes}</p>
                    <p className="text-xs text-[#9FB0C2] mt-1">
                      Due: {new Date(a.due_at).toLocaleString('en-IN')}
                    </p>
                  </div>
                  <span className="z-badge bg-[#101D2B] text-[#F3EDE0] border border-[#F3EDE0]/20">
                    {a.status.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-[#F3EDE0]/10">
                  {a.status === 'assigned' && (
                    <button
                      type="button"
                      onClick={() => updateStatus(a.id, 'in_progress')}
                      className="px-4 py-2 rounded bg-[#00A6C7] text-[#101D2B] text-xs font-semibold uppercase tracking-[0.06em] cursor-pointer"
                    >
                      Start Assembly / Verification
                    </button>
                  )}
                  {(a.status === 'in_progress' || a.status === 'assigned' || a.status === 'rework_requested') && (
                    <button
                      type="button"
                      onClick={() => setActiveSubmitId(a.id)}
                      className="px-4 py-2 rounded bg-[#F3EDE0] text-[#101D2B] text-xs font-semibold uppercase tracking-[0.06em] cursor-pointer"
                    >
                      Submit Audit & Evidence
                    </button>
                  )}
                </div>

                {activeSubmitId === a.id && (
                  <form
                    onSubmit={(e) => submitAudit(e, a.id)}
                    className="rounded bg-[#101D2B] p-4 space-y-3 border border-[#00A6C7]/40"
                  >
                    <p className="text-xs uppercase tracking-[0.1em] text-[#00A6C7]">
                      Submit Quality Audit for {a.order_number}
                    </p>
                    <textarea
                      required
                      rows={3}
                      placeholder="Document bench measurements, VNA/oscilloscope readings, and ESD verification..."
                      value={findings}
                      onChange={(e) => setFindings(e.target.value)}
                      className="w-full bg-[#192A3D] border border-[#F3EDE0]/15 rounded p-3 text-sm"
                    />
                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="px-4 py-2 rounded bg-[#00A6C7] text-[#101D2B] text-xs font-semibold uppercase cursor-pointer"
                      >
                        Submit for Admin Approval
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveSubmitId(null)}
                        className="px-4 py-2 rounded border border-[#F3EDE0]/20 text-xs cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </TeamShell>
  );
}
