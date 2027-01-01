import React from 'react';
import { redirect } from 'next/navigation';
import { getServerSession, isAdminRole } from '@/lib/auth/session';
import { readDb } from '@/lib/data/ecosystem-store';
import { AdminShell } from '@/components/admin/AdminShell';
import { AdministrationModulesClient } from '@/components/admin/AdministrationModulesClient';

export const dynamic = 'force-dynamic';

export default async function Page() {
  const session = await getServerSession();
  if (!session || !isAdminRole(session.role)) redirect('/admin/login');
  const db = readDb();
  return (
    <AdminShell>
      <AdministrationModulesClient
        mode="permissions"
        roles={db.admin_roles}
        initialSettings={db.site_settings}
        products={db.products}
      />
    </AdminShell>
  );
}
