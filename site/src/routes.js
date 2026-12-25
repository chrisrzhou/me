export const home = { emoji: '👋', title: '@chrisrzhou' };

export const routes = [
  { emoji: '🎨', path: 'folio', title: 'Folio' },
  { emoji: '✍️', path: 'journal', title: 'Journal' },
  { emoji: '🌱', path: 'influences', title: 'Influences' },
];

export function resolveAriaCurrent(href, pathname = location.pathname) {
  if (pathname === href) return 'page';
  if (href !== '/' && pathname.startsWith(href)) return 'true';
  return undefined;
}
