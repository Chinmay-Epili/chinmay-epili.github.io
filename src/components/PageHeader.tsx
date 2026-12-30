import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { toHashHref, type RoutePath } from '../utils/router';

interface PageHeaderProps {
  currentLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  onNavigate: (path: RoutePath) => void;
}

export function PageHeader({
  currentLabel,
  eyebrow,
  title,
  description,
  onNavigate,
}: PageHeaderProps) {
  return (
    <section className="relative pt-28 pb-6 sm:pt-32 sm:pb-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-xs text-slate-400">
          <a
            href={toHashHref('/')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="transition-colors hover:text-cyan-300"
          >
            Home
          </a>
          <ChevronRight className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
          <span className="text-cyan-200">{currentLabel}</span>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="font-mono text-xs font-medium tracking-[0.18em] text-cyan-300 uppercase">
            {eyebrow}
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            <span className="gradient-text">{title}</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
