import React, { useEffect, useRef } from 'react';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface RenderItem {
  z: number;
  draw: (ctx: CanvasRenderingContext2D) => void;
}

function normalize(v: Vec3): Vec3 {
  const len = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}

function cross(a: Vec3, b: Vec3): Vec3 {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}

function dot(a: Vec3, b: Vec3): number {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

function rotatePoint(p: Vec3, rx: number, ry: number, rz: number): Vec3 {
  // Rotate Y
  const cosy = Math.cos(ry);
  const siny = Math.sin(ry);
  const x1 = p.x * cosy + p.z * siny;
  const z1 = -p.x * siny + p.z * cosy;

  // Rotate X
  const cosx = Math.cos(rx);
  const sinx = Math.sin(rx);
  const y2 = p.y * cosx - z1 * sinx;
  const z2 = p.y * sinx + z1 * cosx;

  // Rotate Z
  const cosz = Math.cos(rz);
  const sinz = Math.sin(rz);
  return {
    x: x1 * cosz - y2 * sinz,
    y: x1 * sinz + y2 * cosz,
    z: z2,
  };
}

// Parametric trefoil torus knot (p=2, q=3) for sculptural interlocking chrome & luminous ribbons
function knotPoint(t: number, majorScale = 1): Vec3 {
  const r = (2.05 + 0.88 * Math.cos(3 * t)) * majorScale;
  return {
    x: r * Math.cos(2 * t),
    y: r * Math.sin(2 * t),
    z: 1.15 * Math.sin(3 * t) * majorScale,
  };
}

export const HeroSculpture3D: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(280, rect.width);
      height = Math.max(280, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    resize();
    window.addEventListener('resize', resize);

    // Pointer interaction target
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetMouseX = Math.max(-1, Math.min(1, nx)) * 0.45;
      targetMouseY = Math.max(-1, Math.min(1, ny)) * 0.35;
    };

    const handlePointerLeave = () => {
      targetMouseX = 0;
      targetMouseY = 0;
    };

    if (!isMobile && !prefersReducedMotion) {
      container.addEventListener('pointermove', handlePointerMove, { passive: true });
      container.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    }

    // Light vectors (normalized)
    const blueKeyLight = normalize({ x: -0.75, y: -0.65, z: 0.85 });
    const orangeRimLight = normalize({ x: 0.85, y: 0.55, z: 0.35 });
    const coolTopLight = normalize({ x: 0.15, y: -0.95, z: 0.4 });
    const viewDir: Vec3 = { x: 0, y: 0, z: 1 };

    // Precompute geometry density (lighter on mobile for performance)
    const uSteps = isMobile ? 84 : 132;
    const vSteps = isMobile ? 10 : 14;
    const tubeRadius = 0.42;

    // Orbiting metallic spheres specs
    const spheres = [
      { angleOffset: 0.4, orbitR: 3.15, yAmp: 1.0, zAmp: 1.35, radius: 0.34, speed: 0.42, warm: true },
      { angleOffset: 2.5, orbitR: 2.75, yAmp: 1.35, zAmp: 1.1, radius: 0.24, speed: -0.35, warm: false },
      { angleOffset: 4.3, orbitR: 3.35, yAmp: 0.75, zAmp: 1.5, radius: 0.2, speed: 0.5, warm: false },
      { angleOffset: 1.4, orbitR: 1.45, yAmp: 0.65, zAmp: 0.9, radius: 0.28, speed: -0.48, warm: true },
    ];

    let rafId = 0;
    let time = 1.15; // Start at an iconic editorial angle

    const renderFrame = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const baseScale = Math.min(width, height) * 0.135;
      const fov = 8.4;

      // Ambient volumetric glow behind sculpture (Blue top-left, Orange bottom-right)
      const blueHalo = ctx.createRadialGradient(
        cx - baseScale * 1.1,
        cy - baseScale * 0.9,
        baseScale * 0.2,
        cx - baseScale * 0.6,
        cy - baseScale * 0.4,
        baseScale * 4.2
      );
      blueHalo.addColorStop(0, 'rgba(36, 91, 255, 0.26)');
      blueHalo.addColorStop(0.55, 'rgba(17, 29, 54, 0.12)');
      blueHalo.addColorStop(1, 'rgba(8, 13, 27, 0)');
      ctx.fillStyle = blueHalo;
      ctx.fillRect(0, 0, width, height);

      const orangeHalo = ctx.createRadialGradient(
        cx + baseScale * 1.25,
        cy + baseScale * 0.85,
        baseScale * 0.15,
        cx + baseScale * 0.8,
        cy + baseScale * 0.5,
        baseScale * 3.4
      );
      orangeHalo.addColorStop(0, 'rgba(255, 118, 40, 0.24)');
      orangeHalo.addColorStop(0.55, 'rgba(255, 118, 40, 0.06)');
      orangeHalo.addColorStop(1, 'rgba(8, 13, 27, 0)');
      ctx.fillStyle = orangeHalo;
      ctx.fillRect(0, 0, width, height);

      // Smooth pointer interpolation
      currentMouseX += (targetMouseX - currentMouseX) * 0.06;
      currentMouseY += (targetMouseY - currentMouseY) * 0.06;

      const rx = 0.48 + Math.sin(time * 0.32) * 0.14 + currentMouseY;
      const ry = time * 0.24 + currentMouseX;
      const rz = Math.cos(time * 0.21) * 0.12;

      const items: RenderItem[] = [];

      // Build tube ring frames along the knot
      const ringCenters: Vec3[] = [];
      const ringNormals: Vec3[] = [];
      const ringBinormals: Vec3[] = [];

      for (let i = 0; i <= uSteps; i++) {
        const t = (i / uSteps) * Math.PI * 2;
        const p = knotPoint(t, 1);
        const pNext = knotPoint(t + 0.012, 1);
        const pPrev = knotPoint(t - 0.012, 1);

        const tangent = normalize({
          x: pNext.x - pPrev.x,
          y: pNext.y - pPrev.y,
          z: pNext.z - pPrev.z,
        });

        // Stable Frenet-like frame using radial reference
        const upRef = normalize({ x: p.x, y: p.y, z: p.z + 0.15 });
        const binormal = normalize(cross(tangent, upRef));
        const normal = normalize(cross(binormal, tangent));

        ringCenters.push(p);
        ringNormals.push(normal);
        ringBinormals.push(binormal);
      }

      // Project vertices into 2D screen space
      const projected: { sx: number; sy: number; z: number; worldN: Vec3 }[][] = [];

      for (let i = 0; i <= uSteps; i++) {
        const row: { sx: number; sy: number; z: number; worldN: Vec3 }[] = [];
        const center = ringCenters[i];
        const N = ringNormals[i];
        const B = ringBinormals[i];
        const uPhase = (i / uSteps) * Math.PI * 2;

        for (let j = 0; j <= vSteps; j++) {
          const theta = (j / vSteps) * Math.PI * 2;
          // Elliptical sculptural ribbon cross-section with gentle flute
          const rScale = tubeRadius * (1 + 0.14 * Math.cos(3 * uPhase));
          const cosT = Math.cos(theta);
          const sinT = Math.sin(theta) * 0.78;

          const localN: Vec3 = {
            x: N.x * cosT + B.x * sinT,
            y: N.y * cosT + B.y * sinT,
            z: N.z * cosT + B.z * sinT,
          };

          const rawPt: Vec3 = {
            x: center.x + localN.x * rScale,
            y: center.y + localN.y * rScale,
            z: center.z + localN.z * rScale,
          };

          const rotPt = rotatePoint(rawPt, rx, ry, rz);
          const rotN = normalize(rotatePoint(localN, rx, ry, rz));

          const perspective = fov / (fov - rotPt.z);
          row.push({
            sx: cx + rotPt.x * baseScale * perspective,
            sy: cy + rotPt.y * baseScale * perspective,
            z: rotPt.z,
            worldN: rotN,
          });
        }
        projected.push(row);
      }

      // Collect visible quads with physically-inspired metallic + glowing orange core shading
      for (let i = 0; i < uSteps; i++) {
        const uRatio = i / uSteps;
        for (let j = 0; j < vSteps; j++) {
          const vRatio = j / vSteps;
          const p00 = projected[i][j];
          const p10 = projected[i + 1][j];
          const p11 = projected[i + 1][j + 1];
          const p01 = projected[i][j + 1];

          // Back-face culling in screen space
          const cross2D =
            (p10.sx - p00.sx) * (p01.sy - p00.sy) -
            (p10.sy - p00.sy) * (p01.sx - p00.sx);
          if (cross2D < 0) continue;

          const avgZ = (p00.z + p10.z + p11.z + p01.z) * 0.25;
          const avgN = normalize({
            x: p00.worldN.x + p10.worldN.x + p11.worldN.x + p01.worldN.x,
            y: p00.worldN.y + p10.worldN.y + p11.worldN.y + p01.worldN.y,
            z: p00.worldN.z + p10.worldN.z + p11.worldN.z + p01.worldN.z,
          });

          // Determine if this ribbon band is the glowing SWALI Orange inlay channel
          const orangeBand = Math.sin((vRatio * 2 + uRatio * 3) * Math.PI * 2);
          const isOrangeChannel = orangeBand > 0.76;

          // Diffuse & Specular lighting
          const diffBlue = Math.max(0, dot(avgN, blueKeyLight));
          const diffOrange = Math.max(0, dot(avgN, orangeRimLight));
          const diffTop = Math.max(0, dot(avgN, coolTopLight));

          const halfBlue = normalize({
            x: blueKeyLight.x + viewDir.x,
            y: blueKeyLight.y + viewDir.y,
            z: blueKeyLight.z + viewDir.z,
          });
          const specBlue = Math.pow(Math.max(0, dot(avgN, halfBlue)), 26);

          const halfOrange = normalize({
            x: orangeRimLight.x + viewDir.x,
            y: orangeRimLight.y + viewDir.y,
            z: orangeRimLight.z + viewDir.z,
          });
          const specOrange = Math.pow(Math.max(0, dot(avgN, halfOrange)), 18);

          // Fresnel metallic rim
          const fresnel = Math.pow(1 - Math.max(0, dot(avgN, viewDir)), 2.6);

          let r: number;
          let g: number;
          let b: number;

          if (isOrangeChannel) {
            // Incandescent metallic orange ribbon inlay
            const intensity = 0.55 + diffOrange * 0.55 + specOrange * 0.9;
            r = Math.min(255, 210 + 45 * intensity);
            g = Math.min(255, 86 + 75 * intensity);
            b = Math.min(255, 28 + 42 * specOrange);
          } else {
            // Brushed deep cobalt & chrome metallic surface
            r = 12 + diffBlue * 34 + diffOrange * 110 + specBlue * 215 + specOrange * 140 + fresnel * 38;
            g = 22 + diffBlue * 86 + diffOrange * 52 + diffTop * 40 + specBlue * 225 + specOrange * 78 + fresnel * 78;
            b = 46 + diffBlue * 185 + diffTop * 85 + specBlue * 245 + fresnel * 165;
          }

          // Subtle atmospheric depth fog
          const depthFactor = Math.max(0.45, Math.min(1.08, (avgZ + 3.8) / 6.2));
          r = Math.min(255, Math.round(r * depthFactor));
          g = Math.min(255, Math.round(g * depthFactor));
          b = Math.min(255, Math.round(b * depthFactor));

          const fillStyle = `rgb(${r},${g},${b})`;

          items.push({
            z: avgZ,
            draw: (c) => {
              c.beginPath();
              c.moveTo(p00.sx, p00.sy);
              c.lineTo(p10.sx, p10.sy);
              c.lineTo(p11.sx, p11.sy);
              c.lineTo(p01.sx, p01.sy);
              c.closePath();
              c.fillStyle = fillStyle;
              c.fill();
              // Hairline stroke prevents subpixel seams
              c.strokeStyle = fillStyle;
              c.lineWidth = 0.6;
              c.stroke();
            },
          });
        }
      }

      // Add orbiting metallic chrome spheres
      for (const s of spheres) {
        const a = time * s.speed + s.angleOffset;
        const rawSphere: Vec3 = {
          x: Math.cos(a) * s.orbitR,
          y: Math.sin(a * 1.3) * s.yAmp,
          z: Math.sin(a) * s.zAmp,
        };
        const rotS = rotatePoint(rawSphere, rx * 0.7, ry * 0.85, rz);
        const perspective = fov / (fov - rotS.z);
        const sx = cx + rotS.x * baseScale * perspective;
        const sy = cy + rotS.y * baseScale * perspective;
        const sr = s.radius * baseScale * perspective;

        items.push({
          z: rotS.z,
          draw: (c) => {
            const grad = c.createRadialGradient(
              sx - sr * 0.35,
              sy - sr * 0.35,
              sr * 0.06,
              sx,
              sy,
              sr
            );
            if (s.warm) {
              grad.addColorStop(0, '#FFF1E6');
              grad.addColorStop(0.28, '#FF7628');
              grad.addColorStop(0.7, '#1B2D56');
              grad.addColorStop(1, '#070C18');
            } else {
              grad.addColorStop(0, '#F3F5F8');
              grad.addColorStop(0.3, '#5C8AFF');
              grad.addColorStop(0.72, '#111D36');
              grad.addColorStop(1, '#060A15');
            }
            c.beginPath();
            c.arc(sx, sy, Math.max(2, sr), 0, Math.PI * 2);
            c.fillStyle = grad;
            c.fill();
            c.strokeStyle = 'rgba(243, 245, 248, 0.22)';
            c.lineWidth = 0.8;
            c.stroke();
          },
        });
      }

      // Painter's algorithm sort back-to-front
      items.sort((a, b) => a.z - b.z);
      for (let k = 0; k < items.length; k++) {
        items[k].draw(ctx);
      }

      if (!prefersReducedMotion) {
        time += 0.012;
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-square max-w-[540px] mx-auto select-none"
      aria-label="Escultura tridimensional abstrata representando arquitetura de software SWALI"
      role="img"
    >
      {/* Subtle architectural orbital ring frames behind canvas */}
      <div
        className="pointer-events-none absolute inset-6 rounded-full border border-[#245BFF]/20 animate-orbit-slow"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-14 rounded-full border border-[#FF7628]/15 animate-orbit-reverse"
        aria-hidden="true"
      />

      <canvas
        ref={canvasRef}
        className="relative z-10 w-full h-full block"
      />
    </div>
  );
};
