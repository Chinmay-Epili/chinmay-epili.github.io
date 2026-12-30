import { INITIAL_PROJECTS } from '../data/portfolioData';

export type StaticRoutePath =
  | '/'
  | '/about'
  | '/skills'
  | '/projects'
  | '/journey'
  | '/hackathons'
  | '/contact'
  | '/resume';

export type RoutePath = StaticRoutePath | `/projects/${string}`;

export interface RouteMeta {
  path: StaticRoutePath;
  label: string;
  title: string;
  backdrop: 'cosmic' | 'prism';
  showInNav?: boolean;
}

export const APP_ROUTES: RouteMeta[] = [
  {
    path: '/',
    label: 'Home',
    title: 'Chinmay Epili — Developer & Creative Builder Portfolio',
    backdrop: 'cosmic',
    showInNav: true,
  },
  {
    path: '/about',
    label: 'About',
    title: 'About Chinmay Epili — Developer & Creative Builder',
    backdrop: 'prism',
    showInNav: true,
  },
  {
    path: '/skills',
    label: 'Skills',
    title: 'Tech Stack & Skills — Chinmay Epili',
    backdrop: 'prism',
    showInNav: true,
  },
  {
    path: '/projects',
    label: 'Projects',
    title: 'Projects & GitHub — Chinmay Epili',
    backdrop: 'prism',
    showInNav: true,
  },
  {
    path: '/journey',
    label: 'Journey',
    title: 'Development Journey — Chinmay Epili',
    backdrop: 'cosmic',
    showInNav: true,
  },
  {
    path: '/hackathons',
    label: 'Hackathons',
    title: 'Hackathons & Experiences — Chinmay Epili',
    backdrop: 'prism',
    showInNav: true,
  },
  {
    path: '/contact',
    label: 'Contact',
    title: 'Contact Chinmay Epili — Collaborate & Connect',
    backdrop: 'cosmic',
    showInNav: true,
  },
  {
    path: '/resume',
    label: 'Profile Sheet',
    title: 'Developer Profile & Printable Resume — Chinmay Epili',
    backdrop: 'prism',
    showInNav: false,
  },
];

export const NAV_ROUTES = APP_ROUTES.filter((r) => r.showInNav);

const VALID_STATIC_PATHS = new Set<string>(APP_ROUTES.map((r) => r.path));
const VALID_PROJECT_IDS = new Set<string>(INITIAL_PROJECTS.map((p) => p.id.toLowerCase()));

export function normalizePath(rawPath: string): RoutePath {
  const withoutHash = (rawPath || '/').trim().replace(/^#/, '');
  const cleaned = withoutHash.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
  const lower = cleaned.startsWith('/') ? cleaned.toLowerCase() : `/${cleaned.toLowerCase()}`;

  if (lower === '/home') {
    return '/';
  }

  if (VALID_STATIC_PATHS.has(lower)) {
    return lower as StaticRoutePath;
  }

  if (lower.startsWith('/projects/')) {
    const slug = lower.slice('/projects/'.length);
    if (slug && VALID_PROJECT_IDS.has(slug)) {
      return `/projects/${slug}`;
    }
    return '/projects';
  }

  return '/';
}

export function toHashHref(path: RoutePath): string {
  const normalized = normalizePath(path);
  return `#${normalized}`;
}

export function readRouteFromLocation(pathname: string, hash: string): RoutePath {
  const trimmedHash = (hash || '').trim();
  if (trimmedHash.startsWith('#/')) {
    return normalizePath(trimmedHash.slice(1));
  }
  return normalizePath(pathname || '/');
}

export function extractProjectId(path: RoutePath): string | null {
  if (path.startsWith('/projects/')) {
    return path.slice('/projects/'.length) || null;
  }
  return null;
}

export function getRouteMeta(path: RoutePath): {
  path: RoutePath;
  label: string;
  title: string;
  backdrop: 'cosmic' | 'prism';
} {
  const projectId = extractProjectId(path);
  if (projectId) {
    const project = INITIAL_PROJECTS.find((p) => p.id.toLowerCase() === projectId);
    return {
      path,
      label: project?.title ?? 'Case Study',
      title: `${project?.title ?? 'Project'} — Case Study | Chinmay Epili`,
      backdrop: 'prism',
    };
  }
  return APP_ROUTES.find((r) => r.path === path) ?? APP_ROUTES[0];
}
