import { LitElement, css, html, nothing } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { styleMap } from 'lit/directives/style-map.js';
import { base, hoverEmoji, paper } from './styles.js';

class CardList extends LitElement {
  static properties = {
    cards: { type: Array },
    columns: { type: Number },
  };

  static styles = [
    base,
    hoverEmoji,
    css`
      ol {
        display: grid;
        gap: var(--spacing-s);
        grid-template-columns: repeat(
          auto-fill,
          minmax(
            max(
              11rem,
              (100% - (var(--columns) - 1) * var(--spacing-s)) / var(--columns)
            ),
            1fr
          )
        );
        list-style: none;
        margin: 0;
        padding: 0;

        li {
          ${paper}
        }
      }

      time {
        color: var(--color-text-light);
        font-size: var(--font-size-s);
      }
    `,
  ];

  constructor() {
    super();
    this.cards = [];
    this.columns = 3;
  }

  render() {
    if (this.cards.length === 0) {
      return html`<p>No content.</p>`;
    }

    return html`
      <ol style=${styleMap({ '--columns': this.columns })}>
        ${this.cards.map(
          ({ description, date, emoji, href, title }) => html`
            <li>
              <h3>
                ${
                  href
                    ? html`<a href=${href} data-emoji=${ifDefined(emoji)}
                        >${title}</a
                      >`
                    : title
                }
              </h3>
              <p>${description}</p>
              ${
                date
                  ? html`<p><time datetime=${date}>${date}</time></p>`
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
