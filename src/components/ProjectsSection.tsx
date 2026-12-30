import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpen,
  Edit3,
  ExternalLink,
  Eye,
  Github,
  RotateCcw,
  Save,
  X,
} from 'lucide-react';
import { GITHUB_PROFILE_URL } from '../data/portfolioData';
import type { GitHubRepo, ProjectCategory, ProjectItem } from '../types/portfolio';
import {
  filterProjects,
  matchRepoToProject,
  sanitizeExternalUrl,
} from '../utils/portfolio';
import { toHashHref, type RoutePath } from '../utils/router';
import { ProjectArtwork } from './ProjectArtwork';
import { SpotlightTiltCard } from './SpotlightTiltCard';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Web & EdTech',
  'AI & Systems',
  'Gaming & Media',
  'Wellness',
];

interface ProjectsSectionProps {
  projects: ProjectItem[];
  overrides: Record<string, Partial<ProjectItem>>;
  githubRepos: GitHubRepo[];
  onNavigate: (path: RoutePath) => void;
  onSaveProjectOverride: (projectId: string, patch: Partial<ProjectItem>) => void;
  onResetProjectOverride: (projectId: string) => void;
}

export function ProjectsSection({
  projects,
  overrides,
  githubRepos,
  onNavigate,
  onSaveProjectOverride,
  onResetProjectOverride,
}: ProjectsSectionProps) {
  const [category, setCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  const [editDraft, setEditDraft] = useState({
    title: '',
    tagline: '',
    description: '',
    techCsv: '',
    repoUrl: '',
    demoUrl: '',
    statusLabel: '',
  });
  const [editNotice, setEditNotice] = useState<string | null>(null);

  const visibleProjects = useMemo(
    () => filterProjects(projects, category),
    [projects, category],
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setEditingProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openEditor = (project: ProjectItem) => {
    setEditNotice(null);
    setEditingProject(project);
    setEditDraft({
      title: project.title,
      tagline: project.tagline,
      description: project.description,
      techCsv: project.tech.join(', '),
      repoUrl: project.repoUrl,
      demoUrl: project.demoUrl,
      statusLabel: project.statusLabel,
    });
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;
    if (!editDraft.title.trim()) {
      setEditNotice('Please provide a project title.');
      return;
    }
    if (editDraft.repoUrl.trim() && !sanitizeExternalUrl(editDraft.repoUrl)) {
      setEditNotice('Repository URL must start with https:// or http://.');
      return;
    }
    if (editDraft.demoUrl.trim() && !sanitizeExternalUrl(editDraft.demoUrl)) {
      setEditNotice('Live demo URL must start with https:// or http://.');
      return;
    }

    const updatedPatch: Partial<ProjectItem> = {
      title: editDraft.title.trim(),
      tagline: editDraft.tagline.trim() || editingProject.tagline,
      description: editDraft.description.trim() || editingProject.description,
      tech: editDraft.techCsv
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      repoUrl: sanitizeExternalUrl(editDraft.repoUrl),
      demoUrl: sanitizeExternalUrl(editDraft.demoUrl),
      statusLabel: editDraft.statusLabel.trim() || editingProject.statusLabel,
    };

    onSaveProjectOverride(editingProject.id, updatedPatch);
    setEditingProject(null);
  };

  const handleResetProject = (id: string) => {
    onResetProjectOverride(id);
    setEditingProject(null);
  };

  const resolveProjectLinks = (project: ProjectItem) => {
    const matchedRepo = matchRepoToProject(project, githubRepos);
    const repoUrl = sanitizeExternalUrl(project.repoUrl) || matchedRepo?.html_url || '';
    const demoUrl =
      sanitizeExternalUrl(project.demoUrl) ||
      (matchedRepo?.homepage ? sanitizeExternalUrl(matchedRepo.homepage) : '');
    return { repoUrl, demoUrl, isAutoMatched: !project.repoUrl && Boolean(matchedRepo) };
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative py-10 pb-16 sm:py-12 sm:pb-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.18em] text-cyan-300 uppercase">
              03. Featured Projects
            </p>
            <h2
              id="projects-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Selected Builds &amp; Concepts
            </h2>
            <p className="mt-3 max-w-xl text-base text-slate-400">
              A curated mix of web applications, AI experiments, educational tools, and
              creative brands. Every card is editable so you can attach live demos or
              repository links anytime—changes save in your browser.
            </p>
          </div>

          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] shrink-0 items-center gap-2 self-start rounded-xl border border-slate-700/80 bg-[#0d1220]/90 px-4 py-2 text-sm font-medium text-slate-100 transition-colors hover:border-cyan-400/50 hover:text-cyan-200 whitespace-nowrap lg:self-auto"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            View All Projects
            <ArrowUpRight className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
          </a>
        </div>

        {/* Category filter bar */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap items-center gap-1.5 border-b border-slate-800/80 pb-4"
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-gradient-to-r from-cyan-400/20 to-violet-400/20 text-cyan-200 ring-1 ring-cyan-400/35'
                    : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-100'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => {
              const { repoUrl, demoUrl, isAutoMatched } = resolveProjectLinks(project);
              const isWide = category === 'All' && idx === 0;
              return (
                <SpotlightTiltCard
                  key={project.id}
                  maxTilt={3.5}
                  className={`rounded-2xl ${isWide ? 'md:col-span-2 lg:col-span-2' : ''}`}
                >
                  <motion.article
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                    className={`group glass-panel glass-panel-hover neon-border-frame flex h-full flex-col overflow-hidden rounded-2xl ${
                      isWide ? 'lg:flex-row' : ''
                    }`}
                  >
                    {/* Visual media */}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Inspect ${project.title} details`}
                      className={`relative block shrink-0 overflow-hidden text-left focus-visible:outline-none ${
                        isWide
                          ? 'aspect-[4/3] w-full lg:aspect-auto lg:w-[48%]'
                          : 'aspect-[4/3] w-full'
                      }`}
                    >
                      <ProjectArtwork project={project} className="h-full w-full" />
                    </button>

                    {/* Body */}
                    <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-medium text-cyan-300/90">
                            {project.category}
                            <span aria-hidden="true" className="mx-1.5 text-slate-600">
                              ·
                            </span>
                            <span className="text-slate-400">{project.statusLabel}</span>
                          </p>
                          <button
                            type="button"
                            onClick={() => openEditor(project)}
                            aria-label={`Edit ${project.title}`}
                            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-transparent text-slate-400 transition-colors hover:border-slate-700 hover:bg-slate-800/80 hover:text-cyan-200"
                          >
                            <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <h3 className="mt-2 font-display text-xl font-bold text-white transition-colors group-hover:text-cyan-200">
                          <a
                            href={toHashHref(`/projects/${project.id}`)}
                            onClick={(e) => {
                              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                              e.preventDefault();
                              onNavigate(`/projects/${project.id}`);
                            }}
                            className="hover:underline decoration-cyan-400/50 underline-offset-4"
                          >
                            {project.title}
                          </a>
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-slate-300/90">
                          {project.description}
                        </p>

                        {/* Clean unboxed technology list */}
                        <p className="mt-4 font-mono text-[11px] leading-relaxed text-slate-400">
                          {project.tech.join(' · ')}
                        </p>
                      </div>

                      {/* Actions */}
                      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-4 text-xs font-medium">
                        <a
                          href={toHashHref(`/projects/${project.id}`)}
                          onClick={(e) => {
                            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                            e.preventDefault();
                            onNavigate(`/projects/${project.id}`);
                          }}
                          className="inline-flex items-center gap-1.5 text-cyan-300 transition-colors hover:text-cyan-200 whitespace-nowrap shrink-0"
                        >
                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          Case Study
                        </a>

                        <span aria-hidden="true" className="text-slate-700">·</span>

                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1.5 text-slate-200 transition-colors hover:text-cyan-300 whitespace-nowrap shrink-0"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          Quick View
                        </button>

                        <span aria-hidden="true" className="text-slate-700">·</span>

                        {repoUrl ? (
                          <a
                            href={repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-slate-200 transition-colors hover:text-cyan-200 whitespace-nowrap shrink-0"
                          >
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            {isAutoMatched ? 'GitHub Repo' : 'Source'}
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => openEditor(project)}
                            className="inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-cyan-200 whitespace-nowrap shrink-0"
                          >
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            Add Repo URL
                          </button>
                        )}

                        {demoUrl && (
                          <>
                            <span aria-hidden="true" className="text-slate-700">·</span>
                            <a
                              href={demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-violet-300 transition-colors hover:text-violet-200 whitespace-nowrap shrink-0"
                            >
                              Live Demo
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          </>
                        )}
                      </div>
                    </div>
                  </motion.article>
                </SpotlightTiltCard>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#04060c]/82 p-4 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0d1220] shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/80 bg-[#070910]/85 text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="aspect-[16/10] w-full overflow-hidden border-b border-slate-800">
                <ProjectArtwork project={selectedProject} className="h-full w-full" />
              </div>

              <div className="p-6 sm:p-7">
                <p className="text-xs font-medium text-cyan-300">
                  {selectedProject.category}
                  <span aria-hidden="true" className="mx-2 text-slate-600">·</span>
                  <span className="text-slate-400">{selectedProject.statusLabel}</span>
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-white"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-violet-300/90">
                  {selectedProject.tagline}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {selectedProject.description}
                </p>
                <div className="mt-5 border-t border-slate-800 pt-4">
                  <p className="text-xs font-medium text-slate-400">Stack &amp; Focus</p>
                  <p className="mt-1.5 font-mono text-xs text-slate-200">
                    {selectedProject.tech.join(' · ')}
                  </p>
                </div>

                {(() => {
                  const { repoUrl, demoUrl } = resolveProjectLinks(selectedProject);
                  return (
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <a
                        href={toHashHref(`/projects/${selectedProject.id}`)}
                        onClick={(e) => {
                          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                          e.preventDefault();
                          const targetId = selectedProject.id;
                          setSelectedProject(null);
                          onNavigate(`/projects/${targetId}`);
                        }}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-4 py-2 text-sm font-semibold text-[#06101b] hover:brightness-105"
                      >
                        <BookOpen className="h-4 w-4" aria-hidden="true" />
                        Full Case Study
                      </a>

                      {repoUrl ? (
                        <a
                          href={repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-100 hover:border-cyan-400/50"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          Open Repository
                        </a>
                      ) : (
                        <a
                          href={GITHUB_PROFILE_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-100 hover:border-cyan-400/50"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          Browse Chinmay&apos;s GitHub
                        </a>
                      )}

                      {demoUrl && (
                        <a
                          href={demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-violet-400/50 bg-violet-500/12 px-4 py-2 text-sm font-medium text-violet-200 hover:bg-violet-500/20"
                        >
                          Live Demo
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          const target = selectedProject;
                          setSelectedProject(null);
                          openEditor(target);
                        }}
                        className="ml-auto inline-flex min-h-[42px] items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-cyan-200"
                      >
                        <Edit3 className="h-4 w-4" aria-hidden="true" />
                        Edit Card
                      </button>
                    </div>
                  );
                })()}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Edit Project Modal */}
      <AnimatePresence>
        {editingProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-[#04060c]/85 p-4 backdrop-blur-md"
            onClick={() => setEditingProject(null)}
          >
            <motion.form
              role="dialog"
              aria-modal="true"
              aria-labelledby="edit-project-title"
              onSubmit={handleSaveEdit}
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0d1220] p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3
                    id="edit-project-title"
                    className="font-display text-xl font-bold text-white"
                  >
                    Edit Project Card
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Saved locally in your browser so you can customize links and details.
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close project editor"
                  onClick={() => setEditingProject(null)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {editNotice && (
                <p
                  role="alert"
                  className="mt-4 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200"
                >
                  {editNotice}
                </p>
              )}

              <div className="mt-5 space-y-4">
                <div>
                  <label htmlFor="edit-title" className="block text-xs font-medium text-slate-300">
                    Project Title
                  </label>
                  <input
                    id="edit-title"
                    type="text"
                    value={editDraft.title}
                    onChange={(e) => setEditDraft((d) => ({ ...d, title: e.target.value }))}
                    className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#070910] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="edit-status" className="block text-xs font-medium text-slate-300">
                    Status Label
                  </label>
                  <input
                    id="edit-status"
                    type="text"
                    value={editDraft.statusLabel}
                    onChange={(e) => setEditDraft((d) => ({ ...d, statusLabel: e.target.value }))}
                    className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#070910] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="edit-desc" className="block text-xs font-medium text-slate-300">
                    Description
                  </label>
                  <textarea
                    id="edit-desc"
                    rows={3}
                    value={editDraft.description}
                    onChange={(e) => setEditDraft((d) => ({ ...d, description: e.target.value }))}
                    className="mt-1.5 w-full resize-none rounded-xl border border-slate-700 bg-[#070910] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="edit-tech" className="block text-xs font-medium text-slate-300">
                    Technologies (comma-separated)
                  </label>
                  <input
                    id="edit-tech"
                    type="text"
                    value={editDraft.techCsv}
                    onChange={(e) => setEditDraft((d) => ({ ...d, techCsv: e.target.value }))}
                    className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#070910] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="edit-repo" className="block text-xs font-medium text-slate-300">
                      GitHub Repo URL
                    </label>
                    <input
                      id="edit-repo"
                      type="url"
                      placeholder="https://github.com/..."
                      value={editDraft.repoUrl}
                      onChange={(e) => setEditDraft((d) => ({ ...d, repoUrl: e.target.value }))}
                      className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#070910] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="edit-demo" className="block text-xs font-medium text-slate-300">
                      Live Demo URL
                    </label>
                    <input
                      id="edit-demo"
                      type="url"
                      placeholder="https://..."
                      value={editDraft.demoUrl}
                      onChange={(e) => setEditDraft((d) => ({ ...d, demoUrl: e.target.value }))}
                      className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#070910] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
                {overrides[editingProject.id] ? (
                  <button
                    type="button"
                    onClick={() => handleResetProject(editingProject.id)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-400 hover:bg-slate-800 hover:text-slate-100"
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
                    onClick={() => setEditingProject(null)}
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
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
