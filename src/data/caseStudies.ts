import type { ReelItem } from '../utils/media';

export interface CaseStudyContent {
  problem: string;
  approach: string;
  highlights: string[];
  learnings: string;
}

export const PROJECT_CASE_STUDIES: Record<string, CaseStudyContent> = {
  'science-10-chinmay': {
    problem:
      'Class 10 science concepts can feel dense and fragmented when students jump between textbooks, static notes, and revision sheets right before exams.',
    approach:
      'Organize chapters into a focused, interactive web experience with clear visual hierarchy, concise explanations, and quick-access revision tools designed to work smoothly across phones and laptops.',
    highlights: [
      'Structured chapter-by-chapter browsing for faster revision sessions.',
      'Readable dark/modern layout reducing friction during late-night study.',
      'Built to grow iteratively with new diagrams, notes, and self-checks.',
    ],
    learnings:
      'Designing for students emphasizes clarity above decoration—every section has to answer "what should I revise next?" immediately.',
  },
  schoolfix: {
    problem:
      'Students often lack a structured, transparent way to raise school issues or share constructive suggestions with administration.',
    approach:
      'Build a dedicated student voice portal separating submission, status tracking, and administrative review into clean, accessible workflows backed by modern database tooling.',
    highlights: [
      'Clear separation between student submissions and admin dashboard workflows.',
      'Mobile-friendly interface built for quick reporting and updates.',
      'Connected backend exploration using Supabase and relational data modeling.',
    ],
    learnings:
      'Planning roles, validation, and user privacy early makes real-world communication tools significantly easier to maintain.',
  },
  'nova-ai': {
    problem:
      'Many experimental AI interfaces feel cluttered or overly technical rather than calm, conversational, and effortless to explore.',
    approach:
      'Prototype a personal AI assistant web interface exploring responsive futuristic aesthetics, clean prompt input flows, and iterative experimentation with AI tooling.',
    highlights: [
      'Focused conversational layout minimizing distractions.',
      'Fast frontend experimentation paired with Python/AI workflow curiosity.',
      'Modular card structure making it easy to test new assistant features.',
    ],
    learnings:
      'Great AI products succeed as much on thoughtful interface pacing and trust as on the underlying model.',
  },
  youruniverse: {
    problem:
      'Gaming discovery, highlights, and community spaces are scattered across too many disconnected sites and feeds.',
    approach:
      'Imagine a unified gaming-focused hub that brings discovery and player experiences into one atmospheric, cohesive web interface.',
    highlights: [
      'Strong visual mood balancing sleek dark surfaces with clear readability.',
      'Designed around effortless browsing across game concepts and genres.',
      'Built with TypeScript/React experimentation for scalable layout patterns.',
    ],
    learnings:
      'Gaming products benefit enormously from deliberate visual rhythm, responsive feedback, and strong framing around artwork.',
  },
  gamesphere: {
    problem:
      'Connecting players around shared games requires clean UI patterns paired with reliable backend data flows.',
    approach:
      'Explore a gaming community concept combining modern frontend components with cloud backend options like Firebase and Supabase.',
    highlights: [
      'Structured cards and modular layout architecture ready for live feeds.',
      'Experimenting with authentication and database patterns for community apps.',
      'Responsive design tuned for both desktop monitors and mobile browsers.',
    ],
    learnings:
      'Comparing Supabase and Firebase side-by-side clarifies trade-offs between relational structure and real-time document syncing.',
  },
  drnaturewellness: {
    problem:
      'Traditional wellness and Ayurveda information is often presented on dated, crowded pages that fail to communicate calm or clarity.',
    approach:
      'Craft an editorial, responsive wellness website concept pairing modern web typography and serene imagery with structured navigation.',
    highlights: [
      'Calm visual tone and generous whitespace matched to natural wellness.',
      'Clean responsive sections organizing remedies and philosophy clearly.',
      'Accessible typography and high-contrast reading experience.',
    ],
    learnings:
      'Adapting visual design language to the subject matter—calm botanical editorial versus futuristic sci-fi—sharpens overall UI taste.',
  },
  superrepelo: {
    problem:
      'Standing out in short-form gaming content demands sharper storytelling, pacing, and visual consistency—not just raw gameplay clips.',
    approach:
      'Develop SuperRepelO as a creative lab combining gaming clips, crisp editing rhythm, AI-assisted visual exploration, and memorable branding.',
    highlights: [
      'Focus on hook clarity, sound-cut timing, and tight narrative arcs.',
      'Ongoing experimentation with AI-powered creative ideation workflows.',
      'Dedicated Reel Showcase slot on the About page for linking real published shorts.',
    ],
    learnings:
      'Editing short-form stories sharpens the same instincts used in product design: cut noise early, respect attention, and end cleanly.',
  },
};

export const INITIAL_REELS: ReelItem[] = [
  {
    id: 'sample-reel-1',
    title: 'Short-Form Gaming Story Slot',
    url: '',
    note: 'Add a published YouTube Short or Instagram Reel link to preview your thumbnail and launch it here.',
    platform: 'YouTube',
    isSample: true,
  },
  {
    id: 'sample-reel-2',
    title: 'Editing & Pacing Experiment Slot',
    url: '',
    note: 'Paste a real video URL to showcase transitions, sound sync, or AI-assisted creative experiments.',
    platform: 'Instagram',
    isSample: true,
  },
  {
    id: 'sample-reel-3',
    title: 'Upcoming Highlight Reel Slot',
    url: '',
    note: 'Editable placeholder—changes are saved locally in your browser.',
    platform: 'YouTube',
    isSample: true,
  },
];
