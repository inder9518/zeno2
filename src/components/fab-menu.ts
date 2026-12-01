import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import '@material/web/fab/fab.js';
import '@material/web/ripple/ripple.js';
import { FabActionKind } from '../types/media.ts';
import { sharedStyles } from '../styles/shared.ts';

interface FabMenuEntry {
  action: FabActionKind;
  icon: string;
  label: string;
}

const MENU_ENTRIES: FabMenuEntry[] = [
  { action: 'gallery', icon: 'photo_library', label: 'Gallery' },
  { action: 'album', icon: 'photo_album', label: 'Album' },
  { action: 'multi-album', icon: 'layers', label: 'Multiple' },
];

@customElement('vault-fab-menu')
export class VaultFabMenu extends LitElement {
  @property({ type: Boolean }) open = false;
  @property({ type: Boolean }) expandable = true;
  @property({ type: String }) fabIcon = 'edit';
  @property({ type: String }) fabLabel = 'Create new item';

  static styles = [
    sharedStyles,
    css`
      :host {
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 25;
      }

      .scrim {
        position: absolute;
        inset: 0;
        background-color: rgba(29, 27, 32, 0.24);
        opacity: 0;
        pointer-events: none;
        transition: opacity var(--md-sys-motion-duration-medium)
          var(--md-sys-motion-easing-standard);
      }

      .scrim.open {
        opacity: 1;
        pointer-events: auto;
      }

      .fab-anchor {
        position: absolute;
        right: 16px;
        bottom: 16px;
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 10px;
        pointer-events: none;
      }

      .menu-items {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 8px;
        pointer-events: none;
        visibility: hidden;
      }

      .menu-items.open {
        pointer-events: auto;
        visibility: visible;
      }

      .menu-pill {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: 12px;
        height: 48px;
        padding: 0 20px 0 16px;
        border: var(--neu-border);
        border-radius: var(--md-sys-shape-corner-full);
        background: var(--neu-bg);
        color: var(--md-sys-color-primary);
        box-shadow: var(--neu-shadow-raised);
        cursor: pointer;
        opacity: 0;
        transform: translateY(12px) scale(0.94);
        transition:
          opacity var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
          transform var(--md-sys-motion-duration-medium) var(--md-sys-motion-easing-standard);
        pointer-events: none;
        font-family: var(--md-sys-typescale-label-large-font);
        font-size: var(--md-sys-typescale-label-large-size);
        font-weight: var(--md-sys-typescale-label-large-weight);
      }

      .menu-items.open .menu-pill {
        opacity: 1;
        transform: translateY(0) scale(1);
        pointer-events: auto;
      }

      .menu-items.open .menu-pill:nth-child(5) {
        transition-delay: 20ms;
      }
      .menu-items.open .menu-pill:nth-child(4) {
        transition-delay: 40ms;
      }
      .menu-items.open .menu-pill:nth-child(3) {
        transition-delay: 60ms;
      }
      .menu-items.open .menu-pill:nth-child(2) {
        transition-delay: 80ms;
      }
      .menu-items.open .menu-pill:nth-child(1) {
        transition-delay: 100ms;
      }

      .menu-pill:active {
        transform: scale(0.96);
      }

      .fab-wrap {
        pointer-events: auto;
        transition: transform var(--md-sys-motion-duration-short)
          var(--md-sys-motion-easing-standard);
      }

      .fab-wrap:active {
        transform: scale(0.95);
      }

      md-fab {
        --md-fab-container-color: var(--md-sys-color-surface);
        --md-fab-icon-color: var(--md-sys-color-primary);
        --md-fab-hover-icon-color: var(--md-sys-color-primary);
        --md-fab-focus-icon-color: var(--md-sys-color-primary);
        --md-fab-pressed-icon-color: var(--md-sys-color-primary);
        --md-fab-container-shape: 18px;
        --md-fab-container-width: 58px;
        --md-fab-container-height: 58px;
        --md-fab-container-elevation: 0;
        border-radius: 18px;
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-raised);
      }

      md-fab.menu-open {
        --md-fab-container-color: var(--md-sys-color-primary);
        --md-fab-icon-color: var(--md-sys-color-on-primary);
        --md-fab-hover-icon-color: var(--md-sys-color-on-primary);
        --md-fab-focus-icon-color: var(--md-sys-color-on-primary);
        --md-fab-pressed-icon-color: var(--md-sys-color-on-primary);
        --md-fab-container-shape: 29px;
        border-radius: 29px;
      }

      .fab-icon {
        transition: transform var(--md-sys-motion-duration-medium)
          var(--md-sys-motion-easing-standard);
      }

      .fab-icon.rotated {
        transform: rotate(90deg);
      }
    `,
  ];

  private handleFabClick() {
    if (!this.expandable) {
      this.dispatchEvent(new CustomEvent('direct-click', { bubbles: true, composed: true }));
      return;
    }
    this.dispatchEvent(
      new CustomEvent('toggle-menu', {
        detail: { open: !this.open },
        bubbles: true,
        composed: true,
      })
    );
  }

  private close() {
    if (!this.open) return;
    this.dispatchEvent(
      new CustomEvent('toggle-menu', {
        detail: { open: false },
        bubbles: true,
        composed: true,
      })
    );
  }

  private selectAction(action: FabActionKind) {
    this.dispatchEvent(
      new CustomEvent('select-action', {
        detail: { action },
        bubbles: true,
        composed: true,
      })
    );
  }

  render() {
    const isMenuOpen = this.expandable && this.open;
    return html`
      <div class="scrim ${isMenuOpen ? 'open' : ''}" @click=${this.close}></div>
      <div class="fab-anchor">
        ${this.expandable
          ? html`
              <div class="menu-items ${isMenuOpen ? 'open' : ''}" role="menu" aria-hidden=${!isMenuOpen}>
                ${MENU_ENTRIES.map(
                  (entry) => html`
                    <button
                      type="button"
                      class="menu-pill"
                      role="menuitem"
                      tabindex=${isMenuOpen ? '0' : '-1'}
                      @click=${() => this.selectAction(entry.action)}
                    >
                      <md-ripple></md-ripple>
                      <span class="m3-icon">${entry.icon}</span>
                      <span>${entry.label}</span>
                    </button>
                  `
                )}
              </div>
            `
          : nothing}
        <div class="fab-wrap">
          <md-fab
            variant="primary"
            class=${isMenuOpen ? 'menu-open' : ''}
            aria-label=${isMenuOpen ? 'Close create menu' : this.fabLabel}
            aria-expanded=${this.expandable ? isMenuOpen : nothing}
            @click=${this.handleFabClick}
          >
            <span
              slot="icon"
              class="m3-icon fab-icon ${isMenuOpen ? 'rotated' : ''}"
            >${isMenuOpen ? 'close' : this.fabIcon}</span>
          </md-fab>
        </div>
      </div>
    `;
  }
}
