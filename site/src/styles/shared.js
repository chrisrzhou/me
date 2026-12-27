import { css } from 'lit';
import card from '/assets/styles/card.css' with { type: 'css' };
import html from '/assets/styles/html.css' with { type: 'css' };
import keyframes from '/assets/styles/keyframes.css' with { type: 'css' };
import modal from '/assets/styles/modal.css' with { type: 'css' };
import page from '/assets/styles/page.css' with { type: 'css' };
import paper from '/assets/styles/paper.css' with { type: 'css' };
import vars from '/assets/styles/vars.css' with { type: 'css' };

const host = css`
  :host {
    display: block;
    isolation: isolate;
  }
`;

export const base = [host, card, html, keyframes, modal, page, paper, vars];
