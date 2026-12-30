/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { BuildingSection } from './components/BuildingSection';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { CreativeSection } from './components/CreativeSection';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { GitHubSection } from './components/GitHubSection';
import { HackathonsSection } from './components/HackathonsSection';
import { HeroSection } from './components/HeroSection';
import { HomeOverviewSection } from './components/HomeOverviewSection';
import { JourneySection } from './components/JourneySection';
import { Navbar } from './components/Navbar';
import { PageHeader } from './components/PageHeader';
import { Preloader } from './components/Preloader';
import { ProjectCaseStudyPage } from './components/ProjectCaseStudyPage';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumePage } from './components/ResumePage';
import { SuperRepelOSection } from './components/SuperRepelOSection';
import { TechStackSection } from './components/TechStackSection';
import { INITIAL_PROJECTS } from './data/portfolioData';
import { useGitHub } from './hooks/useGitHub';
import type { ProjectItem } from './types/portfolio';
import { mergeProjectOverrides } from './utils/portfolio';
import {
  extractProjectId,
  getRouteMeta,
  normalizePath,
  readRouteFromLocation,
  toHashHref,
  type RoutePath,
} from './utils/router';

const PROJECT_OVERRIDES_STORAGE_KEY = 'ce_portfolio_project_overrides_v1';

function loadProjectOverrides(): Record<string, Partial<ProjectItem>> {
  try {
    const raw = localStorage.getItem(PROJECT_OVERRIDES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export default function App() {
  const github = useGitHub();
  const [route, setRoute] = useState<RoutePath>(() =>
    typeof window !== 'undefined'
      ? readRouteFromLocation(window.location.pathname, window.location.hash)
      : '/',
  );
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [projectOverrides, setProjectOverrides] = useState<
    Record<string, Partial<ProjectItem>>
  >(() => loadProjectOverrides());

  const projects = useMemo(
    () => mergeProjectOverrides(INITIAL_PROJECTS, projectOverrides),
    [projectOverrides],
  );

  useEffect(() => {
    try {
      localStorage.setItem(PROJECT_OVERRIDES_STORAGE_KEY, JSON.stringify(projectOverrides));
    } catch {
      // Ignore storage quota errors
    }
  }, [projectOverrides]);

  const handleSaveProjectOverride = useCallback(
    (projectId: string, patch: Partial<ProjectItem>) => {
      setProjectOverrides((prev) => ({
        ...prev,
        [projectId]: {
          ...(prev[projectId] ?? {}),
          ...patch,
        },
      }));
    },
    [],
  );

  const handleResetProjectOverride = useCallback((projectId: string) => {
    setProjectOverrides((prev) => {
      const next = { ...prev };
      delete next[projectId];
      return next;
    });
  }, []);

  const navigate = useCallback((nextPath: RoutePath) => {
    const normalized = normalizePath(nextPath);
    const targetHash = toHashHref(normalized);
    if (typeof window !== 'undefined' && window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setRoute(normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const syncRoute = () => {
      setRoute(readRouteFromLocation(window.location.pathname, window.location.hash));
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('pageshow', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('pageshow', syncRoute);
    };
  }, []);

  useEffect(() => {
    const handleShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  const meta = getRouteMeta(route);
  const caseStudyProjectId = extractProjectId(route);

  useEffect(() => {
    document.title = meta.title;
  }, [meta.title]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-screen flex-col overflow-x-clip text-slate-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:rounded-lg focus:bg-cyan-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#06101b]"
        >
          Skip to main content
        </a>

        <Preloader />
        <AmbientBackdrop variant={meta.backdrop} />
        <CustomCursor />
        <Navbar
          currentRoute={route}
          onNavigate={navigate}
          onOpenCommandPalette={() => setPaletteOpen(true)}
        />
        <CommandPalette
          isOpen={paletteOpen}
          currentRoute={route}
          projects={projects}
          onClose={() => setPaletteOpen(false)}
          onNavigate={navigate}
        />

        <main id="main-content" className="relative z-10 flex-1">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={route}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              {route === '/' && (
                <>
                  <HeroSection onNavigate={navigate} />
                  <HomeOverviewSection onNavigate={navigate} />
                </>
              )}

              {route === '/about' && (
                <>
                  <PageHeader
                    currentLabel="About"
                    eyebrow="About Chinmay Epili"
                    title="Student, Developer & Creative Builder"
                    description="An authentic look into my curiosity for web engineering, AI experimentation, gaming, and turning creative ideas into real digital experiences."
                    onNavigate={navigate}
                  />
                  <AboutSection />
                  <CreativeSection />
                  <SuperRepelOSection />
                </>
              )}

              {route === '/skills' && (
                <>
                  <PageHeader
                    currentLabel="Skills"
                    eyebrow="Tech Stack & Exploration"
                    title="Tools & Technologies I've Explored"
                    description="From semantic web foundations to databases, Python scripting, and AI development workflows—always curious and continuously sharpening my craft."
                    onNavigate={navigate}
                  />
                  <TechStackSection />
                </>
              )}

              {route === '/projects' && (
                <>
                  <PageHeader
                    currentLabel="Projects"
                    eyebrow="Featured Builds & Open Source"
                    title="Projects, Ideas & Live GitHub"
                    description="Explore 7 featured builds and concepts, dive into full case studies, customize links right in your browser, and browse public repositories straight from GitHub."
                    onNavigate={navigate}
                  />
                  <ProjectsSection
                    projects={projects}
                    overrides={projectOverrides}
                    githubRepos={github.repos}
                    onNavigate={navigate}
                    onSaveProjectOverride={handleSaveProjectOverride}
                    onResetProjectOverride={handleResetProjectOverride}
                  />
                  <BuildingSection />
                  <GitHubSection github={github} />
                </>
              )}

              {caseStudyProjectId && (
                <ProjectCaseStudyPage
                  projectId={caseStudyProjectId}
                  projects={projects}
                  githubRepos={github.repos}
                  onNavigate={navigate}
                  onSaveProjectOverride={handleSaveProjectOverride}
                  onResetProjectOverride={handleResetProjectOverride}
                  hasProjectOverride={Boolean(projectOverrides[caseStudyProjectId])}
                />
              )}

              {route === '/journey' && (
                <>
                  <PageHeader
                    currentLabel="Journey"
                    eyebrow="Growth & Milestones"
                    title="My Development Journey"
                    description="How a spark of curiosity about how apps and games work grew into web builds, AI experiments, personal products, and hackathon collaboration."
                    onNavigate={navigate}
                  />
                  <JourneySection />
                </>
              )}

              {route === '/hackathons' && (
                <>
                  <PageHeader
                    currentLabel="Hackathons"
                    eyebrow="Events & Collaboration"
                    title="Hackathons & Experiences"
                    description="Participation across developer challenges, ongoing independent builds, and collaborative Git workflows—clearly presented without exaggerated claims."
                    onNavigate={navigate}
                  />
                  <HackathonsSection />
                </>
              )}

              {route === '/contact' && (
                <>
                  <PageHeader
                    currentLabel="Contact"
                    eyebrow="Connect & Collaborate"
                    title="Let's Build Something Thoughtful"
                    description="Reach out for project collaborations, hackathon teams, or conversations about web development, artificial intelligence, and creative storytelling."
                    onNavigate={navigate}
                  />
                  <ContactSection />
                </>
              )}

              {route === '/resume' && (
                <ResumePage
                  projects={projects}
                  githubProfile={github.profile}
                  githubRepos={github.repos}
                  onNavigate={navigate}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={navigate} />
      </div>
    </MotionConfig>
  );
}
