export const routes = [
  {
    dated: false,
    emoji: '👋',
    mode: 'default',
    path: '',
    title: '@chrisrzhou',
  },
  {
    dated: false,
    emoji: '🎨',
    mode: 'default',
    path: 'folio',
    title: 'Folio',
  },
  {
    dated: true,
    emoji: '✍️',
    mode: 'paper',
    path: 'journal',
    title: 'Journal',
  },
  {
    dated: false,
    emoji: '🌱',
    mode: 'default',
    path: 'influences',
    title: 'Influences',
  },
];

export const resolveAriaCurrent = (href, pathname = location.pathname) => {
  if (pathname === href) {
    return 'page';
  }
  if (href !== '/' && pathname.startsWith(href)) {
    return 'true';
  }
  return undefined;
};
