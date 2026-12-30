import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Edit3,
  ExternalLink,
  Film,
  Github,
  RotateCcw,
  Save,
  X,
} from 'lucide-react';
import { PROJECT_CASE_STUDIES, type CaseStudyContent } from '../data/caseStudies';
import { GITHUB_PROFILE_URL } from '../data/portfolioData';
import type { GitHubRepo, ProjectItem } from '../types/portfolio';
import { matchRepoToProject, sanitizeExternalUrl } from '../utils/portfolio';
import { toHashHref, type RoutePath } from '../utils/router';
import { ProjectArtwork } from './ProjectArtwork';

const CASE_STUDY_STORAGE_KEY = 'ce_portfolio_case_study_overrides_v1';

interface ProjectCaseStudyPageProps {
  projectId: string;
  projects: ProjectItem[];
  githubRepos: GitHubRepo[];
  onNavigate: (path: RoutePath) => void;
  onSaveProjectOverride: (projectId: string, patch: Partial<ProjectItem>) => void;
  onResetProjectOverride: (projectId: string) => void;
  hasProjectOverride: boolean;
}

function loadCaseStudyOverrides(): Record<string, Partial<CaseStudyContent>> {
  try {
    const raw = localStorage.getItem(CASE_STUDY_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function ProjectCaseStudyPage({
  projectId,
  projects,
  githubRepos,
  onNavigate,
  onSaveProjectOverride,
  onResetProjectOverride,
  hasProjectOverride,
}: ProjectCaseStudyPageProps) {
  const [csOverrides, setCsOverrides] = useState<Record<string, Partial<CaseStudyContent>>>(() =>
    loadCaseStudyOverrides(),
  );
  const [editing, setEditing] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const currentIndex = projects.findIndex((p) => p.id.toLowerCase() === projectId.toLowerCase());
  const project = currentIndex >= 0 ? projects[currentIndex] : projects[0];
  const prevProject =
    projects.length > 1
      ? projects[(currentIndex - 1 + projects.length) % projects.length]
      : null;
  const nextProject =
    projects.length > 1 ? projects[(currentIndex + 1) % projects.length] : null;

  const baseCaseStudy: CaseStudyContent = PROJECT_CASE_STUDIES[project.id] ?? {
    problem: 'Defining the core problem and audience context for this project.',
    approach: 'Iterative design and development exploration using modern web tools.',
    highlights: ['Focused visual hierarchy', 'Responsive layout design'],
    learnings: 'Every build sharpens practical product instincts and code quality.',
  };

  const mergedCaseStudy: CaseStudyContent = {
    ...baseCaseStudy,
    ...(csOverrides[project.id] ?? {}),
  };

  const [draft, setDraft] = useState({
    title: project.title,
    tagline: project.tagline,
    description: project.description,
    techCsv: project.tech.join(', '),
    repoUrl: project.repoUrl,
    demoUrl: project.demoUrl,
    statusLabel: project.statusLabel,
    problem: mergedCaseStudy.problem,
    approach: mergedCaseStudy.approach,
    learnings: mergedCaseStudy.learnings,
    highlightsText: mergedCaseStudy.highlights.join('\n'),
  });

  useEffect(() => {
    try {
      localStorage.setItem(CASE_STUDY_STORAGE_KEY, JSON.stringify(csOverrides));
    } catch {
      // Ignore storage quota errors
    }
  }, [csOverrides]);

  useEffect(() => {
    setEditing(false);
    setNotice(null);
  }, [projectId]);

  const openEditor = () => {
    setDraft({
      title: project.title,
      tagline: project.tagline,
      description: project.description,
      techCsv: project.tech.join(', '),
      repoUrl: project.repoUrl,
      demoUrl: project.demoUrl,
      statusLabel: project.statusLabel,
      problem: mergedCaseStudy.problem,
      approach: mergedCaseStudy.approach,
      learnings: mergedCaseStudy.learnings,
      highlightsText: mergedCaseStudy.highlights.join('\n'),
    });
    setNotice(null);
    setEditing(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.title.trim()) {
      setNotice('Please provide a project title.');
      return;
    }
    if (draft.repoUrl.trim() && !sanitizeExternalUrl(draft.repoUrl)) {
      setNotice('Repository URL must start with https:// or http://.');
      return;
    }
    if (draft.demoUrl.trim() && !sanitizeExternalUrl(draft.demoUrl)) {
      setNotice('Live demo URL must start with https:// or http://.');
      return;
    }

    onSaveProjectOverride(project.id, {
      title: draft.title.trim(),
      tagline: draft.tagline.trim() || project.tagline,
      description: draft.description.trim() || project.description,
      statusLabel: draft.statusLabel.trim() || project.statusLabel,
      tech: draft.techCsv
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      repoUrl: sanitizeExternalUrl(draft.repoUrl),
      demoUrl: sanitizeExternalUrl(draft.demoUrl),
    });

    const parsedHighlights = draft.highlightsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    setCsOverrides((prev) => ({
      ...prev,
      [project.id]: {
        problem: draft.problem.trim() || baseCaseStudy.problem,
        approach: draft.approach.trim() || baseCaseStudy.approach,
        learnings: draft.learnings.trim() || baseCaseStudy.learnings,
        highlights: parsedHighlights.length > 0 ? parsedHighlights : baseCaseStudy.highlights,
      },
    }));

    setEditing(false);
  };

  const handleReset = () => {
    onResetProjectOverride(project.id);
    setCsOverrides((prev) => {
      const next = { ...prev };
      delete next[project.id];
      return next;
    });
    setEditing(false);
  };

  const matchedRepo = matchRepoToProject(project, githubRepos);
  const resolvedRepoUrl = sanitizeExternalUrl(project.repoUrl) || matchedRepo?.html_url || '';
  const resolvedDemoUrl =
    sanitizeExternalUrl(project.demoUrl) ||
    (matchedRepo?.homepage ? sanitizeExternalUrl(matchedRepo.homepage) : '');
  const isAutoMatched = !project.repoUrl && Boolean(matchedRepo);

  const handleNav = (e: React.MouseEvent, path: RoutePath) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <article className="relative pt-28 pb-24 sm:pt-32 sm:pb-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-400">
            <li>
              <a
                href={toHashHref('/')}
                onClick={(e) => handleNav(e, '/')}
                className="transition-colors hover:text-cyan-300"
              >
                Home
              </a>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
            </li>
            <li>
              <a
                href={toHashHref('/projects')}
                onClick={(e) => handleNav(e, '/projects')}
                className="transition-colors hover:text-cyan-300"
              >
                Projects
              </a>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
            </li>
            <li aria-current="page" className="text-slate-200">
              {project.title}
            </li>
          </ol>
        </nav>

        {/* Hero Heading & Meta */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-medium tracking-[0.16em] text-cyan-300 uppercase">
              {project.category}
              <span aria-hidden="true" className="mx-2 text-slate-600">
                ·
              </span>
              <span className="text-slate-300">{project.statusLabel}</span>
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-3 text-lg text-violet-200/90">{project.tagline}</p>
          </div>

          <button
            type="button"
            onClick={openEditor}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-2 self-start rounded-xl border border-slate-700/80 bg-[#0d1220]/90 px-4 py-2 text-sm font-medium text-slate-100 transition-colors hover:border-cyan-400/50 hover:text-cyan-200 md:self-auto"
          >
            <Edit3 className="h-4 w-4" aria-hidden="true" />
            Edit Case Study
          </button>
        </div>

        {/* Hero Artwork */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel neon-border-frame mt-8 overflow-hidden rounded-3xl"
        >
          <div className="aspect-[16/9] w-full overflow-hidden">
            <ProjectArtwork project={project} className="h-full w-full" />
          </div>
        </motion.div>

        {/* Action Bar + Tech Focus */}
        <div className="glass-panel mt-6 flex flex-col gap-5 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="min-w-0">
            <p className="font-mono text-[11px] tracking-[0.14em] text-slate-400 uppercase">
              Technologies &amp; Focus
            </p>
            <p className="mt-1.5 font-mono text-xs text-slate-100 sm:text-sm">
              {project.tech.join(' · ')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {resolvedRepoUrl ? (
              <a
                href={resolvedRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-4 py-2 text-sm font-semibold text-[#06101b] transition-transform hover:brightness-105"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                {isAutoMatched ? 'Matched GitHub Repo' : 'Source Repo'}
              </a>
            ) : (
              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2 text-sm font-medium text-slate-100 hover:border-cyan-400/50"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                Browse GitHub
              </a>
            )}

            {resolvedDemoUrl ? (
              <a
                href={resolvedDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-violet-400/50 bg-violet-500/12 px-4 py-2 text-sm font-medium text-violet-200 hover:bg-violet-500/20"
              >
                Live Demo
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                onClick={openEditor}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-700/80 px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-cyan-400/40 hover:text-cyan-200"
              >
                Attach Demo URL
              </button>
            )}

            {project.id === 'superrepelo' && (
              <a
                href={toHashHref('/about')}
                onClick={(e) => handleNav(e, '/about')}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200 hover:bg-cyan-400/18"
              >
                <Film className="h-4 w-4" aria-hidden="true" />
                Reel Showcase
              </a>
            )}
          </div>
        </div>

        {/* Overview Paragraph */}
        <p className="mt-10 max-w-3xl text-lg leading-relaxed text-slate-200">
          {project.description}
        </p>

        {/* Two-column editorial breakdown */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="glass-panel rounded-2xl p-6">
            <p className="font-mono text-xs font-medium tracking-[0.16em] text-cyan-300 uppercase">
              01. Problem
            </p>
            <h2 className="mt-2 font-display text-xl font-bold text-white">
              What Inspired This Build
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {mergedCaseStudy.problem}
            </p>
          </div>

          <div className="glass-panel rounded-2xl p-6">
            <p className="font-mono text-xs font-medium tracking-[0.16em] text-violet-300 uppercase">
              02. Approach
            </p>
            <h2 className="mt-2 font-display text-xl font-bold text-white">
              How I Structured It
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {mergedCaseStudy.approach}
            </p>
          </div>

          <div className="glass-panel rounded-2xl p-6">
            <p className="font-mono text-xs font-medium tracking-[0.16em] text-cyan-300 uppercase">
              03. Key Highlights
            </p>
            <h2 className="mt-2 font-display text-xl font-bold text-white">
              Focus Areas &amp; Craft
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
              {mergedCaseStudy.highlights.map((item, idx) => (
                <li key={`${idx}-${item}`} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-panel rounded-2xl p-6">
            <p className="font-mono text-xs font-medium tracking-[0.16em] text-violet-300 uppercase">
              04. Reflections
            </p>
            <h2 className="mt-2 font-display text-xl font-bold text-white">
              What I Learned
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {mergedCaseStudy.learnings}
            </p>
          </div>
        </div>

        {/* Inline Edit Drawer */}
        {editing && (
          <form
            onSubmit={handleSave}
            className="glass-panel mt-10 rounded-2xl border border-cyan-400/30 p-6 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold text-white">
                  Edit Case Study Details
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Saved locally in your browser and synced with the main Projects page.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close editor"
                onClick={() => setEditing(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {notice && (
              <p
                role="alert"
                className="mt-4 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200"
              >
                {notice}
              </p>
            )}

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="cs-title" className="block text-xs font-medium text-slate-300">
                  Title
                </label>
                <input
                  id="cs-title"
                  type="text"
                  value={draft.title}
                  onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
                  className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#070910] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="cs-status" className="block text-xs font-medium text-slate-300">
                  Status Label
                </label>
                <input
                  id="cs-status"
                  type="text"
                  value={draft.statusLabel}
                  onChange={(e) => setDraft((d) => ({ ...d, statusLabel: e.target.value }))}
                  className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#070910] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="cs-tagline" className="block text-xs font-medium text-slate-300">
                  Tagline
                </label>
                <input
                  id="cs-tagline"
                  type="text"
                  value={draft.tagline}
                  onChange={(e) => setDraft((d) => ({ ...d, tagline: e.target.value }))}
                  className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#070910] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="cs-tech" className="block text-xs font-medium text-slate-300">
                  Technologies (comma-separated)
                </label>
                <input
                  id="cs-tech"
                  type="text"
                  value={draft.techCsv}
                  onChange={(e) => setDraft((d) => ({ ...d, techCsv: e.target.value }))}
                  className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#070910] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="cs-repo" className="block text-xs font-medium text-slate-300">
                  GitHub Repo URL
                </label>
                <input
                  id="cs-repo"
                  type="url"
                  placeholder="https://github.com/..."
                  value={draft.repoUrl}
                  onChange={(e) => setDraft((d) => ({ ...d, repoUrl: e.target.value }))}
                  className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#070910] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="cs-demo" className="block text-xs font-medium text-slate-300">
                  Live Demo URL
                </label>
                <input
                  id="cs-demo"
                  type="url"
                  placeholder="https://..."
                  value={draft.demoUrl}
                  onChange={(e) => setDraft((d) => ({ ...d, demoUrl: e.target.value }))}
                  className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#070910] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="cs-problem" className="block text-xs font-medium text-slate-300">
                  Problem
                </label>
                <textarea
                  id="cs-problem"
                  rows={2}
                  value={draft.problem}
                  onChange={(e) => setDraft((d) => ({ ...d, problem: e.target.value }))}
                  className="mt-1.5 w-full resize-none rounded-xl border border-slate-700 bg-[#070910] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="cs-approach" className="block text-xs font-medium text-slate-300">
                  Approach
                </label>
                <textarea
                  id="cs-approach"
                  rows={2}
                  value={draft.approach}
                  onChange={(e) => setDraft((d) => ({ ...d, approach: e.target.value }))}
                  className="mt-1.5 w-full resize-none rounded-xl border border-slate-700 bg-[#070910] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="cs-highlights" className="block text-xs font-medium text-slate-300">
                  Key Highlights (one per line)
                </label>
                <textarea
                  id="cs-highlights"
                  rows={3}
                  value={draft.highlightsText}
                  onChange={(e) => setDraft((d) => ({ ...d, highlightsText: e.target.value }))}
                  className="mt-1.5 w-full resize-none rounded-xl border border-slate-700 bg-[#070910] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="cs-learnings" className="block text-xs font-medium text-slate-300">
                  What I Learned
                </label>
                <textarea
                  id="cs-learnings"
                  rows={2}
                  value={draft.learnings}
                  onChange={(e) => setDraft((d) => ({ ...d, learnings: e.target.value }))}
                  className="mt-1.5 w-full resize-none rounded-xl border border-slate-700 bg-[#070910] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
              {hasProjectOverride || csOverrides[project.id] ? (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-400 hover:bg-slate-800 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset Default
                </button>
              ) : (
                <span />
              )}

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="min-h-[40px] rounded-xl border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-4 py-2 text-sm font-semibold text-[#06101b] hover:brightness-105"
                >
                  <Save className="h-4 w-4" aria-hidden="true" />
                  Save Changes
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Previous / Next Project Navigation */}
        <div className="mt-14 grid gap-4 border-t border-slate-800/80 pt-8 sm:grid-cols-2">
          {prevProject && (
            <a
              href={toHashHref(`/projects/${prevProject.id}`)}
              onClick={(e) => handleNav(e, `/projects/${prevProject.id}`)}
              className="group glass-panel glass-panel-hover flex items-center gap-3 rounded-2xl p-5"
            >
              <ArrowLeft
                className="h-4.5 w-4.5 shrink-0 text-slate-400 transition-transform group-hover:-translate-x-0.5 group-hover:text-cyan-300"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="text-[11px] font-medium tracking-[0.12em] text-slate-400 uppercase">
                  Previous Project
                </p>
                <p className="mt-0.5 truncate font-display text-base font-semibold text-white group-hover:text-cyan-200">
                  {prevProject.title}
                </p>
              </div>
            </a>
          )}

          {nextProject && (
            <a
              href={toHashHref(`/projects/${nextProject.id}`)}
              onClick={(e) => handleNav(e, `/projects/${nextProject.id}`)}
              className="group glass-panel glass-panel-hover flex items-center justify-end gap-3 rounded-2xl p-5 text-right"
            >
              <div className="min-w-0">
                <p className="text-[11px] font-medium tracking-[0.12em] text-slate-400 uppercase">
                  Next Project
                </p>
                <p className="mt-0.5 truncate font-display text-base font-semibold text-white group-hover:text-cyan-200">
                  {nextProject.title}
                </p>
              </div>
              <ArrowRight
                className="h-4.5 w-4.5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-cyan-300"
                aria-hidden="true"
              />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
