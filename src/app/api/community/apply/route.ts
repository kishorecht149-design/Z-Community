import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/data/ecosystem-store';
import { dispatchAutomationEvent } from '@/lib/automations/engine';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const fullName = String(body.full_name || '').trim();
    const email = String(body.email || '').trim();
    const specialisation = String(body.specialisation || '').trim();

    if (!fullName || !email || !specialisation) {
      return NextResponse.json(
        { error: 'Full name, email, and technical specialisation are required.' },
        { status: 400 }
      );
    }

    const db = readDb();
    const app = {
      id: `app-${crypto.randomUUID().slice(0, 8)}`,
      full_name: fullName,
      email,
      phone: String(body.phone || ''),
      education_or_background: String(body.education_or_background || ''),
      specialisation,
      skills: String(body.skills || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      experience_years: Math.max(0, Number(body.experience_years || 0)),
      portfolio_url: String(body.portfolio_url || ''),
      github_url: String(body.github_url || ''),
      linkedin_url: String(body.linkedin_url || ''),
      availability:
        (body.availability as 'full_time' | 'part_time' | 'weekends') || 'part_time',
      areas_of_interest: String(body.areas_of_interest || ''),
      status: 'pending' as const,
      created_at: new Date().toISOString(),
    };

    db.engineer_applications.unshift(app);
    await dispatchAutomationEvent(db, {
      eventType: 'APPLICATION_SUBMITTED',
      inAppRecipientId: 'sujith',
      emailTo: email,
      subject: `Engineer Community Application Received: ${fullName}`,
      body: `Thank you ${fullName}. Your application (${specialisation}) has been queued for Core Team review.`,
      linkUrl: '/admin/applications',
    });
    writeDb(db);

    return NextResponse.json({ application: app }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Unable to submit application' },
      { status: 400 }
    );
  }
}
