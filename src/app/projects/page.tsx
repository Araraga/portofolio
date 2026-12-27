import { ProjectsGlassShowcase } from '@/components/ProjectsGlassShowcase';
import { getSiteContent } from '@/lib/contentStore';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Projects — Arga Aryanta',
  description: 'Explore IoT hardware, full-stack systems, and UI/UX case studies in an interactive 3D frosted-glass showcase.',
};

export default function ProjectsPage() {
  const { projects } = getSiteContent();
  return <ProjectsGlassShowcase projects={projects} />;
}
