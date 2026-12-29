import { useCallback, useEffect, useState } from 'react';
import { GITHUB_USERNAME } from '../data/portfolioData';
import type { GitHubEvent, GitHubProfile, GitHubRepo } from '../types/portfolio';

export interface GitHubState {
  profile: GitHubProfile | null;
  repos: GitHubRepo[];
  events: GitHubEvent[];
  loading: boolean;
  error: string | null;
  rateLimited: boolean;
  lastUpdated: Date | null;
  retry: () => void;
}

const CACHE_KEY = `ce_github_cache_v1_${GITHUB_USERNAME}`;
const CACHE_TTL_MS = 10 * 60 * 1000;

interface CachedPayload {
  timestamp: number;
  profile: GitHubProfile | null;
  repos: GitHubRepo[];
  events: GitHubEvent[];
}

function readCache(): CachedPayload | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedPayload;
    if (!parsed || typeof parsed.timestamp !== 'number') return null;
    if (Date.now() - parsed.timestamp > CACHE_TTL_MS) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(payload: CachedPayload): void {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors
  }
}

export function useGitHub(): GitHubState {
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [events, setEvents] = useState<GitHubEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [rateLimited, setRateLimited] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [attempt, setAttempt] = useState(0);

  const retry = useCallback(() => {
    try {
      sessionStorage.removeItem(CACHE_KEY);
    } catch {
      // Ignore
    }
    setAttempt((n) => n + 1);
  }, []);

  useEffect(() => {
    const cached = attempt === 0 ? readCache() : null;
    if (cached) {
      setProfile(cached.profile);
      setRepos(cached.repos);
      setEvents(cached.events);
      setLastUpdated(new Date(cached.timestamp));
      setLoading(false);
      setError(null);
      setRateLimited(false);
      return;
    }

    const controller = new AbortController();
    let active = true;

    async function load() {
      setLoading(true);
      setError(null);
      setRateLimited(false);

      const headers: HeadersInit = {
        Accept: 'application/vnd.github+json',
      };

      try {
        const [profileRes, reposRes, eventsRes] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
            headers,
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`,
            {
              headers,
              signal: controller.signal,
            },
          ),
          fetch(
            `https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=100`,
            {
              headers,
              signal: controller.signal,
            },
          ),
        ]);

        if (
          profileRes.status === 403 ||
          reposRes.status === 403 ||
          eventsRes.status === 403
        ) {
          const remaining =
            profileRes.headers.get('x-ratelimit-remaining') ??
            reposRes.headers.get('x-ratelimit-remaining');
          if (remaining === '0' || profileRes.status === 403) {
            if (!active) return;
            setRateLimited(true);
            setError(
              'GitHub public API rate limit reached for this network. You can view Chinmay-Epili directly on GitHub or try again shortly.',
            );
            setLoading(false);
            return;
          }
        }

        if (!profileRes.ok) {
          throw new Error(
            profileRes.status === 404
              ? `GitHub profile "${GITHUB_USERNAME}" could not be found.`
              : `GitHub API returned status ${profileRes.status}.`,
          );
        }

        const profileData = (await profileRes.json()) as GitHubProfile;
        const reposData = reposRes.ok
          ? ((await reposRes.json()) as GitHubRepo[])
          : [];
        const eventsData = eventsRes.ok
          ? ((await eventsRes.json()) as GitHubEvent[])
          : [];

        if (!active) return;
        const safeRepos = Array.isArray(reposData) ? reposData : [];
        const safeEvents = Array.isArray(eventsData) ? eventsData : [];
        const now = Date.now();

        setProfile(profileData);
        setRepos(safeRepos);
        setEvents(safeEvents);
        setLastUpdated(new Date(now));
        writeCache({
          timestamp: now,
          profile: profileData,
          repos: safeRepos,
          events: safeEvents,
        });
      } catch (err) {
        if (!active || (err instanceof DOMException && err.name === 'AbortError')) {
          return;
        }
        setError(
          err instanceof Error
            ? 'Live GitHub data is temporarily unavailable. Visit github.com/Chinmay-Epili for the latest public repositories.'
            : 'Unable to connect to GitHub right now.',
        );
      } finally {
        if (active) setLoading(false);
      }
    }

    load();

    return () => {
      active = false;
      controller.abort();
    };
  }, [attempt]);

  return {
    profile,
    repos,
    events,
    loading,
    error,
    rateLimited,
    lastUpdated,
    retry,
  };
}
