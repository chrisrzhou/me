import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { styleText } from 'node:util';
import { h } from 'hastscript';
import { toHtml } from 'hast-util-to-html';
import {
  copyLitComponents,
  loadLitComponents,
  withLitComponents,
} from './lit.js';
import { processMedia } from './process/media.js';
import { processReadings } from './process/readings.js';
import { documentTree, loadDocument, loadDocuments } from './src/document.js';
import { routes } from './src/routes.js';

const dev = process.env.NODE_ENV === 'development';

const start = performance.now();

const assetsDir = new URL('./src/assets/', import.meta.url);
const routesFile = new URL('./src/routes.js', import.meta.url);
const sharedStylesFile = new URL('./src/styles/shared.js', import.meta.url);
const contentDir = new URL('./content/', import.meta.url);
const buildDir = new URL('./build/', import.meta.url);

const resolveContent = (path) => new URL(path, contentDir);

const datedPrefix = (page) => {
  if (page.data.date === undefined) {
    throw new Error('Content must contain valid `frontmatter.date`.', {
      cause: `${page.file}: date is undefined`,
    });
  }

  return page.data.date;
};

const buildPages = (documents) => {
  const [, ...siteRoutes] = routes;
  const routePages = siteRoutes
    .filter((route) => route.collection)
    .map((route) => ({
      ...route,
      url: `/${route.path}/`,
      pages: documents[route.path].map((page) => {
        const slug = route.dated
          ? `${datedPrefix(page)}-${page.slug}`
          : page.slug;
        return { ...page, slug, url: `/${route.path}/${slug}/` };
      }),
    }));
  const singlePages = siteRoutes
    .filter((route) => !route.collection)
    .map((route) => {
      const page = documents[route.path];
      return {
        path: `${route.path}/index.html`,
        tree: documentTree(
          {
            mode: page.data.mode ?? route.mode,
            heading: page.data.title ?? route.title,
            title: route.path,
            description: page.data.description,
          },
          page.tree,
        ),
      };
    });

  return [
    {
      path: 'index.html',
      tree: documentTree(
        {
          heading: "Hello, I'm Chris Zhou",
          title: 'hello',
        },
        documents.home.tree,
      ),
    },
    {
      path: '404.html',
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
            mode: 'collection',
            heading: routePage.title,
            title: routePage.path,
          },
          h('site-card-grid', {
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
            mode: p.data.mode ?? routePage.mode,
            heading: p.data.title,
            title: `${routePage.path}/${p.slug}`,
            description: p.data.description,
          },
          p.tree,
        ),
      })),
    ]),
    ...singlePages,
  ];
};

const inlineStylesheets = async (source) => {
  const pattern = /'\/assets\/(styles\/[\w-]+\.css)'/g;
  const contents = new Map();
  for (const [literal, path] of source.matchAll(pattern)) {
    const text = await readFile(new URL(path, assetsDir), 'utf8');
    contents.set(literal, JSON.stringify(text));
  }
  return source.replace(pattern, (literal) => contents.get(literal));
};

const litComponents = await loadLitComponents();

await rm(buildDir, {
  recursive: true,
  force: true,
});

const documents = {
  home: await loadDocument(resolveContent('readme.md')),
  chronicle: await loadDocuments(resolveContent('chronicle/')),
  journal: await loadDocuments(resolveContent('journal/')),
  impressions: [
    await loadDocument(resolveContent('impressions/media.md')).then(
      async (media) => ({
        ...media,
        tree: await processMedia(media.tree),
      }),
    ),
    await loadDocument(resolveContent('impressions/people.md')),
    await loadDocument(resolveContent('impressions/projects.md')),
    await loadDocument(resolveContent('impressions/quotes.md')),
    await loadDocument(resolveContent('impressions/readings.md')).then(
      async (readings) => ({
        ...readings,
        tree: await processReadings(readings.tree),
      }),
    ),
  ],
  resume: await loadDocument(resolveContent('resume.md')),
};

const pages = buildPages(documents);

for (const { path, tree } of pages) {
  const file = new URL(path, buildDir);
  await mkdir(new URL('./', file), { recursive: true });
  await writeFile(file, toHtml(withLitComponents(tree, litComponents)) + '\n');
  console.log(`  ${styleText('dim', 'build/')}${styleText('cyan', path)}`);
}

await copyLitComponents(buildDir, { dev });
await cp(assetsDir, new URL('./assets/', buildDir), { recursive: true });
await mkdir(new URL('./styles/', buildDir), { recursive: true });
await writeFile(
  new URL('./styles/shared.js', buildDir),
  await inlineStylesheets(await readFile(sharedStylesFile, 'utf8')),
);
await cp(routesFile, new URL('./routes.js', buildDir));

const ms = Math.round(performance.now() - start);
console.log(
  `${styleText('green', '✓')} Built ${styleText('bold', String(pages.length))} pages ${styleText('dim', `(${ms}ms)`)}`,
);
