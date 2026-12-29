import { sanitizeExternalUrl } from './portfolio';

export interface ReelItem {
  id: string;
  title: string;
  url: string;
  note: string;
  platform: 'YouTube' | 'Instagram' | 'Other';
  isSample?: boolean;
}

export function extractYouTubeVideoId(rawUrl: string): string | null {
  const safe = sanitizeExternalUrl(rawUrl);
  if (!safe) return null;
  try {
    const parsed = new URL(safe);
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();

    if (host === 'youtu.be') {
      const id = parsed.pathname.split('/').filter(Boolean)[0];
      return id && /^[a-zA-Z0-9_-]{6,15}$/.test(id) ? id : null;
    }

    if (host === 'youtube.com' || host === 'm.youtube.com') {
      if (parsed.pathname === '/watch') {
        const v = parsed.searchParams.get('v');
        return v && /^[a-zA-Z0-9_-]{6,15}$/.test(v) ? v : null;
      }
      if (parsed.pathname.startsWith('/shorts/')) {
        const id = parsed.pathname.split('/')[2];
        return id && /^[a-zA-Z0-9_-]{6,15}$/.test(id) ? id : null;
      }
      if (parsed.pathname.startsWith('/embed/')) {
        const id = parsed.pathname.split('/')[2];
        return id && /^[a-zA-Z0-9_-]{6,15}$/.test(id) ? id : null;
      }
    }
    return null;
  } catch {
    return null;
  }
}

export function getYouTubeThumbnailUrl(videoId: string): string {
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

export function detectReelPlatform(rawUrl: string): ReelItem['platform'] {
  const safe = sanitizeExternalUrl(rawUrl);
  if (!safe) return 'Other';
  try {
    const host = new URL(safe).hostname.replace(/^www\./, '').toLowerCase();
    if (host.includes('youtube.com') || host === 'youtu.be') return 'YouTube';
    if (host.includes('instagram.com')) return 'Instagram';
    return 'Other';
  } catch {
    return 'Other';
  }
}

export function createReelItem(input: {
  title: string;
  url: string;
  note: string;
}): ReelItem {
  const safeUrl = sanitizeExternalUrl(input.url);
  return {
    id: `reel-${Date.now()}`,
    title: input.title.trim(),
    url: safeUrl,
    note: input.note.trim(),
    platform: detectReelPlatform(safeUrl),
    isSample: false,
  };
}
