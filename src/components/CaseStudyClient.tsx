'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Box,
  CheckCircle2,
  Compass,
  ExternalLink,
  FileText,
  Github,
  Globe,
  Image as ImageIcon,
  Lightbulb,
  Move3D,
  Route,
  Sparkles,
} from 'lucide-react';
import type { ProjectItem } from '@/data/projects';
import { HardwareModelViewer } from '@/components/HardwareModelViewer';

interface CaseStudyClientProps {
  project: ProjectItem;
  nextProject: ProjectItem;
}

export function CaseStudyClient({ project, nextProject }: CaseStudyClientProps) {
  // Start on hero image so the GPU FLIP morph from /projects lands pixel-for-pixel onto the exact same image!
  const [heroMode, setHeroMode] = useState<'image' | '3d'>('image');
  // If arriving via project card morph, wait until the image lands before fading in the page content!
  const [revealed, setRevealed] = useState(() => {
    if (typeof document === 'undefined') return true;
    return document.documentElement.dataset.morphing !== '1';
  });

  useEffect(() => {
    if (document.documentElement.dataset.morphing !== '1') {
      setRevealed(true);
      return;
    }
    setRevealed(false);
    const onLanded = () => setRevealed(true);
    window.addEventListener('portfolio:morph-landed', onLanded);
    // Safety fallback in case user navigates away or event misses
    const fallback = window.setTimeout(() => setRevealed(true), 850);
    return () => {
      window.removeEventListener('portfolio:morph-landed', onLanded);
      window.clearTimeout(fallback);
    };
  }, [project.slug]);

  return (
    <main className="min-h-screen bg-[#f4f2ec] stage-frame">
      <div className="stage-card bg-[#0c0e11] text-[#f4f2ec] min-h-screen">
        <div className="pointer-events-none fixed inset-0 grain-overlay opacity-15" />

        <div
          className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-14 pt-28 pb-24 transition-[opacity,transform] duration-500 ease-out"
          style={{
            opacity: revealed ? 1 : 0,
            transform: revealed ? 'translate3d(0, 0, 0)' : 'translate3d(0, 14px, 0)',
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* ========================================================= */}
            {/* STICKY LEFT DOSSIER SIDEBAR                               */}
            {/* ========================================================= */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-7">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.16em] text-white/60 hover:text-[#f4f2ec] transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to Projects
              </Link>

              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 rounded-full bg-white/[0.07] border border-white/12 text-white/80">
                    {project.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-full bg-[#34d399]/15 border border-[#34d399]/30 text-[#34d399]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
                    {project.status}
                  </span>
                </div>

                <h1 className="font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-4xl sm:text-5xl text-[#f4f2ec]">
                  {project.title}
                </h1>
                <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                  {project.summary}
                </p>
              </div>

              {/* Structured Metadata Table */}
              <div className="border-t border-white/10 pt-5 space-y-4 text-xs sm:text-sm">
                <div className="flex justify-between gap-4 border-b border-white/8 pb-3">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.15em] text-white/45">
                    Role
                  </span>
                  <span className="text-right font-medium text-white/90">{project.role}</span>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/8 pb-3">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.15em] text-white/45">
                    At
                  </span>
                  <span className="text-right font-medium text-white/90">{project.organization}</span>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/8 pb-3">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.15em] text-white/45">
                    Period
                  </span>
                  <span className="text-right font-mono-tech text-xs text-white/85">{project.period}</span>
                </div>
              </div>

              {/* Tech Stack */}
              <div className="space-y-2.5">
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-white/45">
                  Built With
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech text-[11px] px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/10 text-white/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* External Links / Repositories */}
              {project.links && project.links.length > 0 && (
                <div className="space-y-2.5 border-t border-white/10 pt-5">
                  <div className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-white/45">
                    Links &amp; Repositories
                  </div>
                  <div className="flex flex-col gap-2">
                    {project.links.map((lnk, idx) => {
                      const inferredType =
                        lnk.type ??
                        (lnk.url.includes('github.com') ? 'github' : 'live');
                      const Icon =
                        inferredType === 'github'
                          ? Github
                          : inferredType === 'docs'
                            ? FileText
                            : inferredType === 'live' || inferredType === 'demo'
                              ? Globe
                              : ExternalLink;
                      return (
                        <a
                          key={`${lnk.url}-${idx}`}
                          href={lnk.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.11] border border-white/10 hover:border-white/25 transition text-xs sm:text-sm font-medium text-[#f4f2ec]"
                        >
                          <span className="inline-flex items-center gap-2.5 min-w-0">
                            <Icon className="w-4 h-4 text-[#d9461f] shrink-0" />
                            <span className="truncate">{lnk.label}</span>
                          </span>
                          <ArrowUpRight className="w-4 h-4 text-white/45 group-hover:text-[#f4f2ec] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition shrink-0" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </aside>

            {/* ========================================================= */}
            {/* RIGHT EDITORIAL CASE STUDY CONTENT (portproyk-inspired)   */}
            {/* ========================================================= */}
            <article className="lg:col-span-8 space-y-16">
              {/* Hero Media / Interactive 3D Hardware Viewport */}
              <div className="space-y-3">
                {project.has3DModel && (
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#34d399] inline-flex items-center gap-1.5">
                      <Box className="w-3.5 h-3.5" />
                      Interactive 3D Hardware Available
                    </span>
                    <div className="inline-flex p-1 rounded-full bg-white/[0.06] border border-white/12">
                      <button
                        type="button"
                        onClick={() => setHeroMode('3d')}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition cursor-pointer ${
                          heroMode === '3d'
                            ? 'bg-[#34d399] text-[#0c0e11] font-semibold'
                            : 'text-white/70 hover:text-white'
                        }`}
                      >
                        <Box className="w-3.5 h-3.5" />
                        3D Model
                      </button>
                      <button
                        type="button"
                        onClick={() => setHeroMode('image')}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition cursor-pointer ${
                          heroMode === 'image'
                            ? 'bg-[#f4f2ec] text-[#0c0e11] font-semibold'
                            : 'text-white/70 hover:text-white'
                        }`}
                      >
                        <ImageIcon className="w-3.5 h-3.5" />
                        Hero Shot
                      </button>
                    </div>
                  </div>
                )}

                <div
                  data-hero-media="true"
                  className="relative rounded-2xl overflow-hidden border border-white/12 bg-[#14171c]"
                >
                  {project.has3DModel && heroMode === '3d' ? (
                    <div className="relative h-[380px] sm:h-[480px] forest-stage">
                      <HardwareModelViewer model={project.has3DModel} />
                      <div className="pointer-events-none absolute bottom-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/10 font-mono-tech text-[11px] text-white/70">
                        <Move3D className="w-3.5 h-3.5 text-[#34d399]" />
                        Drag to orbit 3D {project.shortTitle}
                      </div>
                    </div>
                  ) : (
                    <div className="aspect-[16/9] w-full overflow-hidden">
                      <img
                        src={project.coverImage}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Bold Editorial Stat Strip (like portproyk/nodus/3.pdf & arsip/1.png) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 sm:p-5 flex flex-col justify-between gap-2"
                  >
                    <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#f4f2ec]">
                      {m.value}
                    </div>
                    <div className="text-[11px] sm:text-xs text-white/55 leading-snug">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* 01 / BACKGROUND & PROBLEM STATEMENT */}
              <section className="space-y-6 pt-4 border-t border-white/10">
                <div className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#d9461f]">
                  01 / Background &amp; Problem Statement
                </div>
                <h2 className="font-display font-extrabold tracking-[-0.03em] leading-[1.08] text-2xl sm:text-4xl text-[#f4f2ec]">
                  {project.background.headline}
                </h2>
                <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                  {project.background.narrative}
                </p>
                <div className="grid grid-cols-1 gap-3 pt-2">
                  {project.background.contextPoints.map((pt, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3.5 p-4 rounded-xl bg-white/[0.03] border border-white/8"
                    >
                      <span className="font-mono-tech text-xs text-[#34d399] pt-0.5">
                        0{i + 1}
                      </span>
                      <p className="text-sm text-white/80 leading-relaxed">{pt}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 02 / RESEARCH & BRAINSTORMING (Empathy Mapping + Journey Mapping + Principles) */}
              <section className="space-y-7 pt-6 border-t border-white/10">
                <div className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#34d399]">
                  02 / Research &amp; Brainstorming
                </div>

                {/* Empathy Mapping vs Journey Mapping Board (portproyk signature layout!) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-[#14171c] border border-white/12 p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 font-display font-bold text-base text-[#f4f2ec]">
                        <Compass className="w-4 h-4 text-[#ff8c5a]" />
                        Empathy Mapping
                      </span>
                      <span className="font-mono-tech text-[10px] uppercase tracking-wider text-white/40">
                        User Mindset
                      </span>
                    </div>
                    <p className="text-sm text-white/85 leading-relaxed italic font-serif-accent text-lg">
                      &ldquo;{project.brainstorm.empathy.mindset}&rdquo;
                    </p>
                    <div className="space-y-2 pt-2 border-t border-white/8">
                      <div className="font-mono-tech text-[10px] uppercase tracking-wider text-white/45">
                        Key Pain Points
                      </div>
                      <ul className="space-y-2">
                        {project.brainstorm.empathy.painPoints.map((p, idx) => (
                          <li key={idx} className="text-xs sm:text-sm text-white/70 flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#d9461f] shrink-0" />
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#14171c] border border-white/12 p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 font-display font-bold text-base text-[#f4f2ec]">
                        <Route className="w-4 h-4 text-[#34d399]" />
                        Journey Mapping
                      </span>
                      <span className="font-mono-tech text-[10px] uppercase tracking-wider text-white/40">
                        Operational Flow
                      </span>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/8 font-mono-tech text-xs text-[#34d399] leading-relaxed">
                      {project.brainstorm.journey.flow}
                    </div>
                    <div className="space-y-2 pt-2 border-t border-white/8">
                      <div className="font-mono-tech text-[10px] uppercase tracking-wider text-white/45">
                        Bottlenecks &amp; Breakthroughs
                      </div>
                      <ul className="space-y-2">
                        {project.brainstorm.journey.bottlenecks.map((b, idx) => (
                          <li key={idx} className="text-xs sm:text-sm text-white/70 flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#34d399] shrink-0" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Brainstormed Solution Principles */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {project.brainstorm.principles.map((pr, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 space-y-2"
                    >
                      <Lightbulb className="w-4 h-4 text-[#ff8c5a]" />
                      <h3 className="font-display font-bold text-base text-[#f4f2ec]">
                        {pr.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
                        {pr.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 03 / ARCHITECTURE & VISUAL ARTIFACTS */}
              <section className="space-y-7 pt-6 border-t border-white/10">
                <div className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#ff8c5a]">
                  03 / System Architecture &amp; Artifacts
                </div>
                <div className="space-y-2">
                  <h2 className="font-display font-extrabold tracking-[-0.03em] text-2xl sm:text-3xl text-[#f4f2ec]">
                    {project.architecture.headline}
                  </h2>
                  <p className="text-sm sm:text-base text-white/65 leading-relaxed">
                    {project.architecture.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.architecture.steps.map((st) => (
                    <div
                      key={st.step}
                      className="rounded-2xl bg-[#14171c] border border-white/10 p-5 space-y-2"
                    >
                      <div className="font-mono-tech text-xs text-[#34d399]">
                        STEP {st.step}
                      </div>
                      <h3 className="font-display font-bold text-lg text-[#f4f2ec]">
                        {st.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
                        {st.detail}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Curated Visual Gallery from portproyk */}
                <div className="space-y-6 pt-2">
                  {project.gallery.map((item, idx) => (
                    <figure
                      key={idx}
                      className="rounded-2xl overflow-hidden border border-white/12 bg-[#14171c]"
                    >
                      <div className="w-full bg-black/30">
                        <img
                          src={item.src}
                          alt={item.caption}
                          className="w-full h-auto block"
                        />
                      </div>
                      <figcaption className="px-5 py-3.5 border-t border-white/8 flex flex-wrap items-center justify-between gap-2 text-xs text-white/70">
                        <span>{item.caption}</span>
                        <span className="font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/[0.06] text-white/80">
                          {item.tag}
                        </span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </section>

              {/* 04 / OUTCOME & HONEST REFLECTIONS */}
              <section className="space-y-6 pt-6 border-t border-white/10">
                <div className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#34d399]">
                  04 / Outcome &amp; Reflections
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-[#112019] border border-[#34d399]/25 p-6 space-y-3">
                    <div className="inline-flex items-center gap-2 font-display font-bold text-base text-[#34d399]">
                      <CheckCircle2 className="w-4 h-4" />
                      Delivered
                    </div>
                    <ul className="space-y-2.5">
                      {project.outcome.delivered.map((d, i) => (
                        <li key={i} className="text-xs sm:text-sm text-white/85 leading-relaxed flex items-start gap-2">
                          <span className="text-[#34d399] font-bold">·</span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-6 space-y-3">
                    <div className="inline-flex items-center gap-2 font-display font-bold text-base text-[#ff8c5a]">
                      <Sparkles className="w-4 h-4" />
                      What Remains / Next Iteration
                    </div>
                    <ul className="space-y-2.5">
                      {project.outcome.remains.map((r, i) => (
                        <li key={i} className="text-xs sm:text-sm text-white/70 leading-relaxed flex items-start gap-2">
                          <span className="text-[#ff8c5a] font-bold">·</span>
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>

              {/* Next Project Bar */}
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group block rounded-2xl terracotta-stage p-6 sm:p-8 text-[#f4f2ec] overflow-hidden relative"
              >
                <div className="pointer-events-none absolute inset-0 grain-overlay opacity-35 mix-blend-overlay" />
                <div className="relative z-10 flex items-center justify-between gap-4">
                  <div>
                    <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/80">
                      Next Case Study
                    </div>
                    <div className="mt-1 font-display font-extrabold text-2xl sm:text-4xl">
                      {nextProject.title}
                    </div>
                    <div className="text-xs sm:text-sm text-white/80 mt-1">
                      {nextProject.subtitle}
                    </div>
                  </div>
                  <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#f4f2ec] text-[#0c0e11] flex items-center justify-center shrink-0 group-hover:translate-x-1 transition-transform">
                    <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
                  </span>
                </div>
              </Link>
            </article>
          </div>
        </div>
      </div>
    </main>
  );
}
