import React from 'react';
import { redirect } from 'next/navigation';
import { getServerSession, isAdminRole } from '@/lib/auth/session';
import { readDb } from '@/lib/data/ecosystem-store';
import { AdminShell } from '@/components/admin/AdminShell';
import { EngineeringModulesClient } from '@/components/admin/EngineeringModulesClient';

export const dynamic = 'force-dynamic';

export default async function Page() {
  const session = await getServerSession();
  if (!session || !isAdminRole(session.role)) redirect('/admin/login');
  const db = readDb();
  return (
    <AdminShell>
      <EngineeringModulesClient
        mode="project-requests"
        initialRequests={db.project_requests}
        initialProjects={db.active_projects}
        initialTasks={db.project_tasks}
        initialQuotations={db.quotations}
        initialAllocations={db.component_allocations}
        initialDeliverables={db.workspace_deliverables}
        teamMembers={db.team_members}
        products={db.products}
      />
    </AdminShell>
  );
}
