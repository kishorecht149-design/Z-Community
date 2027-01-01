import React from 'react';
import { redirect } from 'next/navigation';
import { getServerSession, isAdminRole } from '@/lib/auth/session';
import { readDb } from '@/lib/data/ecosystem-store';
import { AdminShell } from '@/components/admin/AdminShell';
import { EcommerceModulesClient } from '@/components/admin/EcommerceModulesClient';

export const dynamic = 'force-dynamic';

export default async function Page() {
  const session = await getServerSession();
  if (!session || !isAdminRole(session.role)) redirect('/admin/login');
  const db = readDb();
  return (
    <AdminShell>
      <EcommerceModulesClient
        mode="categories"
        initialCategories={db.categories}
        initialBrands={db.brands}
        orders={db.orders}
        products={db.products}
        quotations={db.quotations}
        purchaseOrders={db.purchase_orders}
        activeProjects={db.active_projects}
      />
    </AdminShell>
  );
}
