import { readdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { fromMarkdown } from 'mdast-util-from-markdown';
import { frontmatterFromMarkdown } from 'mdast-util-frontmatter';
import { toHast } from 'mdast-util-to-hast';
import { frontmatter } from 'micromark-extension-frontmatter';
import { parse as parseYaml } from 'yaml';
import { h } from 'hastscript';

export function documentTree(
  { description, heading, routes, title },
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
        h('link', { rel: 'stylesheet', href: '/assets/site.css' }),
      ]),
      h(
        'body',
        h(
          'site-page',
          {
            heading,
            routes: JSON.stringify(routes),
          },
          children,
        ),
      ),
    ]),
  ]);
}

export async function loadDocuments(contentDir) {
  const files = await readdir(contentDir, { recursive: true });
  const contentFiles = files.filter((f) => f.endsWith('.md'));

  const documents = [];
  for (const file of contentFiles) {
    const [parentPath, ...rest] = file.split('/');
    const path = rest.join('/').replace(/\.md$/, '');
    documents.push(
      await loadDocument(new URL(file, contentDir), { parentPath, path }),
    );
  }
  return documents.sort((a, b) =>
    (b.data.date ?? '').localeCompare(a.data.date ?? ''),
  );
}

export async function readMarkdownFile(file) {
  return parseMarkdown(await readFile(file, 'utf8'));
}

async function loadDocument(file, { parentPath, path }) {
  const { data, tree } = await readMarkdownFile(file);
  const date = parseDate(data.date, file);
  return {
    data: { ...data, date },
    parentPath,
    slug: `${date}-${slugify(path)}`,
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

function parseMarkdown(content) {
  const mdast = fromMarkdown(content, {
    extensions: [frontmatter(['yaml'])],
    mdastExtensions: [frontmatterFromMarkdown(['yaml'])],
  });
  const yamlNode = mdast.children.find((node) => node.type === 'yaml');
  const data = yamlNode ? parseYaml(yamlNode.value) : {};
  return {
    data,
    tree: toHast(mdast),
  };
}

function slugify(path) {
  return path.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}
