import { LitElement, html, nothing } from 'lit';
import { toDom } from 'hast-util-to-dom';
import { base } from '../styles/shared.js';

class SiteHast extends LitElement {
  static properties = {
    tree: { attribute: false },
  };

  static styles = [base];

  constructor() {
    super();
    this.tree = null;
  }

  render() {
    return this.tree ? html`${toDom(this.tree)}` : nothing;
  }
}

customElements.define('site-hast', SiteHast);
