import { LitElement, css, html, nothing } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { resolveAriaCurrent, routes } from '../routes.js';
import { base } from './styles.js';

class SitePage extends LitElement {
  static properties = {
    heading: { type: String },
  };

  static styles = [
    base,
    css`
      nav {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        font-weight: bold;

        a {
          text-decoration: none;
        }

        ul {
          display: flex;
          gap: var(--spacing-s);
          list-style: none;
          margin: 0;
          padding: 0;
        }
      }
    `,
  ];

  render() {
    return html`
      <header>
        <nav>
          <a href="/" aria-current=${ifDefined(resolveAriaCurrent('/'))}
            >@chrisrzhou</a
          >
          <ul>
            ${routes.map(
              (route) =>
                html`<li>
                  <a
                    href="/${route.path}/"
                    aria-current=${ifDefined(
                      resolveAriaCurrent(`/${route.path}/`),
                    )}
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
