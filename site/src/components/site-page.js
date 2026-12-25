import { LitElement, html, nothing } from 'lit';
import { routes } from '../routes.js';
import { base } from './styles.js';

class SitePage extends LitElement {
  static properties = {
    heading: { type: String },
  };

  static styles = [base];

  render() {
    return html`
      <header>
        <nav>
          <a href="/">@chrisrzhou</a>
          <ol>
            ${routes.map(
              (route) =>
                html`<li>
                  <a href="/${route.path}/">${route.title}</a>
                </li>`,
            )}
          </ol>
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
