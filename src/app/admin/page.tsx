import React from 'react';
import { redirect } from 'next/navigation';
import { getServerSession, isAdminRole } from '@/lib/auth/session';
import { readDb } from '@/lib/data/ecosystem-store';
import { AdminShell } from '@/components/admin/AdminShell';
import { AdminOverviewClient } from '@/components/admin/AdminOverviewClient';

export const dynamic = 'force-dynamic';

export default async function AdminOverviewPage() {
  const session = await getServerSession();
  if (!session || !isAdminRole(session.role)) {
    redirect('/admin/login');
  }

  const db = readDb();

  return (
    <AdminShell>
      <AdminOverviewClient
        products={db.products}
        orders={db.orders}
        teamMembers={db.team_members}
        audits={db.audits}
        projectRequests={db.project_requests}
        activeProjects={db.active_projects}
        quotations={db.quotations}
        allocations={db.component_allocations}
      />
    </AdminShell>
  );
}
