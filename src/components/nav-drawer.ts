import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import '@material/web/divider/divider.js';
import '@material/web/ripple/ripple.js';
import '@material/web/iconbutton/icon-button.js';
import { Route, StorageStats } from '../types/media.ts';
import { sharedStyles } from '../styles/shared.ts';
import './zeno-logo.ts';

@customElement('vault-nav-drawer')
export class VaultNavDrawer extends LitElement {
  @property({ type: Boolean }) open = false;
  @property({ type: Object }) currentRoute: Route = { screen: 'home' };
  @property({ type: Object }) stats: StorageStats = {
    itemCount: 0,
    albumCount: 0,
    multiAlbumCount: 0,
    favoriteCount: 0,
    totalBytes: 0,
  };
  @property({ type: String }) libraryName = 'Title';
  @property({ type: Boolean }) isStandalone = false;
  @property({ type: Boolean }) canPromptInstall = false;

  static styles = [
    sharedStyles,
    css`
      :host {
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 50;
      }

      .backdrop {
        position: absolute;
        inset: 0;
        background-color: rgba(29, 27, 32, 0.36);
        opacity: 0;
        pointer-events: none;
        transition: opacity var(--md-sys-motion-duration-medium)
          var(--md-sys-motion-easing-standard);
      }

      .backdrop.open {
        opacity: 1;
        pointer-events: auto;
      }

      aside.drawer {
        position: absolute;
        top: 0;
        left: 0;
        bottom: 0;
        width: 312px;
        max-width: 85%;
        background-color: var(--md-sys-color-surface);
        border-top-right-radius: var(--md-sys-shape-corner-extra-large);
        border-bottom-right-radius: var(--md-sys-shape-corner-extra-large);
        box-shadow: var(--md-sys-elevation-level3);
        padding: 16px 14px 24px;
        display: flex;
        flex-direction: column;
        gap: 6px;
        transform: translateX(-104%);
        transition: transform var(--md-sys-motion-duration-medium)
          var(--md-sys-motion-easing-standard);
        pointer-events: auto;
        overflow-y: auto;
      }

      aside.drawer.open {
        transform: translateX(0);
      }

      .drawer-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 4px 4px 8px 16px;
      }

      .drawer-title {
        color: var(--md-sys-color-on-surface);
      }

      .drawer-sub {
        color: var(--md-sys-color-on-surface-variant);
        padding: 0 16px 8px;
      }

      .nav-item {
        position: relative;
        width: 100%;
        height: 56px;
        border: none;
        border-radius: var(--md-sys-shape-corner-full);
        background: transparent;
        color: var(--md-sys-color-on-surface-variant);
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 0 24px 0 16px;
        cursor: pointer;
        text-align: left;
        transition:
          transform var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
          background-color var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard);
      }

      .nav-item:active {
        transform: scale(0.98);
      }

      .nav-item.active {
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-inset);
        color: var(--md-sys-color-primary);
      }

      .nav-item .label {
        flex: 1;
      }

      .nav-item .badge {
        color: inherit;
        opacity: 0.85;
      }
    `,
  ];

  private close() {
    this.dispatchEvent(new CustomEvent('close-drawer', { bubbles: true, composed: true }));
  }

  private go(route: Route) {
    this.dispatchEvent(
      new CustomEvent('navigate', {
        detail: { route },
        bubbles: true,
        composed: true,
      })
    );
    this.close();
  }

  render() {
    const s = this.currentRoute.screen;
    return html`
      <div class="backdrop ${this.open ? 'open' : ''}" @click=${this.close}></div>
      <aside class="drawer ${this.open ? 'open' : ''}" aria-label="Navigation drawer">
        <div class="drawer-header">
          <zeno-logo variant="drawer"></zeno-logo>
          <md-icon-button aria-label="Close menu" @click=${this.close}>
            <span class="m3-icon">close</span>
          </md-icon-button>
        </div>
        <div class="body-medium drawer-sub">Personal media & albums</div>

        <button
          type="button"
          class="nav-item ${s === 'home' ? 'active' : ''}"
          @click=${() => this.go({ screen: 'home' })}
        >
          <md-ripple></md-ripple>
          <span class="m3-icon ${s === 'home' ? 'filled' : ''}">home</span>
          <span class="label label-large">Home</span>
        </button>

        <button
          type="button"
          class="nav-item ${s === 'gallery' ? 'active' : ''}"
          @click=${() => this.go({ screen: 'gallery', filterKind: 'all' })}
        >
          <md-ripple></md-ripple>
          <span class="m3-icon ${s === 'gallery' ? 'filled' : ''}">photo_library</span>
          <span class="label label-large">Gallery</span>
          <span class="badge label-medium">${this.stats.itemCount}</span>
        </button>

        <button
          type="button"
          class="nav-item ${s === 'albums' || s === 'album-detail' ? 'active' : ''}"
          @click=${() => this.go({ screen: 'albums' })}
        >
          <md-ripple></md-ripple>
          <span class="m3-icon ${s === 'albums' || s === 'album-detail' ? 'filled' : ''}">
            photo_album
          </span>
          <span class="label label-large">Albums</span>
          <span class="badge label-medium">${this.stats.albumCount}</span>
        </button>

        <button
          type="button"
          class="nav-item ${s === 'multi-albums' || s === 'multi-album-detail' || s === 'multi-event-detail'
            ? 'active'
            : ''}"
          @click=${() => this.go({ screen: 'multi-albums' })}
        >
          <md-ripple></md-ripple>
          <span
            class="m3-icon ${s === 'multi-albums' ||
            s === 'multi-album-detail' ||
            s === 'multi-event-detail'
              ? 'filled'
              : ''}"
          >
            layers
          </span>
          <span class="label label-large">Multiple albums</span>
          <span class="badge label-medium">${this.stats.multiAlbumCount}</span>
        </button>

        <md-divider style="margin: 8px 12px;"></md-divider>

        <button
          type="button"
          class="nav-item ${s === 'search' ? 'active' : ''}"
          @click=${() => this.go({ screen: 'search' })}
        >
          <md-ripple></md-ripple>
          <span class="m3-icon ${s === 'search' ? 'filled' : ''}">search</span>
          <span class="label label-large">Search</span>
        </button>

        <button
          type="button"
          class="nav-item ${s === 'saved' ? 'active' : ''}"
          @click=${() => this.go({ screen: 'saved' })}
        >
          <md-ripple></md-ripple>
          <span class="m3-icon ${s === 'saved' ? 'filled' : ''}">favorite</span>
          <span class="label label-large">Saved</span>
          <span class="badge label-medium">${this.stats.favoriteCount}</span>
        </button>

        <button
          type="button"
          class="nav-item ${s === 'settings' ? 'active' : ''}"
          @click=${() => this.go({ screen: 'settings' })}
        >
          <md-ripple></md-ripple>
          <span class="m3-icon ${s === 'settings' ? 'filled' : ''}">settings</span>
          <span class="label label-large">Settings</span>
        </button>

        ${!this.isStandalone
          ? html`
              <md-divider style="margin: 8px 12px;"></md-divider>
              <button
                type="button"
                class="nav-item"
                @click=${() => {
                  this.dispatchEvent(
                    new CustomEvent('install-app', { bubbles: true, composed: true })
                  );
                  this.close();
                }}
              >
                <md-ripple></md-ripple>
                <span class="m3-icon">install_mobile</span>
                <span class="label label-large">Install as app</span>
              </button>
            `
          : nothing}
      </aside>
    `;
  }
}
