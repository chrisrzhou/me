import { css } from 'lit';

export const base = css`
  :host {
    display: block;
    isolation: isolate;
  }

  /* Keep in sync with the a rule in src/assets/site.css. */
  a {
    color: var(--color-link);
    text-decoration-color: color-mix(in srgb, currentColor 40%, transparent);
    transition: all 0.3s ease;

    &:hover,
    &:focus-visible,
    &[aria-current] {
      background: var(--color-link);
      border-radius: var(--border-radius-s);
      box-decoration-break: clone;
      color: var(--color-background);
      text-decoration-color: transparent;
    }
  }
`;

export const hoverEmoji = css`
  a[data-emoji]:is(:focus-visible, [aria-current])::after {
    animation: wiggle 2s ease-in-out infinite;
    content: attr(data-emoji) / '';
    display: inline-block;
    margin-left: 0.25em;
    transform-origin: 70% 70%;
  }

  @media (hover: hover) and (pointer: fine) {
    a[data-emoji]:hover::after {
      animation: wiggle 2s ease-in-out infinite;
      content: attr(data-emoji) / '';
      display: inline-block;
      margin-left: 0.25em;
      transform-origin: 70% 70%;
    }
  }

  @keyframes wiggle {
    0%,
    60%,
    100% {
      rotate: 0deg;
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
    a[data-emoji]::after {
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
    z-index: -1;
  }
`;
