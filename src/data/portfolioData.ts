import type {
  BuildingItem,
  ContactConfig,
  ExperienceItem,
  JourneyStep,
  ProjectItem,
  TechItem,
} from '../types/portfolio';

export const GITHUB_USERNAME = 'Chinmay-Epili';
export const GITHUB_PROFILE_URL = 'https://github.com/Chinmay-Epili';

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'hackathons', label: 'Hackathons' },
  { id: 'contact', label: 'Contact' },
] as const;

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'science-10-chinmay',
    title: 'Science 10 by CHINMAY',
    tagline: 'Interactive Class 10 science learning platform',
    description:
      'An educational website designed to make Class 10 science learning more interactive through structured chapter resources, concept breakdowns, and revision tools.',
    category: 'Web & EdTech',
    tech: ['HTML', 'CSS', 'JavaScript', 'React'],
    image: './src/assets/images/project_science10_1798555252296.jpg',
    repoUrl: '',
    demoUrl: '',
    statusLabel: 'Featured Project',
    matchKeywords: ['science', 'science10', 'science-10', 'class10'],
    featured: true,
  },
  {
    id: 'schoolfix',
    title: 'SchoolFix',
    tagline: 'Student-administration complaint & suggestion platform',
    description:
      'A student-focused complaint and suggestion platform designed to improve transparent communication and issue resolution between students and school administration.',
    category: 'Web & EdTech',
    tech: ['React', 'Node.js', 'Supabase', 'SQLite'],
    image: './src/assets/images/project_schoolfix_1798555252629.jpg',
    repoUrl: '',
    demoUrl: '',
    statusLabel: 'Platform Concept & Build',
    matchKeywords: ['schoolfix', 'school-fix', 'school'],
    featured: true,
  },
  {
    id: 'nova-ai',
    title: 'NOVA AI',
    tagline: 'Experimental personal AI assistant web experience',
    description:
      'An experimental personal AI assistant website exploring conversational interfaces, prompt workflows, and responsive futuristic UI interactions.',
    category: 'AI & Systems',
    tech: ['JavaScript', 'Python', 'React', 'AI Tools'],
    image: './src/assets/images/project_nova_ai_1798555253096.jpg',
    repoUrl: '',
    demoUrl: '',
    statusLabel: 'AI Experiment',
    matchKeywords: ['nova', 'nova-ai', 'novaai'],
  },
  {
    id: 'youruniverse',
    title: 'YourUniverse',
    tagline: 'Unified gaming platform concept',
    description:
      'A gaming-focused platform concept designed to bring curated gaming experiences, discovery, and player spaces together under one cohesive interface.',
    category: 'Gaming & Media',
    tech: ['HTML', 'CSS', 'JavaScript', 'React'],
    image: './src/assets/images/project_youruniverse_1798555252582.jpg',
    repoUrl: '',
    demoUrl: '',
    statusLabel: 'Concept Build',
    matchKeywords: ['youruniverse', 'your-universe', 'universe'],
  },
  {
    id: 'gamesphere',
    title: 'GameSphere',
    tagline: 'Gaming community platform with backend integration',
    description:
      'A gaming community platform concept combining modern frontend architecture with backend data workflows to connect players and shared interests.',
    category: 'Gaming & Media',
    tech: ['React', 'Node.js', 'Firebase', 'Supabase'],
    image: './src/assets/images/project_gamesphere_1798555253644.jpg',
    repoUrl: '',
    demoUrl: '',
    statusLabel: 'Web Concept',
    matchKeywords: ['gamesphere', 'game-sphere'],
  },
  {
    id: 'drnaturewellness',
    title: 'DrNatureWellness',
    tagline: 'Ayurveda and natural wellness website project',
    description:
      'An Ayurveda and wellness-focused website project blending calm editorial presentation with modern responsive web structure.',
    category: 'Wellness',
    tech: ['HTML', 'CSS', 'JavaScript', 'React'],
    image: './src/assets/images/project_drnature_1798555254633.jpg',
    repoUrl: '',
    demoUrl: '',
    statusLabel: 'Web Project',
    matchKeywords: ['drnature', 'drnaturewellness', 'nature', 'wellness', 'ayurveda'],
  },
  {
    id: 'superrepelo',
    title: 'SuperRepelO',
    tagline: 'Gaming content & short-form storytelling brand',
    description:
      'A gaming content creation brand focused on short-form videos, visual pacing, editing experimentation, and creative storytelling.',
    category: 'Gaming & Media',
    tech: ['Video Storytelling', 'AI Creativity', 'Digital Design'],
    customVisual: 'superrepelo',
    repoUrl: '',
    demoUrl: '',
    statusLabel: 'Creative Brand',
    matchKeywords: ['superrepelo', 'repelo'],
  },
];

export const TECH_STACK: TechItem[] = [
  {
    name: 'HTML',
    category: 'Frontend',
    note: 'Semantic page structure and accessible web foundations.',
    iconKey: 'html',
  },
  {
    name: 'CSS',
    category: 'Frontend',
    note: 'Responsive layouts, modern grid systems, and subtle motion.',
    iconKey: 'css',
  },
  {
    name: 'JavaScript',
    category: 'Languages & Tools',
    note: 'Interactive logic, DOM workflows, and API integration.',
    iconKey: 'js',
  },
  {
    name: 'React',
    category: 'Frontend',
    note: 'Reusable UI components and stateful single-page experiences.',
    iconKey: 'react',
  },
  {
    name: 'Python',
    category: 'Languages & Tools',
    note: 'Scripting, problem solving, and experimenting with AI ideas.',
    iconKey: 'python',
  },
  {
    name: 'Node.js',
    category: 'Backend & Data',
    note: 'Server-side JavaScript exploration and build tooling.',
    iconKey: 'node',
  },
  {
    name: 'Git',
    category: 'Languages & Tools',
    note: 'Version control, branching, and collaborative iteration.',
    iconKey: 'git',
  },
  {
    name: 'GitHub',
    category: 'Languages & Tools',
    note: 'Hosting repositories, sharing code, and hackathon teamwork.',
    iconKey: 'github',
  },
  {
    name: 'Supabase',
    category: 'Backend & Data',
    note: 'Exploring hosted Postgres databases and app backends.',
    iconKey: 'supabase',
  },
  {
    name: 'SQLite',
    category: 'Backend & Data',
    note: 'Lightweight relational storage for local and small apps.',
    iconKey: 'sqlite',
  },
  {
    name: 'Firebase',
    category: 'Backend & Data',
    note: 'Experimenting with cloud services and real-time app features.',
    iconKey: 'firebase',
  },
  {
    name: 'AI Development Tools',
    category: 'AI & Automation',
    note: 'Prototyping faster, exploring automation, and creative workflows.',
    iconKey: 'ai',
  },
];

export const HACKATHONS_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'amazon-build-ship-shape',
    title: 'Amazon Developer Build, Ship, Shape',
    organization: 'Hackathon / Developer Event',
    kind: 'Participation',
    period: 'Participation',
    summary:
      'Participated in building, shipping, and shaping practical software ideas in a fast-paced developer challenge focused on turning concepts into working demos.',
    focusAreas: ['Rapid Prototyping', 'Problem Solving', 'Product Thinking'],
  },
  {
    id: 'homingo-hackathon',
    title: 'Homingo Hackathon',
    organization: 'Hackathon Event',
    kind: 'Participation',
    period: 'Participation',
    summary:
      'Engaged in collaborative ideation and technical execution within the hackathon environment, gaining hands-on experience refining scope and presenting ideas.',
    focusAreas: ['Ideation', 'Team Collaboration', 'Iteration'],
  },
  {
    id: 'personal-projects',
    title: 'Personal Development Projects',
    organization: 'Independent Builds',
    kind: 'Personal Work',
    period: 'Ongoing',
    summary:
      'Designing and building educational tools, AI experiments, wellness sites, and gaming concepts like Science 10 by CHINMAY, SchoolFix, and NOVA AI to learn by shipping.',
    focusAreas: ['Web Apps', 'UI Craft', 'End-to-End Learning'],
  },
  {
    id: 'collaborative-dev',
    title: 'Collaborative Development Experiences',
    organization: 'Peer & Community Projects',
    kind: 'Collaborative Experience',
    period: 'Ongoing',
    summary:
      'Working with peers using Git and GitHub to review ideas, divide features, troubleshoot bugs together, and improve code quality across shared projects.',
    focusAreas: ['Git Workflows', 'Shared Architecture', 'Communication'],
  },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    id: 'step-1',
    index: '01',
    title: 'Exploring Programming',
    phase: 'Foundations',
    description:
      'Got curious about how apps, websites, and games work under the hood and started writing first lines of code.',
  },
  {
    id: 'step-2',
    index: '02',
    title: 'Learning Web Development',
    phase: 'Core Web',
    description:
      'Picked up HTML, CSS, and JavaScript to understand layout systems, responsiveness, and interactive UI logic.',
  },
  {
    id: 'step-3',
    index: '03',
    title: 'Building My First Websites',
    phase: 'First Ships',
    description:
      'Turned ideas into real browser experiences—focusing on clarity, structure, and learning through trial and iteration.',
  },
  {
    id: 'step-4',
    index: '04',
    title: 'Experimenting with Backend Technologies',
    phase: 'Full-Stack Curiosity',
    description:
      'Started exploring Node.js, SQLite, Supabase, and Firebase to understand how apps store data and connect users.',
  },
  {
    id: 'step-5',
    index: '05',
    title: 'Exploring Artificial Intelligence',
    phase: 'AI & Automation',
    description:
      'Dove into AI tools, Python workflows, and automation ideas to imagine smarter assistants and creative experiences.',
  },
  {
    id: 'step-6',
    index: '06',
    title: 'Developing Personal Projects',
    phase: 'Product Building',
    description:
      'Launched focused projects across education, student feedback, wellness, gaming concepts, and content creation.',
  },
  {
    id: 'step-7',
    index: '07',
    title: 'Participating in Hackathons',
    phase: 'Collaboration',
    description:
      'Joined events like Amazon Developer Build, Ship, Shape and Homingo Hackathon to build under constraints and learn with peers.',
  },
  {
    id: 'step-8',
    index: '08',
    title: 'Continuing to Build & Improve',
    phase: 'Present & Next',
    description:
      'Consistently experimenting with modern frameworks, cleaner design craft, and meaningful digital products.',
  },
];

export const INITIAL_BUILDING: BuildingItem[] = [
  {
    id: 'build-science-10',
    title: 'Science 10 Interactive Revision Modules',
    status: 'Sample · Editable',
    summary:
      'Refining chapter summaries, visual cues, and fast self-check quizzes to help Class 10 students revise more effectively.',
    focus: ['EdTech', 'React', 'Interactive UI'],
    isSample: true,
  },
  {
    id: 'build-nova-experiments',
    title: 'NOVA AI Workflow Prototypes',
    status: 'Sample · Editable',
    summary:
      'Testing cleaner conversational interfaces and lightweight task automation experiments for everyday student workflows.',
    focus: ['AI', 'Automation', 'Prototyping'],
    isSample: true,
  },
  {
    id: 'build-superrepelo-pipeline',
    title: 'SuperRepelO Creative Content Concepts',
    status: 'Sample · Editable',
    summary:
      'Experimenting with short-form gaming hooks, sound design pacing, and AI-assisted visual storytelling ideas.',
    focus: ['Gaming', 'Storytelling', 'Design'],
    isSample: true,
  },
];

export const CREATIVE_INTERESTS = [
  {
    id: 'gaming',
    index: '01',
    title: 'Gaming',
    description:
      'Fascinated by interactive worlds, game systems, pacing, and the design details that keep players engaged.',
  },
  {
    id: 'ai-content',
    index: '02',
    title: 'AI-Powered Content Creation',
    description:
      'Using emerging AI tools as creative multipliers for visual concepts, scripting, and rapid idea exploration.',
  },
  {
    id: 'digital-design',
    index: '03',
    title: 'Digital Design',
    description:
      'Caring deeply about visual hierarchy, typography, dark-mode contrast, and memorable interface polish.',
  },
  {
    id: 'automation',
    index: '04',
    title: 'Automation',
    description:
      'Finding clever ways to turn repetitive manual workflows into clean, dependable scripts and tools.',
  },
  {
    id: 'storytelling',
    index: '05',
    title: 'Creative Storytelling',
    description:
      'Crafting short-form edits and concepts under SuperRepelO with an eye for rhythm, narrative, and clarity.',
  },
  {
    id: 'emerging-tech',
    index: '06',
    title: 'Emerging Technologies',
    description:
      'Staying curious about new developer tools, web capabilities, and creative computing trends.',
  },
];

export const INITIAL_CONTACT_CONFIG: ContactConfig = {
  emailPlaceholder: 'you@example.com',
  emailIsConfigured: false,
  linkedinUrl: '',
  twitterUrl: '',
  youtubeUrl: '',
  instagramUrl: '',
};
