import { LitElement, html, nothing } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { styleMap } from 'lit/directives/style-map.js';
import { base } from '../styles/shared.js';
import './site-hast.js';
import './site-modal.js';

class SiteCardGrid extends LitElement {
  static properties = {
    cards: { type: Array },
    columns: { type: Number },
    mode: { type: String },
  };

  static styles = [base];

  constructor() {
    super();
    this.cards = [];
    this.columns = 3;
    this.mode = 'default';
  }

  render() {
    if (this.cards.length === 0) {
      return html`<p>No content.</p>`;
    }

    const renderCard =
      this.mode === 'review' ? renderReviewCard : renderDefaultCard;

    return html`
      <ol
        class="card-grid"
        data-card-mode=${this.mode}
        style=${styleMap({ '--columns': this.columns })}
      >
        ${this.cards.map(
          (card) => html`<li class="card paper">${renderCard(card)}</li>`,
        )}
      </ol>
    `;
  }
}

const renderDefaultCard = (card) => html`
  ${renderCardHeading(card)}
  ${card.description ? html`<p>${card.description}</p>` : nothing}
  ${
    card.date
      ? html`<p><time datetime=${card.date}>${card.date}</time></p>`
      : nothing
  }
`;

const renderReviewCard = (card) => html`
  <div class="card-frame">
    ${
      card.image
        ? html`<img
            alt=""
            class="card-thumbnail"
            loading="lazy"
            src=${card.image}
          />`
        : html`<div class="card-thumbnail"></div>`
    }
    <div class="card-caption">
      ${renderCardHeading(card)}${renderCardMeta(card)}
    </div>
  </div>
`;

const renderCardHeading = ({ emoji, href, target, title }) => html`
  <h3 class="card-title">
    ${
      href
        ? html`<a
            href=${href}
            target=${ifDefined(target)}
            rel=${ifDefined(target ? 'noopener' : undefined)}
            data-emoji=${ifDefined(emoji)}
            >${title}</a
          >`
        : title
    }
  </h3>
`;

const renderCardMeta = ({ hint, info }) => {
  if (!hint && !info) {
    return nothing;
  }

  return html`
    <div class="card-meta">
      <span title=${ifDefined(hint?.title)}>${hint?.text}</span>
      ${
        info
          ? html`<site-modal .title=${info.heading}>
              <button slot="modal-trigger" data-variant="text" type="button">
                ${info.title}
              </button>
              <site-hast .tree=${info.contents}></site-hast>
            </site-modal>`
          : nothing
      }
    </div>
  `;
};

customElements.define('site-card-grid', SiteCardGrid);
