import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Edit3,
  ExternalLink,
  Github,
  Link2,
  Printer,
  RotateCcw,
  Save,
} from 'lucide-react';
import {
  GITHUB_PROFILE_URL,
  HACKATHONS_EXPERIENCE,
  INITIAL_CONTACT_CONFIG,
  TECH_STACK,
} from '../data/portfolioData';
import type { ContactConfig, GitHubProfile, GitHubRepo, ProjectItem } from '../types/portfolio';
import { matchRepoToProject, sanitizeContactConfig, sanitizeExternalUrl } from '../utils/portfolio';
import { toHashHref, type RoutePath } from '../utils/router';

const RESUME_SUMMARY_KEY = 'ce_portfolio_resume_summary_v1';
const CONTACT_CONFIG_KEY = 'ce_portfolio_contact_config_v1';

const DEFAULT_SUMMARY =
  'Student and aspiring software developer exploring web development, artificial intelligence, automation, and creative digital storytelling. Enjoys building practical web apps, experimenting with modern backend tools, and collaborating in hackathons.';

interface ResumePageProps {
  projects: ProjectItem[];
  githubProfile: GitHubProfile | null;
  githubRepos: GitHubRepo[];
  onNavigate: (path: RoutePath) => void;
}

function loadSummary(): string {
  try {
    return localStorage.getItem(RESUME_SUMMARY_KEY) || DEFAULT_SUMMARY;
  } catch {
    return DEFAULT_SUMMARY;
  }
}

function loadContact(): ContactConfig {
  try {
    const raw = localStorage.getItem(CONTACT_CONFIG_KEY);
    if (!raw) return INITIAL_CONTACT_CONFIG;
    return sanitizeContactConfig(JSON.parse(raw));
  } catch {
    return INITIAL_CONTACT_CONFIG;
  }
}

export function ResumePage({
  projects,
  githubProfile,
  githubRepos,
  onNavigate,
}: ResumePageProps) {
  const [summary, setSummary] = useState<string>(() => loadSummary());
  const [draftSummary, setDraftSummary] = useState(summary);
  const [editing, setEditing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [contact] = useState<ContactConfig>(() => loadContact());

  useEffect(() => {
    try {
      localStorage.setItem(RESUME_SUMMARY_KEY, summary);
    } catch {
      // Ignore
    }
  }, [summary]);

  const handleCopyShareLink = async () => {
    const url = typeof window !== 'undefined' ? window.location.href : '/resume';
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSaveSummary = (e: React.FormEvent) => {
    e.preventDefault();
    setSummary(draftSummary.trim() || DEFAULT_SUMMARY);
    setEditing(false);
  };

  return (
    <section className="relative pt-28 pb-24 sm:pt-32 sm:pb-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* Toolbar — hidden when printing */}
        <div className="print-hidden mb-6 flex flex-wrap items-center justify-between gap-3">
          <a
            href={toHashHref('/')}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-slate-300 transition-colors hover:text-cyan-300"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </a>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setDraftSummary(summary);
                setEditing((v) => !v);
              }}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-700/80 bg-[#0d1220]/90 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
            >
              <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
              {editing ? 'Close Editor' : 'Edit Summary'}
            </button>

            <button
              type="button"
              onClick={() => void handleCopyShareLink()}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-700/80 bg-[#0d1220]/90 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                  Link Copied
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy Share Link
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-4 py-2 text-xs font-semibold text-[#06101b] transition-transform hover:brightness-105"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              Print / Save as PDF
            </button>
          </div>
        </div>

        {/* Inline Summary Editor — hidden on print */}
        {editing && (
          <form
            onSubmit={handleSaveSummary}
            className="print-hidden glass-panel mb-6 rounded-2xl border border-cyan-400/35 p-5"
          >
            <label htmlFor="resume-summary-input" className="block text-xs font-medium text-slate-300">
              Developer Profile Summary (saved locally)
            </label>
            <textarea
              id="resume-summary-input"
              rows={3}
              value={draftSummary}
              onChange={(e) => setDraftSummary(e.target.value)}
              className="mt-2 w-full resize-none rounded-xl border border-slate-700 bg-[#070910] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
            />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  setSummary(DEFAULT_SUMMARY);
                  setDraftSummary(DEFAULT_SUMMARY);
                }}
                className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset Default
              </button>
              <button
                type="submit"
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-cyan-400 px-3.5 py-1.5 text-xs font-semibold text-[#06101b] hover:brightness-105"
              >
                <Save className="h-3.5 w-3.5" aria-hidden="true" />
                Save Summary
              </button>
            </div>
          </form>
        )}

        {/* Printable Developer Profile Sheet */}
        <article className="resume-sheet glass-panel neon-border-frame rounded-3xl p-7 sm:p-10">
          <header className="flex flex-col gap-4 border-b border-slate-700/70 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Chinmay Epili
              </h1>
              <p className="resume-muted mt-1 text-sm font-medium text-cyan-300">
                Student · Developer · Technology Enthusiast · Creative Builder
              </p>
            </div>

            <div className="space-y-1 text-xs text-slate-300 sm:text-right">
              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-cyan-200 hover:underline"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                github.com/Chinmay-Epili
              </a>
              {contact.emailIsConfigured && (
                <p className="resume-muted font-mono text-slate-300">{contact.emailPlaceholder}</p>
              )}
              {contact.linkedinUrl && (
                <p>
                  <a
                    href={contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="resume-muted inline-flex items-center gap-1 font-mono text-slate-300 hover:underline"
                  >
                    LinkedIn <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </p>
              )}
              {githubProfile && (
                <p className="resume-muted font-mono text-[11px] text-slate-400">
                  {githubProfile.public_repos} public repositories on GitHub
                </p>
              )}
            </div>
          </header>

          {/* Summary */}
          <section className="mt-6">
            <h2 className="font-mono text-xs font-semibold tracking-[0.16em] text-cyan-300 uppercase">
              Profile Summary
            </h2>
            <p className="resume-muted mt-2 text-sm leading-relaxed text-slate-200">
              {summary}
            </p>
          </section>

          {/* Technologies */}
          <section className="mt-7 border-t border-slate-800/80 pt-6">
            <h2 className="font-mono text-xs font-semibold tracking-[0.16em] text-cyan-300 uppercase">
              Technologies I&apos;ve Explored
            </h2>
            <p className="resume-muted mt-2.5 text-sm leading-relaxed text-slate-200">
              {TECH_STACK.map((t) => t.name).join(' · ')}
            </p>
          </section>

          {/* Projects */}
          <section className="mt-7 border-t border-slate-800/80 pt-6">
            <h2 className="font-mono text-xs font-semibold tracking-[0.16em] text-cyan-300 uppercase">
              Featured Projects &amp; Concepts
            </h2>
            <div className="mt-4 space-y-4">
              {projects.map((project) => {
                const matchedRepo = matchRepoToProject(project, githubRepos);
                const repoUrl = sanitizeExternalUrl(project.repoUrl) || matchedRepo?.html_url || '';
                const demoUrl =
                  sanitizeExternalUrl(project.demoUrl) ||
                  (matchedRepo?.homepage ? sanitizeExternalUrl(matchedRepo.homepage) : '');

                return (
                  <div key={project.id} className="space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-base font-semibold text-white">
                        {project.title}
                      </h3>
                      <span className="resume-muted font-mono text-[11px] text-slate-400">
                        {project.statusLabel}
                      </span>
                    </div>
                    <p className="resume-muted text-sm leading-relaxed text-slate-300">
                      {project.description}
                    </p>
                    <p className="resume-muted font-mono text-[11px] text-slate-400">
                      {project.tech.join(' · ')}
                    </p>
                    {(repoUrl || demoUrl) && (
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5 font-mono text-[11px]">
                        {repoUrl && (
                          <a
                            href={repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="resume-muted inline-flex items-center gap-1 text-cyan-300/90 hover:underline"
                          >
                            {repoUrl.replace(/^https?:\/\//, '')}
                          </a>
                        )}
                        {demoUrl && (
                          <a
                            href={demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="resume-muted inline-flex items-center gap-1 text-violet-300/90 hover:underline"
                          >
                            Demo: {demoUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Hackathons & Experience */}
          <section className="mt-7 border-t border-slate-800/80 pt-6">
            <h2 className="font-mono text-xs font-semibold tracking-[0.16em] text-cyan-300 uppercase">
              Hackathons &amp; Experiences
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {HACKATHONS_EXPERIENCE.map((item) => (
                <div key={item.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-sm font-semibold text-white">
                      {item.title}
                    </h3>
                    <span className="resume-muted font-mono text-[10px] text-slate-400">
                      {item.kind}
                      {item.period !== item.kind ? ` · ${item.period}` : ''}
                    </span>
                  </div>
                  <p className="resume-muted mt-1 text-xs leading-relaxed text-slate-300">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </article>
      </div>
    </section>
  );
}
