import React from 'react';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { Award, Bell, CheckCircle2, Clock } from 'lucide-react';
import { getServerSession, isCoreTeamRole } from '@/lib/auth/session';
import { readDb } from '@/lib/data/ecosystem-store';
import { TeamShell } from '@/components/team/TeamShell';

export const dynamic = 'force-dynamic';

export default async function CoreTeamDashboardPage() {
  const session = await getServerSession();
  if (!session || !isCoreTeamRole(session.role)) {
    redirect('/team/login');
  }

  const db = readDb();
  const member =
    db.team_members.find((m) => m.id === session.team_member_id) || db.team_members[0];

  const myAssignments = db.assignments.filter((a) => a.team_member_id === member.id);
  const myNotifications = db.notifications.filter(
    (n) => n.recipient_id === member.id || (session.role === 'super_admin' && n.recipient_id === 'sujith')
  );

  return (
    <TeamShell memberName={member.full_name} roleTitle={member.role_title}>
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#A86C3B]">
              Core Member Workspace · {member.member_code}
            </p>
            <h1 className="font-[family-name:var(--font-kalnia)] text-3xl sm:text-4xl font-light mt-1">
              Welcome, {member.full_name}
            </h1>
          </div>
          <span className="z-badge bg-[#192A3D] text-[#00A6C7] border border-[#00A6C7]/40">
            Joined {member.join_date} · {member.availability_status}
          </span>
        </div>

        {/* KPI Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            { label: 'Total Assigned Orders', value: member.assigned_orders_count },
            { label: 'Completed Orders', value: member.completed_orders_count },
            { label: 'Pending Assignments', value: member.pending_assignments_count },
            { label: 'Audits Completed', value: member.audits_completed_count },
            { label: 'Performance Score', value: `${member.performance.weighted_total}%`, accent: true },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-[10px] bg-[#192A3D] border border-[#F3EDE0]/15 p-5"
            >
              <p className="text-[11px] uppercase tracking-[0.1em] text-[#9FB0C2]">{stat.label}</p>
              <p
                className={`font-[family-name:var(--font-kalnia)] text-3xl mt-2 ${
                  stat.accent ? 'text-[#00A6C7]' : 'text-[#F3EDE0]'
                }`}
              >
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Transparent Configurable Performance Breakdown */}
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-[12px] bg-[#192A3D] border border-[#F3EDE0]/15 p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-[family-name:var(--font-kalnia)] text-2xl">
                Transparent Performance Breakdown
              </h2>
              <span className="text-xs text-[#9FB0C2]">Recorded Operational Data</span>
            </div>

            <div className="space-y-4">
              {[
                { label: 'Quality (35%)', score: member.performance.quality_score, weight: '35%' },
                { label: 'Timeliness (25%)', score: member.performance.timeliness_score, weight: '25%' },
                { label: 'Audit Performance (20%)', score: member.performance.audit_score, weight: '20%' },
                { label: 'Admin Review (20%)', score: member.performance.admin_review_score, weight: '20%' },
              ].map((row) => (
                <div key={row.label}>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span>{row.label}</span>
                    <span className="font-semibold text-[#00A6C7]">{row.score} / 100</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#101D2B] overflow-hidden">
                    <div
                      className="h-full bg-[#00A6C7] rounded-full"
                      style={{ width: `${row.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {member.admin_feedback.length > 0 && (
              <div className="pt-4 border-t border-[#F3EDE0]/10">
                <p className="text-xs uppercase tracking-[0.12em] text-[#A86C3B] mb-2">
                  Latest Admin Feedback
                </p>
                {member.admin_feedback.map((fb) => (
                  <div key={fb.id} className="rounded bg-[#101D2B] p-3 text-xs text-[#F3EDE0]/90">
                    <p>“{fb.comment}”</p>
                    <p className="text-[#9FB0C2] mt-1">— {fb.author_name}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Profile, Skills & Notifications */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-[12px] bg-[#F3EDE0] text-[#101D2B] p-6">
              <div className="flex items-center gap-4">
                <img
                  src={member.avatar_url}
                  alt={member.full_name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-[#A86C3B]"
                />
                <div>
                  <h3 className="font-[family-name:var(--font-kalnia)] text-xl">
                    {member.full_name}
                  </h3>
                  <p className="text-xs text-[#5C5349]">{member.role_title}</p>
                </div>
              </div>
              <p className="text-xs text-[#5C5349] mt-3 leading-relaxed">
                {member.expertise_summary}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {member.skills.map((s) => (
                  <span
                    key={s}
                    className="rounded bg-[#101D2B] text-[#F3EDE0] px-2.5 py-1 text-[11px]"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-[#101D2B]/15 space-y-1">
                {member.achievements.map((a) => (
                  <p key={a} className="flex items-center gap-1.5 text-xs font-medium">
                    <Award className="w-3.5 h-3.5 text-[#A86C3B]" />
                    <span>{a}</span>
                  </p>
                ))}
              </div>
            </div>

            <div className="rounded-[12px] bg-[#192A3D] border border-[#F3EDE0]/15 p-6">
              <div className="flex items-center gap-2 mb-3">
                <Bell className="w-4 h-4 text-[#00A6C7]" />
                <h3 className="font-[family-name:var(--font-kalnia)] text-xl">Notifications</h3>
              </div>
              {myNotifications.length === 0 ? (
                <p className="text-xs text-[#9FB0C2]">No unread notifications.</p>
              ) : (
                <div className="space-y-2.5">
                  {myNotifications.slice(0, 4).map((n) => (
                    <div key={n.id} className="rounded bg-[#101D2B] p-3 text-xs">
                      <p className="font-semibold text-[#00A6C7]">{n.title}</p>
                      <p className="text-[#9FB0C2] mt-0.5">{n.body}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Active Assignments Preview */}
        <div className="rounded-[12px] bg-[#192A3D] border border-[#F3EDE0]/15 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-[family-name:var(--font-kalnia)] text-2xl">Active Assignments</h2>
            <Link href="/team/orders" className="text-xs text-[#00A6C7] hover:underline">
              Manage All Orders →
            </Link>
          </div>
          {myAssignments.length === 0 ? (
            <p className="text-sm text-[#9FB0C2]">No active order assignments in your queue.</p>
          ) : (
            <div className="space-y-3">
              {myAssignments.map((a) => (
                <div
                  key={a.id}
                  className="rounded bg-[#101D2B] p-4 flex flex-wrap items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-xs font-mono text-[#00A6C7]">{a.order_number}</p>
                    <p className="text-sm mt-0.5">{a.technical_notes}</p>
                  </div>
                  <span className="z-badge bg-[#192A3D] text-[#F3EDE0] border border-[#F3EDE0]/20">
                    {a.status === 'approved' ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#00A6C7]" />
                    ) : (
                      <Clock className="w-3.5 h-3.5 text-[#A86C3B]" />
                    )}
                    {a.status.replace(/_/g, ' ')}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </TeamShell>
  );
}
