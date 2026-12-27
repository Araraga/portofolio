'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Check, Copy, Home, Mail, Phone } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import type { ProfileData } from '@/lib/contentStore';

export function SiteHeader({ profile = PROFILE }: { profile?: ProfileData }) {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [lightSurface, setLightSurface] = useState(false);

  const lastScrollY = useRef(0);
  const popoverRef = useRef<HTMLDivElement>(null);

  // Auto-hide header on scroll down, show on scroll up + detect light/dark section beneath header
  useEffect(() => {
    if (pathname === '/projects') {
      setHidden(false);
      setLightSurface(true);
      return;
    }

    if (pathname !== '/') {
      setLightSurface(false);
    }

    const onScroll = () => {
      const y = window.scrollY;
      if (y > 140 && y > lastScrollY.current + 6 && !contactOpen) {
        setHidden(true);
      } else if (y < lastScrollY.current - 6 || y < 80) {
        setHidden(false);
      }
      lastScrollY.current = y;

      // Check active section theme on homepage
      if (pathname === '/') {
        const lightSections = document.querySelectorAll('[data-header-theme="light"]');
        let overLight = false;
        lightSections.forEach((sec) => {
          const rect = sec.getBoundingClientRect();
          if (rect.top <= 68 && rect.bottom >= 68) {
            overLight = true;
          }
        });
        setLightSurface(overLight);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname, contactOpen]);

  // Close contact popover on outside click or Escape
  useEffect(() => {
    if (!contactOpen) return;
    const handleClick = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setContactOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setContactOpen(false);
    };
    window.addEventListener('mousedown', handleClick);
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('mousedown', handleClick);
      window.removeEventListener('keydown', handleKey);
    };
  }, [contactOpen]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 px-5 sm:px-8 pt-5 transition-transform duration-300 ease-out pointer-events-none ${
        hidden ? '-translate-y-24' : 'translate-y-0'
      }`}
    >
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-3">
        {/* Left Home Icon Button */}
        <Link
          href="/"
          aria-label="Arga Aryanta — Home"
          className={`pointer-events-auto group flex items-center justify-center w-10 h-10 rounded-full backdrop-blur-xl border transition-all duration-300 ${
            lightSurface
              ? 'bg-[#0a0a0c]/90 border-black/10 text-[#f5f5f0] hover:bg-[#0a0a0c]'
              : 'bg-white/10 border-white/15 text-[#f5f5f0] hover:bg-white/20'
          }`}
        >
          <Home className="w-4 h-4" />
        </Link>

        {/* Center Glass Navigation Pill */}
        <div ref={popoverRef} className="relative pointer-events-auto">
          <nav
            aria-label="Primary Navigation"
            className={`flex items-center gap-1 p-1.5 rounded-full backdrop-blur-xl border transition-all duration-300 ${
              lightSurface
                ? 'bg-[#111214]/88 border-black/15 text-[#f4f2ec] shadow-[0_8px_30px_rgba(0,0,0,0.12)]'
                : 'bg-[#0c0e11]/60 border-white/15 text-[#f4f2ec] shadow-[0_8px_30px_rgba(0,0,0,0.22)]'
            }`}
          >
            <Link
              href="/projects"
              className={`px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition-all ${
                pathname.startsWith('/projects')
                  ? 'bg-[#f4f2ec] text-[#0c0e11]'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              Projects
            </Link>
            <Link
              href="/about"
              className={`px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition-all ${
                pathname === '/about'
                  ? 'bg-[#f4f2ec] text-[#0c0e11]'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              About
            </Link>
            <button
              type="button"
              onClick={() => setContactOpen((v) => !v)}
              aria-expanded={contactOpen}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition-all cursor-pointer ${
                contactOpen
                  ? 'bg-[#d42b1c] text-[#f5f5f0]'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Clean Contact Popover */}
          {contactOpen && (
            <div className="absolute right-0 sm:right-auto sm:left-1/2 sm:-translate-x-1/2 mt-3 w-[min(320px,calc(100vw-2.5rem))] sm:w-[344px] rounded-2xl bg-[#0c0e11]/95 backdrop-blur-2xl border border-white/14 p-5 text-[#f4f2ec] shadow-[0_24px_60px_rgba(0,0,0,0.45)] animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="fill-slide-btn w-full flex items-center justify-between px-4 py-3 rounded-xl border border-white/15 text-left text-sm font-medium transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <Mail className="w-4 h-4 shrink-0" />
                    <span className="truncate">{profile.email}</span>
                  </span>
                  <span className="flex items-center gap-1 text-[11px] font-mono-tech opacity-75 shrink-0 ml-2">
                    {copied ? <Check className="w-3.5 h-3.5 text-[#34d399]" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copied' : 'Copy'}
                  </span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.11] border border-white/10 text-xs font-medium transition"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.11] border border-white/10 text-xs font-medium transition"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                  </a>
                </div>

                <a
                  href={profile.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 w-full flex items-center justify-between px-4 py-3 rounded-xl bg-[#f4f2ec] text-[#0c0e11] hover:bg-white font-semibold text-sm transition"
                >
                  <span className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#d9461f]" />
                    Start a conversation
                  </span>
                  <span className="flex items-center gap-1.5 text-[11px] font-mono-tech bg-black/8 px-2 py-0.5 rounded-full">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#16a34a]" />
                    WhatsApp
                  </span>
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Invisible right spacer to keep center pill perfectly centered */}
        <div className="hidden sm:block w-10 h-10" aria-hidden="true" />
      </div>
    </header>
  );
}
