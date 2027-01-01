import React from 'react';
import { redirect } from 'next/navigation';
import { getServerSession, isAdminRole } from '@/lib/auth/session';
import { readDb } from '@/lib/data/ecosystem-store';
import { AdminShell } from '@/components/admin/AdminShell';
import { EngineerApplicationsClient } from '@/components/admin/EngineerApplicationsClient';

export const dynamic = 'force-dynamic';

export default async function AdminApplicationsPage() {
  const session = await getServerSession();
  if (!session || !isAdminRole(session.role)) {
    redirect('/admin/login');
  }
  const db = readDb();

  return (
    <AdminShell>
      <EngineerApplicationsClient initialApplications={db.engineer_applications} />
    </AdminShell>
  );
}
