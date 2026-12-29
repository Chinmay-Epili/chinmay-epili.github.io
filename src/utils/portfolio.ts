import type {
  BuildingItem,
  ContactConfig,
  GitHubEvent,
  GitHubRepo,
  ProjectCategory,
  ProjectItem,
} from '../types/portfolio';

export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export interface LanguageStat {
  language: string;
  count: number;
  percentage: number;
}

export interface DailyActivityCell {
  dateKey: string;
  label: string;
  count: number;
  level: 0 | 1 | 2 | 3;
}

/**
 * Only allow safe external URL schemes (http, https, mailto).
 * Returns empty string if input is empty, invalid, or uses a dangerous scheme.
 */
export function sanitizeExternalUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (
      parsed.protocol === 'https:' ||
      parsed.protocol === 'http:' ||
      parsed.protocol === 'mailto:'
    ) {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory,
  query = '',
): ProjectItem[] {
  const normalizedQuery = query.trim().toLowerCase();
  return projects.filter((project) => {
    const matchesCategory = category === 'All' || project.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    const haystack = [
      project.title,
      project.tagline,
      project.description,
      project.category,
      ...project.tech,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}

export function mergeProjectOverrides(
  baseProjects: ProjectItem[],
  overrides: Record<string, Partial<ProjectItem>> | null | undefined,
): ProjectItem[] {
  if (!overrides || typeof overrides !== 'object') return baseProjects;
  return baseProjects.map((project) => {
    const patch = overrides[project.id];
    if (!patch || typeof patch !== 'object') return project;
    return {
      ...project,
      title: typeof patch.title === 'string' && patch.title.trim() ? patch.title.trim() : project.title,
      tagline:
        typeof patch.tagline === 'string' && patch.tagline.trim()
          ? patch.tagline.trim()
          : project.tagline,
      description:
        typeof patch.description === 'string' && patch.description.trim()
          ? patch.description.trim()
          : project.description,
      repoUrl:
        typeof patch.repoUrl === 'string'
          ? sanitizeExternalUrl(patch.repoUrl)
          : project.repoUrl,
      demoUrl:
        typeof patch.demoUrl === 'string'
          ? sanitizeExternalUrl(patch.demoUrl)
          : project.demoUrl,
      tech: Array.isArray(patch.tech)
        ? patch.tech.map((t) => String(t).trim()).filter(Boolean).slice(0, 8)
        : project.tech,
      statusLabel:
        typeof patch.statusLabel === 'string' && patch.statusLabel.trim()
          ? patch.statusLabel.trim()
          : project.statusLabel,
    };
  });
}

/**
 * Matches curated portfolio projects to actual public GitHub repositories
 * discovered from the official GitHub API. Never fabricates URLs.
 */
export function matchRepoToProject(
  project: ProjectItem,
  repos: GitHubRepo[],
): GitHubRepo | undefined {
  if (!repos.length) return undefined;
  const keywords = project.matchKeywords
    .map((k) => k.toLowerCase().replace(/[^a-z0-9]/g, ''))
    .filter((k) => k.length >= 4);

  // First prefer exact/substring match on repo name
  const nameMatch = repos.find((repo) => {
    const repoName = repo.name.toLowerCase().replace(/[^a-z0-9]/g, '');
    return keywords.some((kw) => repoName.includes(kw));
  });
  if (nameMatch) return nameMatch;

  // Fallback to matching real repository description (e.g. CampusDesk -> "SchoolFix — ...")
  return repos.find((repo) => {
    if (!repo.description) return false;
    const descNormalized = repo.description.toLowerCase().replace(/[^a-z0-9]/g, '');
    return keywords.some((kw) => kw.length >= 6 && descNormalized.includes(kw));
  });
}

export function validateContactForm(input: ContactFormInput): {
  valid: boolean;
  errors: ContactFormErrors;
} {
  const errors: ContactFormErrors = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const subject = input.subject.trim();
  const message = input.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (subject.length < 3) {
    errors.subject = 'Please add a short subject (at least 3 characters).';
  }
  if (message.length < 12) {
    errors.message = 'Please write a message of at least 12 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function computeLanguageStats(repos: GitHubRepo[]): LanguageStat[] {
  const counts = new Map<string, number>();
  let total = 0;

  for (const repo of repos) {
    if (!repo.language) continue;
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
    total += 1;
  }

  if (total === 0) return [];

  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([language, count]) => ({
      language,
      count,
      percentage: Math.round((count / total) * 100),
    }));
}

/**
 * Builds an honest 12-week (84-day) public activity grid strictly from real
 * GitHub public events returned by the API. Zero fabricated contributions.
 */
export function buildPublicActivityGrid(
  events: GitHubEvent[],
  referenceDate: Date = new Date(),
  days = 84,
): DailyActivityCell[] {
  const countsByDate = new Map<string, number>();

  for (const event of events) {
    const parsed = new Date(event.created_at);
    if (Number.isNaN(parsed.getTime())) continue;
    const key = parsed.toISOString().slice(0, 10);
    countsByDate.set(key, (countsByDate.get(key) ?? 0) + 1);
  }

  const cells: DailyActivityCell[] = [];
  const end = new Date(
    Date.UTC(
      referenceDate.getUTCFullYear(),
      referenceDate.getUTCMonth(),
      referenceDate.getUTCDate(),
    ),
  );

  for (let offset = days - 1; offset >= 0; offset -= 1) {
    const current = new Date(end);
    current.setUTCDate(end.getUTCDate() - offset);
    const dateKey = current.toISOString().slice(0, 10);
    const count = countsByDate.get(dateKey) ?? 0;
    let level: 0 | 1 | 2 | 3 = 0;
    if (count >= 4) level = 3;
    else if (count >= 2) level = 2;
    else if (count >= 1) level = 1;

    cells.push({
      dateKey,
      label: `${dateKey}: ${count} public ${count === 1 ? 'event' : 'events'}`,
      count,
      level,
    });
  }

  return cells;
}

export function formatGitHubEventSummary(event: GitHubEvent): string {
  switch (event.type) {
    case 'PushEvent': {
      const commitCount = event.payload?.commits?.length ?? 0;
      if (commitCount > 0) {
        return `Pushed ${commitCount} ${commitCount === 1 ? 'commit' : 'commits'}`;
      }
      return 'Pushed updates';
    }
    case 'CreateEvent':
      return `Created ${event.payload?.ref_type ?? 'resource'}`;
    case 'WatchEvent':
      return 'Starred repository';
    case 'ForkEvent':
      return 'Forked repository';
    case 'IssuesEvent':
      return `${capitalize(event.payload?.action ?? 'Updated')} an issue`;
    case 'PullRequestEvent':
      return `${capitalize(event.payload?.action ?? 'Updated')} a pull request`;
    case 'PublicEvent':
      return 'Made repository public';
    default:
      return event.type.replace(/Event$/, '') || 'Public activity';
  }
}

function capitalize(value: string): string {
  if (!value) return '';
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function formatRelativeDate(isoDate: string, now: Date = new Date()): string {
  const target = new Date(isoDate);
  if (Number.isNaN(target.getTime())) return 'Recently';
  const diffMs = now.getTime() - target.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays <= 0) return 'Today';
  if (diffDays === 1) return '1 day ago';
  if (diffDays < 30) return `${diffDays} days ago`;
  const diffMonths = Math.floor(diffDays / 30);
  if (diffMonths === 1) return '1 month ago';
  if (diffMonths < 12) return `${diffMonths} months ago`;
  const diffYears = Math.floor(diffMonths / 12);
  return diffYears === 1 ? '1 year ago' : `${diffYears} years ago`;
}

export function sanitizeContactConfig(raw: Partial<ContactConfig>): ContactConfig {
  return {
    emailPlaceholder:
      typeof raw.emailPlaceholder === 'string' && raw.emailPlaceholder.trim()
        ? raw.emailPlaceholder.trim()
        : 'you@example.com',
    emailIsConfigured: Boolean(raw.emailIsConfigured),
    linkedinUrl: sanitizeExternalUrl(raw.linkedinUrl ?? ''),
    twitterUrl: sanitizeExternalUrl(raw.twitterUrl ?? ''),
    youtubeUrl: sanitizeExternalUrl(raw.youtubeUrl ?? ''),
    instagramUrl: sanitizeExternalUrl(raw.instagramUrl ?? ''),
  };
}

export function createBuildingItem(input: {
  title: string;
  status: string;
  summary: string;
  focusCsv: string;
}): BuildingItem {
  return {
    id: `build-${Date.now()}`,
    title: input.title.trim(),
    status: input.status.trim() || 'In Progress',
    summary: input.summary.trim(),
    focus: input.focusCsv
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 4),
    isSample: false,
  };
}
