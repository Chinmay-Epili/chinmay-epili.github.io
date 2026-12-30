import { useState } from 'react';
import { Code2, Play } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import { PROJECT_IMAGES } from './projectImages';

interface ProjectArtworkProps {
  project: ProjectItem;
  className?: string;
}

function SuperRepelOStudioVisual() {
  return (
    <div
      aria-label="Stylized video editing timeline and storytelling frame representing SuperRepelO"
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0a0f1f] via-[#101428] to-[#1a1033] p-6"
    >
      {/* Subtle diagonal grid lines */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="sr-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(148,163,184,0.18)" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#sr-grid)" />
      </svg>

      {/* Atmospheric glow */}
      <div className="pointer-events-none absolute top-4 left-8 h-32 w-32 rounded-full bg-cyan-400/20 blur-3xl" />
      <div className="pointer-events-none absolute right-6 bottom-6 h-36 w-36 rounded-full bg-violet-500/25 blur-3xl" />

      {/* Cinema storytelling frame + waveform timeline */}
      <div className="relative z-10 w-full max-w-[300px] space-y-3">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-cyan-300/25 bg-[#070a14]/90 shadow-[0_14px_40px_rgba(0,0,0,0.45)]">
          {/* Aspect crop corner brackets */}
          <span className="absolute top-2.5 left-2.5 h-3 w-3 border-t border-l border-cyan-300/70" />
          <span className="absolute top-2.5 right-2.5 h-3 w-3 border-t border-r border-cyan-300/70" />
          <span className="absolute bottom-2.5 left-2.5 h-3 w-3 border-b border-l border-violet-300/70" />
          <span className="absolute right-2.5 bottom-2.5 h-3 w-3 border-r border-b border-violet-300/70" />

          <div className="flex h-full flex-col items-center justify-center gap-2">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-cyan-300/45 bg-cyan-400/12 text-cyan-200">
              <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
            </div>
            <span className="font-display text-sm font-semibold tracking-wider text-slate-100">
              SuperRepelO
            </span>
          </div>
        </div>

        {/* Editing timeline bars */}
        <div className="rounded-lg border border-slate-700/60 bg-[#070a14]/85 p-2.5">
          <div className="relative flex flex-col gap-1.5">
            <div className="flex gap-1">
              <span className="h-2.5 w-[38%] rounded-sm bg-cyan-400/55" />
              <span className="h-2.5 w-[24%] rounded-sm bg-violet-400/60" />
              <span className="h-2.5 w-[34%] rounded-sm bg-sky-400/45" />
            </div>
            <div className="flex items-end gap-[3px] h-5">
              {[28, 52, 76, 40, 88, 62, 34, 72, 95, 58, 42, 82, 48, 68, 30, 60, 74, 44, 86, 50, 38, 64].map(
                (h, i) => (
                  <span
                    key={i}
                    style={{ height: `${h}%` }}
                    className={`flex-1 rounded-[1px] ${
                      i % 3 === 0 ? 'bg-violet-400/65' : 'bg-cyan-400/60'
                    }`}
                  />
                ),
              )}
            </div>
            {/* Playhead indicator */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-y-1 left-[58%] w-[1.5px] bg-white/80 shadow-[0_0_8px_rgba(255,255,255,0.7)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectArtwork({ project, className = '' }: ProjectArtworkProps) {
  const [failed, setFailed] = useState(false);

  if (project.customVisual === 'superrepelo') {
    return (
      <div className={`relative overflow-hidden bg-[#0a0f1d] ${className}`}>
        <SuperRepelOStudioVisual />
      </div>
    );
  }

  const resolvedImage = PROJECT_IMAGES[project.id] ?? project.image;

  if (!resolvedImage || failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center gap-3 overflow-hidden bg-gradient-to-br from-[#0d1220] via-[#111933] to-[#17122c] p-6 text-center ${className}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-200">
          <Code2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <span className="font-display text-lg font-semibold text-white">
          {project.title}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#070910] ${className}`}>
      <img
        src={resolvedImage}
        alt={`Visual artwork for ${project.title}`}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070910]/85 via-[#070910]/15 to-transparent"
      />
    </div>
  );
}
