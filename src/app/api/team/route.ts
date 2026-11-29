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
  if (isAdminRole(session.role)) {
    return NextResponse.json({ members: db.team_members, notifications: db.notifications.filter((n) => n.recipient_id === 'sujith') });
  }

  const self = db.team_members.find((m) => m.id === session.team_member_id);
  const directory = db.team_members
    .filter((m) => m.is_active)
    .map((m) => ({
      ...m,
      // Only expose own performance & feedback to non-admin Core Members
      performance: m.id === session.team_member_id ? m.performance : undefined,
      admin_feedback: m.id === session.team_member_id ? m.admin_feedback : [],
    }));

  return NextResponse.json({
    self,
    members: directory,
    notifications: db.notifications.filter((n) => n.recipient_id === session.team_member_id),
  });
}

export async function POST(req: Request) {
  const session = await getServerSession();
  if (!session || !isAdminRole(session.role)) {
    return NextResponse.json({ error: 'Admin authorization required' }, { status: 403 });
  }

  const body = await req.json();
  const db = readDb();

  const newMember = {
    id: `tm-${crypto.randomUUID().slice(0, 8)}`,
    member_code: `ZC-0${db.team_members.length + 1}`,
    full_name: body.full_name,
    email: body.email,
    role_title: body.role_title || 'Core Electronics Engineer',
    skills: Array.isArray(body.skills) ? body.skills : String(body.skills || '').split(',').map((s: string) => s.trim()).filter(Boolean),
    expertise_summary: body.expertise_summary || 'Embedded hardware & quality verification engineer.',
    avatar_url: body.avatar_url || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    join_date: new Date().toISOString().slice(0, 10),
    availability_status: 'available' as const,
    max_concurrent_assignments: 4,
    assigned_orders_count: 0,
    completed_orders_count: 0,
    pending_assignments_count: 0,
    audits_completed_count: 0,
    achievements: ['Invited to Z-Electronics Core Team'],
    performance: {
      quality_score: 90,
      timeliness_score: 90,
      audit_score: 90,
      admin_review_score: 90,
      weighted_total: 90,
    },
    admin_feedback: [],
    is_active: true,
  };

  db.team_members.push(newMember);
  appendActivityLog(db, {
    actor_name: session.name,
    action: 'INVITE_CORE_MEMBER',
    entity_type: 'team_member',
    entity_id: newMember.member_code,
    previous_value: null,
    new_value: { full_name: newMember.full_name, role_title: newMember.role_title },
  });
  writeDb(db);

  return NextResponse.json({ member: newMember }, { status: 201 });
}

export async function PATCH(req: Request) {
  const session = await getServerSession();
  if (!session || !isAdminRole(session.role)) {
    return NextResponse.json({ error: 'Admin authorization required' }, { status: 403 });
  }

  const body = await req.json();
  const db = readDb();
  const member = db.team_members.find((m) => m.id === body.member_id);
  if (!member) {
    return NextResponse.json({ error: 'Core Member not found' }, { status: 404 });
  }

  const prevSnapshot = {
    is_active: member.is_active,
    weighted_total: member.performance.weighted_total,
  };

  if (typeof body.is_active === 'boolean') {
    member.is_active = body.is_active;
  }
  if (body.avatar_url) {
    member.avatar_url = body.avatar_url;
  }
  if (body.performance) {
    const q = Number(body.performance.quality_score ?? member.performance.quality_score);
    const t = Number(body.performance.timeliness_score ?? member.performance.timeliness_score);
    const a = Number(body.performance.audit_score ?? member.performance.audit_score);
    const r = Number(body.performance.admin_review_score ?? member.performance.admin_review_score);
    const weighted = Number((q * 0.35 + t * 0.25 + a * 0.2 + r * 0.2).toFixed(2));
    member.performance = {
      quality_score: q,
      timeliness_score: t,
      audit_score: a,
      admin_review_score: r,
      weighted_total: weighted,
      adjustment_reason: body.adjustment_reason || 'Admin performance review update',
    };
  }
  if (body.feedback_comment) {
    member.admin_feedback.unshift({
      id: `fb-${crypto.randomUUID().slice(0, 6)}`,
      author_name: session.name,
      rating: Number(body.feedback_rating || 5),
      comment: body.feedback_comment,
      created_at: new Date().toISOString(),
    });
  }

  appendActivityLog(db, {
    actor_name: session.name,
    action: 'UPDATE_CORE_MEMBER',
    entity_type: 'team_member',
    entity_id: member.member_code,
    previous_value: prevSnapshot,
    new_value: { is_active: member.is_active, weighted_total: member.performance.weighted_total, reason: body.adjustment_reason },
  });
  writeDb(db);

  return NextResponse.json({ member });
}
