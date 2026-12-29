import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Atom,
  Braces,
  Code,
  Database,
  Flame,
  GitBranch,
  Github,
  Layers,
  Server,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';
import { TECH_STACK } from '../data/portfolioData';
import type { TechItem } from '../types/portfolio';
import { SpotlightTiltCard } from './SpotlightTiltCard';

const CATEGORIES = [
  'All',
  'Frontend',
  'Backend & Data',
  'Languages & Tools',
  'AI & Automation',
] as const;

type TechFilter = (typeof CATEGORIES)[number];

function TechGlyph({ iconKey }: { iconKey: TechItem['iconKey'] }) {
  const iconClass = 'h-5 w-5';
  switch (iconKey) {
    case 'html':
      return <Code className={`${iconClass} text-orange-300`} aria-hidden="true" />;
    case 'css':
      return <Layers className={`${iconClass} text-sky-300`} aria-hidden="true" />;
    case 'js':
      return <Braces className={`${iconClass} text-amber-300`} aria-hidden="true" />;
    case 'react':
      return <Atom className={`${iconClass} text-cyan-300`} aria-hidden="true" />;
    case 'python':
      return <Terminal className={`${iconClass} text-indigo-300`} aria-hidden="true" />;
    case 'node':
      return <Server className={`${iconClass} text-emerald-300`} aria-hidden="true" />;
    case 'git':
      return <GitBranch className={`${iconClass} text-rose-300`} aria-hidden="true" />;
    case 'github':
      return <Github className={`${iconClass} text-slate-100`} aria-hidden="true" />;
    case 'supabase':
      return <Zap className={`${iconClass} text-emerald-300`} aria-hidden="true" />;
    case 'sqlite':
      return <Database className={`${iconClass} text-cyan-200`} aria-hidden="true" />;
    case 'firebase':
      return <Flame className={`${iconClass} text-amber-300`} aria-hidden="true" />;
    case 'ai':
      return <Sparkles className={`${iconClass} text-violet-300`} aria-hidden="true" />;
  }
}

export function TechStackSection() {
  const [filter, setFilter] = useState<TechFilter>('All');

  const visibleItems =
    filter === 'All'
      ? TECH_STACK
      : TECH_STACK.filter((item) => item.category === filter);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative py-10 pb-24 sm:py-12 sm:pb-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.18em] text-cyan-300 uppercase">
              02. Tech Stack
            </p>
            <h2
              id="skills-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Technologies I&apos;ve Explored
            </h2>
            <p className="mt-3 max-w-xl text-base text-slate-400">
              Languages, frameworks, databases, and creative AI tools I&apos;ve experimented
              with across personal projects and hackathons—always learning deeper.
            </p>
          </div>

          {/* Interactive category filter */}
          <div
            role="tablist"
            aria-label="Filter technologies by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-800/80 bg-[#0d1220]/90 p-1"
          >
            {CATEGORIES.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setFilter(category)}
                  className={`relative min-h-[36px] shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-cyan-400/15 text-cyan-200'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {visibleItems.map((tech, index) => (
            <SpotlightTiltCard key={tech.name} maxTilt={4} className="rounded-2xl">
              <motion.article
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.38,
                  delay: Math.min(index * 0.035, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group glass-panel glass-panel-hover relative h-full overflow-hidden rounded-2xl p-5"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 -right-10 h-24 w-24 rounded-full bg-cyan-400/0 blur-2xl transition-colors duration-300 group-hover:bg-cyan-400/12"
                />
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/70 bg-slate-900/90 transition-transform duration-200 group-hover:-translate-y-0.5">
                    <TechGlyph iconKey={tech.iconKey} />
                  </div>
                  <span className="text-[11px] font-medium text-slate-400">
                    {tech.category}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-white">
                  {tech.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  {tech.note}
                </p>
              </motion.article>
            </SpotlightTiltCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
