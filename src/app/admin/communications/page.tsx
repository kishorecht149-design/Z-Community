import React from 'react';
import { redirect } from 'next/navigation';
import { getServerSession, isAdminRole } from '@/lib/auth/session';
import { readDb } from '@/lib/data/ecosystem-store';
import { AdminShell } from '@/components/admin/AdminShell';
import { ProcurementAndCxClient } from '@/components/admin/ProcurementAndCxClient';

export const dynamic = 'force-dynamic';

export default async function Page() {
  const session = await getServerSession();
  if (!session || !isAdminRole(session.role)) redirect('/admin/login');
  const db = readDb();
  return (
    <AdminShell>
      <ProcurementAndCxClient
        mode="communications"
        initialSuppliers={db.suppliers}
        initialPOs={db.purchase_orders}
        initialTickets={db.support_tickets}
        initialPromotions={db.promotions}
        initialNotifications={db.notifications}
        initialNotificationLogs={db.notification_logs}
        products={db.products}
      />
    </AdminShell>
  );
}
