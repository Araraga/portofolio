'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';

export type HardwareModelKind = 'iopakan' | 'nodus';

interface HardwareModelViewerProps {
  model: HardwareModelKind;
  scrollProgress?: number;
  className?: string;
  interactive?: boolean;
}

export function HardwareModelViewer({
  model,
  scrollProgress = 0,
  className = '',
  interactive = true,
}: HardwareModelViewerProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef(scrollProgress);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    setLoading(true);
    setLoadError(false);

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 420;
    const isMobile = width < 768;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 6.4);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isMobile,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.25 : 1.8));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight('#f5f5f0', 0.9));

    const key = new THREE.DirectionalLight('#ffffff', 2.4);
    key.position.set(5, 7, 6);
    scene.add(key);

    const rim = new THREE.DirectionalLight('#6ee7b7', 1.2);
    rim.position.set(-6, 3, -5);
    scene.add(rim);

    const bounce = new THREE.DirectionalLight('#e2e8f0', 0.7);
    bounce.position.set(3, -5, 3);
    scene.add(bounce);

    const pivot = new THREE.Group();
    scene.add(pivot);

    let disposed = false;
    const loader = new GLTFLoader();
    const draco = new DRACOLoader();
    draco.setDecoderPath('/draco/');
    loader.setDRACOLoader(draco);

    const modelUrl = model === 'iopakan' ? '/models/iopakan-v3.glb?v=3' : '/models/nodus-v4.glb?v=4';

    loader.load(
      modelUrl,
      (gltf) => {
        if (disposed) return;
        const obj = gltf.scene;
        const box = new THREE.Box3().setFromObject(obj);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = 2.85 / maxDim;
        obj.scale.setScalar(scale);
        obj.position.set(-center.x * scale, -center.y * scale, -center.z * scale);

        pivot.add(obj);
        setLoading(false);
        draco.dispose();
      },
      undefined,
      () => {
        if (disposed) return;
        setLoading(false);
        setLoadError(true);
        draco.dispose();
      }
    );

    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    const dragOffset = { yaw: 0, pitch: 0 };

    const onPointerDown = (e: PointerEvent) => {
      if (!interactive) return;
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      dragOffset.yaw += dx * 0.0085;
      dragOffset.pitch = Math.max(-0.85, Math.min(0.85, dragOffset.pitch + dy * 0.0065));
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 320;
      const h = container.clientHeight || 320;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let rafId = 0;
    let smoothYaw = 0;
    let smoothPitch = 0;
    let isVisible = true;

    const animate = () => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      const t = clock.getElapsedTime();
      const s = scrollRef.current;

      const targetYaw = t * 0.3 + s * Math.PI * 1.8 + dragOffset.yaw;
      const targetPitch = (model === 'nodus' ? 0.24 : 0.08) + dragOffset.pitch;

      smoothYaw += (targetYaw - smoothYaw) * 0.08;
      smoothPitch += (targetPitch - smoothPitch) * 0.08;

      pivot.rotation.y = smoothYaw;
      pivot.rotation.x = smoothPitch;
      pivot.position.y = Math.sin(t * 1.1) * 0.05;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        isVisible = visible;
        if (visible && !rafId) {
          clock.getDelta();
          rafId = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(container);
    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      observer.disconnect();
      cancelAnimationFrame(rafId);
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (domEl.parentNode === container) {
        container.removeChild(domEl);
      }
    };
  }, [model, interactive]);

  return (
    <div
      className={`relative w-full h-full ${interactive ? 'cursor-grab active:cursor-grabbing touch-none' : ''} ${className}`}
    >
      <div ref={mountRef} className="w-full h-full" />
      {loading && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 text-xs text-[#f5f5f0]/60">
          <div className="w-7 h-7 rounded-full border-2 border-white/20 border-t-[#e9ff70] animate-spin" />
          <span>Loading CAD {model === 'iopakan' ? 'ioPakan V3' : 'Nodus V4'}...</span>
        </div>
      )}
      {loadError && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-xs text-white/50">
          3D preview unavailable
        </div>
      )}
    </div>
  );
}
