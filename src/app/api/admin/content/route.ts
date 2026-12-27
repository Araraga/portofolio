import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import {
  getSiteContent,
  resetSiteContent,
  saveSiteContent,
  type SiteContent,
} from '@/lib/contentStore';

function revalidateAll(projects: { slug: string }[]) {
  revalidatePath('/', 'layout');
  revalidatePath('/');
  revalidatePath('/projects');
  revalidatePath('/about');
  for (const p of projects) {
    revalidatePath(`/projects/${p.slug}`);
  }
}

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return NextResponse.json(getSiteContent());
}

export async function PUT(req: Request) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = (await req.json()) as SiteContent;
    if (!body || !body.profile || !body.homeCopy || !Array.isArray(body.projects)) {
      return NextResponse.json({ error: 'Payload konten tidak lengkap.' }, { status: 400 });
    }
    const saved = saveSiteContent(body);
    revalidateAll(saved.projects);
    return NextResponse.json({ ok: true, content: saved });
  } catch (err) {
    console.error('[api/admin/content] PUT error:', err);
    return NextResponse.json({ error: 'Gagal menyimpan konten.' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = (await req.json()) as { action?: string };
    if (body.action === 'reset') {
      const content = resetSiteContent();
      revalidateAll(content.projects);
      return NextResponse.json({ ok: true, content });
    }
    return NextResponse.json({ error: 'Unknown action' }, { status: 400 });
  } catch {
    return NextResponse.json({ error: 'Failed to process action' }, { status: 500 });
  }
}
