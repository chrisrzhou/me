import { readdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { h } from 'hastscript';
import { parseMarkdown } from './markdown.js';

export function documentTree(
  { description, heading, title, mode },
  ...children
) {
  return h(null, [
    { type: 'doctype' },
    h('html', { lang: 'en' }, [
      h('head', [
        h('meta', { charset: 'utf-8' }),
        h('meta', {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1',
        }),
        h('title', `chrisrzhou/${title}`),
        h('meta', {
          name: 'description',
          content: description,
        }),
        h('link', {
          rel: 'preconnect',
          href: 'https://fonts.googleapis.com',
        }),
        h('link', {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: '',
        }),
        h('link', {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,700;0,800;1,400;1,700;1,800&family=Courier+Prime:ital,wght@0,400;0,700;1,400;1,700&display=swap',
        }),
        h('link', { rel: 'stylesheet', href: '/assets/styles/site.css' }),
      ]),
      h('body', h('site-page', { mode, heading }, children)),
    ]),
  ]);
}

export async function loadDocuments(dir, options) {
  const files = await readdir(dir, { recursive: true }).catch((error) => {
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  });

  const documents = await Promise.all(
    files
      .filter((file) => file.endsWith('.md'))
      .map((file) =>
        loadDocument(new URL(file, dir), { ...options, path: file }),
      ),
  );

  return documents.sort((a, b) =>
    (b.data.date ?? '').localeCompare(a.data.date ?? ''),
  );
}

export async function loadDocument(file, { path, stripH1 = true } = {}) {
  const { data, tree } = parseMarkdown(await readFile(file, 'utf8'), {
    stripH1,
  });
  const date = data.date === undefined ? undefined : parseDate(data.date, file);

  return {
    data: { ...data, date },
    file: fileURLToPath(file),
    slug: slugify(
      (path ?? file.pathname.split('/').pop()).replace(/\.md$/, ''),
    ),
    tree,
  };
}

function parseDate(date, file) {
  if (new Date(date).toJSON()?.slice(0, 10) !== String(date)) {
    throw new Error('Content must contain valid `frontmatter.date`.', {
      cause: `${fileURLToPath(file)}: date is ${JSON.stringify(date)}`,
    });
  }

  return date;
}

function slugify(path) {
  return path.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}
