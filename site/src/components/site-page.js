import { LitElement, css, html, nothing } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { home, navRoutes, resolveAriaCurrent } from '../routes.js';
import { base, hoverEmoji, paper } from './styles.js';

class SitePage extends LitElement {
  static properties = {
    contentType: { type: String, reflect: true, attribute: 'content-type' },
    heading: { type: String },
  };

  static styles = [
    base,
    hoverEmoji,
    css`
      nav {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        flex-wrap: wrap;
        font-weight: bold;
        gap: var(--spacing-s);

        a {
          text-decoration: none;
          white-space: nowrap;
        }

        ul {
          display: flex;
          gap: var(--spacing-s);
          list-style: none;
          margin: 0;
          padding: 0;
        }
      }

      :host([content-type='content']) main {
        margin-top: var(--spacing-m);
        ${paper}
      }
    `,
  ];

  constructor() {
    super();
    this.contentType = 'default';
  }

  render() {
    return html`
      <header>
        <nav>
          <a
            href="/"
            aria-current=${ifDefined(resolveAriaCurrent('/'))}
            data-emoji=${home.emoji}
            >${home.title}</a
          >
          <ul>
            ${navRoutes.map(
              (route) =>
                html`<li>
                  <a
                    href="/${route.path}/"
                    aria-current=${ifDefined(
                      resolveAriaCurrent(`/${route.path}/`),
                    )}
                    data-emoji=${route.emoji}
                    >${route.title}</a
                  >
                </li>`,
            )}
          </ul>
        </nav>
      </header>
      <main>
        ${this.heading ? html`<h1>${this.heading}</h1>` : nothing}
        <slot></slot>
      </main>
    `;
  }
}

customElements.define('site-page', SitePage);
