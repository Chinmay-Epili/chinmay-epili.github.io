export type ProjectCategory = 'All' | 'Web & EdTech' | 'AI & Systems' | 'Gaming & Media' | 'Wellness';

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: Exclude<ProjectCategory, 'All'>;
  tech: string[];
  image?: string;
  customVisual?: 'superrepelo';
  repoUrl: string;
  demoUrl: string;
  statusLabel: string;
  matchKeywords: string[];
  featured?: boolean;
}

export interface TechItem {
  name: string;
  category: 'Frontend' | 'Backend & Data' | 'Languages & Tools' | 'AI & Automation';
  note: string;
  iconKey:
    | 'html'
    | 'css'
    | 'js'
    | 'python'
    | 'node'
    | 'react'
    | 'git'
    | 'github'
    | 'supabase'
    | 'sqlite'
    | 'firebase'
    | 'ai';
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  kind: 'Participation' | 'Personal Work' | 'Collaborative Experience';
  period: string;
  summary: string;
  focusAreas: string[];
}

export interface JourneyStep {
  id: string;
  index: string;
  title: string;
  phase: string;
  description: string;
}

export interface BuildingItem {
  id: string;
  title: string;
  status: string;
  summary: string;
  focus: string[];
  isSample?: boolean;
}

export interface ContactConfig {
  emailPlaceholder: string;
  emailIsConfigured: boolean;
  linkedinUrl: string;
  twitterUrl: string;
  youtubeUrl: string;
  instagramUrl: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface GitHubProfile {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  location: string | null;
  blog: string | null;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  pushed_at: string;
  fork: boolean;
  topics?: string[];
}

export interface GitHubEvent {
  id: string;
  type: string;
  repo: {
    name: string;
    url: string;
  };
  created_at: string;
  payload?: {
    commits?: Array<{ message: string }>;
    action?: string;
    ref_type?: string;
  };
}
