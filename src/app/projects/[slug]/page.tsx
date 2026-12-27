import { notFound } from 'next/navigation';
import { getSiteContent } from '@/lib/contentStore';
import { CaseStudyClient } from '@/components/CaseStudyClient';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { projects } = getSiteContent();
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: 'Project Not Found' };
  return {
    title: `${project.title} — Arga Aryanta`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { projects } = getSiteContent();
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const currentIdx = projects.findIndex((p) => p.slug === slug);
  const nextProject = projects[(currentIdx + 1) % projects.length];

  return <CaseStudyClient project={project} nextProject={nextProject} />;
}
