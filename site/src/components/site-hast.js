import { html, nothing } from 'lit';
import { toDom } from 'hast-util-to-dom';
import { SiteElement } from './site-element.js';

class SiteHast extends SiteElement {
  static properties = {
    tree: { attribute: false },
  };

  constructor() {
    super();
    this.tree = null;
  }

  render() {
    return this.tree ? html`${toDom(this.tree)}` : nothing;
  }
}

customElements.define('site-hast', SiteHast);
