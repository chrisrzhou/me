import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { styleText } from 'node:util';
import { h } from 'hastscript';
import { toHtml } from 'hast-util-to-html';
import {
  copyLitComponents,
  loadLitComponents,
  withLitComponents,
} from './lit.js';
import {
  documentTree,
  loadDocuments,
  readMarkdownFile,
} from './src/document.js';
import { routes } from './src/routes.js';

const dev = process.env.NODE_ENV === 'development';

const start = performance.now();

const readmeFile = new URL('../readme.md', import.meta.url);
const assetsDir = new URL('./src/assets/', import.meta.url);
const routesFile = new URL('./src/routes.js', import.meta.url);
const contentDir = new URL('./content/', import.meta.url);
const buildDir = new URL('./build/', import.meta.url);

await rm(buildDir, {
  recursive: true,
  force: true,
});

const pages = buildPages([
  { ...(await readMarkdownFile(readmeFile)), slug: 'index' },
  ...(await loadDocuments(contentDir, { routes })),
]);

const litComponents = await loadLitComponents();

await copyLitComponents(buildDir, { dev });

await cp(assetsDir, new URL('./assets/', buildDir), { recursive: true });

// site-page.js imports `../routes.js`, i.e. /routes.js.
await cp(routesFile, new URL('./routes.js', buildDir));

for (const { path, tree } of pages) {
  const file = new URL(path, buildDir);
  await mkdir(new URL('./', file), { recursive: true });
  await writeFile(file, toHtml(withLitComponents(tree, litComponents)) + '\n');
  console.log(`  ${styleText('dim', 'build/')}${styleText('cyan', path)}`);
}

const ms = Math.round(performance.now() - start);
console.log(
  `${styleText('green', '✓')} Built ${styleText('bold', String(pages.length))} pages ${styleText('dim', `(${ms}ms)`)}`,
);

function buildPages(documents) {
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
        },
        home.tree,
      ),
    },
    {
      path: '404.html', // served by github pages
      tree: documentTree(
        {
          title: '404',
          heading: 'Page not found',
        },
        h('p', h('a', { href: '/' }, 'Go back home')),
      ),
    },
    ...routePages.flatMap((routePage) => [
      {
        path: `${routePage.path}/index.html`,
        tree: documentTree(
          {
            contentType: 'list',
            heading: routePage.title,
            title: routePage.path,
          },
          h('card-list', {
            cards: JSON.stringify(
              routePage.pages.map((p) => ({
                emoji: p.data.emoji ?? routePage.emoji,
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
            contentType: 'content',
            title: `${routePage.path}/${p.slug}`,
            description: p.data.description,
          },
          p.tree,
        ),
      })),
    ]),
  ];
}
