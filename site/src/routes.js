export const routes = [
  {
    collection: false,
    dated: false,
    emoji: '👋',
    mode: 'default',
    path: '',
    title: '@chrisrzhou',
  },
  {
    collection: false,
    dated: false,
    emoji: '📄',
    mode: 'paper',
    path: 'resume',
    title: 'Resume',
  },
  {
    collection: true,
    dated: false,
    emoji: '🎨',
    mode: 'default',
    path: 'chronicle',
    title: 'Chronicle',
  },
  {
    collection: true,
    dated: true,
    emoji: '✍️',
    mode: 'paper',
    path: 'journal',
    title: 'Journal',
  },
  {
    collection: true,
    dated: false,
    emoji: '🌱',
    mode: 'default',
    path: 'impressions',
    title: 'Impressions',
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
