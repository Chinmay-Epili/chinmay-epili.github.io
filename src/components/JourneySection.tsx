import { useState } from 'react';
import { motion } from 'framer-motion';
import { JOURNEY_STEPS } from '../data/portfolioData';

export function JourneySection() {
  const [activeId, setActiveId] = useState(JOURNEY_STEPS[0].id);
  const activeStep =
    JOURNEY_STEPS.find((step) => step.id === activeId) ?? JOURNEY_STEPS[0];

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="relative py-10 pb-24 sm:py-12 sm:pb-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.18em] text-cyan-300 uppercase">
            05. My Development Journey
          </p>
          <h2
            id="journey-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            From First Curiosity to Continuous Building
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Select any stage along the path to explore how my interests evolved across code,
            web platforms, AI tools, and hackathons.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Interactive step selector list */}
          <div className="grid gap-2.5 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-2">
            {JOURNEY_STEPS.map((step) => {
              const selected = step.id === activeStep.id;
              return (
                <button
                  key={step.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveId(step.id)}
                  className={`group relative rounded-2xl border p-4 text-left transition-all duration-200 ${
                    selected
                      ? 'border-cyan-400/55 bg-gradient-to-br from-cyan-400/12 to-violet-500/10 shadow-[0_8px_28px_rgba(34,211,238,0.08)]'
                      : 'border-slate-800/80 bg-[#0d1220]/70 hover:border-slate-600/80 hover:bg-[#11182c]/80'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-xs font-medium tabular-nums ${
                        selected ? 'text-cyan-300' : 'text-slate-500 group-hover:text-slate-300'
                      }`}
                    >
                      {step.index}
                    </span>
                    <span className="text-[11px] font-medium text-slate-400">
                      {step.phase}
                    </span>
                  </div>
                  <p
                    className={`mt-2 font-display text-base font-semibold leading-snug ${
                      selected ? 'text-white' : 'text-slate-200'
                    }`}
                  >
                    {step.title}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Focused detail panel */}
          <motion.div
            key={activeStep.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel neon-border-frame rounded-2xl p-7 lg:sticky lg:top-28 lg:col-span-5"
          >
            <p className="font-mono text-xs font-medium text-cyan-300 tabular-nums">
              Stage {activeStep.index} of 08
              <span aria-hidden="true" className="mx-2 text-slate-600">·</span>
              <span className="text-violet-300">{activeStep.phase}</span>
            </p>
            <h3 className="mt-3 font-display text-2xl font-bold text-white">
              {activeStep.title}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              {activeStep.description}
            </p>

            {/* Progress bar */}
            <div className="mt-8">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800/90">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: Number(activeStep.index) / JOURNEY_STEPS.length }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full origin-left rounded-full bg-gradient-to-r from-cyan-400 to-violet-400"
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                <span>Beginning</span>
                <span>Always Improving</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
