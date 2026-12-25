import { css } from 'lit';

export const base = css`
  :host {
    display: block;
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
