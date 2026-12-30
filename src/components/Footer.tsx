import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Github } from 'lucide-react';
import { GITHUB_PROFILE_URL } from '../data/portfolioData';
import { APP_ROUTES, toHashHref, type RoutePath } from '../utils/router';

interface FooterProps {
  onNavigate: (path: RoutePath) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [showTop, setShowTop] = useState(false);
  const year = new Date().getFullYear();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 380);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (e: React.MouseEvent, path: RoutePath) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="print-hidden relative z-10 border-t border-slate-800/80 bg-[#05070d]/85 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="font-display text-sm font-semibold text-slate-100">
                Designed &amp; Built by Chinmay Epili.
              </p>
              <p className="mt-1 text-xs text-slate-400">
                © {year} Chinmay Epili · Exploring code, AI, and creative digital products.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
              {APP_ROUTES.map((route) => (
                <a
                  key={route.path}
                  href={toHashHref(route.path)}
                  onClick={(e) => handleLink(e, route.path)}
                  className="transition-colors hover:text-cyan-200 whitespace-nowrap"
                >
                  {route.label}
                </a>
              ))}
              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chinmay Epili on GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/75 text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="print-hidden fixed right-5 bottom-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/40 bg-[#0d1220]/90 text-cyan-200 shadow-lg backdrop-blur-md transition-colors hover:bg-cyan-400/15"
          >
            <ArrowUp className="h-4.5 w-4.5" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
