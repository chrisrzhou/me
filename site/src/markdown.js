import { sanitize } from 'hast-util-sanitize';
import { fromMarkdown } from 'mdast-util-from-markdown';
import { frontmatterFromMarkdown } from 'mdast-util-frontmatter';
import { toHast } from 'mdast-util-to-hast';
import { frontmatter } from 'micromark-extension-frontmatter';
import { parse as parseYaml } from 'yaml';

export const parseMarkdown = (content, { stripH1 = true } = {}) => {
  const mdast = fromMarkdown(content, {
    extensions: [frontmatter(['yaml'])],
    mdastExtensions: [frontmatterFromMarkdown(['yaml'])],
  });
  const yamlNode = mdast.children.find((node) => node.type === 'yaml');
  const data = yamlNode ? parseYaml(yamlNode.value) : {};
  const tree = sanitize(toHast(mdast));

  if (stripH1) {
    const headingIndex = tree.children.findIndex(
      (node) => node.type === 'element' && node.tagName === 'h1',
    );

    if (headingIndex !== -1) {
      tree.children.splice(headingIndex, 1);
    }
  }

  return {
    data,
    tree,
  };
};
