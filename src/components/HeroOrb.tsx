import { useEffect, useRef } from 'react';

/**
 * Interactive 3D-inspired geometric orbital core rendered on Canvas2D.
 * Rotates smoothly in 3D space with perspective projection and responds
 * to pointer tilt while avoiding WebGL/GPU software-rendering stalls.
 */
export function HeroOrb() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const visibleRef = useRef(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const size = 440;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Pre-generate Fibonacci sphere vertices for an architectural geodesic lattice
    const nodeCount = 58;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const baseNodes = Array.from({ length: nodeCount }, (_, i) => {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      return {
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
      };
    });

    // Pre-compute edges between nearby nodes
    const edges: Array<[number, number]> = [];
    for (let i = 0; i < baseNodes.length; i++) {
      for (let j = i + 1; j < baseNodes.length; j++) {
        const a = baseNodes[i];
        const b = baseNodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
        if (d < 0.62) edges.push([i, j]);
      }
    }

    const project = (
      x: number,
      y: number,
      z: number,
      rotX: number,
      rotY: number,
      radius: number,
      cx: number,
      cy: number,
    ) => {
      // Rotate Y
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = x * cosY + z * sinY;
      const z1 = -x * sinY + z * cosY;

      // Rotate X
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const perspective = 3.2 / (3.2 - z2);
      return {
        px: cx + x1 * radius * perspective,
        py: cy + y2 * radius * perspective,
        depth: z2,
        scale: perspective,
      };
    };

    const drawRing = (
      cx: number,
      cy: number,
      ringRadius: number,
      tiltX: number,
      tiltY: number,
      spin: number,
      strokeStyle: string,
      dash: number[],
    ) => {
      ctx.save();
      ctx.beginPath();
      ctx.setLineDash(dash);
      const steps = 84;
      for (let i = 0; i <= steps; i++) {
        const a = (i / steps) * Math.PI * 2 + spin;
        const p = project(
          Math.cos(a),
          0,
          Math.sin(a),
          tiltX,
          tiltY,
          ringRadius,
          cx,
          cy,
        );
        if (i === 0) ctx.moveTo(p.px, p.py);
        else ctx.lineTo(p.px, p.py);
      }
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();
    };

    let t = 0.6;
    let rafId = 0;

    const scheduleNext = () => {
      if (!reducedMotion && visibleRef.current && !document.hidden) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const render = () => {
      rafId = 0;
      const cx = size / 2;
      const cy = size / 2;
      const ptr = pointerRef.current;
      ptr.x += (ptr.targetX - ptr.x) * 0.06;
      ptr.y += (ptr.targetY - ptr.y) * 0.06;

      ctx.clearRect(0, 0, size, size);

      // Core ambient halo
      const halo = ctx.createRadialGradient(cx, cy, 20, cx, cy, 195);
      halo.addColorStop(0, 'rgba(34, 211, 238, 0.22)');
      halo.addColorStop(0.45, 'rgba(139, 92, 246, 0.11)');
      halo.addColorStop(1, 'rgba(7, 9, 16, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, 195, 0, Math.PI * 2);
      ctx.fill();

      const rotY = t * 0.36 + ptr.x * 0.65;
      const rotX = 0.34 + Math.sin(t * 0.28) * 0.16 + ptr.y * 0.45;

      // Tilted precision orbital rings
      drawRing(cx, cy, 166, rotX + 0.85, rotY * 0.4, t * 0.2, 'rgba(34, 211, 238, 0.32)', [4, 6]);
      drawRing(cx, cy, 184, rotX - 0.65, rotY * 0.55, -t * 0.16, 'rgba(167, 139, 250, 0.28)', []);

      // Geodesic inner sphere projection
      const projected = baseNodes.map((n) => project(n.x, n.y, n.z, rotX, rotY, 122, cx, cy));

      // Draw edges sorted subtly by depth
      for (const [i, j] of edges) {
        const a = projected[i];
        const b = projected[j];
        const avgDepth = (a.depth + b.depth) / 2;
        const alpha = 0.08 + ((avgDepth + 1) / 2) * 0.28;
        ctx.beginPath();
        ctx.moveTo(a.px, a.py);
        ctx.lineTo(b.px, b.py);
        ctx.strokeStyle =
          avgDepth > 0.1
            ? `rgba(34, 211, 238, ${alpha})`
            : `rgba(167, 139, 250, ${alpha * 0.72})`;
        ctx.lineWidth = avgDepth > 0.25 ? 1.15 : 0.75;
        ctx.stroke();
      }

      // Draw translucent crystal inner core
      const coreGrad = ctx.createRadialGradient(cx - 18, cy - 18, 6, cx, cy, 62);
      coreGrad.addColorStop(0, 'rgba(207, 250, 254, 0.34)');
      coreGrad.addColorStop(0.42, 'rgba(34, 211, 238, 0.16)');
      coreGrad.addColorStop(0.8, 'rgba(139, 92, 246, 0.14)');
      coreGrad.addColorStop(1, 'rgba(13, 18, 32, 0)');
      ctx.beginPath();
      ctx.arc(cx, cy, 62, 0, Math.PI * 2);
      ctx.fillStyle = coreGrad;
      ctx.fill();

      // Draw orbiting accent satellites on outer rings
      const satA = project(
        Math.cos(t * 0.85),
        0,
        Math.sin(t * 0.85),
        rotX + 0.85,
        rotY * 0.4,
        166,
        cx,
        cy,
      );
      const satB = project(
        Math.cos(-t * 0.62 + 2.1),
        0,
        Math.sin(-t * 0.62 + 2.1),
        rotX - 0.65,
        rotY * 0.55,
        184,
        cx,
        cy,
      );

      for (const sat of [
        { p: satA, color: '#22D3EE', glow: 'rgba(34, 211, 238, 0.5)' },
        { p: satB, color: '#A78BFA', glow: 'rgba(167, 139, 250, 0.48)' },
      ]) {
        ctx.beginPath();
        ctx.arc(sat.p.px, sat.p.py, 7.5, 0, Math.PI * 2);
        ctx.fillStyle = sat.glow;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(sat.p.px, sat.p.py, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = '#F8FAFC';
        ctx.fill();
      }

      // Draw sphere vertices
      projected
        .slice()
        .sort((a, b) => a.depth - b.depth)
        .forEach((p) => {
          const depthNorm = (p.depth + 1) / 2;
          const r = 1.2 + depthNorm * 2.1;
          ctx.beginPath();
          ctx.arc(p.px, p.py, r, 0, Math.PI * 2);
          ctx.fillStyle =
            depthNorm > 0.58
              ? `rgba(165, 243, 252, ${0.45 + depthNorm * 0.5})`
              : `rgba(167, 139, 250, ${0.22 + depthNorm * 0.42})`;
          ctx.fill();
        });

      // Center CE geometric emblem etched softly inside core
      ctx.save();
      ctx.font = '700 22px "Bricolage Grotesque", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(248, 250, 252, 0.88)';
      ctx.fillText('CE', cx, cy + 1);
      ctx.restore();

      if (!reducedMotion) {
        t += 0.014;
        scheduleNext();
      }
    };

    render();

    const observer = new IntersectionObserver(
      (entries) => {
        const isVisible = entries.some((entry) => entry.isIntersecting);
        visibleRef.current = isVisible;
        if (isVisible && !reducedMotion && !rafId && !document.hidden) {
          scheduleNext();
        }
      },
      { threshold: 0.05 },
    );

    if (containerRef.current) observer.observe(containerRef.current);

    const onVisibility = () => {
      if (!document.hidden && visibleRef.current && !reducedMotion && !rafId) {
        scheduleNext();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerRef.current.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  };

  const handleMouseLeave = () => {
    pointerRef.current.targetX = 0;
    pointerRef.current.targetY = 0;
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-testid="hero-orbital-core"
      className="relative flex aspect-square w-full max-w-[440px] items-center justify-center select-none"
    >
      {/* Subtle architectural concentric ring frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full border border-slate-700/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-14 rounded-full border border-cyan-400/15"
      />
      <canvas
        ref={canvasRef}
        aria-label="Interactive geometric orbital centerpiece representing software systems and creative engineering"
        role="img"
        className="h-full w-full"
      />
    </div>
  );
}
