'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowUpRight, Box, Grid2X2, Layers } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '@/data/projects';

interface SlotAnimState {
  shift: number;
  focus: number;
}

const VISIBLE_BEFORE = 4;
const VISIBLE_AFTER = 9;

const CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'IoT & Hardware',
  'Full-Stack',
  'UI/UX Design',
];

export function ProjectsGlassShowcase({
  projects = PROJECTS,
}: {
  projects?: ProjectItem[];
}) {
  const router = useRouter();
  const [category, setCategory] = useState<'All' | ProjectCategory>('All');
  const [viewMode, setViewMode] = useState<'stack' | 'grid'>('stack');

  const filteredProjects: ProjectItem[] = useMemo(() => {
    if (category === 'All') return projects;
    return projects.filter((p) => p.category === category);
  }, [category, projects]);

  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const targetScrollRef = useRef(0);
  const currentScrollRef = useRef(-5.4); // sweeps smoothly in after curtain lifts
  const introAlphaRef = useRef(0);
  const introReadyRef = useRef(false);
  const exitingRef = useRef(false);
  const [centerSlot, setCenterSlot] = useState(0);

  // Delay card glide-in slightly (~260ms) so the user clearly watches cards enter AFTER the curtain lifts
  useEffect(() => {
    exitingRef.current = false;
    introReadyRef.current = false;
    introAlphaRef.current = 0;
    currentScrollRef.current = -5.4;
    const t = window.setTimeout(() => {
      introReadyRef.current = true;
    }, 260);

    const onExit = () => {
      exitingRef.current = true;
      targetScrollRef.current += 5.8;
    };
    window.addEventListener('portfolio:projects-exit', onExit);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('portfolio:projects-exit', onExit);
    };
  }, []);
  const [hoveredProjectIdx, setHoveredProjectIdx] = useState<number | null>(null);

  const hoveredSlotRef = useRef<number | null>(null);
  const slotAnimMapRef = useRef<Map<number, SlotAnimState>>(new Map());
  const cardRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const veilRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const imgRefs = useRef<Map<number, HTMLImageElement>>(new Map());

  const mouseParallaxTarget = useRef({ x: 0, y: 0 });
  const mouseParallaxCurrent = useRef({ x: 0, y: 0 });
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorTarget = useRef({ x: -100, y: -100, visible: false });
  const cursorCurrent = useRef({ x: -100, y: -100 });

  const touchStartY = useRef<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const count = filteredProjects.length;

  // Reset scroll with smooth glide when category changes
  useEffect(() => {
    targetScrollRef.current = 0;
    currentScrollRef.current = -2.2;
    introAlphaRef.current = 0;
    setCenterSlot(0);
    hoveredSlotRef.current = null;
    setHoveredProjectIdx(null);
    slotAnimMapRef.current.clear();
  }, [category]);

  // 120fps damped rAF loop for the 3D Diagonal Frosted-Glass Stack (adapted from portofolio1)
  useEffect(() => {
    if (viewMode !== 'stack' || count === 0) return;
    let rafId = 0;

    const animate = () => {
      const prevScroll = currentScrollRef.current;
      // Slower velvety glide-in on entrance (0.048), crisp damping once settled (0.095), smooth sweep on exit (0.075)
      const isEntering = Math.abs(targetScrollRef.current - prevScroll) > 0.65 && introAlphaRef.current < 0.96;
      const damp = exitingRef.current ? 0.075 : isEntering ? 0.048 : 0.095;

      if (introReadyRef.current || exitingRef.current) {
        const nextScroll = prevScroll + (targetScrollRef.current - prevScroll) * damp;
        currentScrollRef.current = nextScroll;
      }

      const targetAlpha = exitingRef.current ? 0 : introReadyRef.current ? 1 : 0;
      introAlphaRef.current += (targetAlpha - introAlphaRef.current) * (exitingRef.current ? 0.12 : 0.055);
      const nextScroll = currentScrollRef.current;

      const roundedCenter = Math.round(nextScroll);
      setCenterSlot((prev) => (prev !== roundedCenter ? roundedCenter : prev));

      mouseParallaxCurrent.current.x +=
        (mouseParallaxTarget.current.x - mouseParallaxCurrent.current.x) * 0.06;
      mouseParallaxCurrent.current.y +=
        (mouseParallaxTarget.current.y - mouseParallaxCurrent.current.y) * 0.06;

      if (stageRef.current) {
        const px = mouseParallaxCurrent.current.x;
        const py = mouseParallaxCurrent.current.y;
        stageRef.current.style.transform = `rotateX(${py.toFixed(3)}deg) rotateY(${px.toFixed(3)}deg)`;
      }

      if (cursorRef.current) {
        cursorCurrent.current.x += (cursorTarget.current.x - cursorCurrent.current.x) * 0.35;
        cursorCurrent.current.y += (cursorTarget.current.y - cursorCurrent.current.y) * 0.35;
        cursorRef.current.style.transform = `translate3d(${(cursorCurrent.current.x - 5).toFixed(
          2
        )}px, ${(cursorCurrent.current.y - 5).toFixed(2)}px, 0)`;
        cursorRef.current.style.opacity = cursorTarget.current.visible ? '1' : '0';
      }

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const stepX = Math.max(54, Math.min(110, vw * 0.068));
      const stepY = Math.max(30, Math.min(62, vh * 0.056));
      const stepZ = Math.max(115, Math.min(185, vw * 0.115));

      const hovered = hoveredSlotRef.current;

      for (let s = roundedCenter - VISIBLE_BEFORE; s <= roundedCenter + VISIBLE_AFTER; s++) {
        const el = cardRefs.current.get(s);
        if (!el) continue;

        let anim = slotAnimMapRef.current.get(s);
        if (!anim) {
          anim = { shift: 0, focus: 0 };
          slotAnimMapRef.current.set(s, anim);
        }

        let targetShift = 0;
        let targetFocus = 0;

        if (hovered !== null) {
          if (s < hovered) {
            targetShift = -1.15;
          } else if (s === hovered) {
            targetShift = 0;
            targetFocus = 1;
          } else {
            targetShift = 0.22;
          }
        }

        anim.shift += (targetShift - anim.shift) * 0.12;
        anim.focus += (targetFocus - anim.focus) * 0.14;

        const d = s - nextScroll;
        const effectiveD = d + anim.shift;

        const hoverOutX = Math.max(115, Math.min(220, vw * 0.14));
        const tx = effectiveD * stepX - vw * 0.03 + anim.focus * hoverOutX;
        const ty = -effectiveD * stepY + vh * 0.04;
        const tz = -effectiveD * stepZ + anim.focus * 24;

        const rotY = -43;
        const rotX = 5;
        const rotZ = -2.2;
        const scale = 1 + anim.focus * 0.025;

        let opacity = 1;
        if (d < -2.2) {
          opacity = Math.max(0, 1 - (-d - 2.2) / 1.8);
        } else if (d > VISIBLE_AFTER - 2.0) {
          opacity = Math.max(0, 1 - (d - (VISIBLE_AFTER - 2.0)) / 2.0);
        }

        el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, ${tz.toFixed(
          2
        )}px) rotateY(${rotY}deg) rotateX(${rotX}deg) rotateZ(${rotZ}deg) scale(${scale.toFixed(4)})`;
        el.style.opacity = (opacity * introAlphaRef.current).toFixed(3);
        el.style.zIndex = String(Math.round(1000 - d * 10 + anim.focus * 5));
        el.style.pointerEvents = opacity < 0.08 ? 'none' : 'auto';

        const veil = veilRefs.current.get(s);
        if (veil) {
          veil.style.opacity = (1 - anim.focus).toFixed(3);
        }
        const img = imgRefs.current.get(s);
        if (img) {
          img.style.opacity = (0.9 + anim.focus * 0.1).toFixed(3);
        }
      }

      if (slotAnimMapRef.current.size > 40) {
        for (const key of slotAnimMapRef.current.keys()) {
          if (key < roundedCenter - VISIBLE_BEFORE - 4 || key > roundedCenter + VISIBLE_AFTER + 4) {
            slotAnimMapRef.current.delete(key);
          }
        }
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [viewMode, count]);

  // Wheel & keyboard controls for 3D stack
  useEffect(() => {
    if (viewMode !== 'stack') return;
    const el = containerRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      targetScrollRef.current += delta * 0.0022;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' || e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        targetScrollRef.current += 1;
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        targetScrollRef.current -= 1;
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      el.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [viewMode]);

  const activeIdx = ((centerSlot % count) + count) % count;
  const displayedIdx = hoveredProjectIdx !== null ? hoveredProjectIdx : activeIdx;
  const activeProject = filteredProjects[displayedIdx] ?? filteredProjects[0];

  if (viewMode === 'grid') {
    return (
      <main
        key="projects-grid-view"
        className="w-full min-h-screen bg-[#f4f2ec] text-[#111214] pt-28 pb-24 px-5 sm:px-10 lg:px-14"
      >
        <div className="max-w-[1380px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#d9461f] mb-3">
                Archive · {filteredProjects.length} Projects
              </div>
              <h1 className="font-display font-extrabold tracking-[-0.045em] leading-[0.92] text-[clamp(2.8rem,7vw,6rem)]">
                Projects.
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition cursor-pointer ${
                    category === cat
                      ? 'bg-[#111214] text-[#f4f2ec] border-[#111214]'
                      : 'bg-white/60 text-[#111214]/75 border-black/12 hover:bg-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setViewMode('stack')}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#d9461f] text-[#f4f2ec] hover:bg-[#b33312] transition cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5" />
                3D Glass Stack
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                data-morph-link="true"
                onClick={(e) => {
                  const imgEl = e.currentTarget.querySelector('img');
                  const r = imgEl?.getBoundingClientRect();
                  if (r && r.width > 40 && r.height > 40) {
                    e.preventDefault();
                    window.dispatchEvent(
                      new CustomEvent('portfolio:morph-to-project', {
                        detail: {
                          src: project.coverImage,
                          rect: { top: r.top, left: r.left, width: r.width, height: r.height },
                          href: `/projects/${project.slug}`,
                          from3D: false,
                        },
                      })
                    );
                  }
                }}
                className="group rounded-2xl bg-white border border-black/10 overflow-hidden hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(0,0,0,0.09)] transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#14171c]">
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/70 text-[#f4f2ec] backdrop-blur-md">
                      {project.category}
                    </span>
                    {project.has3DModel && (
                      <span className="font-mono-tech text-[10px] uppercase tracking-wider px-2 py-1 rounded-full bg-[#16a34a] text-white font-semibold">
                        3D
                      </span>
                    )}
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-display font-bold text-xl text-[#111214]">
                        {project.title}
                      </h2>
                      <span className="font-mono-tech text-xs text-[#6c6a64]">
                        {project.year}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-[#56544e] line-clamp-2">
                      {project.subtitle}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-black/8 text-xs font-semibold text-[#111214]">
                    <span>Read Case Study &amp; Brainstorm</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    );
  }

  const slots: number[] = [];
  for (let s = centerSlot - VISIBLE_BEFORE; s <= centerSlot + VISIBLE_AFTER; s++) {
    slots.push(s);
  }

  return (
    <main
      key="projects-stack-view"
      ref={containerRef}
      onMouseMove={(e) => {
        if (!cursorTarget.current.visible) {
          cursorCurrent.current = { x: e.clientX, y: e.clientY };
        }
        cursorTarget.current = { x: e.clientX, y: e.clientY, visible: true };
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        mouseParallaxTarget.current = { x: nx * 2.4, y: -ny * 1.8 };
      }}
      onMouseLeave={() => {
        hoveredSlotRef.current = null;
        setHoveredProjectIdx(null);
        mouseParallaxTarget.current = { x: 0, y: 0 };
        cursorTarget.current.visible = false;
      }}
      onTouchStart={(e) => {
        if (e.touches.length === 1) {
          touchStartY.current = e.touches[0].clientY;
          touchStartX.current = e.touches[0].clientX;
        }
      }}
      onTouchMove={(e) => {
        if (touchStartY.current === null || touchStartX.current === null) return;
        const dy = touchStartY.current - e.touches[0].clientY;
        const dx = touchStartX.current - e.touches[0].clientX;
        targetScrollRef.current += (dy + dx * 0.6) * 0.0065;
        touchStartY.current = e.touches[0].clientY;
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={() => {
        touchStartY.current = null;
        touchStartX.current = null;
      }}
      className="relative h-screen w-screen overflow-hidden select-none cursor-none"
      style={{
        background:
          'radial-gradient(circle at 52% 46%, #faf9f5 0%, #f4f2ec 54%, #e8e5dc 100%)',
        perspective: '1850px',
        perspectiveOrigin: '48% 52%',
      }}
    >
      {/* Custom small obsidian dot cursor */}
      <div
        ref={cursorRef}
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-2.5 w-2.5 rounded-full bg-[#111214] opacity-0 transition-opacity duration-150"
        style={{ willChange: 'transform, opacity' }}
      />

      {/* 3D Diagonal Frosted-Glass Stage */}
      <div
        ref={stageRef}
        className="absolute inset-0 flex items-center justify-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {slots.map((slotIndex) => {
          const cardIdx = ((slotIndex % count) + count) % count;
          const project = filteredProjects[cardIdx];

          return (
            <div
              key={slotIndex}
              ref={(el) => {
                if (el) cardRefs.current.set(slotIndex, el);
                else cardRefs.current.delete(slotIndex);
              }}
              onMouseEnter={() => {
                hoveredSlotRef.current = slotIndex;
                setHoveredProjectIdx(cardIdx);
              }}
              onMouseLeave={() => {
                if (hoveredSlotRef.current === slotIndex) {
                  hoveredSlotRef.current = null;
                  setHoveredProjectIdx(null);
                }
              }}
              onClick={() => {
                // Launch silky GPU FLIP morph from this exact card rect into the detail hero frame
                const imgEl = imgRefs.current.get(slotIndex);
                const r = imgEl?.getBoundingClientRect();
                if (r && r.width > 40 && r.height > 40) {
                  // Gently fade surrounding cards while the clicked image glides into detail page
                  exitingRef.current = true;
                  window.dispatchEvent(
                    new CustomEvent('portfolio:morph-to-project', {
                      detail: {
                        src: project.coverImage,
                        rect: { top: r.top, left: r.left, width: r.width, height: r.height },
                        href: `/projects/${project.slug}`,
                        from3D: true,
                      },
                    })
                  );
                } else {
                  router.push(`/projects/${project.slug}`);
                }
              }}
              className="absolute cursor-none group"
              style={{
                width: 'clamp(310px, 46vw, 760px)',
                aspectRatio: '16 / 9',
                transformStyle: 'preserve-3d',
                willChange: 'transform, opacity',
              }}
            >
              {/* Frosted Glass Frame (16:9 ratio from portofolio1) */}
              <div
                className="relative w-full h-full overflow-hidden rounded-[6px]"
                style={{
                  background: 'rgba(255, 255, 255, 0.22)',
                  backdropFilter: 'blur(20px) saturate(135%)',
                  WebkitBackdropFilter: 'blur(20px) saturate(135%)',
                  border: '1px solid rgba(255, 255, 255, 0.78)',
                  boxShadow:
                    '0 28px 65px -18px rgba(0, 0, 0, 0.16), 0 8px 22px -8px rgba(0, 0, 0, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.92), inset 1px 0 0 rgba(255, 255, 255, 0.55)',
                }}
              >
                <img
                  ref={(el) => {
                    if (el) imgRefs.current.set(slotIndex, el);
                    else imgRefs.current.delete(slotIndex);
                  }}
                  src={project.coverImage}
                  alt={project.title}
                  draggable={false}
                  className="w-full h-full object-cover block select-none"
                />

                {/* Frosted Atmospheric Veil (clears on hover) */}
                <div
                  ref={(el) => {
                    if (el) veilRefs.current.set(slotIndex, el);
                    else veilRefs.current.delete(slotIndex);
                  }}
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(125deg, rgba(255,255,255,0.32) 0%, rgba(255,255,255,0.06) 45%, rgba(255,255,255,0.2) 100%)',
                  }}
                />

                {/* Hover Caption Strip */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/75 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-between text-[#f4f2ec]">
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#34d399]">
                      {project.category} · {project.year}
                    </div>
                    <div className="font-display font-bold text-lg sm:text-xl leading-tight">
                      {project.title}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#f4f2ec] text-[#0c0e11] text-xs font-semibold">
                    Inspect <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>

                {/* Specular Glass Rim */}
                <div
                  className="pointer-events-none absolute inset-0 rounded-[6px]"
                  style={{
                    boxShadow:
                      'inset 0 0 0 1px rgba(255, 255, 255, 0.35), inset 0 -1px 1px rgba(0, 0, 0, 0.05)',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom-Left Active Project Editorial HUD (clean — no 07/08 counter) */}
      {activeProject && (
        <div className="fixed bottom-6 left-6 z-[2000] max-w-sm rounded-2xl bg-white/75 backdrop-blur-xl border border-black/10 p-4 shadow-[0_12px_36px_rgba(0,0,0,0.08)] cursor-auto">
          <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#6c6a64]">
            <span>{activeProject.category}</span>
            {activeProject.has3DModel && (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#16a34a]/15 text-[#15803d] font-semibold">
                <Box className="w-2.5 h-2.5" /> 3D
              </span>
            )}
          </div>
          <h1 className="mt-1 font-display font-extrabold text-xl sm:text-2xl text-[#111214] leading-tight">
            {activeProject.title}
          </h1>
          <p className="mt-1 text-xs text-[#55534d] line-clamp-2">
            {activeProject.subtitle}
          </p>
          <div className="mt-3 flex items-center justify-between gap-3">
            <Link
              href={`/projects/${activeProject.slug}`}
              data-morph-link="true"
              onClick={(e) => {
                const imgEl = imgRefs.current.get(centerSlot);
                const r = imgEl?.getBoundingClientRect();
                if (r && r.width > 40 && r.height > 40) {
                  e.preventDefault();
                  exitingRef.current = true;
                  window.dispatchEvent(
                    new CustomEvent('portfolio:morph-to-project', {
                      detail: {
                        src: activeProject.coverImage,
                        rect: { top: r.top, left: r.left, width: r.width, height: r.height },
                        href: `/projects/${activeProject.slug}`,
                        from3D: true,
                      },
                    })
                  );
                }
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#111214] text-[#f4f2ec] hover:bg-[#d9461f] text-xs font-semibold transition cursor-pointer"
            >
              Open Case Study
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <span className="font-mono-tech text-[10px] text-[#6c6a64]">
              Scroll or click card
            </span>
          </div>
        </div>
      )}

      {/* Bottom-Right Filter Pills & View Switcher */}
      <div className="fixed bottom-6 right-6 z-[2000] flex flex-wrap items-center justify-end gap-1.5 max-w-md cursor-auto">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-3 py-1.5 rounded-full text-[11px] font-medium backdrop-blur-xl border transition cursor-pointer ${
              category === cat
                ? 'bg-[#111214] text-[#f4f2ec] border-[#111214]'
                : 'bg-white/75 text-[#111214]/80 border-black/10 hover:bg-white'
            }`}
          >
            {cat}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setViewMode('grid')}
          title="Switch to Grid View"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold bg-white/80 hover:bg-white text-[#111214] border border-black/10 backdrop-blur-xl transition cursor-pointer"
        >
          <Grid2X2 className="w-3.5 h-3.5" />
          Grid
        </button>
      </div>
    </main>
  );
}
