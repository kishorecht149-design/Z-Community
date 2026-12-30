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
  const totalRevenue = db.orders
    .filter((o) => o.payment_status === 'captured')
    .reduce((sum, o) => sum + o.total_inr, 0);
  const pendingOrders = db.orders.filter(
    (o) => !['delivered', 'cancelled', 'refunded'].includes(o.status)
  ).length;
  const completedOrders = db.orders.filter((o) =>
    ['approved', 'shipped', 'delivered'].includes(o.status)
  ).length;

  return (
    <AdminShell>
      <AdminOverviewClient
        totalRevenue={totalRevenue}
        totalOrders={db.orders.length}
        pendingOrders={pendingOrders}
        completedOrders={completedOrders}
        products={db.products}
        orders={db.orders}
        teamMembers={db.team_members}
        audits={db.audits}
      />
    </AdminShell>
  );
}
