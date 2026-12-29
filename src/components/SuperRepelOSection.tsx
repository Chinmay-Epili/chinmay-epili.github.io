import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Film, Play, Plus, Trash2, X } from 'lucide-react';
import { INITIAL_REELS } from '../data/caseStudies';
import {
  createReelItem,
  extractYouTubeVideoId,
  getYouTubeThumbnailUrl,
  type ReelItem,
} from '../utils/media';
import { sanitizeExternalUrl } from '../utils/portfolio';
import { SpotlightTiltCard } from './SpotlightTiltCard';

const REELS_STORAGE_KEY = 'ce_portfolio_reels_v1';

function loadReels(): ReelItem[] {
  try {
    const raw = localStorage.getItem(REELS_STORAGE_KEY);
    if (!raw) return INITIAL_REELS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_REELS;
  } catch {
    return INITIAL_REELS;
  }
}

export function SuperRepelOSection() {
  const [reels, setReels] = useState<ReelItem[]>(() => loadReels());
  const [brokenThumbIds, setBrokenThumbIds] = useState<Record<string, boolean>>({});
  const [modalOpen, setModalOpen] = useState(false);
  const [draft, setDraft] = useState({ title: '', url: '', note: '' });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(REELS_STORAGE_KEY, JSON.stringify(reels));
    } catch {
      // Ignore storage quota errors
    }
  }, [reels]);

  const handleAddReel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.title.trim()) {
      setError('Please enter a title for the reel or video.');
      return;
    }
    const safeUrl = sanitizeExternalUrl(draft.url);
    if (!safeUrl) {
      setError('Please paste a valid https:// or http:// video link.');
      return;
    }

    const newItem = createReelItem({
      title: draft.title,
      url: safeUrl,
      note: draft.note || 'Short-form creative highlight added locally.',
    });

    setReels((prev) => {
      const next = [newItem, ...prev];
      const emptyIdx = next.findIndex((r) => r.isSample && !r.url);
      if (emptyIdx > 0) {
        next.splice(emptyIdx, 1);
      }
      return next;
    });
    setDraft({ title: '', url: '', note: '' });
    setError(null);
    setModalOpen(false);
  };

  const handleRemove = (id: string) => {
    setReels((prev) => {
      const next = prev.filter((item) => item.id !== id);
      return next.length > 0 ? next : INITIAL_REELS;
    });
  };

  return (
    <section
      id="superrepelo-showcase"
      aria-labelledby="superrepelo-heading"
      className="relative py-12 pb-24 sm:py-16 sm:pb-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-[0.18em] text-violet-300 uppercase">
              SuperRepelO · Reel Showcase
            </p>
            <h2
              id="superrepelo-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Short-Form Stories &amp; Gaming Edits
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Paste real YouTube Shorts, videos, or Instagram Reel links to preview them
              here. No fabricated stats or fake videos—slots save directly in your browser.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setError(null);
              setModalOpen(true);
            }}
            className="inline-flex min-h-[42px] shrink-0 items-center gap-2 self-start rounded-xl border border-cyan-400/45 bg-cyan-400/12 px-4 py-2 text-sm font-semibold text-cyan-200 transition-colors hover:bg-cyan-400/20 sm:self-auto"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add Reel Link
          </button>
        </div>

        <div className="mt-9 grid gap-6 md:grid-cols-3">
          {reels.map((reel) => {
            const safeUrl = sanitizeExternalUrl(reel.url);
            const ytId = safeUrl ? extractYouTubeVideoId(safeUrl) : null;
            const showThumb = Boolean(ytId && !brokenThumbIds[reel.id]);

            return (
              <SpotlightTiltCard key={reel.id} className="rounded-2xl">
                <article className="glass-panel glass-panel-hover neon-border-frame flex h-full flex-col overflow-hidden rounded-2xl">
                  {/* Visual preview area */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-800/80 bg-gradient-to-br from-[#0e1629] via-[#121026] to-[#0a0f1c]">
                    {showThumb && ytId ? (
                      <>
                        <img
                          src={getYouTubeThumbnailUrl(ytId)}
                          alt={reel.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenThumbIds((prev) => ({ ...prev, [reel.id]: true }))
                          }
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#070910]/80 via-transparent to-transparent" />
                      </>
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center p-5 text-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-400/35 bg-violet-500/12 text-violet-200">
                          <Film className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <p className="mt-3 font-mono text-[11px] tracking-[0.14em] text-slate-400 uppercase">
                          {reel.isSample && !safeUrl ? 'Empty Slot · Ready' : reel.platform}
                        </p>
                      </div>
                    )}

                    {safeUrl && (
                      <a
                        href={safeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Watch ${reel.title}`}
                        className="absolute inset-0 flex items-center justify-center bg-[#070910]/15 transition-colors hover:bg-[#070910]/35"
                      >
                        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-cyan-300/70 bg-[#070910]/85 text-cyan-200 shadow-lg">
                          <Play className="ml-0.5 h-5 w-5" aria-hidden="true" />
                        </span>
                      </a>
                    )}
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-mono text-[11px] font-medium text-cyan-300/90">
                          {reel.platform}
                          {reel.isSample && !safeUrl ? ' · Placeholder' : ''}
                        </p>
                        <button
                          type="button"
                          aria-label={`Remove ${reel.title}`}
                          onClick={() => handleRemove(reel.id)}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-800 hover:text-rose-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <h3 className="mt-2 font-display text-lg font-semibold text-white">
                        {reel.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                        {reel.note}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-slate-800/80 pt-3.5">
                      {safeUrl ? (
                        <a
                          href={safeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
                        >
                          Open on {reel.platform}
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setError(null);
                            setModalOpen(true);
                          }}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 transition-colors hover:text-cyan-200"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          Paste a real link
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              </SpotlightTiltCard>
            );
          })}
        </div>
      </div>

      {/* Add Reel Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#04060c]/84 p-4 backdrop-blur-md"
          >
            <motion.form
              role="dialog"
              aria-modal="true"
              aria-labelledby="add-reel-title"
              onSubmit={handleAddReel}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-slate-700/80 bg-[#0d1220] p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 id="add-reel-title" className="font-display text-xl font-bold text-white">
                    Add Showcase Reel
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    YouTube links automatically pull their real thumbnail preview.
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close add reel modal"
                  onClick={() => setModalOpen(false)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-4 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200"
                >
                  {error}
                </p>
              )}

              <div className="mt-5 space-y-4">
                <div>
                  <label htmlFor="reel-title" className="block text-xs font-medium text-slate-300">
                    Title
                  </label>
                  <input
                    id="reel-title"
                    type="text"
                    placeholder="e.g., Clutch Montage Edit"
                    value={draft.title}
                    onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
                    className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#070910] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="reel-url" className="block text-xs font-medium text-slate-300">
                    Video URL
                  </label>
                  <input
                    id="reel-url"
                    type="url"
                    placeholder="https://youtube.com/shorts/..."
                    value={draft.url}
                    onChange={(e) => setDraft((d) => ({ ...d, url: e.target.value }))}
                    className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#070910] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="reel-note" className="block text-xs font-medium text-slate-300">
                    Short Note (optional)
                  </label>
                  <textarea
                    id="reel-note"
                    rows={2}
                    placeholder="What makes this edit or story interesting?"
                    value={draft.note}
                    onChange={(e) => setDraft((d) => ({ ...d, note: e.target.value }))}
                    className="mt-1.5 w-full resize-none rounded-xl border border-slate-700 bg-[#070910] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end gap-2.5 border-t border-slate-800 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="min-h-[40px] rounded-xl border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[40px] rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-4 py-2 text-sm font-semibold text-[#06101b] hover:brightness-105"
                >
                  Add Link
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
