export const home = { emoji: '👋', title: '@chrisrzhou' };

export const routes = [
  { dated: true, emoji: '🎨', path: 'folio', title: 'Folio' },
  { dated: true, emoji: '✍️', path: 'journal', title: 'Journal' },
  { dated: false, emoji: '🌱', path: 'influences', title: 'Influences' },
];

export function resolveAriaCurrent(href, pathname = location.pathname) {
  if (pathname === href) return 'page';
  if (href !== '/' && pathname.startsWith(href)) return 'true';
  return undefined;
}
