import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { styleText } from 'node:util';
import { toHtml } from 'hast-util-to-html';
import {
  copyLitComponents,
  loadLitComponents,
  withLitComponents,
} from './lit.js';
import { loadDocuments, readMarkdownFile } from './src/document.js';
import { buildPages } from './src/routes.js';

const dev = process.env.NODE_ENV === 'development';

const start = performance.now();

const readmeFile = new URL('../readme.md', import.meta.url);
const assetsDir = new URL('./src/assets/', import.meta.url);
const contentDir = new URL('./content/', import.meta.url);
const buildDir = new URL('./build/', import.meta.url);

await rm(buildDir, {
  recursive: true,
  force: true,
});

const pages = buildPages([
  { ...(await readMarkdownFile(readmeFile)), slug: 'index' },
  ...(await loadDocuments(contentDir)),
]);

const litComponents = await loadLitComponents();

await copyLitComponents(buildDir, { dev });

await cp(assetsDir, new URL('./assets/', buildDir), { recursive: true });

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
