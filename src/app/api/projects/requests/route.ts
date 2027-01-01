import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/data/ecosystem-store';
import { getServerSession, isAdminRole } from '@/lib/auth/session';
import { dispatchAutomationEvent } from '@/lib/automations/engine';

export async function GET() {
  const db = readDb();
  const session = await getServerSession();

  return NextResponse.json({
    projects: db.projects,
    requests: isAdminRole(session?.role) ? db.project_requests : [],
    enquiries: isAdminRole(session?.role) ? db.enquiries : [],
  });
}

export async function POST(req: Request) {
  const body = await req.json();
  const db = readDb();

  if (body.kind === 'institutional_enquiry') {
    const enquiry = {
      id: `enq-${crypto.randomUUID().slice(0, 8)}`,
      enquiry_type: body.enquiry_type || 'college',
      organization_name: body.organization_name,
      contact_name: body.contact_name,
      contact_email: body.contact_email,
      contact_phone: body.contact_phone,
      estimated_quantity: Number(body.estimated_quantity || 50),
      details: body.details,
      status: 'new' as const,
      created_at: new Date().toISOString(),
    };
    db.enquiries.unshift(enquiry);
    writeDb(db);
    return NextResponse.json({ enquiry }, { status: 201 });
  }

  const requestCode = `PRJ-REQ-${402 + db.project_requests.length}`;
  const prjReq = {
    id: `req-${crypto.randomUUID().slice(0, 8)}`,
    request_code: requestCode,
    contact_name: body.contact_name,
    contact_email: body.contact_email,
    organization: body.organization,
    category: body.category || 'Custom Embedded Hardware',
    title: body.title,
    requirements: body.requirements,
    budget_inr: Number(body.budget_inr || 25000),
    reference_doc_name: body.reference_doc_name,
    status: 'submitted' as const,
    created_at: new Date().toISOString(),
  };

  db.project_requests.unshift(prjReq);
  await dispatchAutomationEvent(db, {
    eventType: 'PROJECT_REQUEST_SUBMITTED',
    inAppRecipientId: 'sujith',
    emailTo: prjReq.contact_email,
    subject: `Project Request Received: ${requestCode}`,
    body: `Thank you ${prjReq.contact_name}. We received "${prjReq.title}" (Budget ₹${prjReq.budget_inr.toLocaleString('en-IN')}). Our engineering team will review it shortly.`,
    linkUrl: '/admin/project-requests',
  });
  writeDb(db);

  return NextResponse.json({ project_request: prjReq }, { status: 201 });
}
