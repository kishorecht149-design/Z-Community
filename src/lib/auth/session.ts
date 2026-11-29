import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import type { UserRole } from '@/types/ecosystem';

export interface SessionUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  team_member_id?: string;
}

const COOKIE_NAME = 'z_eco_session';

function getSessionSecret(): string {
  return (
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.RAZORPAY_KEY_SECRET ||
    'z-electronics-dev-session-secret-change-in-prod'
  );
}

export function signSessionToken(user: SessionUser): string {
  const payload = Buffer.from(JSON.stringify(user), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): SessionUser | null {
  if (!token || !token.includes('.')) return null;
  const [payload, sig] = token.split('.');
  const expected = crypto
    .createHmac('sha256', getSessionSecret())
    .update(payload)
    .digest('base64url');

  const sigBuf = Buffer.from(sig, 'utf8');
  const expBuf = Buffer.from(expected, 'utf8');
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    return JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as SessionUser;
  } catch {
    return null;
  }
}

export async function getServerSession(): Promise<SessionUser | null> {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function getSessionCookieName(): string {
  return COOKIE_NAME;
}

export function isAdminRole(role?: UserRole): boolean {
  return role === 'super_admin' || role === 'admin';
}

export function isCoreTeamRole(role?: UserRole): boolean {
  return role === 'super_admin' || role === 'admin' || role === 'core_member';
}
