import { motion } from 'framer-motion';
import { CREATIVE_INTERESTS } from '../data/portfolioData';

/**
 * Visually distinct editorial band contrasting against the dark glass card grid:
 * full-bleed deep violet-obsidian atmosphere with numbered hairline rows instead of boxes.
 */
export function CreativeSection() {
  return (
    <section
      id="creative"
      aria-labelledby="creative-heading"
      className="relative overflow-hidden border-y border-violet-400/20 bg-gradient-to-b from-[#0b0d1b]/80 via-[#120f24]/75 to-[#080b14]/85 py-20 backdrop-blur-[2px] sm:py-24"
    >
      {/* Ambient creative aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full bg-violet-500/[0.11] blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium tracking-[0.18em] text-violet-300 uppercase">
              08. Beyond Traditional Coding
            </p>
            <h2
              id="creative-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl"
            >
              Creative Interests &amp; Digital Storytelling
            </h2>
          </div>
          <p className="text-base leading-relaxed text-slate-300 lg:col-span-5">
            Technology feels most exciting when paired with imagination. Outside writing
            code, these worlds continually inspire how I design, edit, and build.
          </p>
        </div>

        {/* Hairline index rows — distinct editorial rhythm */}
        <div className="mt-14 border-t border-slate-700/50">
          {CREATIVE_INTERESTS.map((interest, idx) => (
            <motion.div
              key={interest.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.42, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="group grid gap-3 border-b border-slate-700/50 py-6 transition-colors hover:bg-white/[0.02] md:grid-cols-12 md:items-center md:gap-6 md:px-3"
            >
              <span className="font-mono text-xs font-medium text-violet-300/90 tabular-nums md:col-span-1">
                {interest.index}
              </span>
              <h3 className="font-display text-xl font-bold text-white transition-colors group-hover:text-cyan-200 md:col-span-4 md:text-2xl">
                {interest.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-300 md:col-span-7 md:text-base">
                {interest.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
