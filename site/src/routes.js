export const routes = [
  { path: 'folio', title: 'Folio' },
  { path: 'journal', title: 'Journal' },
  { path: 'influences', title: 'Influences' },
];

export function resolveAriaCurrent(href, pathname = location.pathname) {
  if (pathname === href) return 'page';
  if (href !== '/' && pathname.startsWith(href)) return 'true';
  return undefined;
}
