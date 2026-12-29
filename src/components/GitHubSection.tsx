import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  GitFork,
  Github,
  RefreshCw,
  Star,
} from 'lucide-react';
import { GITHUB_PROFILE_URL, GITHUB_USERNAME } from '../data/portfolioData';
import type { GitHubState } from '../hooks/useGitHub';
import {
  buildPublicActivityGrid,
  computeLanguageStats,
  formatGitHubEventSummary,
  formatRelativeDate,
} from '../utils/portfolio';

const LANG_COLORS: Record<string, string> = {
  JavaScript: 'bg-amber-300',
  TypeScript: 'bg-sky-400',
  Python: 'bg-indigo-400',
  HTML: 'bg-orange-400',
  CSS: 'bg-cyan-400',
  Java: 'bg-rose-400',
  C: 'bg-slate-300',
  'C++': 'bg-violet-400',
};

interface GitHubSectionProps {
  github: GitHubState;
}

export function GitHubSection({ github }: GitHubSectionProps) {
  const { profile, repos, events, loading, error, retry } = github;

  const languageStats = useMemo(() => computeLanguageStats(repos), [repos]);
  const activityGrid = useMemo(() => buildPublicActivityGrid(events), [events]);
  const totalPublicEventsInWindow = useMemo(
    () => activityGrid.reduce((acc, cell) => acc + cell.count, 0),
    [activityGrid],
  );
  const visibleRepos = useMemo(() => repos.slice(0, 6), [repos]);
  const visibleEvents = useMemo(() => events.slice(0, 5), [events]);

  return (
    <section
      id="github"
      aria-labelledby="github-heading"
      className="relative py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.18em] text-cyan-300 uppercase">
              06. Live GitHub
            </p>
            <h2
              id="github-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Open-Source Profile &amp; Repositories
            </h2>
            <p className="mt-2 max-w-xl text-base text-slate-400">
              Fetched directly from the official GitHub API for{' '}
              <span className="font-mono text-sm text-cyan-300">@{GITHUB_USERNAME}</span>.
              Zero fabricated numbers.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {error && (
              <button
                type="button"
                onClick={retry}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-cyan-400/50 hover:text-cyan-200"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                Retry
              </button>
            )}
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400/90 to-sky-400/90 px-4 py-2 text-sm font-semibold text-[#06101b] transition-transform hover:brightness-105 whitespace-nowrap shrink-0"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub Profile
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="mt-10 grid gap-5 lg:grid-cols-12" aria-busy="true" aria-label="Loading GitHub data">
            <div className="glass-panel h-60 animate-pulse rounded-2xl lg:col-span-4" />
            <div className="glass-panel h-60 animate-pulse rounded-2xl lg:col-span-8" />
          </div>
        )}

        {/* Error / Rate Limit State */}
        {!loading && error && (
          <div className="mt-10 glass-panel rounded-2xl border border-amber-400/30 p-7">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3.5">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    Live GitHub Data Unavailable Right Now
                  </h3>
                  <p className="mt-1 text-sm text-slate-300">{error}</p>
                </div>
              </div>
              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200 hover:bg-cyan-400/20 whitespace-nowrap"
              >
                Open GitHub
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}

        {/* Loaded Real Data */}
        {!loading && !error && profile && (
          <div className="mt-10 space-y-6">
            <div className="grid gap-6 lg:grid-cols-12">
              {/* Real Profile Card */}
              <motion.article
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                className="glass-panel neon-border-frame flex flex-col justify-between rounded-2xl p-6 lg:col-span-4"
              >
                <div>
                  <div className="flex items-center gap-4">
                    <img
                      src={profile.avatar_url}
                      alt={`${profile.name ?? profile.login} GitHub avatar`}
                      referrerPolicy="no-referrer"
                      className="h-14 w-14 rounded-2xl border border-slate-700/80 object-cover"
                    />
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-lg font-bold text-white">
                        {profile.name || profile.login}
                      </h3>
                      <p className="truncate font-mono text-xs text-cyan-300">
                        @{profile.login}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {profile.bio ||
                      'Building web experiences, experimenting with AI, and exploring new developer tools.'}
                  </p>
                </div>

                <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-800/80 pt-5 text-center">
                  <div>
                    <dt className="text-[11px] text-slate-400">Public Repos</dt>
                    <dd className="mt-1 font-mono text-lg font-semibold text-white tabular-nums">
                      {profile.public_repos}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-slate-400">Followers</dt>
                    <dd className="mt-1 font-mono text-lg font-semibold text-white tabular-nums">
                      {profile.followers}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-slate-400">Following</dt>
                    <dd className="mt-1 font-mono text-lg font-semibold text-white tabular-nums">
                      {profile.following}
                    </dd>
                  </div>
                </dl>
              </motion.article>

              {/* Public Activity Grid + Languages */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: 0.06 }}
                className="glass-panel min-w-0 rounded-2xl p-6 lg:col-span-8"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-white">
                    Public API Activity (Last 12 Weeks)
                  </h3>
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    {totalPublicEventsInWindow} public{' '}
                    {totalPublicEventsInWindow === 1 ? 'event' : 'events'} returned
                  </span>
                </div>

                <p className="mt-1 text-xs text-slate-400">
                  Reflects public GitHub events exposed by the unauthenticated API (not full
                  private/contribution history).
                </p>

                {/* 12x7 grid */}
                <div className="mt-5 overflow-x-auto pb-1">
                  <div
                    role="img"
                    aria-label={`Grid showing ${totalPublicEventsInWindow} public GitHub events over the last 84 days`}
                    className="grid min-w-[340px] grid-flow-col grid-rows-7 gap-1.5"
                  >
                    {activityGrid.map((cell) => {
                      const tone =
                        cell.level === 3
                          ? 'bg-cyan-300'
                          : cell.level === 2
                          ? 'bg-cyan-400/70'
                          : cell.level === 1
                          ? 'bg-cyan-500/35'
                          : 'bg-slate-800/85';
                      return (
                        <span
                          key={cell.dateKey}
                          title={cell.label}
                          className={`h-3.5 w-3.5 rounded-[3px] ${tone}`}
                        />
                      );
                    })}
                  </div>
                </div>

                {/* Language distribution bar */}
                {languageStats.length > 0 && (
                  <div className="mt-6 border-t border-slate-800/80 pt-5">
                    <p className="text-xs font-medium text-slate-400">
                      Primary Languages Across Public Repositories
                    </p>
                    <div className="mt-3 flex h-2 w-full overflow-hidden rounded-full bg-slate-800">
                      {languageStats.map((stat) => (
                        <span
                          key={stat.language}
                          style={{ width: `${Math.max(stat.percentage, 4)}%` }}
                          title={`${stat.language}: ${stat.percentage}%`}
                          className={LANG_COLORS[stat.language] ?? 'bg-violet-400'}
                        />
                      ))}
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-300">
                      {languageStats.map((stat) => (
                        <span key={stat.language} className="inline-flex items-center gap-1.5">
                          <span
                            aria-hidden="true"
                            className={`h-2 w-2 rounded-full ${
                              LANG_COLORS[stat.language] ?? 'bg-violet-400'
                            }`}
                          />
                          <span>{stat.language}</span>
                          <span className="font-mono text-slate-400 tabular-nums">
                            {stat.percentage}%
                          </span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </div>

            {/* Public Repositories */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-white">
                  Recent Public Repositories
                </h3>
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  {repos.length} discovered
                </span>
              </div>

              {visibleRepos.length === 0 ? (
                <div className="mt-4 glass-panel rounded-2xl p-6 text-sm text-slate-300">
                  No public repositories are currently listed on{' '}
                  <a
                    href={GITHUB_PROFILE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-300 underline decoration-cyan-400/40 underline-offset-4 hover:text-cyan-200"
                  >
                    github.com/{GITHUB_USERNAME}
                  </a>
                  .
                </div>
              ) : (
                <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {visibleRepos.map((repo) => (
                    <a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-5"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="truncate font-display text-base font-semibold text-white transition-colors group-hover:text-cyan-200">
                            {repo.name}
                          </h4>
                          <ArrowUpRight
                            className="h-4 w-4 shrink-0 text-slate-500 transition-colors group-hover:text-cyan-300"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-400">
                          {repo.description || 'Public repository on GitHub.'}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3 text-xs text-slate-400">
                        <span className="font-medium text-slate-300">
                          {repo.language || 'Code'}
                        </span>
                        <div className="flex items-center gap-3 font-mono tabular-nums">
                          <span className="inline-flex items-center gap-1">
                            <Star className="h-3.5 w-3.5" aria-hidden="true" />
                            {repo.stargazers_count}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
                            {repo.forks_count}
                          </span>
                          <span>{formatRelativeDate(repo.updated_at)}</span>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Recent Public Activity List */}
            {visibleEvents.length > 0 && (
              <div className="glass-panel rounded-2xl p-6">
                <h3 className="font-display text-base font-semibold text-white">
                  Recent Public Activity
                </h3>
                <ul className="mt-4 divide-y divide-slate-800/80">
                  {visibleEvents.map((event) => (
                    <li
                      key={event.id}
                      className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm"
                    >
                      <span className="text-slate-200">
                        {formatGitHubEventSummary(event)}
                        <span aria-hidden="true" className="mx-2 text-slate-600">
                          ·
                        </span>
                        <span className="font-mono text-xs text-cyan-300/90">
                          {event.repo.name}
                        </span>
                      </span>
                      <span className="font-mono text-xs text-slate-400 tabular-nums">
                        {formatRelativeDate(event.created_at)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
