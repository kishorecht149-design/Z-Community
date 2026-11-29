import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/data/ecosystem-store';
import { getServerSession, isAdminRole, isCoreTeamRole } from '@/lib/auth/session';

export async function GET(req: Request) {
  const session = await getServerSession();
  if (!session || !isCoreTeamRole(session.role)) {
    return NextResponse.json(
      { error: 'Internal Core Team communications are strictly isolated from public/customer access.' },
      { status: 403 }
    );
  }

  const { searchParams } = new URL(req.url);
  const conversationId = searchParams.get('conversation_id');
  const db = readDb();

  const conversations = isAdminRole(session.role)
    ? db.conversations
    : db.conversations.filter((c) => c.participant_ids.includes(session.id));

  const activeConvId = conversationId || conversations[0]?.id;
  const messages = db.messages.filter((m) => m.conversation_id === activeConvId);

  return NextResponse.json({ conversations, messages, active_conversation_id: activeConvId });
}

export async function POST(req: Request) {
  const session = await getServerSession();
  if (!session || !isCoreTeamRole(session.role)) {
    return NextResponse.json({ error: 'Core Team authorization required' }, { status: 403 });
  }

  const body = await req.json();
  const db = readDb();

  const msg = {
    id: `msg-${crypto.randomUUID().slice(0, 8)}`,
    conversation_id: body.conversation_id,
    sender_id: session.id,
    sender_name: session.name,
    sender_role: session.role === 'super_admin' ? 'Super Admin' : 'Core Member',
    body: String(body.body || '').trim(),
    attachment_name: body.attachment_name,
    read_by: [session.id],
    created_at: new Date().toISOString(),
  };

  if (!msg.body) {
    return NextResponse.json({ error: 'Message body cannot be empty' }, { status: 400 });
  }

  db.messages.push(msg);
  const conv = db.conversations.find((c) => c.id === body.conversation_id);
  if (conv) conv.updated_at = msg.created_at;

  writeDb(db);
  return NextResponse.json({ message: msg }, { status: 201 });
}
