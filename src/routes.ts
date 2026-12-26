import type { ComponentType } from 'react';
import AICommentSolver from './pages/AICommentSolver';
import CalPoly from './pages/CalPoly';
import Credentials from './pages/Credentials';
import MiraCosta from './pages/MiraCosta';
import NotFound from './pages/NotFound';
import Photography from './pages/Photography';
import Socials from './pages/Socials';
import StoveSolutions from './pages/StoveSolutions';
import ThisWebsite from './pages/ThisWebsite';
import ZoraCampaign from './pages/ZoraCampaign';
import { socialLinks } from './socialLinks';

type PageRoute = {
  Page?: ComponentType;
  title: string;
  faviconHref?: string;
};

const homeRoute: PageRoute = { title: 'Liam Walker | Digital Portfolio' };
const notFoundRoute: PageRoute = {
  Page: NotFound,
  title: 'Page not found | Liam Walker',
};
export const notFoundPath = '/404.html';

// Page routes
const routes = new Map<string, PageRoute>([
  ['/', homeRoute],
  [
    '/CalPoly',
    { Page: CalPoly, title: 'Cal Poly San Luis Obispo | Liam Walker' },
  ],
  ['/credentials', { Page: Credentials, title: 'Credentials | Liam Walker' }],
  ['/miracosta', { Page: MiraCosta, title: 'MiraCosta College | Liam Walker' }],
  ['/photography', { Page: Photography, title: 'Photography | Liam Walker' }],
  [socialLinks.socials, { Page: Socials, title: 'Socials | Liam Walker' }],
  [
    '/ai-comment-solver',
    { Page: AICommentSolver, title: 'AI Comment Solver | Liam Walker' },
  ],
  [
    '/stovesolutions',
    { Page: StoveSolutions, title: 'Stove Solutions | Liam Walker' },
  ],
  ['/thiswebsite', { Page: ThisWebsite, title: 'This Website | Liam Walker' }],
  ['/zora2024', { Page: ZoraCampaign, title: 'Zora Campaign | Liam Walker' }],
]);

// Route aliases
const aliases = new Map([['/website', '/thiswebsite']]);

export const prerenderPaths = [
  ...routes.keys(),
  ...aliases.keys(),
  notFoundPath,
];

export function normalizePathname(pathname: string) {
  return pathname.replace(/\/+$/, '') || '/';
}

export function getRoute(pathname: string) {
  const normalizedPath = normalizePathname(pathname);
  const canonicalPath = aliases.get(normalizedPath) ?? normalizedPath;
  const route = routes.get(canonicalPath);

  return route
    ? { ...route, canonicalPath }
    : { ...notFoundRoute, canonicalPath: notFoundPath };
}
