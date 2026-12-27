'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { SiteHeader } from './SiteHeader';
import { CommandPalette } from './CommandPalette';
import { RouteTransitionOverlay } from './RouteTransition';
import type { ProfileData } from '@/lib/contentStore';
import type { ProjectItem } from '@/data/projects';

interface AppShellProps {
  children: React.ReactNode;
  profile: ProfileData;
  projects: ProjectItem[];
}

export function AppShell({ children, profile, projects }: AppShellProps) {
  const pathname = usePathname();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const isAdmin = pathname.startsWith('/admin');

  useEffect(() => {
    if (isAdmin) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isAdmin]);

  if (isAdmin) {
    return <div id="main-content">{children}</div>;
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#0c0e11] focus:text-[#f4f2ec] focus:text-sm"
      >
        Skip to main content
      </a>
      <RouteTransitionOverlay />
      <SiteHeader profile={profile} />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        profile={profile}
        projects={projects}
      />
      <div id="main-content">{children}</div>
    </>
  );
}
