import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, Search, X } from 'lucide-react';
import { NAV_ROUTES, toHashHref, type RoutePath } from '../utils/router';

interface NavbarProps {
  currentRoute: RoutePath;
  onNavigate: (path: RoutePath) => void;
  onOpenCommandPalette: () => void;
}

export function Navbar({ currentRoute, onNavigate, onOpenCommandPalette }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (e: React.MouseEvent, path: RoutePath) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  const isRouteActive = (routePath: RoutePath) => {
    if (routePath === '/projects') {
      return currentRoute === '/projects' || currentRoute.startsWith('/projects/');
    }
    return currentRoute === routePath;
  };

  return (
    <>
      <header
        className={`print-hidden fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? 'pt-3' : 'pt-4'
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div
            className={`relative flex h-14 items-center justify-between gap-4 rounded-2xl px-4 transition-all duration-300 sm:px-5 ${
              scrolled
                ? 'border border-slate-700/65 bg-[#0a0f1c]/88 shadow-[0_12px_40px_rgba(0,0,0,0.48)] backdrop-blur-xl'
                : 'border border-slate-800/60 bg-[#0a0f1c]/68 backdrop-blur-lg'
            }`}
          >
            {/* Brand Wordmark */}
            <a
              href={toHashHref('/')}
              onClick={(e) => handleNavClick(e, '/')}
              className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-slate-50 transition-colors hover:text-cyan-300"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/35 bg-gradient-to-br from-cyan-400/15 to-violet-500/15 font-display text-sm font-bold tracking-tight text-cyan-200">
                CE
              </span>
              <span className="font-display text-base font-semibold tracking-tight whitespace-nowrap shrink-0">
                Chinmay Epili
              </span>
            </a>

            {/* Desktop Multi-Page Navigation */}
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-0.5 lg:flex"
            >
              {NAV_ROUTES.map((route) => {
                const isActive = isRouteActive(route.path);
                return (
                  <a
                    key={route.path}
                    href={toHashHref(route.path)}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => handleNavClick(e, route.path)}
                    className={`relative shrink-0 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-cyan-200'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-x-2 bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-cyan-400 to-violet-400"
                      />
                    )}
                    {route.label}
                  </a>
                );
              })}
            </nav>

            {/* Right controls: Command Palette trigger + Mobile Toggle */}
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={onOpenCommandPalette}
                aria-label="Open quick search (Ctrl+K)"
                className="inline-flex h-9 shrink-0 items-center gap-2 rounded-xl border border-slate-700/70 bg-slate-900/70 px-2.5 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-200 sm:px-3"
              >
                <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline whitespace-nowrap">Search</span>
                <kbd className="hidden rounded border border-slate-700 bg-[#070910] px-1.5 py-0.5 font-mono text-[10px] text-slate-400 xl:inline">
                  Ctrl K
                </kbd>
              </button>

              <button
                type="button"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((prev) => !prev)}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-700/70 bg-slate-900/75 text-slate-100 transition-colors hover:border-cyan-400/50 hover:text-cyan-200 lg:hidden"
              >
                {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
              </button>
            </div>

            {/* Scroll progress hairline */}
            <motion.div
              aria-hidden="true"
              style={{ scaleX: progressScale }}
              className="pointer-events-none absolute inset-x-4 bottom-0 h-[1.5px] origin-left rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-400 opacity-70"
            />
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="print-hidden fixed inset-0 z-40 bg-[#070910]/82 backdrop-blur-md lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="mx-4 mt-22 rounded-2xl border border-slate-700/70 bg-[#0d1220]/96 p-4 shadow-2xl"
            >
              <ul className="flex flex-col gap-1">
                {NAV_ROUTES.map((route) => {
                  const isActive = isRouteActive(route.path);
                  return (
                    <li key={route.path}>
                      <a
                        href={toHashHref(route.path)}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={(e) => handleNavClick(e, route.path)}
                        className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 text-base font-medium transition-colors ${
                          isActive
                            ? 'bg-cyan-400/12 text-cyan-200'
                            : 'text-slate-200 hover:bg-slate-800/70 hover:text-white'
                        }`}
                      >
                        <span>{route.label}</span>
                        {isActive && (
                          <span className="h-1.5 w-6 rounded-full bg-gradient-to-r from-cyan-400 to-violet-400" />
                        )}
                      </a>
                    </li>
                  );
                })}
                <li className="mt-1 border-t border-slate-800 pt-2">
                  <a
                    href={toHashHref('/resume')}
                    onClick={(e) => handleNavClick(e, '/resume')}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 text-sm font-medium transition-colors ${
                      currentRoute === '/resume'
                        ? 'bg-cyan-400/12 text-cyan-200'
                        : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                    }`}
                  >
                    <span>Profile Sheet</span>
                  </a>
                </li>
              </ul>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
