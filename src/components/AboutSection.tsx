import { motion } from 'framer-motion';
import { Code2, Cpu, Gamepad2, Rocket } from 'lucide-react';

const ABOUT_PILLARS = [
  {
    icon: Code2,
    title: 'Websites & Applications',
    text: 'I enjoy taking an idea from a blank screen to a working, responsive web interface—learning cleaner structure, layout craft, and interaction details with every build.',
    accent: 'text-cyan-300',
  },
  {
    icon: Cpu,
    title: 'AI & Automation Curiosity',
    text: 'Exploring artificial intelligence tools, Python scripting, and automation workflows helps me experiment faster and imagine more helpful personal software.',
    accent: 'text-violet-300',
  },
  {
    icon: Gamepad2,
    title: 'Gaming & Digital Creativity',
    text: 'Beyond code, gaming, visual design, and short-form storytelling shape how I think about pacing, atmosphere, and creating things people genuinely enjoy.',
    accent: 'text-cyan-300',
  },
  {
    icon: Rocket,
    title: 'Learning & Hackathons',
    text: 'Participating in hackathons and collaborative projects pushes me to scope ideas thoughtfully, adapt quickly, and build alongside other curious creators.',
    accent: 'text-violet-300',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-10 pb-20 sm:py-12 sm:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Editorial left column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs font-medium tracking-[0.18em] text-cyan-300 uppercase">
              01. About Me
            </p>
            <h2
              id="about-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Curiosity First, Code in Hand.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-300">
              I&apos;m <strong className="font-semibold text-white">Chinmay Epili</strong>, a
              student and aspiring software developer drawn to the intersection of web
              engineering, artificial intelligence, and creative digital products.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Rather than waiting until I know everything, I learn by building—experimenting
              across frontend interfaces, backend databases, AI-powered workflows, and
              gaming-inspired concepts. Every project teaches me a sharper way to solve
              real problems and design cleaner experiences.
            </p>

            <div className="mt-8 border-t border-slate-800 pt-6">
              <p className="text-xs font-medium tracking-wide text-slate-400">
                What drives my work
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-medium text-slate-200">
                <span>Hands-on experimentation</span>
                <span aria-hidden="true" className="text-cyan-400/60">·</span>
                <span>Practical problem solving</span>
                <span aria-hidden="true" className="text-cyan-400/60">·</span>
                <span>Thoughtful visual polish</span>
              </div>
            </div>
          </motion.div>

          {/* Asymmetric 2x2 pillar grid */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {ABOUT_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.article
                  key={pillar.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.07,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`glass-panel glass-panel-hover neon-border-frame rounded-2xl p-6 ${
                    idx % 2 === 1 ? 'sm:translate-y-4' : ''
                  }`}
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700/60 bg-slate-900/80">
                    <Icon className={`h-5 w-5 ${pillar.accent}`} aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300/90">
                    {pillar.text}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
