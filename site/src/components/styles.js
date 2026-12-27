import html from '/assets/styles/html.css' with { type: 'css' };
import keyframes from '/assets/styles/keyframes.css' with { type: 'css' };
import media from '/assets/styles/media.css' with { type: 'css' };
import page from '/assets/styles/page.css' with { type: 'css' };
import paper from '/assets/styles/paper.css' with { type: 'css' };
import vars from '/assets/styles/vars.css' with { type: 'css' };

export const base = [vars, keyframes, html, paper, page, media];
