import { LitElement, css, html, nothing } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { home, resolveAriaCurrent, routes } from '../routes.js';
import { base, paper } from './styles.js';

class SitePage extends LitElement {
  static properties = {
    contentType: { type: String, reflect: true, attribute: 'content-type' },
    heading: { type: String },
  };

  static styles = [
    base,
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

        a[data-emoji]:is(:hover, :focus-visible, [aria-current])::after {
          animation: wiggle 2s ease-in-out infinite;
          content: attr(data-emoji) / '';
          display: inline-block;
          margin-left: 0.25em;
          transform-origin: 70% 70%;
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

      @keyframes wiggle {
        0%,
        60%,
        100% {
          rotate: 0deg;
        }
        10%,
        30% {
          rotate: 14deg;
        }
        20%,
        40% {
          rotate: -8deg;
        }
        50% {
          rotate: 10deg;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        nav a::after {
          animation: none !important;
        }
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
            ${routes.map(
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
