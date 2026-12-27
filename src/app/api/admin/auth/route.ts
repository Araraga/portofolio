import { NextResponse } from 'next/server';
import {
  clearAdminSessionCookie,
  getAdminPassword,
  isAdminAuthenticated,
  setAdminSessionCookie,
} from '@/lib/adminAuth';

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json({ authenticated });
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { password?: string };
    const password = typeof body.password === 'string' ? body.password : '';
    if (password !== getAdminPassword()) {
      return NextResponse.json({ error: 'Password salah.' }, { status: 401 });
    }
    await setAdminSessionCookie();
    return NextResponse.json({ ok: true, authenticated: true });
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}

export async function DELETE() {
  await clearAdminSessionCookie();
  return NextResponse.json({ ok: true, authenticated: false });
}
