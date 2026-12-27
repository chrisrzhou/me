import { css, unsafeCSS } from 'lit';

const stylesheets = [
  '/assets/styles/card.css',
  '/assets/styles/html.css',
  '/assets/styles/keyframes.css',
  '/assets/styles/modal.css',
  '/assets/styles/page.css',
  '/assets/styles/paper.css',
  '/assets/styles/vars.css',
];

const host = css`
  :host {
    display: block;
    isolation: isolate;
  }
`;

export const base = [host, ...stylesheets.map((text) => unsafeCSS(text))];
