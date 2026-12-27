'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Box, Compass, FileText, Home, Layers, Search, User } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '@/data/projects';
import { PROFILE } from '@/data/profile';
import type { ProfileData } from '@/lib/contentStore';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  profile?: ProfileData;
  projects?: ProjectItem[];
}

interface PaletteItem {
  id: string;
  label: string;
  sublabel: string;
  href: string;
  external?: boolean;
  group: 'Navigate' | 'Selected Projects';
  icon: 'home' | 'projects' | 'about' | 'cv' | '3d' | 'project';
}

export function CommandPalette({
  open,
  onClose,
  profile = PROFILE,
  projects = PROJECTS,
}: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items: PaletteItem[] = useMemo(
    () => [
      { id: 'home', label: 'Home', sublabel: 'Editorial overview & 3D hardware scroll', href: '/', group: 'Navigate', icon: 'home' },
      { id: 'projects', label: 'Projects (3D Glass Stack)', sublabel: `Explore all ${projects.length} projects in 3D perspective`, href: '/projects', group: 'Navigate', icon: 'projects' },
      { id: 'about', label: 'About Arga', sublabel: 'Experience, awards, education & story', href: '/about', group: 'Navigate', icon: 'about' },
      { id: 'cv', label: 'Download CV (PDF)', sublabel: 'Resume PDF', href: profile.cvUrl, external: true, group: 'Navigate', icon: 'cv' },
      ...projects.map((p) => ({
        id: p.slug,
        label: p.title,
        sublabel: `${p.category} · ${p.year}`,
        href: `/projects/${p.slug}`,
        group: 'Selected Projects' as const,
        icon: (p.has3DModel ? '3d' : 'project') as '3d' | 'project',
      })),
    ],
    [profile.cvUrl, projects]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.sublabel.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % Math.max(filtered.length, 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        const item = filtered[activeIndex];
        onClose();
        if (item.external) {
          window.open(item.href, '_blank', 'noopener,noreferrer');
        } else {
          router.push(item.href);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, activeIndex, onClose, router]);

  if (!open) return null;

  const renderIcon = (type: PaletteItem['icon']) => {
    switch (type) {
      case 'home':
        return <Home className="w-4 h-4" />;
      case 'projects':
        return <Layers className="w-4 h-4" />;
      case 'about':
        return <User className="w-4 h-4" />;
      case 'cv':
        return <FileText className="w-4 h-4" />;
      case '3d':
        return <Box className="w-4 h-4 text-[#34d399]" />;
      default:
        return <Compass className="w-4 h-4" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-[12vh] px-4 bg-black/65 backdrop-blur-md"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Quick Jump Navigation"
    >
      <div className="w-full max-w-[560px] rounded-2xl bg-[#0c0e11] border border-white/15 text-[#f4f2ec] shadow-[0_32px_90px_rgba(0,0,0,0.65)] overflow-hidden">
        {/* Search Input */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
          <Search className="w-4 h-4 text-[#e9ff70] shrink-0" />
          <input
            ref={inputRef}
            id="quick-jump-search"
            name="quick-jump-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Where to? Search projects, IoT, 3D, about..."
            className="w-full bg-transparent text-sm sm:text-base text-[#f4f2ec] placeholder:text-white/40 focus:outline-none"
          />
          <kbd className="font-mono-tech text-[10px] px-2 py-0.5 rounded bg-white/10 text-white/60">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div className="max-h-[54vh] overflow-y-auto p-2" data-lenis-prevent>
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-white/45">
              No matching routes or projects.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    onClose();
                    if (item.external) {
                      window.open(item.href, '_blank', 'noopener,noreferrer');
                    } else {
                      router.push(item.href);
                    }
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                    active ? 'bg-white/[0.09] text-[#f4f2ec]' : 'text-white/75 hover:bg-white/[0.05]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center border shrink-0 ${
                        active
                          ? 'bg-[#e9ff70]/15 border-[#e9ff70]/40 text-[#e9ff70]'
                          : 'bg-white/[0.04] border-white/10 text-white/65'
                      }`}
                    >
                      {renderIcon(item.icon)}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-medium truncate flex items-center gap-2">
                        {item.label}
                        {item.icon === '3d' && (
                          <span className="font-mono-tech text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#34d399]/15 text-[#34d399] border border-[#34d399]/30">
                            3D Model
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-white/45 truncate">{item.sublabel}</div>
                    </div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      active ? 'text-[#e9ff70] translate-x-0.5' : 'opacity-0'
                    }`}
                  />
                </button>
              );
            })
          )}
        </div>

        {/* Footer Hints */}
        <div className="flex items-center justify-between px-5 py-2.5 border-t border-white/10 bg-white/[0.02] font-mono-tech text-[11px] text-white/45">
          <span>↑ ↓ to explore · Enter to go</span>
          <span>{filtered.length} destinations</span>
        </div>
      </div>
    </div>
  );
}
