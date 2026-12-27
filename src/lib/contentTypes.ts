import type { PROFILE, ToolkitCard } from '@/data/profile';
import type { ProjectItem } from '@/data/projects';

export interface HomeCopy {
  roleLine1: string;
  roleLine2: string;
  manifestoText: string;
  journeyBeat1: string;
  journeyBeat2Top: string;
  journeyBeat2Bottom: string;
  journeyBeat3Top: string;
  journeyBeat3Bottom: string;
  bridgeBeat1: string;
  bridgeBeat2: string;
  bridgeBeat3: string;
  ctaPreTitle: string;
  ctaTitle: string;
}

export interface ToolkitGroup {
  id: string;
  label: string;
  eyebrow: string;
  description: string;
  cards: ToolkitCard[];
}

export type ProfileData = typeof PROFILE;

export interface SiteContent {
  profile: ProfileData;
  homeCopy: HomeCopy;
  toolkitGroups: ToolkitGroup[];
  projects: ProjectItem[];
}

export const DEFAULT_HOME_COPY: HomeCopy = {
  roleLine1: 'iot & full-stack developer',
  roleLine2: 'product designer',
  manifestoText: 'Good hardware. Thoughtful code. One connected system.',
  journeyBeat1: 'My journey',
  journeyBeat2Top: 'A foundation',
  journeyBeat2Bottom: 'in hardware.',
  journeyBeat3Top: 'A craft',
  journeyBeat3Bottom: 'in software & design.',
  bridgeBeat1: 'Today,',
  bridgeBeat2: 'I bridge',
  bridgeBeat3: 'the two.',
  ctaPreTitle: "What's next?",
  ctaTitle: "Let's make it happen.",
};
