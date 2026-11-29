import React from 'react';
import { redirect } from 'next/navigation';
import { getServerSession, isAdminRole } from '@/lib/auth/session';
import { readDb } from '@/lib/data/ecosystem-store';
import { AdminShell } from '@/components/admin/AdminShell';

export const dynamic = 'force-dynamic';

export default async function AdminLogsPage() {
  const session = await getServerSession();
  if (!session || !isAdminRole(session.role)) {
    redirect('/admin/login');
  }

  const db = readDb();

  return (
    <AdminShell>
      <div className="space-y-6">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-[#A86C3B]">
            Append-Only Audit Trail
          </p>
          <h1 className="font-[family-name:var(--font-kalnia)] text-3xl sm:text-4xl font-light mt-1">
            Immutable Activity Logs
          </h1>
          <p className="text-xs text-[#9FB0C2] mt-1">
            Protected by PostgreSQL BEFORE UPDATE/DELETE trigger in production.
          </p>
        </div>

        <div className="space-y-3">
          {db.activity_logs.map((log) => (
            <div
              key={log.id}
              className="rounded-[10px] bg-[#192A3D] border border-[#F3EDE0]/15 p-4 text-xs space-y-2"
            >
              <div className="flex flex-wrap justify-between gap-2">
                <span className="font-mono text-[#00A6C7]">
                  {log.action} · {log.entity_type} ({log.entity_id})
                </span>
                <span className="text-[#9FB0C2]">
                  {log.actor_name} · {new Date(log.created_at).toLocaleString('en-IN')}
                </span>
              </div>
              <div className="grid sm:grid-cols-2 gap-2">
                <pre className="rounded bg-[#101D2B] p-2.5 overflow-x-auto text-[11px] text-[#9FB0C2]">
                  Prev: {JSON.stringify(log.previous_value)}
                </pre>
                <pre className="rounded bg-[#101D2B] p-2.5 overflow-x-auto text-[11px] text-[#F3EDE0]">
                  New: {JSON.stringify(log.new_value)}
                </pre>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
