import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Compass, Github, Mail } from 'lucide-react';
import { GITHUB_PROFILE_URL } from '../data/portfolioData';
import { HeroOrb } from './HeroOrb';
import { MagneticButton } from './MagneticButton';

import { toHashHref, type RoutePath } from '../utils/router';

interface HeroSectionProps {
  onNavigate?: (path: RoutePath) => void;
}

const FOCUS_PHRASES = [
  'Web Experiences',
  'AI Experiments',
  'Hackathon Prototypes',
  'Creative Digital Builds',
];

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const handleNav = (e: React.MouseEvent, path: RoutePath) => {
    if (!onNavigate || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
  };
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const interval = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % FOCUS_PHRASES.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] items-center pt-28 pb-16 sm:pt-32 lg:pb-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Typographic Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6 flex flex-col gap-1 text-sm text-slate-300 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3"
            >
              <span className="inline-flex items-center gap-2 font-medium text-cyan-200/95">
                <Compass className="h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
                Currently exploring &amp; building
              </span>
              <span aria-hidden="true" className="hidden text-slate-600 sm:inline">
                ·
              </span>
              <span className="text-slate-400">
                Open to hackathons &amp; learning collaborations
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-sm font-semibold tracking-[0.2em] text-cyan-300/90 uppercase sm:text-base"
            >
              CHINMAY EPILI
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 font-display text-4xl leading-[1.06] font-bold tracking-tight text-white sm:text-5xl lg:text-[3.75rem]"
            >
              <span className="gradient-text">Building Ideas Into Digital Experiences.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-slate-300 sm:text-base"
            >
              <span>Student</span>
              <span aria-hidden="true" className="text-cyan-400/70">|</span>
              <span>Developer</span>
              <span aria-hidden="true" className="hidden text-cyan-400/70 sm:inline">|</span>
              <span>Technology Enthusiast</span>
              <span aria-hidden="true" className="text-cyan-400/70">|</span>
              <span>Creative Builder</span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-300/95 sm:text-lg"
            >
              I explore technology, build digital experiences, experiment with AI and turn
              creative ideas into working projects.
            </motion.p>

            {/* Animated Focus Line */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 flex items-center gap-2.5 text-sm text-slate-400"
            >
              <span>Focused on</span>
              <motion.span
                key={FOCUS_PHRASES[phraseIndex]}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="font-medium text-violet-300"
              >
                {FOCUS_PHRASES[phraseIndex]}
              </motion.span>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton>
                <a
                  href={toHashHref('/projects')}
                  onClick={(e) => handleNav(e, '/projects')}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-6 py-3 text-sm font-semibold text-[#06101b] shadow-[0_10px_32px_rgba(34,211,238,0.28)] transition-transform hover:brightness-105 whitespace-nowrap shrink-0"
                >
                  Explore My Work
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href={toHashHref('/contact')}
                  onClick={(e) => handleNav(e, '/contact')}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-600/70 bg-[#0d1220]/80 px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md transition-colors hover:border-violet-400/60 hover:text-violet-200 whitespace-nowrap shrink-0"
                >
                  <Mail className="h-4 w-4 text-violet-300" aria-hidden="true" />
                  Get In Touch
                </a>
              </MagneticButton>

              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-slate-300 transition-colors hover:text-cyan-200 whitespace-nowrap shrink-0"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* Right 3D-Inspired Visual Centerpiece */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.72, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <HeroOrb />
          </motion.div>
        </div>

        {/* Full-width quiet pillar strip below split */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 grid grid-cols-2 gap-6 border-t border-slate-800/80 pt-8 md:grid-cols-4"
        >
          {[
            { label: 'Core Focus', value: 'Web & AI Builds' },
            { label: 'Projects Featured', value: '7 Concept & Live Ideas' },
            { label: 'Hackathons', value: 'Amazon · Homingo' },
            { label: 'Creative Brand', value: 'SuperRepelO' },
          ].map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="text-xs font-medium tracking-wide text-slate-400">
                {item.label}
              </p>
              <p className="font-display text-base font-semibold text-slate-100">
                {item.value}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
