import { html } from 'lit';
import { SiteElement } from './site-element.js';

class SiteModal extends SiteElement {
  static properties = {
    title: { attribute: false },
  };

  constructor() {
    super();
    this.title = '';
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    document.documentElement.style.overflow = '';
  }

  #onToggle(event) {
    document.documentElement.style.overflow =
      event.newState === 'open' ? 'hidden' : '';
  }

  #openModal() {
    const dialog = this.renderRoot.querySelector('dialog');

    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }

  render() {
    return html`
      <div class="modal">
        <span @click=${this.#openModal}>
          <slot name="modal-trigger"></slot>
        </span>
        <dialog
          id="dialog"
          closedby="any"
          aria-labelledby="modal-title"
          @toggle=${this.#onToggle}
        >
          <div class="paper">
            <h2 id="modal-title">${this.title}</h2>
            <div class="modal-contents">
              <slot></slot>
            </div>
            <form class="modal-actions" method="dialog">
              <button>Close</button>
            </form>
          </div>
        </dialog>
      </div>
    `;
  }
}

customElements.define('site-modal', SiteModal);
