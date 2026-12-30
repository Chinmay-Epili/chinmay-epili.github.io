import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import BG_COSMIC_URL from '../assets/images/bg_hero_cosmic_1798556417025.jpg';
import BG_PRISM_URL from '../assets/images/bg_pages_prism_1798556417239.jpg';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  hue: 'cyan' | 'violet' | 'white';
  alpha: number;
}

interface AmbientBackdropProps {
  variant?: 'cosmic' | 'prism';
}

export function AmbientBackdrop({ variant = 'cosmic' }: AmbientBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { scrollYProgress } = useScroll();
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-3%', '3%']);
  const glowDriftY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const particleCount = Math.min(40, Math.max(16, Math.floor(width / 38)));
    const particles: Particle[] = Array.from({ length: particleCount }, (_, i) => {
      const seed = (i + 1) * 9301 + 49297;
      const randA = (seed % 233280) / 233280;
      const randB = ((seed * 7) % 233280) / 233280;
      const hueChoice: Particle['hue'] =
        i % 4 === 0 ? 'cyan' : i % 6 === 0 ? 'violet' : 'white';
      return {
        x: randA * width,
        y: randB * height,
        vx: (randA - 0.5) * 0.24,
        vy: (randB - 0.5) * 0.2 - 0.04,
        radius: hueChoice === 'white' ? 1.1 : 1.55,
        hue: hueChoice,
        alpha: 0.28 + randA * 0.36,
      };
    });

    const colorFor = (hue: Particle['hue'], alpha: number) => {
      if (hue === 'cyan') return `rgba(34, 211, 238, ${alpha})`;
      if (hue === 'violet') return `rgba(167, 139, 250, ${alpha})`;
      return `rgba(226, 232, 240, ${alpha * 0.78})`;
    };

    let lastDraw = 0;
    const minFrameMs = 42;

    const drawFrame = (timestamp = 0) => {
      if (!reducedMotion && document.hidden) {
        animationId = window.requestAnimationFrame(drawFrame);
        return;
      }
      if (!reducedMotion && timestamp - lastDraw < minFrameMs) {
        animationId = window.requestAnimationFrame(drawFrame);
        return;
      }
      lastDraw = timestamp;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            const lineAlpha = (1 - dist / 130) * 0.08;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(103, 232, 249, ${lineAlpha})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      for (const p of particles) {
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
          if (p.y < -12) p.y = height + 12;
          if (p.y > height + 12) p.y = -12;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = colorFor(p.hue, p.alpha);
        ctx.fill();
      }

      if (!reducedMotion) {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame(0);
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      window.removeEventListener('resize', resize);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="print-hidden pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#070910]"
    >
      {/* Scroll-linked parallax image wrapper with overscan so edges stay seamless */}
      <motion.div
        style={{ y: parallaxY }}
        className="absolute inset-0 scale-[1.1] will-change-transform"
      >
        <img
          src={BG_COSMIC_URL}
          alt=""
          referrerPolicy="no-referrer"
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ease-out ${
            variant === 'cosmic' ? 'opacity-90' : 'opacity-0'
          }`}
        />

        <img
          src={BG_PRISM_URL}
          alt=""
          referrerPolicy="no-referrer"
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ease-out ${
            variant === 'prism' ? 'opacity-85' : 'opacity-0'
          }`}
        />
      </motion.div>

      {/* Measured contrast scrim so white/grey typography stays ultra-crisp */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#070910]/45 via-[#070910]/32 to-[#070910]/72" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,rgba(7,9,16,0.08)_0%,rgba(7,9,16,0.58)_88%)]" />

      {/* Subtle architectural grid */}
      <div className="bg-grid-subtle absolute inset-0 opacity-28 [mask-image:radial-gradient(ellipse_at_50%_25%,black_25%,transparent_80%)]" />

      {/* Restrained parallax ambient washes */}
      <motion.div
        style={{ y: glowDriftY }}
        className="absolute -top-44 left-[8%] h-[460px] w-[460px] rounded-full bg-cyan-500/[0.08] blur-[120px]"
      />
      <motion.div
        style={{ y: glowDriftY }}
        className="absolute right-[-6%] bottom-[12%] h-[420px] w-[420px] rounded-full bg-violet-500/[0.1] blur-[130px]"
      />

      {/* Subtle drifting constellation particles */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-80" />
    </div>
  );
}
