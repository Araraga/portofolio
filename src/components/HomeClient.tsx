'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowUp, ArrowUpRight } from 'lucide-react';
import { HeroSculpture3D } from '@/components/HeroSculpture3D';
import { HardwareScrollStage3D } from '@/components/HardwareScrollStage3D';
import { TechIcon } from '@/components/TechIcons';
import { PROFILE, TOOLKIT_GROUPS } from '@/data/profile';
import { PROJECTS } from '@/data/projects';
import { DEFAULT_HOME_COPY, type SiteContent } from '@/lib/contentTypes';

const CHAPTERS = [
  { id: 'home', num: '01' },
  { id: 'manifesto', num: '02' },
  { id: 'journey', num: '03' },
  { id: 'hardware', num: '04' },
  { id: 'bridge', num: '05' },
  { id: 'toolkit', num: '06' },
  { id: 'projects', num: '07' },
  { id: 'contact', num: '08' },
];

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t: number) {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

function easeInOutCubic(t: number) {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function beatEnvelope(p: number, start: number, peakIn: number, peakOut: number, end: number) {
  if (p <= start || p >= end) return 0;
  if (p < peakIn) return clamp01((p - start) / Math.max(0.001, peakIn - start));
  if (p <= peakOut) return 1;
  return clamp01(1 - (p - peakOut) / Math.max(0.001, end - peakOut));
}

function stickyProgress(el: HTMLElement | null): number {
  if (!el) return 0;
  const rect = el.getBoundingClientRect();
  const scrollable = Math.max(1, rect.height - window.innerHeight);
  return clamp01(-rect.top / scrollable);
}

function enterProgress(el: HTMLElement | null): number {
  if (!el) return 0;
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight;
  return clamp01((vh - rect.top) / (vh * 0.85));
}

export function HomeClient({ content }: { content?: SiteContent }) {
  const profile = content?.profile ?? PROFILE;
  const homeCopy = content?.homeCopy ?? DEFAULT_HOME_COPY;
  const toolkitGroups = content?.toolkitGroups?.length ? content.toolkitGroups : TOOLKIT_GROUPS;
  const allProjects = content?.projects?.length ? content.projects : PROJECTS;
  const featuredProjects = allProjects.filter((p) => p.featured);
  const manifestoText = homeCopy.manifestoText;
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [preloaderCount, setPreloaderCount] = useState(0);
  const [activeChapter, setActiveChapter] = useState('home');

  // Scroll-scrubbed progress values (0..1)
  const [manifestoP, setManifestoP] = useState(0);
  const [manifestoTravelPx, setManifestoTravelPx] = useState(2800);
  const [viewportW, setViewportW] = useState(1280);
  const [journeyP, setJourneyP] = useState(0);
  const [hardwareP, setHardwareP] = useState(0);
  const [bridgeP, setBridgeP] = useState(0);
  const [toolkitP, setToolkitP] = useState(0);
  const [worksEnterP, setWorksEnterP] = useState(0);
  const [contactP, setContactP] = useState(0);

  const manifestoRef = useRef<HTMLElement>(null);
  const manifestoTrackRef = useRef<HTMLDivElement>(null);
  const journeyRef = useRef<HTMLElement>(null);
  const hardwareRef = useRef<HTMLElement>(null);
  const bridgeRef = useRef<HTMLElement>(null);
  const toolkitRef = useRef<HTMLElement>(null);
  const worksRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);
  const contactStickyRef = useRef<HTMLDivElement>(null);
  const qDotAnchorRef = useRef<HTMLSpanElement>(null);
  const [dotOrigin, setDotOrigin] = useState({ x: 0.68, y: 0.54, size: 22 });

  const hardwareProgressRef = useRef(0);

  // Fast tactile preloader
  useEffect(() => {
    let frame = 0;
    const start = performance.now();
    const duration = 520;
    const tick = (now: number) => {
      const p = clamp01((now - start) / duration);
      setPreloaderCount(Math.round(p * 100));
      if (p < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setPreloaderDone(true), 100);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  // Measure actual manifesto horizontal track width AND exact '?' red-dot coordinates!
  useEffect(() => {
    const measure = () => {
      const vw = window.innerWidth;
      setViewportW(vw);
      if (manifestoTrackRef.current) {
        const sw = manifestoTrackRef.current.scrollWidth;
        setManifestoTravelPx(sw + vw * 0.55);
      }
      if (contactStickyRef.current && qDotAnchorRef.current) {
        const sr = contactStickyRef.current.getBoundingClientRect();
        const dr = qDotAnchorRef.current.getBoundingClientRect();
        if (sr.width > 0 && sr.height > 0 && dr.width > 0) {
          setDotOrigin({
            x: (dr.left + dr.width / 2 - sr.left) / sr.width,
            y: (dr.top + dr.height / 2 - sr.top) / sr.height,
            size: Math.max(16, Math.round(dr.width)),
          });
        }
      }
    };
    measure();
    const timer = setTimeout(measure, 450);
    window.addEventListener('resize', measure);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', measure);
    };
  }, []);

  // Unified rAF-throttled scroll tracker
  useEffect(() => {
    let ticking = false;

    const update = () => {
      ticking = false;
      const vh = window.innerHeight;

      for (let i = CHAPTERS.length - 1; i >= 0; i--) {
        const el = document.getElementById(CHAPTERS[i].id);
        if (el && el.getBoundingClientRect().top <= vh * 0.45) {
          setActiveChapter(CHAPTERS[i].id);
          break;
        }
      }

      setManifestoP(stickyProgress(manifestoRef.current));
      setJourneyP(stickyProgress(journeyRef.current));

      const hp = stickyProgress(hardwareRef.current);
      hardwareProgressRef.current = hp;
      setHardwareP(hp);

      setBridgeP(stickyProgress(bridgeRef.current));
      setToolkitP(stickyProgress(toolkitRef.current));
      setWorksEnterP(enterProgress(worksRef.current));
      setContactP(stickyProgress(contactRef.current));
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  // Manifesto exact pixel translation (starts at +30% vw, ends fully past last character)
  const manifestoX = viewportW * 0.3 - manifestoP * manifestoTravelPx;

  // Journey beats (strictly sequential)
  const jBeat1 = beatEnvelope(journeyP, 0.0, 0.14, 0.24, 0.34);
  const jBeat2 = beatEnvelope(journeyP, 0.32, 0.44, 0.56, 0.66);
  const jBeat3 = beatEnvelope(journeyP, 0.64, 0.76, 0.92, 1.02);

  // Hardware 3D title beats
  const ioTitleOpacity = beatEnvelope(hardwareP, 0.08, 0.18, 0.38, 0.46);
  const nodusTitleOpacity = beatEnvelope(hardwareP, 0.56, 0.66, 0.88, 0.96);

  // Bridge 2-Box Collision Sequence (Slow, generous 520vh scroll timing!)
  // 0.00-0.30: "Today," enters cleanly, holds, and fades out
  // 0.30-0.66: "I bridge" sits cleanly while two Vermilion blocks slowly glide inward and collide at 0.66
  // 0.66-1.00: On collision impact, blocks fuse into full Vermilion stage revealing solid "the two."
  const bTodayOp = beatEnvelope(bridgeP, 0.0, 0.1, 0.22, 0.3);
  const bBridgeOp = beatEnvelope(bridgeP, 0.3, 0.4, 0.57, 0.65);
  const collideT = easeInOutCubic((bridgeP - 0.32) / 0.34); // 0 -> 1 at collision (0.66)
  const impactExpandT = easeOutCubic((bridgeP - 0.65) / 0.2); // 0 -> 1 full-stage merge
  const bTheTwoOp = clamp01((bridgeP - 0.7) / 0.14);
  const bTheTwoScale = 0.8 + easeOutCubic((bridgeP - 0.68) / 0.22) * 0.2;
  const flashOp = beatEnvelope(bridgeP, 0.63, 0.66, 0.68, 0.76);

  // Tech Stack scroll-driven curved fan deck
  const stackCount = Math.max(1, toolkitGroups.length);
  const activeStackIdx = Math.min(stackCount - 1, Math.floor(toolkitP * stackCount));
  const activeStack = toolkitGroups[activeStackIdx] ?? toolkitGroups[0];
  const segmentSize = 1 / stackCount;
  const stackLocalP = clamp01((toolkitP - activeStackIdx * segmentSize) / segmentSize);

  // Contact: ONE SINGLE red element IS the '?' dot -> falls like a droplet -> morphs directly into the full CTA box!
  const wnEnter = easeOutCubic(contactP / 0.14);
  const wnTextLift = easeInOutCubic((contactP - 0.2) / 0.26); // text rises UP & fades out
  const wnTextOp = clamp01(wnEnter) * (1 - wnTextLift);

  // Phase A (0.20 -> 0.50): Droplet detaches from '?' dot, falls downward & glides to horizontal center
  const dropT = easeInOutCubic((contactP - 0.2) / 0.3);
  const dropArc = Math.sin(dropT * Math.PI);
  // Phase B (0.50 -> 0.84): The SAME droplet smoothly expands from circle -> full Vermilion stage card!
  const bloomT = easeInOutCubic((contactP - 0.5) / 0.34);

  // Continuous center position (from exact '?' dot -> lower-center drop -> exact 50%/50% stage center)
  const dropLandX = 0.5;
  const dropLandY = Math.min(0.74, dotOrigin.y + 0.18);
  const curX =
    dotOrigin.x + (dropLandX - dotOrigin.x) * dropT;
  const curY =
    bloomT > 0
      ? dropLandY + (0.5 - dropLandY) * bloomT
      : dotOrigin.y + (dropLandY - dotOrigin.y) * dropT;

  // Liquid teardrop stretch while falling, then smoothly returns to 1.0 as it blooms into the box
  const dropStretchX = 1 - dropArc * 0.22 * (1 - bloomT);
  const dropStretchY = 1 + dropArc * 0.52 * (1 - bloomT);

  // Continuous size: starts as exact dotOrigin.size (e.g. 22px) -> smoothly expands to calc(100% - 16px)
  const dotPx = dotOrigin.size;
  const cardRadius = Math.round(999 * Math.pow(1 - bloomT, 2.4) + 22 * bloomT);

  const ctaHeaderOp = clamp01((contactP - 0.78) / 0.12);
  const ctaTitleT = easeOutCubic((contactP - 0.8) / 0.14);
  const ctaFooterOp = clamp01((contactP - 0.86) / 0.12);

  // Split "What's next?" so the '?' dot is a measured anchor for our single morphing red circle
  const ctaPreClean = homeCopy.ctaPreTitle.replace(/\?\s*$/, '');
  const hasQuestionMark = homeCopy.ctaPreTitle.trim().endsWith('?');

  return (
    <main className="relative bg-[#f5f5f0] text-[#0f0f11]">
      {/* Hidden SVG filter for clean hollow outline on variable font (eliminates internal overlapping contours!) */}
      <svg className="fixed w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter id="clean-outline" x="-15%" y="-15%" width="130%" height="130%">
            <feMorphology in="SourceAlpha" operator="dilate" radius="2" result="expanded" />
            <feComposite in="expanded" in2="SourceAlpha" operator="out" result="ring" />
            <feFlood floodColor="#f5f5f0" result="color" />
            <feComposite in="color" in2="ring" operator="in" />
          </filter>
        </defs>
      </svg>
      {/* Minimal Preloader */}
      {!preloaderDone && (
        <div
          role="status"
          aria-label="Preparing homepage"
          className={`fixed inset-0 z-[120] bg-[#0a0a0c] text-[#f5f5f0] flex flex-col items-center justify-center gap-4 transition-opacity duration-400 ${
            preloaderCount >= 100 ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <span className="text-2xl font-bold tracking-[-0.04em]">arga aryanta</span>
          <span className="text-xs font-medium tracking-[0.22em] text-white/45">
            [{String(preloaderCount).padStart(3, '0')}]
          </span>
        </div>
      )}

      {/* Minimal Bottom-Left Ruler Lines Only (No grey box, no numbers — mix-blend-difference adapts cleanly!) */}
      <aside
        aria-label="Page chapters"
        className="hidden xl:flex fixed left-6 bottom-8 z-40 flex-col items-start gap-2 mix-blend-difference"
      >
        {CHAPTERS.map((ch) => {
          const active = activeChapter === ch.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => scrollTo(ch.id)}
              aria-label={`Chapter ${ch.num}`}
              className="group py-0.5 cursor-pointer"
            >
              <span
                className={`block h-[2px] rounded-full transition-all duration-300 ${
                  active
                    ? 'w-7 bg-white'
                    : 'w-3 bg-white/40 group-hover:w-5 group-hover:bg-white/80'
                }`}
              />
            </button>
          );
        })}
      </aside>

      {/* =================================================================== */}
      {/* 01 — HERO STAGE                                                     */}
      {/* =================================================================== */}
      <section id="home" className="stage-frame h-[100svh] flex">
        <div className="stage-card accent-stage w-full h-full flex flex-col justify-between p-6 sm:p-10 lg:p-14 text-[#f5f5f0]">
          <div className="pointer-events-none absolute inset-0 light-beam opacity-85" />
          <div className="pointer-events-none absolute inset-0 grain-overlay opacity-45 mix-blend-overlay" />

          {/* Full-stage WebGL refractive Hero: renders arga/aryanta inside the scene behind the 3D frosted glass logo so the letters physically bend & frost through it! */}
          <div className="pointer-events-none absolute inset-0 z-10">
            <HeroSculpture3D firstName={profile.firstName} lastName={profile.lastName} />
          </div>

          <div className="relative z-20 pt-12 sm:pt-10 flex items-start justify-between gap-4">
            {/* Accessible sr-only heading (visual giant text is rendered inside WebGL behind the refractive 3D glass logo) */}
            <h1 className="sr-only">
              {profile.firstName} {profile.lastName}
            </h1>
            <div />
            <div className="hidden sm:block text-right pt-3 text-xs font-medium tracking-[0.04em] text-[#f5f5f0]/80 leading-relaxed">
              <div>{homeCopy.roleLine1}</div>
              <div>{homeCopy.roleLine2}</div>
            </div>
          </div>

          <div className="relative z-20 mt-auto flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="sm:hidden text-[11px] font-medium tracking-[0.04em] text-[#f5f5f0]/80 leading-relaxed">
              {homeCopy.roleLine1} · {homeCopy.roleLine2}
            </div>
            <button
              type="button"
              onClick={() => scrollTo('manifesto')}
              className="relative z-40 group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f5f5f0]/85 hover:text-white cursor-pointer"
            >
              <span>Scroll to explore</span>
              <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 02 — MANIFESTO (Slow 600vh Kinetic Wave + Center Crimson Glint)     */}
      {/* =================================================================== */}
      <section
        id="manifesto"
        ref={manifestoRef}
        data-header-theme="light"
        className="relative h-[440vh] sm:h-[600vh] bg-[#f5f5f0] text-[#0f0f11]"
      >
        <div className="sticky top-0 h-[100svh] flex items-center overflow-hidden">
          <div
            ref={manifestoTrackRef}
            aria-label={manifestoText}
            className="whitespace-nowrap font-extrabold tracking-[-0.05em] leading-none text-[clamp(3.4rem,9vw,8.5rem)] will-change-transform"
            style={{
              transform: `translate3d(${manifestoX.toFixed(1)}px, 0, 0)`,
            }}
          >
            {manifestoText.split('').map((char, idx) => {
              const total = manifestoText.length;
              const phase = manifestoP * Math.PI * 6.5 - idx * 0.28;
              const waveY = Math.sin(phase) * 24;
              const tiltZ = Math.cos(phase) * 9;

              // Calculate normalized proximity to horizontal center of viewport for crimson text glint
              const approxCharCenter =
                manifestoX + ((idx + 0.5) / total) * Math.max(1, manifestoTravelPx - viewportW * 0.55);
              const distFromCenter = Math.abs(approxCharCenter - viewportW * 0.5) / (viewportW * 0.22);
              const glint = Math.max(0, 1 - distFromCenter * distFromCenter);
              const popScale = 1 + glint * 0.11;

              // Interpolate cleanly between obsidian #0f0f11 (15,15,17) and luminous crimson #e62b1c (230,43,28)
              const r = Math.round(15 + glint * 215);
              const g = Math.round(15 + glint * 28);
              const b = Math.round(17 + glint * 11);

              return (
                <span
                  key={idx}
                  aria-hidden="true"
                  className="inline-block will-change-transform"
                  style={{
                    color: `rgb(${r}, ${g}, ${b})`,
                    textShadow:
                      glint > 0.25 && viewportW >= 640
                        ? `0 0 ${Math.round(glint * 28)}px rgba(212, 43, 28, ${(glint * 0.45).toFixed(2)})`
                        : 'none',
                    transform: `translate3d(0, ${waveY.toFixed(1)}px, 0) rotate(${tiltZ.toFixed(
                      1
                    )}deg) scale(${popScale.toFixed(3)})`,
                  }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 03 — JOURNEY (Pinned 3-Beat Sequential Reveal)                      */}
      {/* =================================================================== */}
      <section id="journey" ref={journeyRef} className="relative h-[320vh] bg-[#0a0a0c] text-[#f5f5f0]">
        <div className="sticky top-0 h-[100svh] flex items-center justify-center overflow-hidden px-6">
          <div className="pointer-events-none absolute inset-0 grain-overlay opacity-25" />

          <div
            className="absolute inset-0 flex items-center justify-center text-center px-6 pointer-events-none"
            style={{
              opacity: jBeat1,
              transform: `translate3d(0, ${((1 - jBeat1) * 34).toFixed(1)}px, 0) scale(${(
                0.92 + jBeat1 * 0.08
              ).toFixed(3)})`,
            }}
          >
            <h2 className="font-extrabold tracking-[-0.05em] leading-[0.9] text-[clamp(3.2rem,10vw,9rem)]">
              {homeCopy.journeyBeat1}
            </h2>
          </div>

          <div
            className="absolute inset-0 flex items-center justify-center text-center px-6 pointer-events-none"
            style={{
              opacity: jBeat2,
              transform: `translate3d(0, ${((1 - jBeat2) * 38).toFixed(1)}px, 0) scale(${(
                0.94 + jBeat2 * 0.06
              ).toFixed(3)})`,
            }}
          >
            <div className="font-extrabold tracking-[-0.05em] leading-[0.92] text-[clamp(2.8rem,8.8vw,7.8rem)]">
              <div>{homeCopy.journeyBeat2Top}</div>
              <div className="text-white/45">{homeCopy.journeyBeat2Bottom}</div>
            </div>
          </div>

          <div
            className="absolute inset-0 flex items-center justify-center text-center px-6 pointer-events-none"
            style={{
              opacity: jBeat3,
              transform: `translate3d(0, ${((1 - jBeat3) * 38).toFixed(1)}px, 0) scale(${(
                0.94 + jBeat3 * 0.06
              ).toFixed(3)})`,
            }}
          >
            <div className="font-extrabold tracking-[-0.05em] leading-[0.92] text-[clamp(2.8rem,8.8vw,7.8rem)]">
              <div>{homeCopy.journeyBeat3Top}</div>
              <div className="text-white/45">{homeCopy.journeyBeat3Bottom}</div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 04 — REAL 3D CAD HARDWARE (Slow 760vh ioPakan V3 & Nodus V4)        */}
      {/* =================================================================== */}
      <section id="hardware" ref={hardwareRef} className="relative h-[580vh] sm:h-[760vh] bg-[#0a0a0c] text-[#f5f5f0]">
        <div className="sticky top-0 h-[100svh] overflow-hidden flex items-center justify-center">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 44%, rgba(255,255,255,0.06) 0%, rgba(10,10,12,0) 60%)',
            }}
          />

          <div className="absolute inset-0 z-10">
            <HardwareScrollStage3D progressRef={hardwareProgressRef} />
          </div>

          <div
            className="pointer-events-none absolute inset-x-0 bottom-8 sm:bottom-11 z-20 flex flex-col items-center text-center px-6"
            style={{
              opacity: ioTitleOpacity,
              transform: `translate3d(0, ${((1 - ioTitleOpacity) * 24).toFixed(1)}px, 0)`,
            }}
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-white/45 mb-1">
              01 / Hardware
            </span>
            <h2 className="font-extrabold tracking-[-0.05em] leading-none text-[clamp(2.6rem,6.5vw,5.6rem)]">
              ioPakan
            </h2>
          </div>

          <div
            className="pointer-events-none absolute inset-x-0 bottom-8 sm:bottom-11 z-20 flex flex-col items-center text-center px-6"
            style={{
              opacity: nodusTitleOpacity,
              transform: `translate3d(0, ${((1 - nodusTitleOpacity) * 24).toFixed(1)}px, 0)`,
            }}
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-white/45 mb-1">
              02 / Hardware
            </span>
            <h2 className="font-extrabold tracking-[-0.05em] leading-none text-[clamp(2.6rem,6.5vw,5.6rem)]">
              Nodus
            </h2>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 05 — BRIDGE (Slow 520vh 2-Box Collision -> "the two.")              */}
      {/* =================================================================== */}
      <section id="bridge" ref={bridgeRef} className="relative h-[400vh] sm:h-[520vh] bg-[#0a0a0c] text-[#f5f5f0]">
        <div className="sticky top-0 h-[100svh] overflow-hidden flex items-center justify-center stage-frame">
          <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-[#0a0a0c] flex items-center justify-center">
            {/* Beat 1: "Today," — flawless hollow white outline via SVG silhouette filter (zero internal strokes!) */}
            <div
              className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
              style={{
                opacity: bTodayOp,
                transform: `translate3d(0, ${((1 - bTodayOp) * 26).toFixed(1)}px, 0)`,
              }}
            >
              <span
                className="font-extrabold tracking-[-0.03em] text-[clamp(3.4rem,10vw,9rem)] text-[#f5f5f0] select-none px-4"
                style={{
                  filter: 'url(#clean-outline)',
                }}
              >
                {homeCopy.bridgeBeat1}
              </span>
            </div>

            {/* Two Colliding Editorial Blocks (glide inward slowly & collide at center) */}
            {bridgeP > 0.28 && impactExpandT < 0.98 && (
              <>
                <div
                  className="pointer-events-none absolute z-10 accent-stage rounded-2xl border border-white/15 shadow-[0_24px_60px_rgba(212,43,28,0.4)] flex items-center justify-center"
                  style={{
                    width: `${(26 + impactExpandT * 26).toFixed(1)}vw`,
                    height: `${(36 + impactExpandT * 66).toFixed(1)}vh`,
                    left: '50%',
                    top: '50%',
                    transform: `translate3d(calc(-100% - ${((1 - collideT) * 48).toFixed(
                      2
                    )}vw), -50%, 0) rotate(${((1 - collideT) * -7).toFixed(2)}deg)`,
                    opacity: clamp01((bridgeP - 0.28) * 6),
                  }}
                >
                  <span
                    className="text-[10px] sm:text-sm font-semibold uppercase tracking-[0.14em] sm:tracking-[0.22em] text-white/75"
                    style={{ opacity: 1 - impactExpandT * 1.4 }}
                  >
                    Hardware
                  </span>
                </div>

                <div
                  className="pointer-events-none absolute z-10 accent-stage rounded-2xl border border-white/15 shadow-[0_24px_60px_rgba(212,43,28,0.4)] flex items-center justify-center"
                  style={{
                    width: `${(26 + impactExpandT * 26).toFixed(1)}vw`,
                    height: `${(36 + impactExpandT * 66).toFixed(1)}vh`,
                    left: '50%',
                    top: '50%',
                    transform: `translate3d(${((1 - collideT) * 48).toFixed(
                      2
                    )}vw, -50%, 0) rotate(${((1 - collideT) * 7).toFixed(2)}deg)`,
                    opacity: clamp01((bridgeP - 0.28) * 6),
                  }}
                >
                  <span
                    className="text-[10px] sm:text-sm font-semibold uppercase tracking-[0.14em] sm:tracking-[0.22em] text-white/75"
                    style={{ opacity: 1 - impactExpandT * 1.4 }}
                  >
                    Software
                  </span>
                </div>
              </>
            )}

            {/* Full Fused Vermilion Stage after Collision */}
            <div
              className="pointer-events-none absolute inset-0 accent-stage z-10"
              style={{
                opacity: clamp01((impactExpandT - 0.35) / 0.65),
              }}
            >
              <div className="absolute inset-0 light-beam opacity-75" />
              <div className="absolute inset-0 grain-overlay opacity-40 mix-blend-overlay" />
            </div>

            {/* Subtle Impact Flash at Collision Seam */}
            <div
              className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-[3px] bg-white blur-[6px] z-20"
              style={{ opacity: flashOp * 0.9 }}
            />

            {/* Beat 2: "I bridge" — flawless hollow white outline via SVG silhouette filter (transparent inside!) */}
            <div
              className="absolute inset-0 flex items-center justify-center pointer-events-none z-30"
              style={{
                opacity: bBridgeOp,
                transform: `scale(${(0.94 + bBridgeOp * 0.06).toFixed(3)})`,
              }}
            >
              <span
                className="font-extrabold tracking-[-0.03em] text-[clamp(3.4rem,10vw,9rem)] text-[#f5f5f0] select-none px-4"
                style={{
                  filter: 'url(#clean-outline)',
                }}
              >
                {homeCopy.bridgeBeat2}
              </span>
            </div>

            {/* Beat 3: "the two." pops on collision impact */}
            <div
              className="absolute inset-0 flex items-center justify-center text-center px-6 pointer-events-none z-30"
              style={{
                opacity: bTheTwoOp,
                transform: `scale(${bTheTwoScale.toFixed(3)})`,
              }}
            >
              <h2 className="font-extrabold tracking-[-0.055em] leading-[0.88] text-[clamp(3.6rem,11.5vw,10.5rem)]">
                {homeCopy.bridgeBeat3}
              </h2>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 06 — TECH STACK (Larger Cards, Big Centered Icons, Slower Scroll)   */}
      {/* =================================================================== */}
      <section id="toolkit" ref={toolkitRef} className="relative h-[400vh] sm:h-[520vh] bg-[#0a0a0c] text-[#f5f5f0]">
        <div className="sticky top-0 h-[100svh] flex flex-col justify-between px-5 sm:px-12 lg:px-20 pt-20 sm:pt-16 pb-10 sm:pb-12 overflow-hidden">
          <div className="pointer-events-none absolute inset-0 grain-overlay opacity-20" />

          {/* Header & Active Discipline */}
          <div className="relative z-10 max-w-[1320px] w-full mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-extrabold tracking-[-0.05em] leading-[0.88] text-[clamp(2.5rem,7vw,6.2rem)]">
                Tech Stack
              </h2>
              <p className="mt-2 sm:mt-2.5 text-sm sm:text-xl font-medium text-white/60">
                {activeStack.label}
              </p>
            </div>

            <div className="flex items-center gap-4 sm:gap-5 text-xs font-semibold tracking-[0.06em]">
              {toolkitGroups.map((g, i) => (
                <span
                  key={g.id}
                  className={`transition-colors duration-300 ${
                    i === activeStackIdx ? 'text-[#e9ff70]' : 'text-white/28'
                  }`}
                >
                  0{i + 1} {g.label.split(' ')[0]}
                </span>
              ))}
            </div>
          </div>

          {/* Large Curved Playing-Card Fan Deck with Big Centered SVG Brand Icons */}
          <div className="relative z-10 flex-1 w-full max-w-[1360px] mx-auto flex items-center justify-center">
            <div className="relative w-full h-[280px] sm:h-[420px] flex items-center justify-center">
              {activeStack.cards.map((card, i) => {
                const n = activeStack.cards.length;
                const offset = i - (n - 1) / 2;
                // Slower, dramatic staggered rise and sweep-out across the scroll
                const enter = easeOutCubic((stackLocalP - i * 0.055) * 2.4);
                const exit = activeStackIdx < stackCount - 1 ? easeInOutCubic((stackLocalP - 0.8) / 0.2) : 0;

                const mobileStep = Math.min(46, Math.max(30, (viewportW - 156) / Math.max(1, n - 1)));
                const spreadX = offset * (viewportW < 640 ? mobileStep : viewportW < 1024 ? 132 : 196);
                const fanAngle = offset * (viewportW < 640 ? 4.8 : 6.8) * enter;
                const arcDrop = offset * offset * (viewportW < 640 ? 3.5 : 8) - (viewportW < 640 ? 18 : 38);
                const yPos = arcDrop + (1 - enter) * (viewportW < 640 ? 150 : 210) - exit * 150;
                const cardOpacity = clamp01(enter * 1.35) * (1 - exit);

                return (
                  <div
                    key={`${activeStack.id}-${card.name}`}
                    className="group absolute w-[144px] sm:w-[235px] lg:w-[260px] h-[208px] sm:h-[325px] lg:h-[345px] rounded-2xl sm:rounded-3xl bg-[#131318]/95 sm:backdrop-blur-xl border border-white/14 p-3.5 sm:p-6 flex flex-col justify-between overflow-hidden shadow-[0_18px_40px_rgba(0,0,0,0.55)] sm:shadow-[0_28px_70px_rgba(0,0,0,0.62)] hover:border-white/35 hover:z-50 transition-[border-color] duration-300 will-change-transform"
                    style={{
                      opacity: cardOpacity,
                      zIndex: 20 + i,
                      transform: `translate3d(${spreadX.toFixed(1)}px, ${yPos.toFixed(
                        1
                      )}px, 0) rotate(${fanAngle.toFixed(1)}deg) scale(${(
                        0.84 + enter * 0.16
                      ).toFixed(3)})`,
                    }}
                  >
                    {/* Per-brand luminous radial glow */}
                    <div
                      className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-32 sm:w-52 h-28 sm:h-40 rounded-full blur-2xl sm:blur-3xl opacity-35 group-hover:opacity-65 transition-opacity"
                      style={{ backgroundColor: card.glow }}
                    />

                    {/* Subtle top category pill */}
                    <div className="relative z-10 flex items-center justify-between gap-1">
                      <span className="text-[9px] sm:text-[11px] font-semibold text-white/50 truncate">
                        {card.tag}
                      </span>
                      <span
                        className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full shrink-0"
                        style={{ backgroundColor: card.glow }}
                      />
                    </div>

                    {/* Big Centered Brand SVG Icon */}
                    <div
                      className="relative z-10 my-auto flex items-center justify-center"
                      style={{ color: card.glow === '#ffffff' ? '#f5f5f0' : card.glow }}
                    >
                      <div className="w-16 h-16 sm:w-28 sm:h-28 rounded-xl sm:rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                        <TechIcon name={card.name} className="w-9 h-9 sm:w-16 sm:h-16" />
                      </div>
                    </div>

                    {/* Clean Bottom Title */}
                    <div className="relative z-10 text-center">
                      <div className="font-extrabold text-sm sm:text-xl tracking-[-0.03em] text-[#f5f5f0] leading-tight">
                        {card.name}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 07 — SELECTED WORKS (Minimalist Rows + Codrops Hover Marquee)       */}
      {/* =================================================================== */}
      <section
        id="projects"
        ref={worksRef}
        data-header-theme="light"
        className="py-28 sm:py-40 px-4 sm:px-8 lg:px-14 bg-[#f5f5f0] text-[#0f0f11]"
      >
        <div className="max-w-[1380px] mx-auto">
          <div
            className="text-center mb-16 sm:mb-24 will-change-transform"
            style={{
              opacity: clamp01(worksEnterP * 1.4),
              transform: `translate3d(0, ${((1 - clamp01(worksEnterP * 1.3)) * 40).toFixed(1)}px, 0)`,
            }}
          >
            <h2 className="font-extrabold tracking-[-0.055em] leading-[0.88] text-[clamp(3.6rem,10vw,9.2rem)]">
              Works.
            </h2>
          </div>

          <div className="border-t border-[#0f0f11]/15">
            {featuredProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="work-row group block border-b border-[#0f0f11]/15 py-7 sm:py-9 px-3 sm:px-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-extrabold tracking-[-0.04em] text-3xl sm:text-5xl lg:text-6xl text-[#0f0f11]">
                    {project.shortTitle}
                  </span>
                  <div className="flex items-center gap-6 text-xs sm:text-sm font-medium text-[#72726d]">
                    <span className="hidden sm:inline">{project.category}</span>
                    <span>{project.year}</span>
                  </div>
                </div>

                <div className="work-row-marquee" aria-hidden="true">
                  <div className="work-row-track">
                    {[0, 1, 2, 3].map((dup) => (
                      <div key={dup} className="flex items-center gap-8 pr-8">
                        <span className="font-extrabold tracking-[-0.04em] text-3xl sm:text-5xl text-[#f5f5f0] whitespace-nowrap">
                          {project.shortTitle}
                        </span>
                        <div className="w-28 sm:w-36 h-14 sm:h-16 rounded-full overflow-hidden border border-white/20 shrink-0 bg-[#18181d]">
                          <img
                            src={project.coverImage}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Link>
            ))}

            <Link
              href="/projects"
              className="group flex items-center justify-between py-7 sm:py-9 px-3 sm:px-6 border-b border-[#0f0f11]/15 hover:bg-[#0a0a0c] hover:text-[#f5f5f0] transition-colors duration-300"
            >
              <span className="font-extrabold tracking-[-0.04em] text-3xl sm:text-5xl lg:text-6xl">
                Explore more
              </span>
              <ArrowUpRight className="w-7 h-7 sm:w-9 sm:h-9 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 08 — SINGLE-ELEMENT MORPH: '?' RED DOT -> DROPLET -> FULL CTA BOX   */}
      {/* =================================================================== */}
      <footer id="contact" ref={contactRef} className="relative h-[300vh] bg-[#0a0a0c] text-[#f5f5f0]">
        <div
          ref={contactStickyRef}
          className="sticky top-0 h-[100svh] flex items-center justify-center overflow-hidden"
        >
          {/* "What's next" + '?' hook (rises up & fades out; invisible anchor marks exact '?' dot spot) */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-center px-6 z-20">
            <h2 className="font-extrabold leading-[0.88] tracking-[-0.05em] text-[clamp(3.2rem,10vw,9rem)] text-[#f5f5f0] inline-flex items-baseline">
              <span
                className="inline-block will-change-transform"
                style={{
                  opacity: wnTextOp,
                  transform: `translate3d(0, ${((1 - wnEnter) * 32 - wnTextLift * 145).toFixed(1)}px, 0)`,
                }}
              >
                {ctaPreClean}
              </span>

              {hasQuestionMark && (
                <span className="relative inline-flex flex-col items-center ml-[0.04em] leading-none">
                  <span
                    className="inline-block will-change-transform"
                    style={{
                      opacity: wnTextOp,
                      transform: `translate3d(0, ${((1 - wnEnter) * 32 - wnTextLift * 145).toFixed(1)}px, 0)`,
                    }}
                  >
                    <svg
                      viewBox="0 0 64 72"
                      className="w-[0.52em] h-[0.64em] overflow-visible"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M12 24C12 12.5 21 6 33 6C45.5 6 54 13 54 23.5C54 33 46.5 38 38.5 42C33.5 44.5 31.5 48 31.5 54V58"
                        stroke="#f5f5f0"
                        strokeWidth="12.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>

                  {/* Invisible layout anchor at the exact '?' dot position */}
                  <span
                    ref={qDotAnchorRef}
                    aria-hidden="true"
                    className="inline-block opacity-0 mt-[0.06em]"
                    style={{ width: '0.18em', height: '0.18em' }}
                  />
                </span>
              )}
            </h2>
          </div>

          {/* ONE SINGLE CONTINUOUS ELEMENT: Starts as the exact red '?' dot -> falls like a droplet -> morphs directly into the full Vermilion CTA box! */}
          <div
            className="absolute z-30 accent-stage text-[#f5f5f0] flex flex-col justify-between overflow-hidden will-change-transform shadow-[0_24px_90px_rgba(212,43,28,0.45)]"
            style={{
              left: `${(curX * 100).toFixed(3)}%`,
              top: `${(curY * 100).toFixed(3)}%`,
              width: `calc(${dotPx}px + (100vw - ${dotPx + 16}px) * ${bloomT.toFixed(4)})`,
              height: `calc(${dotPx}px + (100svh - ${dotPx + 16}px) * ${bloomT.toFixed(4)})`,
              padding: bloomT > 0.45 ? undefined : '0px',
              opacity: clamp01(wnEnter),
              borderRadius: `${cardRadius}px`,
              transform: `translate3d(-50%, -50%, 0) scale(${dropStretchX.toFixed(
                3
              )}, ${dropStretchY.toFixed(3)})`,
            }}
          >
            <div className="pointer-events-none absolute inset-0 light-beam opacity-65" />
            <div className="cta-shine-layer" />
            <div className="pointer-events-none absolute inset-0 grain-overlay opacity-40 mix-blend-overlay" />

            <div
              className="relative z-10 max-w-[1320px] w-full mx-auto flex flex-col justify-between h-full p-6 sm:p-14 lg:p-16"
              style={{
                pointerEvents: bloomT > 0.75 ? 'auto' : 'none',
              }}
            >
              <div
                className="flex items-center justify-between gap-4 pt-12 sm:pt-6 transition-none"
                style={{
                  opacity: ctaHeaderOp,
                  transform: `translate3d(0, ${((1 - ctaHeaderOp) * -18).toFixed(1)}px, 0)`,
                }}
              >
                <div className="inline-flex items-center gap-2.5 text-xs font-medium text-[#f5f5f0]/90">
                  <span className="h-2 w-2 rounded-full bg-[#e9ff70] pulse-dot" />
                  {profile.availability}
                </div>
                <span className="text-xs font-medium text-[#f5f5f0]/75">
                  {profile.cityLabel}, ID
                </span>
              </div>

              <div className="my-auto py-6 space-y-6 overflow-hidden">
                <Link
                  href="/about"
                  className="group inline-flex flex-nowrap items-center gap-2.5 sm:gap-5"
                  style={{
                    opacity: ctaTitleT,
                    transform: `translate3d(0, ${((1 - ctaTitleT) * 58).toFixed(1)}px, 0)`,
                  }}
                >
                  <span className="font-extrabold tracking-[-0.05em] leading-[0.92] text-[clamp(1.6rem,6.2vw,6rem)] whitespace-nowrap group-hover:opacity-90 transition-opacity">
                    {homeCopy.ctaTitle}
                  </span>
                  <ArrowUpRight className="cta-arrow-spin w-7 h-7 sm:w-16 sm:h-16 stroke-[2.2] shrink-0" />
                </Link>

                <div
                  style={{
                    opacity: ctaFooterOp,
                    transform: `translate3d(0, ${((1 - ctaFooterOp) * 24).toFixed(1)}px, 0)`,
                  }}
                >
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#f5f5f0] text-[#0a0a0c] hover:bg-white font-bold text-sm transition"
                  >
                    Projects
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div
                className="pt-6 border-t border-white/20 xl:pl-14 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm font-medium"
                style={{
                  opacity: ctaFooterOp,
                  transform: `translate3d(0, ${((1 - ctaFooterOp) * 20).toFixed(1)}px, 0)`,
                }}
              >
                <div className="text-[#f5f5f0]/85">{profile.shortName} © 2026</div>
                <div className="flex flex-wrap items-center gap-6">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:opacity-75 transition"
                  >
                    GitHub <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:opacity-75 transition"
                  >
                    LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => scrollTo('home')}
                    className="inline-flex items-center gap-1 hover:opacity-75 transition cursor-pointer"
                  >
                    Back to top <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
