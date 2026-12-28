import { html, nothing } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { resolveAriaCurrent, routes } from '../routes.js';
import { SiteElement } from './site-element.js';

const [homeRoute, _resumeRoute, ...navRoutes] = routes;

class SitePage extends SiteElement {
  static properties = {
    heading: { type: String },
    mode: { type: String },
  };

  constructor() {
    super();
    this.mode = 'default';
  }

  render() {
    return html`
      <div class="page">
        <header>
          <nav>
            <a
              aria-current=${ifDefined(resolveAriaCurrent('/'))}
              data-emoji=${homeRoute.emoji}
              href="/"
              >${homeRoute.title}</a
            >
            <ul>
              ${navRoutes.map(
                (route) =>
                  html`<li>
                    <a
                      aria-current=${ifDefined(
                        resolveAriaCurrent(`/${route.path}/`),
                      )}
                      data-emoji=${route.emoji}
                      href="/${route.path}/"
                      >${route.title}</a
                    >
                  </li>`,
              )}
            </ul>
          </nav>
        </header>
        <main>
          ${this.heading ? html`<h1>${this.heading}</h1>` : nothing}
          <div class=${ifDefined(this.mode)}>
            <slot></slot>
          </div>
        </main>
      </div>
    `;
  }
}

customElements.define('site-page', SitePage);
