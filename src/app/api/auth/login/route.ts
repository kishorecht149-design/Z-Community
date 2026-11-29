import { NextResponse } from 'next/server';
import { z } from 'zod';
import { readDb } from '@/lib/data/ecosystem-store';
import { getSessionCookieName, signSessionToken, type SessionUser } from '@/lib/auth/session';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(4),
  portal: z.enum(['customer', 'team', 'admin']).optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid credentials format' }, { status: 400 });
    }

    const { email, password, portal } = parsed.data;
    const normalizedEmail = email.toLowerCase().trim();
    const db = readDb();

    let sessionUser: SessionUser | null = null;

    // Super Admin: Sujith
    if (
      (normalizedEmail === 'sujith@z-electronics.in' || normalizedEmail === 'admin@z-electronics.in') &&
      password === (process.env.ADMIN_DEMO_PASSWORD || 'Sujith@ZE2026')
    ) {
      sessionUser = {
        id: 'sujith',
        email: 'sujith@z-electronics.in',
        name: 'Sujith',
        role: 'super_admin',
      };
    } else {
      // Check Core Team directory
      const member = db.team_members.find(
        (m) => m.email.toLowerCase() === normalizedEmail && m.is_active
      );
      if (member && password === (process.env.TEAM_DEMO_PASSWORD || 'CoreTeam@2026')) {
        sessionUser = {
          id: member.id,
          email: member.email,
          name: member.full_name,
          role: 'core_member',
          team_member_id: member.id,
        };
      } else if (portal === 'customer' || !portal) {
        // Customer sign-in
        sessionUser = {
          id: `cust-${Buffer.from(normalizedEmail).toString('hex').slice(0, 8)}`,
          email: normalizedEmail,
          name: normalizedEmail.split('@')[0],
          role: 'customer',
        };
      }
    }

    if (!sessionUser) {
      return NextResponse.json(
        { error: 'Invalid email or password for the requested workspace.' },
        { status: 401 }
      );
    }

    if (portal === 'admin' && sessionUser.role !== 'super_admin' && sessionUser.role !== 'admin') {
      return NextResponse.json(
        { error: 'Admin Command Centre access is restricted to authorized administrators.' },
        { status: 403 }
      );
    }

    if (portal === 'team' && sessionUser.role === 'customer') {
      return NextResponse.json(
        { error: 'Core Team Portal is invitation-only for Core Members.' },
        { status: 403 }
      );
    }

    const token = signSessionToken(sessionUser);
    const res = NextResponse.json({ user: sessionUser });
    res.cookies.set(getSessionCookieName(), token, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: 'Authentication failed' }, { status: 500 });
  }
}
