import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Compass,
  Copy,
  FileText,
  FolderGit2,
  Github,
  Link2,
  Search,
  X,
} from 'lucide-react';
import { GITHUB_PROFILE_URL } from '../data/portfolioData';
import type { ProjectItem } from '../types/portfolio';
import { APP_ROUTES, type RoutePath } from '../utils/router';

interface CommandPaletteProps {
  isOpen: boolean;
  currentRoute: RoutePath;
  projects: ProjectItem[];
  onClose: () => void;
  onNavigate: (path: RoutePath) => void;
}

interface CommandItem {
  id: string;
  group: 'Pages' | 'Case Studies' | 'Quick Actions';
  label: string;
  subtitle: string;
  keywords: string;
  icon: typeof Compass;
  run: () => void | Promise<void>;
}

export function CommandPalette({
  isOpen,
  currentRoute,
  projects,
  onClose,
  onNavigate,
}: CommandPaletteProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const copyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setToast(`${label} copied to clipboard`);
    } catch {
      setToast(`Ready: ${text}`);
    }
    window.setTimeout(() => setToast(null), 2000);
  };

  const items = useMemo<CommandItem[]>(() => {
    const pageItems: CommandItem[] = APP_ROUTES.map((route) => ({
      id: `page-${route.path}`,
      group: 'Pages',
      label: route.label,
      subtitle:
        route.path === currentRoute ? 'Current page' : route.path,
      keywords: `${route.label} ${route.path} ${route.title}`.toLowerCase(),
      icon: route.path === '/resume' ? FileText : Compass,
      run: () => {
        onNavigate(route.path);
        onClose();
      },
    }));

    const projectItems: CommandItem[] = projects.map((project) => ({
      id: `project-${project.id}`,
      group: 'Case Studies',
      label: project.title,
      subtitle: project.tagline,
      keywords: `${project.title} ${project.category} ${project.tagline} ${project.tech.join(' ')}`.toLowerCase(),
      icon: FolderGit2,
      run: () => {
        onNavigate(`/projects/${project.id}`);
        onClose();
      },
    }));

    const actionItems: CommandItem[] = [
      {
        id: 'action-copy-page',
        group: 'Quick Actions',
        label: 'Copy current page link',
        subtitle: typeof window !== 'undefined' ? window.location.href : currentRoute,
        keywords: 'copy url share link current page',
        icon: Link2,
        run: () => {
          const url = typeof window !== 'undefined' ? window.location.href : currentRoute;
          void copyText(url, 'Page link');
        },
      },
      {
        id: 'action-copy-github',
        group: 'Quick Actions',
        label: 'Copy GitHub profile URL',
        subtitle: GITHUB_PROFILE_URL,
        keywords: 'copy github profile link url chinmay',
        icon: Copy,
        run: () => {
          void copyText(GITHUB_PROFILE_URL, 'GitHub URL');
        },
      },
      {
        id: 'action-open-github',
        group: 'Quick Actions',
        label: 'Open GitHub profile',
        subtitle: 'github.com/Chinmay-Epili',
        keywords: 'github repositories profile external open',
        icon: Github,
        run: () => {
          window.open(GITHUB_PROFILE_URL, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'action-open-resume',
        group: 'Quick Actions',
        label: 'Open Printable Profile Sheet',
        subtitle: 'Print or save developer summary as PDF',
        keywords: 'resume pdf print profile sheet cv download',
        icon: FileText,
        run: () => {
          onNavigate('/resume');
          onClose();
        },
      },
    ];

    return [...pageItems, ...projectItems, ...actionItems];
  }, [currentRoute, onClose, onNavigate, projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      setToast(null);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        void filtered[activeIndex].run();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, filtered, isOpen, onClose]);

  const grouped = useMemo(() => {
    const order: CommandItem['group'][] = ['Pages', 'Case Studies', 'Quick Actions'];
    return order
      .map((group) => ({
        group,
        entries: filtered.filter((item) => item.group === group),
      }))
      .filter((section) => section.entries.length > 0);
  }, [filtered]);

  let runningIndex = -1;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="print-hidden fixed inset-0 z-[90] flex items-start justify-center bg-[#04060c]/82 px-4 pt-[12vh] backdrop-blur-md"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick command palette"
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0b101d]/96 shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
          >
            {/* Search input header */}
            <div className="flex items-center gap-3 border-b border-slate-800/90 px-4 py-3.5">
              <Search className="h-4.5 w-4.5 shrink-0 text-cyan-300" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a page, case study, or quick action..."
                aria-label="Search pages, projects, and actions"
                className="w-full bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none sm:text-base"
              />
              <button
                type="button"
                aria-label="Close command palette"
                onClick={onClose}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-700/70 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Inline copy confirmation */}
            {toast && (
              <div
                role="status"
                className="flex items-center gap-2 border-b border-cyan-400/25 bg-cyan-400/10 px-4 py-2 text-xs font-medium text-cyan-200"
              >
                <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{toast}</span>
              </div>
            )}

            {/* Result list */}
            <div className="max-h-[58vh] overflow-y-auto p-2.5">
              {grouped.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-400">
                  No matches found for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                grouped.map((section) => (
                  <div key={section.group} className="mb-3 last:mb-0">
                    <p className="px-3 py-1.5 font-mono text-[10px] font-medium tracking-[0.16em] text-slate-400 uppercase">
                      {section.group}
                    </p>
                    <ul className="space-y-0.5">
                      {section.entries.map((entry) => {
                        runningIndex += 1;
                        const itemIndex = runningIndex;
                        const isActive = itemIndex === activeIndex;
                        const Icon = entry.icon;
                        return (
                          <li key={entry.id}>
                            <button
                              type="button"
                              onMouseEnter={() => setActiveIndex(itemIndex)}
                              onClick={() => void entry.run()}
                              className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                                isActive
                                  ? 'bg-cyan-400/14 text-white'
                                  : 'text-slate-200 hover:bg-slate-800/70'
                              }`}
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <span
                                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                                    isActive
                                      ? 'border-cyan-400/45 bg-cyan-400/12 text-cyan-200'
                                      : 'border-slate-700/70 bg-slate-900/80 text-slate-400'
                                  }`}
                                >
                                  <Icon className="h-4 w-4" aria-hidden="true" />
                                </span>
                                <div className="min-w-0">
                                  <p className="truncate text-sm font-medium">{entry.label}</p>
                                  <p className="truncate text-xs text-slate-400">
                                    {entry.subtitle}
                                  </p>
                                </div>
                              </div>
                              <ArrowRight
                                className={`h-3.5 w-3.5 shrink-0 transition-opacity ${
                                  isActive ? 'text-cyan-300 opacity-100' : 'opacity-0'
                                }`}
                                aria-hidden="true"
                              />
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))
              )}
            </div>

            {/* Subtle footer hints */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 bg-[#070b14]/80 px-4 py-2.5 text-[11px] text-slate-400">
              <div className="flex items-center gap-3">
                <span>
                  <kbd className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] text-slate-200">
                    ↑↓
                  </kbd>{' '}
                  Navigate
                </span>
                <span>
                  <kbd className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] text-slate-200">
                    ↵
                  </kbd>{' '}
                  Open
                </span>
                <span>
                  <kbd className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] text-slate-200">
                    Esc
                  </kbd>{' '}
                  Close
                </span>
              </div>
              <span className="font-mono text-[10px] text-slate-500">Chinmay Epili</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
