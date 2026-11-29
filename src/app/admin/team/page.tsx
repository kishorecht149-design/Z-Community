'use client';

import React, { useEffect, useState } from 'react';
import { UserPlus } from 'lucide-react';
import { AdminShell } from '@/components/admin/AdminShell';
import type { CoreTeamMember } from '@/types/ecosystem';

export default function AdminTeamPage() {
  const [members, setMembers] = useState<CoreTeamMember[]>([]);
  const [showInvite, setShowInvite] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [roleTitle, setRoleTitle] = useState('');
  const [skills, setSkills] = useState('');
  const [msg, setMsg] = useState<string | null>(null);

  const load = async () => {
    const res = await fetch('/api/team');
    if (res.status === 403) {
      window.location.href = '/admin/login';
      return;
    }
    const data = await res.json();
    setMembers(data.members || []);
  };

  useEffect(() => {
    load();
  }, []);

  const inviteMember = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/team', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        full_name: fullName,
        email,
        role_title: roleTitle,
        skills,
      }),
    });
    if (res.ok) {
      setShowInvite(false);
      setFullName('');
      setEmail('');
      setRoleTitle('');
      setSkills('');
      setMsg('Core Team member invited and added to roster.');
      load();
    }
  };

  const adjustScore = async (member: CoreTeamMember, delta: number) => {
    const nextAdminReview = Math.max(0, Math.min(100, member.performance.admin_review_score + delta));
    const res = await fetch('/api/team', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        member_id: member.id,
        performance: {
          ...member.performance,
          admin_review_score: nextAdminReview,
        },
        adjustment_reason: `Sujith adjusted Admin Review (20%) by ${delta > 0 ? `+${delta}` : delta}`,
      }),
    });
    if (res.ok) {
      setMsg(`Updated ${member.full_name} performance score.`);
      load();
    }
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#A86C3B]">
              Core Community Management
            </p>
            <h1 className="font-[family-name:var(--font-kalnia)] text-3xl sm:text-4xl font-light mt-1">
              Core Team & Performance
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setShowInvite((s) => !s)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-[#00A6C7] text-[#101D2B] text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>Invite Core Member</span>
          </button>
        </div>

        {msg && (
          <div className="rounded bg-[#192A3D] border border-[#00A6C7] p-3 text-xs text-[#00A6C7]">
            {msg}
          </div>
        )}

        {showInvite && (
          <form
            onSubmit={inviteMember}
            className="rounded-[12px] bg-[#192A3D] border border-[#00A6C7]/45 p-6 grid sm:grid-cols-2 gap-4"
          >
            <input
              required
              placeholder="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2 text-sm"
            />
            <input
              required
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2 text-sm"
            />
            <input
              required
              placeholder="Role Title (e.g. Embedded QA Lead)"
              value={roleTitle}
              onChange={(e) => setRoleTitle(e.target.value)}
              className="bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2 text-sm"
            />
            <input
              required
              placeholder="Skills (comma separated)"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              className="bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2 text-sm"
            />
            <button
              type="submit"
              className="sm:col-span-2 py-2.5 rounded bg-[#00A6C7] text-[#101D2B] text-xs font-semibold uppercase cursor-pointer"
            >
              Send Core Team Invitation
            </button>
          </form>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          {members.map((m) => (
            <div
              key={m.id}
              className="rounded-[12px] bg-[#192A3D] border border-[#F3EDE0]/15 p-6 space-y-4"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src={m.avatar_url}
                    alt={m.full_name}
                    className="w-12 h-12 rounded-full object-cover border border-[#A86C3B]"
                  />
                  <div>
                    <p className="text-xs font-mono text-[#00A6C7]">{m.member_code}</p>
                    <h2 className="font-[family-name:var(--font-kalnia)] text-xl">{m.full_name}</h2>
                    <p className="text-xs text-[#9FB0C2]">{m.role_title}</p>
                  </div>
                </div>
                <span className="font-[family-name:var(--font-kalnia)] text-2xl text-[#00A6C7]">
                  {m.performance.weighted_total}%
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {m.skills.map((s) => (
                  <span key={s} className="rounded bg-[#101D2B] px-2 py-0.5 text-[11px] text-[#9FB0C2]">
                    {s}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#F3EDE0]/10 text-xs">
                <span className="text-[#9FB0C2]">
                  Admin Review (20%): {m.performance.admin_review_score}/100
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => adjustScore(m, 2)}
                    className="px-2.5 py-1 rounded bg-[#101D2B] border border-[#00A6C7]/40 text-[#00A6C7] cursor-pointer"
                  >
                    +2 Review
                  </button>
                  <button
                    type="button"
                    onClick={() => adjustScore(m, -2)}
                    className="px-2.5 py-1 rounded bg-[#101D2B] border border-[#A86C3B]/40 text-[#A86C3B] cursor-pointer"
                  >
                    −2 Review
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
