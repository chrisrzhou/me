import { readdir, readFile } from 'node:fs/promises';
import { fromMarkdown } from 'mdast-util-from-markdown';
import { frontmatterFromMarkdown } from 'mdast-util-frontmatter';
import { toHast } from 'mdast-util-to-hast';
import { frontmatter } from 'micromark-extension-frontmatter';
import { parse as parseYaml } from 'yaml';
import { h } from 'hastscript';

export function parseMarkdown(content) {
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

export async function loadDocument(file, { parentPath = '', slug }) {
  const { data, tree } = parseMarkdown(await readFile(file, 'utf8'));
  return { data, parentPath, slug, tree };
}

export async function loadDocuments(contentDir, type = 'md') {
  const files = await readdir(contentDir, { recursive: true });
  const contentFiles = files.filter((f) => f.endsWith(type));

  const documents = [];
  for (const file of contentFiles) {
    const [parentPath, ...rest] = file.split('/');
    switch (type) {
      case 'md':
        const slug = rest.join('/').replace(/\.md$/, '');
        documents.push(
          await loadDocument(new URL(file, contentDir), { parentPath, slug }),
        );
        break;
      default:
        break;
    }
  }
  return documents.sort((a, b) =>
    (b.data.date ?? '').localeCompare(a.data.date ?? ''),
  );
}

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
