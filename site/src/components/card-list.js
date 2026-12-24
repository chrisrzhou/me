import { LitElement, html, nothing } from 'lit';

export class CardList extends LitElement {
  static properties = {
    cards: { type: Array },
  };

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
