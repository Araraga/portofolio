'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';

interface MorphRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface MorphPayload {
  src: string;
  rect: MorphRect;
  href: string;
  from3D?: boolean;
}

function labelForPath(path: string): string {
  if (path === '/') return 'Home';
  if (path === '/projects') return 'Projects';
  if (path === '/about') return 'About';
  if (path.startsWith('/projects/')) {
    const slug = path.replace('/projects/', '').replace(/-/g, ' ');
    return slug.charAt(0).toUpperCase() + slug.slice(1);
  }
  return 'Arga Aryanta';
}

export function RouteTransitionOverlay() {
  const pathname = usePathname();
  const router = useRouter();

  const [phase, setPhase] = useState<'idle' | 'entering' | 'leaving'>('idle');
  const [targetLabel, setTargetLabel] = useState('');
  const pendingHrefRef = useRef<string | null>(null);
  const lastPathRef = useRef(pathname);
  const skipCurtainRef = useRef(false);

  // Uniform 16:9 Single-Glide FLIP Morph (ZERO stretching, ZERO double-jump!)
  const [morph, setMorph] = useState<{
    src: string;
    box: MorphRect; // exact 16:9 target box once landed, or 16:9 start box initially
    transform: string;
    borderRadius: string;
    opacity: number;
    animate: boolean;
  } | null>(null);
  const morphActiveRef = useRef(false);
  const morphStartCenterRef = useRef<{ cx: number; cy: number; w: number } | null>(null);

  useEffect(() => {
    const onMorph = (ev: Event) => {
      const detail = (ev as CustomEvent<MorphPayload>).detail;
      if (!detail) return;

      morphActiveRef.current = true;
      skipCurtainRef.current = true;
      document.documentElement.dataset.morphing = '1';
      setPhase('idle');

      // Normalize start rect to exact 16:9 centered on the clicked card so aspect ratio NEVER distorts
      const startW = Math.max(220, detail.rect.width);
      const startH = startW * (9 / 16);
      const cx = detail.rect.left + detail.rect.width / 2;
      const cy = detail.rect.top + detail.rect.height / 2;
      morphStartCenterRef.current = { cx, cy, w: startW };

      setMorph({
        src: detail.src,
        box: {
          left: cx - startW / 2,
          top: cy - startH / 2,
          width: startW,
          height: startH,
        },
        transform: 'translate3d(0, 0, 0) scale(1)',
        borderRadius: '8px',
        opacity: 1,
        animate: false,
      });

      // Immediately navigate so landing happens in one single uninterrupted glide
      router.push(detail.href);
    };

    window.addEventListener('portfolio:morph-to-project', onMorph);
    return () => window.removeEventListener('portfolio:morph-to-project', onMorph);
  }, [router]);

  // Intercept internal link clicks for smooth curtain wipe
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
        return;
      }
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.dataset.morphLink === 'true') return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;

      const rawHref = anchor.getAttribute('href');
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('http')) {
        return;
      }

      const url = new URL(anchor.href, window.location.origin);
      if (url.origin !== window.location.origin) return;
      if (url.pathname.endsWith('.pdf')) return;
      if (url.pathname === window.location.pathname) return;

      const fromPath = window.location.pathname;
      const toPath = url.pathname;

      // Direct navigation (NO "Projects" curtain!) when returning from /projects/[slug] -> /projects
      if (fromPath.startsWith('/projects/') && toPath === '/projects') {
        skipCurtainRef.current = true;
        return;
      }

      e.preventDefault();
      pendingHrefRef.current = url.pathname + url.search;
      setTargetLabel(labelForPath(url.pathname));

      const leavingProjects = fromPath === '/projects';
      if (leavingProjects) {
        window.dispatchEvent(new CustomEvent('portfolio:projects-exit'));
        window.setTimeout(() => {
          setPhase('entering');
          window.setTimeout(() => {
            if (pendingHrefRef.current) {
              router.push(pendingHrefRef.current);
            }
          }, 300);
        }, 320);
      } else {
        setPhase('entering');
        window.setTimeout(() => {
          if (pendingHrefRef.current) {
            router.push(pendingHrefRef.current);
          }
        }, 310);
      }
    };

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [router]);

  // Single unbroken uniform-scale FLIP glide onto [data-hero-media="true"]
  useEffect(() => {
    if (pathname !== lastPathRef.current) {
      const prevPath = lastPathRef.current;
      lastPathRef.current = pathname;
      pendingHrefRef.current = null;

      if (morphActiveRef.current && morphStartCenterRef.current) {
        const start = morphStartCenterRef.current;
        let attempts = 0;

        const tryLand = () => {
          const heroEl = document.querySelector('[data-hero-media="true"]') as HTMLElement | null;
          if (heroEl) {
            const target = heroEl.getBoundingClientRect();
            const targetCx = target.left + target.width / 2;
            const targetCy = target.top + target.height / 2;

            // Place the morph box at the FINAL exact target rect, initially inverted via UNIFORM scale & translate3d!
            const uniformScale = Math.max(0.25, start.w / Math.max(1, target.width));
            const invDx = start.cx - targetCx;
            const invDy = start.cy - targetCy;

            setMorph((prev) =>
              prev
                ? {
                    ...prev,
                    box: {
                      left: target.left,
                      top: target.top,
                      width: target.width,
                      height: target.height,
                    },
                    transform: `translate3d(${invDx.toFixed(1)}px, ${invDy.toFixed(
                      1
                    )}px, 0) scale(${uniformScale.toFixed(4)})`,
                    borderRadius: '8px',
                    opacity: 1,
                    animate: false,
                  }
                : null
            );

            // Next frame: glide smoothly in ONE unbroken uniform curve to identity (0, 0, scale 1)
            requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                setMorph((prev) =>
                  prev
                    ? {
                        ...prev,
                        transform: 'translate3d(0, 0, 0) scale(1)',
                        borderRadius: '16px',
                        animate: true,
                      }
                    : null
                );
              });
            });

            // Once the image lands, reveal the detail page smoothly and crossfade out the morph layer
            window.setTimeout(() => {
              delete document.documentElement.dataset.morphing;
              window.dispatchEvent(new CustomEvent('portfolio:morph-landed'));
              setMorph((prev) => (prev ? { ...prev, opacity: 0 } : null));
            }, 500);

            window.setTimeout(() => {
              morphActiveRef.current = false;
              morphStartCenterRef.current = null;
              skipCurtainRef.current = false;
              setMorph(null);
            }, 780);
          } else if (attempts < 18) {
            attempts++;
            requestAnimationFrame(tryLand);
          } else {
            delete document.documentElement.dataset.morphing;
            window.dispatchEvent(new CustomEvent('portfolio:morph-landed'));
            morphActiveRef.current = false;
            morphStartCenterRef.current = null;
            skipCurtainRef.current = false;
            setMorph(null);
          }
        };

        requestAnimationFrame(tryLand);
        return;
      }

      if (skipCurtainRef.current || (prevPath.startsWith('/projects/') && pathname === '/projects')) {
        skipCurtainRef.current = false;
        setPhase('idle');
        return;
      }

      if (phase === 'entering') {
        const t1 = window.setTimeout(() => setPhase('leaving'), 90);
        const t2 = window.setTimeout(() => setPhase('idle'), 560);
        return () => {
          window.clearTimeout(t1);
          window.clearTimeout(t2);
        };
      } else {
        setTargetLabel(labelForPath(pathname));
        setPhase('leaving');
        const t2 = window.setTimeout(() => setPhase('idle'), 460);
        return () => window.clearTimeout(t2);
      }
    }
  }, [pathname, phase]);

  return (
    <>
      {/* Uniform-Scale Single-Glide FLIP Layer (Zero Stretching!) */}
      {morph && (
        <div
          aria-hidden="true"
          className="fixed z-[160] pointer-events-none overflow-hidden shadow-[0_28px_80px_rgba(0,0,0,0.45)] will-change-transform"
          style={{
            top: `${morph.box.top}px`,
            left: `${morph.box.left}px`,
            width: `${morph.box.width}px`,
            height: `${morph.box.height}px`,
            transformOrigin: 'center center',
            transform: morph.transform,
            borderRadius: morph.borderRadius,
            opacity: morph.opacity,
            transition: morph.animate
              ? 'transform 0.52s cubic-bezier(0.22, 1, 0.36, 1), border-radius 0.52s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease-out'
              : 'none',
          }}
        >
          <img src={morph.src} alt="" className="w-full h-full object-cover block" />
        </div>
      )}

      {/* Standard Editorial Curtain Layer */}
      {phase !== 'idle' && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[150] pointer-events-none flex items-center justify-center bg-[#0a0a0c] text-[#f5f5f0] will-change-transform"
          style={{
            transform:
              phase === 'entering'
                ? 'translate3d(0, 0%, 0)'
                : 'translate3d(0, -100%, 0)',
            transition:
              phase === 'entering'
                ? 'transform 0.34s cubic-bezier(0.76, 0, 0.24, 1)'
                : 'transform 0.48s cubic-bezier(0.76, 0, 0.24, 1)',
          }}
        >
          <div className="flex flex-col items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#d42b1c]" />
            <span className="font-extrabold tracking-[-0.04em] text-2xl sm:text-3xl">
              {targetLabel}
            </span>
          </div>
        </div>
      )}
    </>
  );
}
