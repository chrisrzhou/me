import { h } from 'hastscript';
import { documentTree } from './document.js';

const routes = [
  { path: 'folio', title: 'Folio' },
  { path: 'journal', title: 'Journal' },
  { path: 'influences', title: 'Influences' },
];

export function buildPages(documents) {
  const routePages = routes.map((route) => ({
    ...route,
    url: `/${route.path}/`,
    pages: documents
      .filter((page) => page.parentPath === route.path)
      .map((page) => ({
        ...page,
        url: `/${route.path}/${page.slug}/`,
      })),
  }));

  return [
    {
      path: 'index.html',
      tree: documentTree({ title: 'hi', routes }),
    },
    ...routePages.flatMap((routePage) => [
      {
        path: `${routePage.path}/index.html`,
        tree: documentTree(
          {
            title: routePage.path,
            heading: routePage.title,
            routes,
          },
          h('card-list', {
            cards: JSON.stringify(
              routePage.pages.map((p) => ({
                href: p.url,
                title: p.data.title ?? p.slug,
                description: p.data.description,
                date: p.data.date,
              })),
            ),
          }),
        ),
      },
      ...routePage.pages.map((p) => ({
        path: `${routePage.path}/${p.slug}/index.html`,
        tree: documentTree(
          {
            title: p.data.title,
            description: p.data.description,
            routes,
          },
          p.tree,
        ),
      })),
    ]),
  ];
}
