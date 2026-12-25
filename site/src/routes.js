import { h } from 'hastscript';
import { documentTree } from './document.js';

const routes = [
  { path: 'folio', title: 'Folio' },
  { path: 'journal', title: 'Journal' },
  { path: 'influences', title: 'Influences' },
];

export function buildPages(documents) {
  const home = documents.find((d) => d.slug === 'index');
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
      tree: documentTree(
        {
          title: 'hello',
          description: "Chris Zhou's space on our web",
          routes,
        },
        home.tree,
      ),
    },
    {
      path: '404.html', // served by github pages
      tree: documentTree({
        title: '404',
        heading: 'Page not found',
        routes,
      }),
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
                title: p.data.title,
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
            title: `${routePage.path}/${p.slug}`,
            description: p.data.description,
            routes,
          },
          p.tree,
        ),
      })),
    ]),
  ];
}
