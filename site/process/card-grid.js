import { styleText } from 'node:util';
import { h } from 'hastscript';
import { eq, partition, propEq } from '../fp.js';
import { findNode, toText } from './node.js';

export const processReviewCardGrid =
  ({ columns, fetchImage }) =>
  async (tree) => {
    const children = await Promise.all(
      tree.children.map(async (node, index) => {
        const heading = tree.children
          .slice(0, index)
          .findLast(propEq('type', 'element'));
        if (
          !propEq('tagName', 'h2')(heading) ||
          !propEq('tagName', 'ul')(node)
        ) {
          return node;
        }
        const items = node.children.filter(propEq('tagName', 'li'));

        return h('site-card-grid', {
          cards: JSON.stringify(
            await Promise.all(items.map(toCard(fetchImage))),
          ),
          columns,
          mode: 'review',
        });
      }),
    );

    return {
      ...tree,
      children,
    };
  };

const toCard = (fetchImage) => async (item) => {
  const [[review], caption] = partition(propEq('tagName', 'blockquote'))(
    item.children,
  );

  const link = findNode(propEq('tagName', 'a'))(caption);
  const href = link?.properties.href;
  const title = toText(link ?? { children: summary }).trim();
  const image = href
    ? await fetchImage(href).catch((error) => {
        console.warn(
          `  ${styleText('yellow', '!')} no image for ${title} (${href}): ${error.message}`,
        );
      })
    : undefined;
  const rating = toText({ children: caption }).match(/[☆★½]+/)?.[0];

  return {
    href,
    hint: toRating(rating),
    image,
    info: review
      ? {
          title: 'Review',
          heading: `Review for "${title}"`,
          contents: {
            type: 'root',
            children: review.children,
          },
        }
      : undefined,
    title,
    target: '_blank',
  };
};

const toRating = (rating = '') => {
  const ratingScale = 5;

  const marks = [...rating].slice(0, ratingScale);
  const score =
    marks.filter(eq('★')).length + marks.filter(eq('½')).length * 0.5;
  const text = Array.from({ length: ratingScale }, (_, i) =>
    marks[i] === '½' ? '½' : marks[i] === '★' ? '★' : '☆',
  ).join('');

  return {
    text,
    title: rating ? `${score}/${ratingScale} stars` : 'Not rated',
  };
};
