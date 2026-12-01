import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import '@material/web/button/filled-tonal-button.js';
import '@material/web/button/outlined-button.js';
import { AppSettings, StorageStats } from '../types/media.ts';
import { sharedStyles } from '../styles/shared.ts';
import { isPhoneLayout } from '../utils/viewport.ts';
import '../components/zeno-logo.ts';

@customElement('vault-settings-view')
export class VaultSettingsView extends LitElement {
  @property({ type: Object }) settings!: AppSettings;
  @property({ type: Object }) stats!: StorageStats;
  @property({ type: Boolean }) isStandalone = false;
  @property({ type: Boolean }) canPromptInstall = false;
  @property({ type: Boolean, reflect: true }) desktop = !isPhoneLayout();

  static styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        padding: 8px 16px 96px;
      }

      .stack {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }

      .brand-card {
        border-radius: var(--md-sys-shape-corner-extra-large);
        padding: 20px;
        background: var(--neu-bg);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-raised);
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 10px;
      }

      .row-head {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .icon-pill {
        width: 44px;
        height: 44px;
        border-radius: var(--md-sys-shape-corner-medium);
        background: var(--neu-bg);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-sm);
        color: var(--md-sys-color-primary);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }

      .icon-pill.danger {
        color: var(--md-sys-color-error);
      }

      .installed-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 8px 14px;
        border-radius: var(--md-sys-shape-corner-full);
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-inset-sm);
        color: var(--md-sys-color-primary);
      }

      .danger-outlined {
        --md-outlined-button-label-text-color: var(--md-sys-color-error);
        --md-outlined-button-outline-color: var(--md-sys-color-error);
        --md-outlined-button-icon-color: var(--md-sys-color-error);
      }

      :host([desktop]) {
        padding: 14px 24px 96px;
      }

      :host([desktop]) .stack {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 18px;
        align-items: start;
      }

      :host([desktop]) .brand-card {
        grid-column: 1 / -1;
      }
    `,
  ];

  render() {
    const hasAnyData =
      this.stats.itemCount + this.stats.albumCount + this.stats.multiAlbumCount > 0;

    return html`
      <div class="stack">
        <div class="brand-card">
          <zeno-logo variant="banner"></zeno-logo>
          <div class="body-medium" style="color:var(--md-sys-color-on-surface-variant);">
            Organize your gallery, albums, and multi-album events with posters, dates, locations,
            and uploaded photos.
          </div>
        </div>

        <div class="expressive-card" style="display:flex;flex-direction:column;gap:12px;">
          <div class="row-head">
            <div class="icon-pill">
              <span class="m3-icon">install_mobile</span>
            </div>
            <div>
              <div class="title-medium">Install as app</div>
              <div class="body-small" style="color:var(--md-sys-color-on-surface-variant);">
                Launch Zeno Gallery full-screen from your home screen
              </div>
            </div>
          </div>

          ${this.isStandalone
            ? html`
                <div class="installed-pill label-large">
                  <span class="m3-icon filled" style="font-size:18px;">check_circle</span>
                  Installed as app
                </div>
              `
            : html`
                <div>
                  <md-filled-tonal-button
                    @click=${() =>
                      this.dispatchEvent(
                        new CustomEvent('install-app', { bubbles: true, composed: true })
                      )}
                  >
                    <span slot="icon" class="m3-icon">download</span>
                    Install Zeno Gallery
                  </md-filled-tonal-button>
                </div>
              `}
        </div>

        <div class="expressive-card" style="display:flex;flex-direction:column;gap:12px;">
          <div class="row-head">
            <div class="icon-pill">
              <span class="m3-icon">admin_panel_settings</span>
            </div>
            <div>
              <div class="title-medium">Admin Studio</div>
              <div class="body-small" style="color:var(--md-sys-color-on-surface-variant);">
                Manage isolated events, albums, covers, counts, and profile
              </div>
            </div>
          </div>
          <div>
            <md-filled-tonal-button
              @click=${() =>
                this.dispatchEvent(
                  new CustomEvent('navigate', {
                    detail: { route: { screen: 'admin' } },
                    bubbles: true,
                    composed: true,
                  })
                )}
            >
              <span slot="icon" class="m3-icon">tune</span>
              Open Admin Studio
            </md-filled-tonal-button>
          </div>
        </div>

        <div class="expressive-card" style="display:flex;flex-direction:column;gap:12px;">
          <div class="row-head">
            <div class="icon-pill danger">
              <span class="m3-icon">delete_sweep</span>
            </div>
            <div>
              <div class="title-medium">Data</div>
              <div class="body-small" style="color:var(--md-sys-color-on-surface-variant);">
                Reset everything saved on this device
              </div>
            </div>
          </div>
          <div>
            <md-outlined-button
              class="danger-outlined"
              ?disabled=${!hasAnyData}
              @click=${() =>
                this.dispatchEvent(
                  new CustomEvent('clear-all-data', { bubbles: true, composed: true })
                )}
            >
              <span slot="icon" class="m3-icon">delete_forever</span>
              Clear all data
            </md-outlined-button>
          </div>
        </div>
      </div>
    `;
  }
}
