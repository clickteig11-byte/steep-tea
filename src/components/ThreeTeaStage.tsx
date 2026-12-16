import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { MotionValue } from 'framer-motion';

interface ThreeTeaStageProps {
  scrollYProgress: MotionValue<number>;
}

interface BoxConfig {
  id: string;
  src: string;
  colIndex: number; // -2, -1, 0, 1, 2
  heroXFactor: number;
  heroYOffset: number;
  heroZ: number;
  heroScale: number;
  fanXFactor: number;
  fanYOffset: number;
  fanZ: number;
  fanRotY: number;
  fanRotZ: number;
  fanRotX: number;
  fanScale: number;
}

const BOX_CONFIGS: BoxConfig[] = [
  {
    id: 'sage-spring',
    src: '/assets/box-sage.png',
    colIndex: -2,
    heroXFactor: -0.92,
    heroYOffset: -0.1,
    heroZ: -0.55,
    heroScale: 0.9,
    fanXFactor: -1.48,
    fanYOffset: 0.25,
    fanZ: -0.25,
    fanRotY: 0.36,
    fanRotZ: 0.14,
    fanRotX: -0.06,
    fanScale: 1.02,
  },
  {
    id: 'clay-spice',
    src: '/assets/box-clay.png',
    colIndex: -1,
    heroXFactor: -0.48,
    heroYOffset: -0.04,
    heroZ: 0.25,
    heroScale: 0.96,
    fanXFactor: -0.76,
    fanYOffset: 0.42,
    fanZ: 0.45,
    fanRotY: 0.2,
    fanRotZ: 0.07,
    fanRotX: -0.04,
    fanScale: 1.06,
  },
  {
    id: 'wild-lavender',
    src: '/assets/box-lavender.png',
    colIndex: 0,
    heroXFactor: 0,
    heroYOffset: 0.08,
    heroZ: 1.05,
    heroScale: 1.14,
    fanXFactor: 0,
    fanYOffset: 0.58,
    fanZ: 1.2,
    fanRotY: 0,
    fanRotZ: 0,
    fanRotX: -0.05,
    fanScale: 1.18,
  },
  {
    id: 'ochre-sun',
    src: '/assets/box-ochre.png',
    colIndex: 1,
    heroXFactor: 0.48,
    heroYOffset: -0.04,
    heroZ: 0.25,
    heroScale: 0.96,
    fanXFactor: 0.76,
    fanYOffset: 0.42,
    fanZ: 0.45,
    fanRotY: -0.2,
    fanRotZ: -0.07,
    fanRotX: -0.04,
    fanScale: 1.06,
  },
  {
    id: 'cobalt-night',
    src: '/assets/box-cobalt.png',
    colIndex: 2,
    heroXFactor: 0.92,
    heroYOffset: -0.1,
    heroZ: -0.55,
    heroScale: 0.9,
    fanXFactor: 1.48,
    fanYOffset: 0.25,
    fanZ: -0.25,
    fanRotY: -0.36,
    fanRotZ: -0.14,
    fanRotX: -0.06,
    fanScale: 1.02,
  },
];

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function createSoftParticleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    grad.addColorStop(0, 'rgba(255, 252, 244, 0.95)');
    grad.addColorStop(0.45, 'rgba(220, 212, 192, 0.45)');
    grad.addColorStop(1, 'rgba(220, 212, 192, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSoftShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.save();
    ctx.translate(64, 32);
    ctx.scale(1, 0.42);
    const grad = ctx.createRadialGradient(0, 0, 4, 0, 0, 56);
    grad.addColorStop(0, 'rgba(19, 42, 31, 0.34)');
    grad.addColorStop(0.55, 'rgba(19, 42, 31, 0.12)');
    grad.addColorStop(1, 'rgba(19, 42, 31, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, 56, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const ThreeTeaStage: React.FC<ThreeTeaStageProps> = ({
  scrollYProgress,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const scrollProgressRef = useRef<number>(scrollYProgress.get());

  useEffect(() => {
    scrollProgressRef.current = scrollYProgress.get();
    return scrollYProgress.on('change', (latest) => {
      scrollProgressRef.current = latest;
    });
  }, [scrollYProgress]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    const baseCameraZ = 12.2;
    camera.position.set(0, 0, baseCameraZ);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const textureLoader = new THREE.TextureLoader();
    const disposables: { dispose: () => void }[] = [];

    // Shared plane geometry (scaled per texture aspect ratio)
    const planeGeo = new THREE.PlaneGeometry(1, 1);
    disposables.push(planeGeo);

    // 5 Tea Box Meshes + Soft Ground Shadows
    const shadowTexture = createSoftShadowTexture();
    disposables.push(shadowTexture);

    const boxEntries = BOX_CONFIGS.map((cfg) => {
      const mat = new THREE.MeshBasicMaterial({
        transparent: true,
        alphaTest: 0.02,
        opacity: 0,
        side: THREE.DoubleSide,
      });
      disposables.push(mat);

      const mesh = new THREE.Mesh(planeGeo, mat);
      mesh.renderOrder = 20 + Math.round((cfg.heroZ + 1) * 10);
      scene.add(mesh);

      const shadowMat = new THREE.MeshBasicMaterial({
        map: shadowTexture,
        transparent: true,
        depthWrite: false,
        opacity: 0.45,
      });
      disposables.push(shadowMat);

      const shadowMesh = new THREE.Mesh(planeGeo, shadowMat);
      shadowMesh.rotation.x = -Math.PI / 2.2;
      shadowMesh.renderOrder = 5;
      scene.add(shadowMesh);

      const entry = {
        cfg,
        mesh,
        mat,
        shadowMesh,
        shadowMat,
        aspect: 0.72,
        loaded: false,
      };

      textureLoader.load(cfg.src, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        disposables.push(tex);
        const img = tex.image as HTMLImageElement | undefined;
        if (img && img.width && img.height) {
          entry.aspect = img.width / img.height;
        }
        mat.map = tex;
        mat.needsUpdate = true;
        entry.loaded = true;
      });

      return entry;
    });

    // Foreground & Background Tea Leaves Macro Planes (Staggered Z-depths)
    const leafMatMain = new THREE.MeshBasicMaterial({
      transparent: true,
      alphaTest: 0.02,
      opacity: 0,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const leafMatSec = new THREE.MeshBasicMaterial({
      transparent: true,
      alphaTest: 0.02,
      opacity: 0,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    disposables.push(leafMatMain, leafMatSec);

    const leafMainMesh = new THREE.Mesh(planeGeo, leafMatMain);
    leafMainMesh.renderOrder = 45;
    scene.add(leafMainMesh);

    const leafSecMesh = new THREE.Mesh(planeGeo, leafMatSec);
    leafSecMesh.renderOrder = 10;
    scene.add(leafSecMesh);

    let leafAspect = 1.3;
    textureLoader.load('/assets/tea-leaves-macro.png', (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      disposables.push(tex);
      const img = tex.image as HTMLImageElement | undefined;
      if (img && img.width && img.height) {
        leafAspect = img.width / img.height;
      }
      leafMatMain.map = tex;
      leafMatMain.needsUpdate = true;
      leafMatSec.map = tex;
      leafMatSec.needsUpdate = true;
    });

    // Ambient 3D Floating Tea-Leaf / Steam Dust Particles
    const particleCount = 110;
    const positions = new Float32Array(particleCount * 3);
    const baseOffsets = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);
    const phases = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const x = (Math.random() - 0.5) * 14;
      const y = (Math.random() - 0.5) * 9;
      const z = (Math.random() - 0.5) * 5.5 + 0.4;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      baseOffsets[i * 3] = x;
      baseOffsets[i * 3 + 1] = y;
      baseOffsets[i * 3 + 2] = z;

      speeds[i] = 0.12 + Math.random() * 0.25;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleTex = createSoftParticleTexture();
    const particleMat = new THREE.PointsMaterial({
      map: particleTex,
      size: 0.14,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      color: new THREE.Color('#D8DFC8'),
    });
    disposables.push(particleGeo, particleTex, particleMat);

    const particles = new THREE.Points(particleGeo, particleMat);
    particles.renderOrder = 35;
    scene.add(particles);

    // Window Mouse Tracking
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      targetMouseX = clamp(nx, -0.5, 0.5);
      targetMouseY = clamp(ny, -0.5, 0.5);
    };

    const handleMouseLeave = () => {
      targetMouseX = 0;
      targetMouseY = 0;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('blur', handleMouseLeave);

    // Resize Handler
    let viewportWidth = width;
    let viewportHeight = height;

    const handleResize = () => {
      if (!container) return;
      viewportWidth = container.clientWidth || window.innerWidth;
      viewportHeight = container.clientHeight || window.innerHeight;
      camera.aspect = viewportWidth / viewportHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(viewportWidth, viewportHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let rafId = 0;
    let smoothedScroll = scrollProgressRef.current;
    const startTime = performance.now();
    let entryProgress = 0;

    const animate = (now: number) => {
      rafId = window.requestAnimationFrame(animate);
      const elapsed = (now - startTime) * 0.001;

      // Smoothly damp entry fade-in, mouse, and scroll
      entryProgress = lerp(entryProgress, 1, 0.08);
      currentMouseX = lerp(currentMouseX, targetMouseX, 0.075);
      currentMouseY = lerp(currentMouseY, targetMouseY, 0.075);
      smoothedScroll = lerp(smoothedScroll, scrollProgressRef.current, 0.14);

      const s = smoothedScroll;

      // Compute visible frustum at z=0
      const vFovRad = THREE.MathUtils.degToRad(camera.fov);
      const visibleHeight = 2 * Math.tan(vFovRad / 2) * baseCameraZ;
      const visibleWidth = visibleHeight * camera.aspect;
      const isCompact = viewportWidth < 768;

      // Scroll phase weights
      const toFan = smoothstep(0.06, 0.44, s);
      const toLand = smoothstep(0.46, 0.76, s);
      const stageFadeOut = 1 - smoothstep(0.71, 0.79, s);

      // Interactive 3D Camera Orbit driven by window mouse coordinates & scroll
      const mouseCamStrengthX = isCompact ? 0.45 : 1.05;
      const mouseCamStrengthY = isCompact ? 0.3 : 0.65;
      camera.position.x = currentMouseX * mouseCamStrengthX;
      camera.position.y = -currentMouseY * mouseCamStrengthY + lerp(0, 0.12, toFan) - lerp(0, 0.12, toLand);
      camera.position.z = baseCameraZ - toFan * 0.6 + toLand * 0.4;
      camera.lookAt(0, 0, 0);

      // Compute responsive horizontal spacing for Hero cluster, 3D Fan, and Landed 5-Column Grid
      const maxGridWorldWidth = Math.min(visibleWidth * 0.88, 10.6);
      const gridStep = maxGridWorldWidth / 5;
      const heroStep = isCompact ? gridStep * 0.62 : Math.min(visibleWidth * 0.125, 1.48);
      const fanStep = isCompact ? gridStep * 0.84 : Math.min(visibleWidth * 0.165, 1.92);
      const baseBoxHeight = isCompact ? visibleHeight * 0.25 : Math.min(visibleHeight * 0.34, 2.55);

      const heroBaseY = isCompact ? -visibleHeight * 0.16 : -visibleHeight * 0.17;
      const fanBaseY = -0.05;
      const landBaseY = isCompact ? -visibleHeight * 0.08 : -visibleHeight * 0.08;

      // Update each of the 5 Tea Box 3D Planes
      boxEntries.forEach((entry, idx) => {
        const { cfg, mesh, mat, shadowMesh, shadowMat } = entry;
        const floatWave = Math.sin(elapsed * 1.15 + idx * 1.1) * 0.045 * (1 - toLand * 0.85);

        // Position interpolation: Hero Cluster -> 3D Fan -> Landed Grid
        const heroX = cfg.heroXFactor * heroStep;
        const fanX = cfg.fanXFactor * fanStep;
        const landX = cfg.colIndex * gridStep;

        const heroY = heroBaseY + cfg.heroYOffset;
        const fanY = fanBaseY + cfg.fanYOffset;
        const landY = landBaseY;

        const xMid = lerp(heroX, fanX, toFan);
        const yMid = lerp(heroY, fanY, toFan);
        const zMid = lerp(cfg.heroZ, cfg.fanZ, toFan);

        const posX = lerp(xMid, landX, toLand);
        const posY = lerp(yMid, landY, toLand) + floatWave;
        const posZ = lerp(zMid, 0, toLand);

        mesh.position.set(posX, posY, posZ);

        // Scale interpolation preserving PNG natural aspect ratio
        const landScale = isCompact ? 0.68 : 0.72;
        const scaleMid = lerp(cfg.heroScale, cfg.fanScale, toFan);
        const finalScale = lerp(scaleMid, landScale, toLand);
        const h = baseBoxHeight * finalScale;
        const w = h * entry.aspect;
        mesh.scale.set(w, h, 1);

        // 3D Rotation driven by scroll fan-out + window mouse tilt
        const mouseTiltY = currentMouseX * (0.28 + idx * 0.02) * (1 - toLand * 0.7);
        const mouseTiltX = currentMouseY * 0.18 * (1 - toLand * 0.7);

        const rotY = lerp(lerp(0, cfg.fanRotY, toFan), 0, toLand) + mouseTiltY;
        const rotZ = lerp(lerp(0, cfg.fanRotZ, toFan), 0, toLand);
        const rotX = lerp(lerp(0, cfg.fanRotX, toFan), 0, toLand) + mouseTiltX;

        mesh.rotation.set(rotX, rotY, rotZ);
        mat.opacity = entry.loaded ? entryProgress * stageFadeOut : 0;

        // Ground shadow beneath boxes in Hero phase (fades as boxes lift)
        const shadowFade = (1 - toFan * 0.9) * entryProgress * stageFadeOut;
        shadowMesh.position.set(posX, posY - h * 0.49, posZ - 0.05);
        shadowMesh.scale.set(w * 1.12, h * 0.36, 1);
        shadowMat.opacity = 0.42 * shadowFade;
      });

      // Update Drifting Tea Leaves Macro Planes (staggered Z-depths)
      const leafMainIn = smoothstep(0.22, 0.4, s);
      const leafMainOut = 1 - smoothstep(0.62, 0.78, s);
      const leafMainAlpha = leafMainIn * leafMainOut * 0.65;

      const leafW = isCompact ? 2.6 : 4.2;
      const leafH = leafW / leafAspect;
      leafMainMesh.position.set(
        lerp(-visibleWidth * 0.3, visibleWidth * 0.28, smoothstep(0.22, 0.78, s)) +
          currentMouseX * 0.65,
        lerp(-0.9, 1.1, smoothstep(0.22, 0.78, s)) - currentMouseY * 0.45,
        1.85
      );
      leafMainMesh.rotation.set(
        currentMouseY * 0.15,
        currentMouseX * 0.25,
        lerp(-0.35, 0.42, smoothstep(0.22, 0.78, s))
      );
      leafMainMesh.scale.set(leafW, leafH, 1);
      leafMatMain.opacity = leafMainAlpha;

      const leafSecIn = smoothstep(0.3, 0.48, s);
      const leafSecOut = 1 - smoothstep(0.68, 0.8, s);
      const leafSecAlpha = leafSecIn * leafSecOut * 0.38;

      leafSecMesh.position.set(
        lerp(visibleWidth * 0.26, -visibleWidth * 0.18, smoothstep(0.3, 0.8, s)) -
          currentMouseX * 0.35,
        lerp(0.8, -0.85, smoothstep(0.3, 0.8, s)) + currentMouseY * 0.25,
        -1.35
      );
      leafSecMesh.rotation.set(
        -currentMouseY * 0.1,
        -currentMouseX * 0.15,
        lerp(0.3, -0.28, smoothstep(0.3, 0.8, s))
      );
      leafSecMesh.scale.set(leafW * 0.78, leafH * 0.78, 1);
      leafMatSec.opacity = leafSecAlpha;

      // Update Ambient 3D Steam / Tea-Leaf Dust Particles
      const posAttr = particleGeo.getAttribute('position') as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        const bx = baseOffsets[i * 3];
        const by = baseOffsets[i * 3 + 1];
        const bz = baseOffsets[i * 3 + 2];
        const spd = speeds[i];
        const ph = phases[i];

        // Gentle upward steam drift + horizontal sway
        const driftY = ((by + elapsed * spd + 4.5) % 9) - 4.5;
        const swayX = bx + Math.sin(elapsed * 0.65 + ph) * 0.22 - currentMouseX * 0.35;

        arr[i * 3] = swayX;
        arr[i * 3 + 1] = driftY + s * 0.8;
        arr[i * 3 + 2] = bz;
      }
      posAttr.needsUpdate = true;
      particleMat.opacity = 0.52 * stageFadeOut;

      renderer.render(scene, camera);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('blur', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 z-20"
    />
  );
};
