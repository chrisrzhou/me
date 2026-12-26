export const home = { emoji: '👋', title: '@chrisrzhou' };

export const routes = [
  {
    dated: true,
    emoji: '🎨',
    nav: true,
    path: 'folio',
    title: 'Folio',
  },
  {
    contentType: 'writing',
    dated: true,
    emoji: '✍️',
    nav: true,
    path: 'journal',
    title: 'Journal',
  },
  {
    dated: false,
    emoji: '🌱',
    nav: true,
    path: 'influences',
    title: 'Influences',
  },
  {
    dated: false,
    emoji: '📄',
    nav: false,
    path: 'resume',
    title: 'Resume',
  },
];

export const navRoutes = routes.filter((route) => route.nav);

export function resolveAriaCurrent(href, pathname = location.pathname) {
  if (pathname === href) {
    return 'page';
  }
  if (href !== '/' && pathname.startsWith(href)) {
    return 'true';
  }
  return undefined;
}
