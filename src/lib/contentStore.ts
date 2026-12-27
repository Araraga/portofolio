import fs from 'fs';
import path from 'path';
import { PROFILE, TOOLKIT_GROUPS } from '@/data/profile';
import { PROJECTS } from '@/data/projects';
import { DEFAULT_HOME_COPY, type SiteContent } from './contentTypes';

export type { HomeCopy, ToolkitGroup, ProfileData, SiteContent } from './contentTypes';
export { DEFAULT_HOME_COPY } from './contentTypes';

export function getDefaultSiteContent(): SiteContent {
  return {
    profile: structuredClone(PROFILE),
    homeCopy: structuredClone(DEFAULT_HOME_COPY),
    toolkitGroups: structuredClone(TOOLKIT_GROUPS),
    projects: structuredClone(PROJECTS),
  };
}

const DATA_DIR = path.join(process.cwd(), 'data');
const CONTENT_FILE = path.join(DATA_DIR, 'content.json');

export function getSiteContent(): SiteContent {
  try {
    if (fs.existsSync(CONTENT_FILE)) {
      const raw = fs.readFileSync(CONTENT_FILE, 'utf-8');
      const parsed = JSON.parse(raw) as Partial<SiteContent>;
      const defaults = getDefaultSiteContent();
      return {
        profile: { ...defaults.profile, ...(parsed.profile ?? {}) },
        homeCopy: { ...defaults.homeCopy, ...(parsed.homeCopy ?? {}) },
        toolkitGroups:
          Array.isArray(parsed.toolkitGroups) && parsed.toolkitGroups.length > 0
            ? parsed.toolkitGroups
            : defaults.toolkitGroups,
        projects:
          Array.isArray(parsed.projects) && parsed.projects.length > 0
            ? parsed.projects
            : defaults.projects,
      };
    }
  } catch (err) {
    console.error('[contentStore] Failed to read data/content.json, falling back to defaults:', err);
  }
  return getDefaultSiteContent();
}

export function saveSiteContent(content: SiteContent): SiteContent {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmpFile = `${CONTENT_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(content, null, 2), 'utf-8');
  fs.renameSync(tmpFile, CONTENT_FILE);
  return content;
}

export function resetSiteContent(): SiteContent {
  const defaults = getDefaultSiteContent();
  return saveSiteContent(defaults);
}
