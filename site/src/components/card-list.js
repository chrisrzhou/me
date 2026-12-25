import { LitElement, css, html, nothing } from 'lit';
import { base } from './styles.js';

class CardList extends LitElement {
  static properties = {
    cards: { type: Array },
  };

  static styles = [
    base,
    css`
      time {
        color: var(--color-text-hint);
        font-size: var(--font-size-small);
      }
    `,
  ];

  constructor() {
    super();
    this.cards = [];
  }

  render() {
    if (this.cards.length === 0) {
      return html`<p>No content.</p>`;
    }

    return html`
      <ol>
        ${this.cards.map(
          ({ description, date, href, title }) => html`
            <li>
              <h3>${href ? html`<a href=${href}>${title}</a>` : title}</h3>
              <p>${description}</p>
              ${
                date
                  ? html`<div><time datetime=${date}>${date}</time></div>`
                  : nothing
              }
            </li>
          `,
        )}
      </ol>
    `;
  }
}

customElements.define('card-list', CardList);
