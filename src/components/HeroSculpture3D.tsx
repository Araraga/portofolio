'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import heroLogoContours from '@/data/heroLogoContours.json';

interface ContourShape {
  outer: [number, number][];
  holes: [number, number][][];
}

interface HeroSculpture3DProps {
  firstName?: string;
  lastName?: string;
}

/**
 * Renders a crisp high-DPI offscreen texture matching the Hero Vermilion stage + giant Manrope
 * typography so Three.js MeshPhysicalMaterial transmission physically refracts & frosts the
 * actual letters through the rotating 3D glass logo bevels!
 */
function createRefractionBackdropTexture(
  width: number,
  height: number,
  firstName: string,
  lastName: string
): THREE.CanvasTexture {
  const isMobile = width < 768;
  const isPortrait = height > width;
  const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 2);
  const cw = Math.max(384, Math.round(width * dpr));
  const ch = Math.max(384, Math.round(height * dpr));

  const canvas = document.createElement('canvas');
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // 1. Exact Vermilion stage gradient
    const bgGrad = ctx.createLinearGradient(0, 0, cw, ch);
    bgGrad.addColorStop(0, '#de3424');
    bgGrad.addColorStop(0.5, '#c92214');
    bgGrad.addColorStop(1, '#a4180d');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, cw, ch);

    // Warm diagonal radial glow
    const glow1 = ctx.createRadialGradient(cw * 0.18, ch * 0.12, 0, cw * 0.18, ch * 0.12, cw * 0.6);
    glow1.addColorStop(0, 'rgba(255, 138, 118, 0.34)');
    glow1.addColorStop(1, 'rgba(255, 138, 118, 0)');
    ctx.fillStyle = glow1;
    ctx.fillRect(0, 0, cw, ch);

    // 2. Giant Manrope ExtraBold "arga" & "aryanta"
    // On portrait mobile screens, scale typography proportionally so both words frame the 3D logo cleanly
    const fontSize = isPortrait
      ? Math.round(Math.min(cw * 0.21, ch * 0.15))
      : Math.round(Math.min(cw * 0.165, ch * 0.27));
    ctx.fillStyle = '#f5f5f0';
    ctx.font = `800 ${fontSize}px "Manrope", -apple-system, BlinkMacSystemFont, sans-serif`;
    ctx.textBaseline = 'top';

    const padX = isPortrait ? cw * 0.065 : cw * 0.055;
    const padTop = isPortrait ? ch * 0.17 : ch * 0.14;
    ctx.textAlign = 'left';
    ctx.fillText(firstName, padX, padTop);

    ctx.textBaseline = 'bottom';
    ctx.textAlign = 'right';
    ctx.fillText(lastName, cw - padX, ch - (isPortrait ? ch * 0.16 : ch * 0.09));
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function HeroSculpture3D({
  firstName = 'arga',
  lastName = 'aryanta',
}: HeroSculpture3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const width = container.clientWidth || 1280;
    const height = container.clientHeight || 720;
    const isMobile = width < 768;
    const aspect = width / height;

    const getCameraZ = (asp: number) =>
      asp < 0.85 ? 5.6 + (0.85 - asp) * 4.4 : 5.6;

    const camera = new THREE.PerspectiveCamera(34, aspect, 0.1, 100);
    camera.position.set(0, 0, getCameraZ(aspect));

    const renderer = new THREE.WebGLRenderer({
      antialias: !isMobile,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.25 : 2));
    if (isMobile) {
      renderer.transmissionResolutionScale = 0.5;
    }
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    // Full-viewport backdrop plane INSIDE WebGL scene (at z = -1.6) so physical glass transmission
    // genuinely refracts, bends, and frosts the "arga" & "aryanta" text right through the 3D logo!
    const dist = camera.position.z - -1.6;
    const visH = 2 * Math.tan((camera.fov * Math.PI) / 360) * dist;
    const visW = visH * aspect;

    let bgTex = createRefractionBackdropTexture(width, height, firstName, lastName);
    const bgPlaneMat = new THREE.MeshBasicMaterial({ map: bgTex });
    const bgPlane = new THREE.Mesh(new THREE.PlaneGeometry(visW, visH), bgPlaneMat);
    bgPlane.position.set(0, 0, -1.6);
    scene.add(bgPlane);

    // Wait for Manrope webfont if still loading, then refresh crisp backdrop texture
    if (typeof document !== 'undefined' && document.fonts) {
      document.fonts.ready.then(() => {
        if (!container) return;
        const w = container.clientWidth || width;
        const h = container.clientHeight || height;
        const fresh = createRefractionBackdropTexture(w, h, firstName, lastName);
        bgTex.dispose();
        bgTex = fresh;
        bgPlaneMat.map = bgTex;
        bgPlaneMat.needsUpdate = true;
      });
    }

    // Soft diffused studio environment for frosted bevel sheen (never overly glossy)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color('#8a2318');

    const softbox1 = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 18),
      new THREE.MeshBasicMaterial({ color: '#ffffff' })
    );
    softbox1.position.set(7, 8, 8);
    softbox1.lookAt(0, 0, 0);
    envScene.add(softbox1);

    const softbox2 = new THREE.Mesh(
      new THREE.PlaneGeometry(16, 12),
      new THREE.MeshBasicMaterial({ color: '#ffd5cc' })
    );
    softbox2.position.set(-9, -3, 6);
    softbox2.lookAt(0, 0, 0);
    envScene.add(softbox2);

    const envRT = pmrem.fromScene(envScene, 0.08);
    scene.environment = envRT.texture;

    // Gentle studio lighting
    const keyLight = new THREE.DirectionalLight('#ffffff', 1.55);
    keyLight.position.set(5, 7, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#ffe4dd', 1.25);
    rimLight.position.set(-7, -2, 5);
    scene.add(rimLight);

    scene.add(new THREE.AmbientLight('#fff0ec', 0.65));

    // True Frosted Refractive Glass (real transmission + frost roughness + chromatic dispersion!)
    const frostedRefractiveMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#fff9f7'),
      roughness: 0.18,         // tactile frost blur on refracted text!
      metalness: 0.0,
      transmission: 0.96,      // real physical optical refraction of arga/aryanta behind it!
      thickness: 1.5,          // lens bending depth
      ior: 1.48,               // glass refractive index
      dispersion: 0.45,        // subtle optical splay / prism dispersion on bevel edges
      reflectivity: 0.45,
      clearcoat: 0.25,
      clearcoatRoughness: 0.32,
      sheen: 0.3,
      sheenRoughness: 0.55,
      sheenColor: new THREE.Color('#ffffff'),
      attenuationColor: new THREE.Color('#ffe8e2'),
      attenuationDistance: 4.0,
      envMapIntensity: 0.95,
    });

    // Build sleek thin ExtrudeGeometry with 10-segment rounded bevels (zero wrinkles!)
    const shapes: THREE.Shape[] = (heroLogoContours as ContourShape[]).map((item) => {
      const shape = new THREE.Shape();
      item.outer.forEach(([x, y], idx) => {
        if (idx === 0) shape.moveTo(x, y);
        else shape.lineTo(x, y);
      });
      shape.closePath();

      item.holes.forEach((holePts) => {
        const path = new THREE.Path();
        holePts.forEach(([x, y], idx) => {
          if (idx === 0) path.moveTo(x, y);
          else path.lineTo(x, y);
        });
        path.closePath();
        shape.holes.push(path);
      });

      return shape;
    });

    const extrudeGeo = new THREE.ExtrudeGeometry(shapes, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.046,
      bevelSize: 0.036,
      bevelOffset: 0,
      bevelSegments: isMobile ? 6 : 10,
      curveSegments: isMobile ? 20 : 36,
    });
    extrudeGeo.center();

    const logoMesh = new THREE.Mesh(extrudeGeo, frostedRefractiveMat);
    logoMesh.scale.setScalar(1.08);
    const pivot = new THREE.Group();
    pivot.add(logoMesh);
    scene.add(pivot);

    // Smooth mouse-reactive tilt
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 320;
      const h = container.clientHeight || 320;
      const asp = w / h;
      camera.aspect = asp;
      camera.position.z = getCameraZ(asp);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, w < 768 ? 1.25 : 2));

      const curDist = camera.position.z - -1.6;
      const newVisH = 2 * Math.tan((camera.fov * Math.PI) / 360) * curDist;
      const newVisW = newVisH * asp;
      bgPlane.geometry.dispose();
      bgPlane.geometry = new THREE.PlaneGeometry(newVisW, newVisH);

      const fresh = createRefractionBackdropTexture(w, h, firstName, lastName);
      bgTex.dispose();
      bgTex = fresh;
      bgPlaneMat.map = bgTex;
      bgPlaneMat.needsUpdate = true;
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let rafId = 0;
    let isVisible = true;

    const animate = () => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      const t = clock.getElapsedTime();
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      pivot.rotation.y = t * 0.52 + pointer.x * 0.45;
      pivot.rotation.x = Math.sin(t * 0.65) * 0.14 + pointer.y * 0.32;
      pivot.rotation.z = Math.cos(t * 0.45) * 0.05;
      pivot.position.y = Math.sin(t * 1.05) * 0.07;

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
      observer.disconnect();
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      bgPlane.geometry.dispose();
      bgPlaneMat.dispose();
      bgTex.dispose();
      extrudeGeo.dispose();
      frostedRefractiveMat.dispose();
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [firstName, lastName]);

  return (
    <div
      ref={mountRef}
      className="w-full h-full pointer-events-none select-none"
      aria-hidden="true"
    />
  );
}
