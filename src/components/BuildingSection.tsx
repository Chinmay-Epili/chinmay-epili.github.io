import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Hammer, Plus, Trash2, X } from 'lucide-react';
import { INITIAL_BUILDING } from '../data/portfolioData';
import type { BuildingItem } from '../types/portfolio';
import { createBuildingItem } from '../utils/portfolio';

const STORAGE_KEY = 'ce_portfolio_building_v1';

function loadItems(): BuildingItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_BUILDING;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_BUILDING;
  } catch {
    return INITIAL_BUILDING;
  }
}

export function BuildingSection() {
  const [items, setItems] = useState<BuildingItem[]>(() => loadItems());
  const [adding, setAdding] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [draft, setDraft] = useState({
    title: '',
    status: 'Exploring',
    summary: '',
    focusCsv: '',
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore
    }
  }, [items]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (draft.title.trim().length < 2) {
      setFormError('Please enter a project or idea title.');
      return;
    }
    if (draft.summary.trim().length < 8) {
      setFormError('Please include a short description.');
      return;
    }
    setItems((prev) => [createBuildingItem(draft), ...prev]);
    setDraft({ title: '', status: 'Exploring', summary: '', focusCsv: '' });
    setFormError(null);
    setAdding(false);
  };

  const handleDelete = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <section
      id="building"
      aria-labelledby="building-heading"
      className="relative py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.18em] text-cyan-300 uppercase">
              07. Currently Building
            </p>
            <h2
              id="building-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              What I&apos;m Building
            </h2>
            <p className="mt-2 max-w-xl text-base text-slate-400">
              Ongoing experiments and ideas. Items below start as editable sample
              entries—add or remove cards anytime to reflect live work.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setAdding(true)}
            className="inline-flex min-h-[42px] shrink-0 items-center gap-2 self-start rounded-xl border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200 transition-colors hover:bg-cyan-400/20 whitespace-nowrap sm:self-auto"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add Idea
          </button>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {items.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group glass-panel glass-panel-hover neon-border-frame flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-medium text-violet-300">
                    <Hammer className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{item.status}</span>
                  </div>
                  <button
                    type="button"
                    aria-label={`Remove ${item.title}`}
                    onClick={() => handleDelete(item.id)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-800 hover:text-rose-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300/90">
                  {item.summary}
                </p>
              </div>

              {item.focus.length > 0 && (
                <p className="mt-5 border-t border-slate-800/80 pt-4 font-mono text-[11px] text-slate-400">
                  {item.focus.join(' · ')}
                </p>
              )}
            </motion.article>
          ))}
        </div>
      </div>

      {/* Add Card Modal */}
      <AnimatePresence>
        {adding && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-[#04060c]/85 p-4 backdrop-blur-md"
            onClick={() => setAdding(false)}
          >
            <motion.form
              role="dialog"
              aria-modal="true"
              aria-labelledby="add-building-title"
              onSubmit={handleAdd}
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-slate-700/80 bg-[#0d1220] p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-3">
                <h3
                  id="add-building-title"
                  className="font-display text-xl font-bold text-white"
                >
                  Add Ongoing Build or Idea
                </h3>
                <button
                  type="button"
                  aria-label="Close modal"
                  onClick={() => setAdding(false)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {formError && (
                <p
                  role="alert"
                  className="mt-4 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-200"
                >
                  {formError}
                </p>
              )}

              <div className="mt-5 space-y-4">
                <div>
                  <label htmlFor="build-title" className="block text-xs font-medium text-slate-300">
                    Title
                  </label>
                  <input
                    id="build-title"
                    type="text"
                    value={draft.title}
                    onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
                    placeholder="e.g., Study Helper Web App"
                    className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#070910] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="build-status" className="block text-xs font-medium text-slate-300">
                    Stage
                  </label>
                  <input
                    id="build-status"
                    type="text"
                    value={draft.status}
                    onChange={(e) => setDraft((d) => ({ ...d, status: e.target.value }))}
                    placeholder="Exploring, Prototyping, Building..."
                    className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#070910] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="build-summary" className="block text-xs font-medium text-slate-300">
                    Short Summary
                  </label>
                  <textarea
                    id="build-summary"
                    rows={3}
                    value={draft.summary}
                    onChange={(e) => setDraft((d) => ({ ...d, summary: e.target.value }))}
                    placeholder="What are you experimenting with?"
                    className="mt-1.5 w-full resize-none rounded-xl border border-slate-700 bg-[#070910] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="build-focus" className="block text-xs font-medium text-slate-300">
                    Focus Areas (comma-separated)
                  </label>
                  <input
                    id="build-focus"
                    type="text"
                    value={draft.focusCsv}
                    onChange={(e) => setDraft((d) => ({ ...d, focusCsv: e.target.value }))}
                    placeholder="React, AI, Design"
                    className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#070910] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setAdding(false)}
                  className="min-h-[40px] rounded-xl border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[40px] rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-4 py-2 text-sm font-semibold text-[#06101b] hover:brightness-105"
                >
                  Add Card
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
