import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Compass,
  FolderGit2,
  Layers,
  Mail,
  Milestone,
  User,
} from 'lucide-react';
import { INITIAL_PROJECTS } from '../data/portfolioData';
import { toHashHref, type RoutePath } from '../utils/router';
import { ProjectArtwork } from './ProjectArtwork';
import { SpotlightTiltCard } from './SpotlightTiltCard';

interface HomeOverviewSectionProps {
  onNavigate: (path: RoutePath) => void;
}

const EXPLORE_PAGES: Array<{
  path: RoutePath;
  title: string;
  description: string;
  icon: typeof FolderGit2;
  accent: string;
}> = [
  {
    path: '/projects',
    title: 'Projects & GitHub',
    description: 'Browse 7 featured builds, editable project cards, case studies, and live GitHub repos.',
    icon: FolderGit2,
    accent: 'text-cyan-300',
  },
  {
    path: '/about',
    title: 'About & Creative Side',
    description: 'Learn about my mindset, tech curiosity, SuperRepelO showcase, and storytelling.',
    icon: User,
    accent: 'text-violet-300',
  },
  {
    path: '/skills',
    title: 'Tech Stack',
    description: 'Explore languages, web tools, databases, and AI platforms I have worked with.',
    icon: Layers,
    accent: 'text-cyan-300',
  },
  {
    path: '/journey',
    title: 'Development Journey',
    description: 'Step through the 8 interactive milestones shaping how I learn and ship software.',
    icon: Milestone,
    accent: 'text-violet-300',
  },
  {
    path: '/hackathons',
    title: 'Hackathons & Experience',
    description: 'Amazon Developer Build, Ship, Shape, Homingo Hackathon, and collaborative work.',
    icon: Compass,
    accent: 'text-cyan-300',
  },
  {
    path: '/contact',
    title: 'Get In Touch',
    description: 'Send a validated message, connect via GitHub, or configure social links.',
    icon: Mail,
    accent: 'text-violet-300',
  },
];

export function HomeOverviewSection({ onNavigate }: HomeOverviewSectionProps) {
  const handleLink = (e: React.MouseEvent, path: RoutePath) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
  };

  const spotlightProjects = INITIAL_PROJECTS.slice(0, 3);

  return (
    <section
      aria-labelledby="explore-heading"
      className="relative py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Highlighted Projects Teaser */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.18em] text-cyan-300 uppercase">
              Featured Highlights
            </p>
            <h2
              id="explore-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              A Snapshot of What I Build
            </h2>
          </div>
          <a
            href={toHashHref('/projects')}
            onClick={(e) => handleLink(e, '/projects')}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 self-start text-sm font-semibold text-cyan-300 transition-colors hover:text-cyan-200 sm:self-auto"
          >
            Open Full Projects Page
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {spotlightProjects.map((project, idx) => {
            const casePath: RoutePath = `/projects/${project.id}`;
            return (
              <SpotlightTiltCard key={project.id} className="rounded-2xl">
                <motion.a
                  href={toHashHref(casePath)}
                  onClick={(e) => handleLink(e, casePath)}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.42, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="group glass-panel glass-panel-hover neon-border-frame flex h-full flex-col overflow-hidden rounded-2xl"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <ProjectArtwork project={project} className="h-full w-full" />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-xs font-medium text-cyan-300/90">
                        {project.category}
                      </p>
                      <h3 className="mt-1.5 font-display text-lg font-bold text-white transition-colors group-hover:text-cyan-200">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-300/90">
                        {project.tagline}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-slate-200 group-hover:text-cyan-300">
                      Read case study
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </motion.a>
              </SpotlightTiltCard>
            );
          })}
        </div>

        {/* Dedicated Pages Directory Grid */}
        <div className="mt-20">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium tracking-[0.18em] text-violet-300 uppercase">
              Explore Pages
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Navigate the Portfolio
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {EXPLORE_PAGES.map((page, idx) => {
              const Icon = page.icon;
              return (
                <SpotlightTiltCard key={page.path} maxTilt={3.5} className="rounded-2xl">
                  <motion.a
                    href={toHashHref(page.path)}
                    onClick={(e) => handleLink(e, page.path)}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.36, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                    className="group glass-panel glass-panel-hover neon-border-frame flex h-full flex-col justify-between rounded-2xl p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/70 bg-slate-900/90">
                          <Icon className={`h-5 w-5 ${page.accent}`} aria-hidden="true" />
                        </div>
                        <ArrowUpRight
                          className="h-4 w-4 text-slate-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="mt-4 font-display text-lg font-semibold text-white">
                        {page.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300/90">
                        {page.description}
                      </p>
                    </div>
                  </motion.a>
                </SpotlightTiltCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
