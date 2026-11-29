import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { appendActivityLog, readDb, writeDb } from '@/lib/data/ecosystem-store';
import { getServerSession, isAdminRole, isCoreTeamRole } from '@/lib/auth/session';

export async function GET() {
  const session = await getServerSession();
  if (!session || !isCoreTeamRole(session.role)) {
    return NextResponse.json({ error: 'Core Team authorization required' }, { status: 403 });
  }

  const db = readDb();
  const audits = isAdminRole(session.role)
    ? db.audits
    : db.audits.filter((a) => a.team_member_id === session.team_member_id);

  return NextResponse.json({ audits });
}

export async function POST(req: Request) {
  const session = await getServerSession();
  if (!session || !isCoreTeamRole(session.role)) {
    return NextResponse.json({ error: 'Core Team authorization required' }, { status: 403 });
  }

  const body = await req.json();
  const db = readDb();
  const assignment = db.assignments.find((a) => a.id === body.assignment_id);
  if (!assignment) {
    return NextResponse.json({ error: 'Assignment not found' }, { status: 404 });
  }

  const audit = {
    id: `aud-${crypto.randomUUID().slice(0, 8)}`,
    audit_code: `AUD-2026-0${302 + db.audits.length}`,
    assignment_id: assignment.id,
    order_id: assignment.order_id,
    order_number: assignment.order_number,
    team_member_id: assignment.team_member_id,
    team_member_name: assignment.team_member_name,
    checklist: body.checklist || [
      { item: 'Electrical continuity & rail voltage verified', passed: true },
      { item: 'ESD-safe packaging & batch label attached', passed: true },
    ],
    findings: body.findings || 'Bench verification completed within tolerance.',
    evidence_urls: body.evidence_urls || [],
    status: 'pending_review' as const,
    created_at: new Date().toISOString(),
  };

  db.audits.unshift(audit);
  assignment.status = 'ready_for_audit';
  assignment.updated_at = new Date().toISOString();

  const order = db.orders.find((o) => o.id === assignment.order_id);
  if (order) {
    order.status = 'audit_submitted';
    order.updated_at = new Date().toISOString();
  }

  db.notifications.unshift({
    id: `notif-${crypto.randomUUID().slice(0, 8)}`,
    recipient_id: 'sujith',
    title: `Audit Submitted: ${audit.audit_code}`,
    body: `${assignment.team_member_name} submitted audit for ${assignment.order_number}.`,
    category: 'audit',
    link_url: '/admin/audits',
    is_read: false,
    created_at: new Date().toISOString(),
  });

  writeDb(db);
  return NextResponse.json({ audit }, { status: 201 });
}

export async function PATCH(req: Request) {
  const session = await getServerSession();
  if (!session || !isAdminRole(session.role)) {
    return NextResponse.json({ error: 'Admin authorization required to approve audits' }, { status: 403 });
  }

  const body = await req.json();
  const db = readDb();
  const audit = db.audits.find((a) => a.id === body.audit_id);
  if (!audit) {
    return NextResponse.json({ error: 'Audit not found' }, { status: 404 });
  }

  const prevStatus = audit.status;
  audit.status = body.status; // 'approved' | 'revision_required'
  audit.reviewer_name = session.name;
  audit.reviewer_notes = body.reviewer_notes || '';
  if (body.status === 'approved') {
    audit.approved_at = new Date().toISOString();
  }

  const assignment = db.assignments.find((a) => a.id === audit.assignment_id);
  const order = db.orders.find((o) => o.id === audit.order_id);
  const member = db.team_members.find((m) => m.id === audit.team_member_id);

  if (body.status === 'approved') {
    if (assignment) assignment.status = 'approved';
    if (order) {
      order.status = 'approved';
      order.updated_at = new Date().toISOString();
    }
    if (member) {
      member.completed_orders_count += 1;
      member.pending_assignments_count = Math.max(0, member.pending_assignments_count - 1);
      member.audits_completed_count += 1;
    }
  } else if (body.status === 'revision_required') {
    if (assignment) assignment.status = 'rework_requested';
  }

  appendActivityLog(db, {
    actor_name: session.name,
    action: body.status === 'approved' ? 'APPROVE_AUDIT' : 'REQUEST_AUDIT_REVISION',
    entity_type: 'audit',
    entity_id: audit.audit_code,
    previous_value: { status: prevStatus },
    new_value: { status: audit.status, order_number: audit.order_number },
  });
  writeDb(db);

  return NextResponse.json({ audit, order });
}
