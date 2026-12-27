import { css } from 'lit';
import siteStyles from '/assets/site.css' with { type: 'css' };

export const base = siteStyles;

export const hoverEmoji = css`
  a:is([data-emoji], [target='_blank'])::after {
    content: attr(data-emoji) / '';
    display: inline-block;
    margin-left: var(--spacing-3xs);
    opacity: 0;
    transform-origin: var(--transform-origin-wiggle);
  }

  a[target='_blank']:not([data-emoji])::after {
    content: '\\2197\\FE0E' / ' (opens in a new tab)';
    font-size: var(--font-size-sup);
    line-height: var(--line-height-tight);
    vertical-align: super;
  }

  a:is([data-emoji], [target='_blank'])[aria-current]::after {
    opacity: 1;
  }

  a:is([data-emoji], [target='_blank']):focus-visible::after {
    animation: var(--animation-wiggle);
    opacity: 1;
  }

  @media (hover: hover) and (pointer: fine) {
    a:is([data-emoji], [target='_blank']):hover::after {
      animation: var(--animation-wiggle);
      opacity: 1;
    }
  }

  @keyframes wiggle {
    0%,
    60%,
    100% {
      rotate: 0;
    }
    10%,
    30% {
      rotate: 14deg;
    }
    20%,
    40% {
      rotate: -8deg;
    }
    50% {
      rotate: 10deg;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    a:is([data-emoji], [target='_blank'])::after {
      animation: none !important;
    }
  }
`;

export const paper = css`
  background: var(--color-background);
  border: var(--border-width-l) solid;
  border-radius: var(--border-radius-m);
  margin-bottom: var(--shadow-offset);
  margin-right: var(--shadow-offset);
  padding: 0 var(--spacing-m);
  position: relative;

  &::after {
    background: var(--pattern-stripes);
    border-radius: inherit;
    color: var(--color-text-light);
    content: '';
    inset: calc(-1 * var(--border-width-l));
    position: absolute;
    translate: var(--shadow-offset) var(--shadow-offset);
    z-index: var(--z-index-behind);
  }
`;
