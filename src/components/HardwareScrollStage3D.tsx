'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';

interface ChoreographedPart {
  obj: THREE.Object3D;
  isWipeHero: boolean;
  homePos: THREE.Vector3;
  explodePos: THREE.Vector3;
  flyInPos: THREE.Vector3;
  flyOutPos: THREE.Vector3;
  homeRot: THREE.Euler;
  flyRot: THREE.Euler;
}

interface HardwareScrollStage3DProps {
  progressRef: React.MutableRefObject<number>;
}

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/**
 * Registers all CAD parts with:
 * - homePos: exact assembled CAD coordinate
 * - explodePos: tight vertical/radial exploded coordinate (tutup strictly on top of bodyatas)
 * - flyInPos / flyOutPos: alternating left/right offscreen positions
 * - isWipeHero: marks iopakan_tutup (exits into camera lens) & nodus_body (enters from camera lens)
 *   for a seamless physical 3D emerald-to-emerald lens wipe transition!
 */
function registerCadParts(
  gltfScene: THREE.Object3D,
  targetPivot: THREE.Group,
  targetScale: number,
  explodeSpreadY: number,
  explodeRadial: number,
  kind: 'iopakan' | 'nodus'
): ChoreographedPart[] {
  const box = new THREE.Box3().setFromObject(gltfScene);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  const scale = targetScale / maxDim;
  gltfScene.scale.setScalar(scale);
  gltfScene.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
  targetPivot.add(gltfScene);

  gltfScene.updateMatrixWorld(true);
  const meshes: THREE.Object3D[] = [];
  gltfScene.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      meshes.push(child);
    }
  });

  const parts: ChoreographedPart[] = [];
  const halfY = Math.max(0.35, (size.y * scale) / 2);
  const invS = 1 / scale;

  meshes.forEach((m, idx) => {
    const mBox = new THREE.Box3().setFromObject(m);
    const mCenter = new THREE.Vector3();
    mBox.getCenter(mCenter);

    const name = `${m.parent?.name || ''} ${m.name || ''}`.toLowerCase();
    const isWipeHero =
      (kind === 'iopakan' && name.includes('tutup') && !name.includes('sensor')) ||
      (kind === 'nodus' && name.includes('nodus_body'));

    let dirY = mCenter.y / halfY;
    if (name.includes('tutup') && !name.includes('sensor')) dirY = 1.25;
    else if (name.includes('bodyatas')) dirY = 0.45;
    else if (name.includes('piramid')) dirY = 0.16;
    else if (name.includes('piring')) dirY = 0.0;
    else if (name.includes('bodybawah')) dirY = -0.28;
    else if (name.includes('bracket')) dirY = -0.42;
    else if (name.includes('bawah')) dirY = -0.58;
    else if (name.includes('tutupsensor') || name.includes('cablelock')) dirY = -0.7;
    else if (name.includes('kaki')) dirY = -0.92;
    else if (name.includes('nodus_body')) dirY = 0.88;
    else if (name.includes('nodus_bottom')) dirY = -0.55;
    else if (name.includes('sos') || name.includes('battery')) dirY = -0.95;
    else if (name.includes('button') || name.includes('lora')) dirY = 0.18;

    const angle = (idx / Math.max(1, meshes.length)) * Math.PI * 2;
    const radial = (name.includes('cover') || name.includes('lock') || name.includes('kaki'))
      ? explodeRadial * 1.15
      : explodeRadial * 0.35;

    const homePos = m.position.clone();
    const explodePos = homePos.clone().add(
      new THREE.Vector3(
        Math.cos(angle) * radial * invS,
        dirY * explodeSpreadY * invS,
        Math.sin(angle) * radial * invS
      )
    );

    const side = idx % 2 === 0 ? -1 : 1;
    const flyDistX = (6.8 + (idx % 3) * 1.15) * side * invS;
    const flyShiftY = (dirY * 1.35 + ((idx % 3) - 1) * 0.45) * invS;
    const flyShiftZ = (((idx % 4) - 1.5) * 0.85) * invS;

    const flyInPos = homePos.clone().add(new THREE.Vector3(flyDistX, flyShiftY, flyShiftZ));
    const flyOutPos = explodePos.clone().add(
      new THREE.Vector3(-flyDistX * 1.05, flyShiftY * 1.25, -flyShiftZ)
    );

    const homeRot = m.rotation.clone();
    const flyRot = new THREE.Euler(
      homeRot.x + dirY * 0.35,
      homeRot.y + side * 0.75,
      homeRot.z + side * 0.22
    );

    parts.push({ obj: m, isWipeHero, homePos, explodePos, flyInPos, flyOutPos, homeRot, flyRot });
  });

  return parts;
}

export function HardwareScrollStage3D({ progressRef }: HardwareScrollStage3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const isMobile = width < 768;
    const aspect = width / height;
    const getCameraZ = (asp: number) =>
      asp < 0.85 ? Math.min(11.2, 7.6 + (0.85 - asp) * 6.8) : 7.6;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, aspect, 0.05, 100);
    camera.position.set(0, 0.15, getCameraZ(aspect));

    const renderer = new THREE.WebGLRenderer({
      antialias: !isMobile,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.25 : 1.8));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.26;
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight('#f5f5f0', 0.92));

    const keyLight = new THREE.DirectionalLight('#ffffff', 2.45);
    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#6ee7b7', 1.1);
    rimLight.position.set(-6, 4, -5);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight('#e2e8f0', 0.8);
    fillLight.position.set(4, -4, 4);
    scene.add(fillLight);

    // Physical lens-wipe veil mesh (matches exact emerald shell tone right at the 0.50 handoff apex
    // so there is ZERO frame gap while iopakan_tutup fills the lens and hands off to nodus_body!)
    const wipeMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 24),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color('#14a968'),
        transparent: true,
        opacity: 0,
        depthTest: false,
      })
    );
    wipeMesh.position.set(0, 0, 5.2);
    wipeMesh.renderOrder = 999;
    scene.add(wipeMesh);

    const iopakanPivot = new THREE.Group();
    const nodusPivot = new THREE.Group();
    scene.add(iopakanPivot);
    scene.add(nodusPivot);
    nodusPivot.visible = false;

    let iopakanParts: ChoreographedPart[] = [];
    let nodusParts: ChoreographedPart[] = [];
    let disposed = false;

    const loader = new GLTFLoader();
    const draco = new DRACOLoader();
    draco.setDecoderPath('/draco/');
    loader.setDRACOLoader(draco);

    loader.load('/models/iopakan-v3.glb?v=3', (gltf) => {
      if (disposed) return;
      iopakanParts = registerCadParts(gltf.scene, iopakanPivot, 2.75, 0.58, 0.22, 'iopakan');
    });

    loader.load('/models/nodus-v4.glb?v=4', (gltf) => {
      if (disposed) return;
      nodusParts = registerCadParts(gltf.scene, nodusPivot, 2.65, 0.62, 0.28, 'nodus');
    });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const asp = w / h;
      camera.aspect = asp;
      camera.position.z = getCameraZ(asp);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, w < 768 ? 1.25 : 1.8));
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let smoothP = progressRef.current;
    let elapsed = 0;
    let ioIdleYaw = 0;
    let nodusIdleYaw = 0;
    let rafId = 0;
    let isVisible = true;

    // Reusable vector for lens-target in local model space
    const lensTargetLocal = new THREE.Vector3();

    const driveModel = (
      parts: ChoreographedPart[],
      pivot: THREE.Group,
      u: number,
      mode: 'iopakan' | 'nodus'
    ) => {
      const flyIn = smoothstep(0.0, 0.36, u);
      const explode = smoothstep(0.58, 0.78, u);
      const scatter = smoothstep(0.78, 1.0, u);

      // Compute camera lens point in pivot's local space so the hero part flies STRAIGHT into/out of the lens!
      pivot.updateMatrixWorld(true);
      const worldLens = new THREE.Vector3(0, camera.position.y, camera.position.z - 0.55);

      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        p.obj.scale.setScalar(1);

        if (u < 0.58) {
          if (mode === 'nodus' && p.isWipeHero) {
            // Nodus hero shell pulls BACK smoothly from covering the camera lens into its locked homePos!
            const parentObj = p.obj.parent || pivot;
            lensTargetLocal.copy(worldLens);
            parentObj.worldToLocal(lensTargetLocal);

            p.obj.position.lerpVectors(lensTargetLocal, p.homePos, flyIn);
            // Smoothly scales down from filling the lens (3.2x) -> normal 1.0x
            p.obj.scale.setScalar(THREE.MathUtils.lerp(3.2, 1.0, flyIn));
            p.obj.rotation.set(
              THREE.MathUtils.lerp(Math.PI * 0.45, p.homeRot.x, flyIn),
              THREE.MathUtils.lerp(0, p.homeRot.y, flyIn),
              THREE.MathUtils.lerp(0, p.homeRot.z, flyIn)
            );
          } else {
            p.obj.position.lerpVectors(p.flyInPos, p.homePos, flyIn);
            p.obj.rotation.set(
              THREE.MathUtils.lerp(p.flyRot.x, p.homeRot.x, flyIn),
              THREE.MathUtils.lerp(p.flyRot.y, p.homeRot.y, flyIn),
              THREE.MathUtils.lerp(p.flyRot.z, p.homeRot.z, flyIn)
            );
          }
        } else if (u < 0.78) {
          p.obj.position.lerpVectors(p.homePos, p.explodePos, explode);
          p.obj.rotation.copy(p.homeRot);
        } else {
          if (mode === 'iopakan' && p.isWipeHero) {
            // ioPakan dome lid flies STRAIGHT TOWARD THE CAMERA LENS to cover the screen seamlessly!
            const parentObj = p.obj.parent || pivot;
            lensTargetLocal.copy(worldLens);
            parentObj.worldToLocal(lensTargetLocal);

            p.obj.position.lerpVectors(p.explodePos, lensTargetLocal, scatter);
            p.obj.scale.setScalar(THREE.MathUtils.lerp(1.0, 3.6, scatter));
            p.obj.rotation.set(
              THREE.MathUtils.lerp(p.homeRot.x, Math.PI * 0.42, scatter),
              THREE.MathUtils.lerp(p.homeRot.y, 0, scatter),
              THREE.MathUtils.lerp(p.homeRot.z, 0, scatter)
            );
          } else {
            p.obj.position.lerpVectors(p.explodePos, p.flyOutPos, scatter);
            p.obj.rotation.set(
              THREE.MathUtils.lerp(p.homeRot.x, p.flyRot.x, scatter),
              THREE.MathUtils.lerp(p.homeRot.y, -p.flyRot.y, scatter),
              THREE.MathUtils.lerp(p.homeRot.z, -p.flyRot.z, scatter)
            );
          }
        }
      }
    };

    const animate = () => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      const dt = Math.min(clock.getDelta(), 0.05);
      elapsed += dt;
      smoothP += (progressRef.current - smoothP) * 0.055;

      // Smooth camera height transition
      const camBlend = smoothstep(0.47, 0.56, smoothP);
      camera.position.y = THREE.MathUtils.lerp(0.15, -0.45, camBlend);
      camera.lookAt(0, THREE.MathUtils.lerp(0.22, -0.25, camBlend), 0);

      // Emerald lens-wipe pulse right at the exact handoff apex (0.465 -> 0.50 -> 0.538)
      const wipeIn = smoothstep(0.465, 0.498, smoothP);
      const wipeOut = smoothstep(0.502, 0.538, smoothP);
      const wipeAlpha = clamp01(wipeIn * (1 - wipeOut));
      (wipeMesh.material as THREE.MeshBasicMaterial).opacity = wipeAlpha;
      wipeMesh.visible = wipeAlpha > 0.005;

      // PHASE A (0.00 -> 0.50): ioPakan V3 (incremental dt yaw — NEVER unwinds!)
      const ioVisible = smoothP <= 0.5;
      iopakanPivot.visible = ioVisible;
      if (ioVisible) {
        const u = clamp01(smoothP / 0.5);
        const calmEnd = 1 - smoothstep(0.78, 1.0, u);
        ioIdleYaw += dt * 0.14 * calmEnd;
        iopakanPivot.position.y = 0.28 + Math.sin(elapsed * 1.1) * 0.04 * calmEnd;
        iopakanPivot.rotation.y = u * Math.PI * 1.8 + ioIdleYaw;
        iopakanPivot.rotation.x = 0.08 * calmEnd;
        driveModel(iopakanParts, iopakanPivot, u, 'iopakan');
      }

      // PHASE B (0.50 -> 1.00): Nodus V4 (incremental dt yaw — NEVER jumps!)
      const nodusVisible = smoothP > 0.5;
      nodusPivot.visible = nodusVisible;
      if (nodusVisible) {
        const u = clamp01((smoothP - 0.5) / 0.5);
        const calmStart = smoothstep(0.0, 0.28, u);
        nodusIdleYaw += dt * 0.16 * calmStart;
        nodusPivot.position.y = -0.3 + Math.sin(elapsed * 1.1) * 0.04 * calmStart;
        nodusPivot.rotation.y = u * Math.PI * 1.9 + nodusIdleYaw;
        nodusPivot.rotation.x = (0.12 + Math.sin(u * Math.PI * 2) * 0.14) * calmStart;
        driveModel(nodusParts, nodusPivot, u, 'nodus');
      }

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
      { rootMargin: '250px 0px', threshold: 0.01 }
    );
    observer.observe(container);
    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      observer.disconnect();
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      draco.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [progressRef]);

  return (
    <div
      ref={mountRef}
      className="w-full h-full pointer-events-none select-none"
      aria-hidden="true"
    />
  );
}
