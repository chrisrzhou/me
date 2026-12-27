import { sanitize } from 'hast-util-sanitize';
import { fromMarkdown } from 'mdast-util-from-markdown';
import { frontmatterFromMarkdown } from 'mdast-util-frontmatter';
import { toHast } from 'mdast-util-to-hast';
import { frontmatter } from 'micromark-extension-frontmatter';
import { parse as parseYaml } from 'yaml';

export function parseMarkdown(content) {
  const mdast = fromMarkdown(content, {
    extensions: [frontmatter(['yaml'])],
    mdastExtensions: [frontmatterFromMarkdown(['yaml'])],
  });
  const yamlNode = mdast.children.find((node) => node.type === 'yaml');
  const data = yamlNode ? parseYaml(yamlNode.value) : {};

  return {
    data,
    tree: sanitize(toHast(mdast)),
  };
}
