import { motion } from 'framer-motion';
import { Code2, Compass, Users } from 'lucide-react';
import { HACKATHONS_EXPERIENCE } from '../data/portfolioData';
import type { ExperienceItem } from '../types/portfolio';

function iconForKind(kind: ExperienceItem['kind']) {
  if (kind === 'Participation') return Compass;
  if (kind === 'Collaborative Experience') return Users;
  return Code2;
}

export function HackathonsSection() {
  return (
    <section
      id="hackathons"
      aria-labelledby="hackathons-heading"
      className="relative py-10 pb-24 sm:py-12 sm:pb-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.18em] text-cyan-300 uppercase">
            04. Hackathons &amp; Experiences
          </p>
          <h2
            id="hackathons-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Building Through Events &amp; Collaboration
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Hackathon participation, independent personal projects, and collaborative
            learning experiences—clearly distinguished with zero exaggerated claims.
          </p>
        </div>

        <div className="relative mt-12">
          {/* Vertical hairline track */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-5 w-[1px] bg-gradient-to-b from-cyan-400/50 via-violet-400/40 to-transparent md:left-6"
          />

          <div className="space-y-6">
            {HACKATHONS_EXPERIENCE.map((item, idx) => {
              const Icon = iconForKind(item.kind);
              const isParticipation = item.kind === 'Participation';
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.48,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative pl-14 md:pl-18"
                >
                  {/* Node marker */}
                  <div
                    aria-hidden="true"
                    className={`absolute top-5 left-0 flex h-10 w-10 items-center justify-center rounded-xl border bg-[#0d1220] md:left-1 ${
                      isParticipation
                        ? 'border-cyan-400/45 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.16)]'
                        : 'border-violet-400/45 text-violet-300 shadow-[0_0_20px_rgba(167,139,250,0.16)]'
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </div>

                  <div className="glass-panel glass-panel-hover neon-border-frame rounded-2xl p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl font-bold text-white">
                        {item.title}
                      </h3>
                      <span
                        className={`text-xs font-medium ${
                          isParticipation ? 'text-cyan-300' : 'text-violet-300'
                        }`}
                      >
                        {item.kind}
                        {item.period !== item.kind && (
                          <>
                            <span aria-hidden="true" className="mx-2 text-slate-600">
                              ·
                            </span>
                            <span className="text-slate-400">{item.period}</span>
                          </>
                        )}
                      </span>
                    </div>

                    <p className="mt-1 text-sm text-slate-400">{item.organization}</p>

                    <p className="mt-3.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {item.summary}
                    </p>

                    <p className="mt-4 font-mono text-[11px] text-slate-400">
                      {item.focusAreas.join(' · ')}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
