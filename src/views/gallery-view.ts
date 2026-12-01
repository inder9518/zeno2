import { LitElement, css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import '@material/web/iconbutton/icon-button.js';
import '@material/web/button/filled-tonal-button.js';
import '@material/web/ripple/ripple.js';
import { Album, AppSettings, FabActionKind, MediaItem, Route } from '../types/media.ts';
import { blobUrlCache, KIND_META, sortItems } from '../utils/format.ts';
import { resolvePhotoThumbSrc } from '../api/api.ts';
import { sharedStyles } from '../styles/shared.ts';
import { isPhoneLayout } from '../utils/viewport.ts';

@customElement('vault-gallery-view')
export class VaultGalleryView extends LitElement {
  @property({ type: Array }) items: MediaItem[] = [];
  @property({ type: Array }) albums: Album[] = [];
  @property({ type: Object }) settings!: AppSettings;
  @property({ type: Boolean, reflect: true }) desktop = !isPhoneLayout();

  @state() private selectedIds: string[] = [];
  @state() private selectMode = false;

  static styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        padding: 8px 16px 96px;
      }

      .top-actions {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 14px;
      }

      .top-right {
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .selection-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 8px 14px;
        margin-bottom: 14px;
        border-radius: var(--md-sys-shape-corner-full);
        background: var(--neu-bg-flat);
        border: var(--neu-border);
        color: var(--md-sys-color-primary);
        box-shadow: var(--neu-shadow-inset);
      }

      .card-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 14px;
      }

      .cover-card {
        position: relative;
        border-radius: var(--md-sys-shape-corner-card);
        background: var(--neu-bg);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-raised);
        overflow: hidden;
        padding: 7px 7px 0;
        text-align: left;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        transition:
          transform var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
          box-shadow var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard);
      }

      .cover-card.selected {
        border: 2px solid var(--md-sys-color-primary);
        box-shadow: var(--neu-shadow-inset);
      }

      .cover-card:active {
        transform: scale(0.975);
        box-shadow: var(--neu-shadow-inset);
      }

      .card-cover {
        position: relative;
        width: 100%;
        height: 144px;
        border-radius: var(--md-sys-shape-corner-large);
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-inset-sm);
        color: var(--md-sys-color-primary);
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
      }

      .card-cover img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }

      .glass-count {
        position: absolute;
        top: 8px;
        left: 8px;
        padding: 4px 9px;
        border-radius: var(--md-sys-shape-corner-full);
        background-color: rgba(24, 22, 34, 0.65);
        backdrop-filter: blur(8px);
        color: var(--md-sys-color-on-primary);
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }

      .fav-pill {
        position: absolute;
        top: 8px;
        right: 8px;
        width: 30px;
        height: 30px;
        border-radius: var(--md-sys-shape-corner-full);
        background-color: rgba(255, 255, 255, 0.9);
        backdrop-filter: blur(8px);
        color: var(--md-sys-color-tertiary);
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .card-body {
        padding: 10px 12px 12px;
        display: flex;
        flex-direction: column;
        gap: 3px;
      }

      .ellipsis {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      :host([desktop]) {
        padding: 14px 24px 96px;
      }

      :host([desktop]) .card-grid {
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 16px;
      }

      :host([desktop]) .card-cover {
        height: auto;
        aspect-ratio: 4 / 3;
      }
    `,
  ];

  private navigate(route: Route) {
    this.dispatchEvent(new CustomEvent('navigate', { detail: { route }, bubbles: true, composed: true }));
  }

  private openCreate(action: FabActionKind) {
    this.dispatchEvent(new CustomEvent('open-create', { detail: { action }, bubbles: true, composed: true }));
  }

  private toggleSelect(id: string) {
    this.selectedIds = this.selectedIds.includes(id)
      ? this.selectedIds.filter((i) => i !== id)
      : [...this.selectedIds, id];
  }

  private handleItemTap(item: MediaItem) {
    if (this.selectMode) {
      this.toggleSelect(item.id);
    } else {
      this.navigate({ screen: 'item-detail', itemId: item.id });
    }
  }

  private bulkFavorite() {
    this.dispatchEvent(
      new CustomEvent('bulk-favorite', {
        detail: { ids: this.selectedIds },
        bubbles: true,
        composed: true,
      })
    );
    this.selectMode = false;
    this.selectedIds = [];
  }

  private bulkDelete() {
    this.dispatchEvent(
      new CustomEvent('bulk-delete', {
        detail: { ids: this.selectedIds },
        bubbles: true,
        composed: true,
      })
    );
    this.selectMode = false;
    this.selectedIds = [];
  }

  private bulkShare() {
    this.dispatchEvent(
      new CustomEvent('bulk-share-items', {
        detail: { ids: this.selectedIds },
        bubbles: true,
        composed: true,
      })
    );
    this.selectMode = false;
    this.selectedIds = [];
  }

  private getPosterUrl(item: MediaItem): string | undefined {
    if (item.coverUrl) return item.coverUrl;
    const isImg =
      item.blob &&
      (item.mimeType.startsWith('image/') || item.kind === 'photo' || item.kind === 'gallery');
    if (isImg && item.blob) {
      return blobUrlCache.getUrl(item.id, item.blob);
    }
    if (item.photos?.[0]) {
      return resolvePhotoThumbSrc(item.photos[0]);
    }
    return undefined;
  }

  render() {
    const ordered = sortItems(
      this.items.filter((i) => i.showOnMainSite !== false),
      this.settings?.sortBy ?? 'newest'
    );

    return html`
      <div class="top-actions">
        <span class="title-small" style="color:var(--md-sys-color-on-surface-variant);">
          ${ordered.length} ${ordered.length === 1 ? 'entry' : 'entries'}
        </span>
        <div class="top-right">
          ${ordered.length > 0
            ? html`
                <md-icon-button
                  aria-label="Toggle selection mode"
                  @click=${() => {
                    this.selectMode = !this.selectMode;
                    this.selectedIds = [];
                  }}
                >
                  <span class="m3-icon">${this.selectMode ? 'close' : 'checklist'}</span>
                </md-icon-button>
              `
            : nothing}
          <md-filled-tonal-button @click=${() => this.openCreate('gallery')}>
            <span slot="icon" class="m3-icon">add_photo_alternate</span>
            New gallery
          </md-filled-tonal-button>
        </div>
      </div>

      ${this.selectMode
        ? html`
            <div class="selection-bar">
              <span class="title-small">${this.selectedIds.length} selected</span>
              <div style="display:flex;gap:4px;">
                <md-icon-button
                  aria-label="Favorite selected"
                  ?disabled=${this.selectedIds.length === 0}
                  @click=${this.bulkFavorite}
                >
                  <span class="m3-icon">favorite</span>
                </md-icon-button>
                <md-icon-button
                  aria-label="Share selected"
                  ?disabled=${this.selectedIds.length === 0}
                  @click=${this.bulkShare}
                >
                  <span class="m3-icon">share</span>
                </md-icon-button>
                <md-icon-button
                  aria-label="Delete selected"
                  ?disabled=${this.selectedIds.length === 0}
                  @click=${this.bulkDelete}
                >
                  <span class="m3-icon">delete</span>
                </md-icon-button>
              </div>
            </div>
          `
        : nothing}

      ${ordered.length === 0
        ? html`
            <div class="empty-state">
              <div class="empty-icon">
                <span class="m3-icon filled">photo_library</span>
              </div>
              <div class="title-medium">No gallery entries yet</div>
              <div class="body-medium" style="color:var(--md-sys-color-on-surface-variant);">
                Create a gallery entry with Name, Poster, Date & Location, then upload photos inside.
              </div>
              <md-filled-tonal-button @click=${() => this.openCreate('gallery')}>
                <span slot="icon" class="m3-icon">add_circle</span>
                Create gallery
              </md-filled-tonal-button>
            </div>
          `
        : html`
            <div class="card-grid">
              ${ordered.map((item) => {
                const url = this.getPosterUrl(item);
                const selected = this.selectedIds.includes(item.id);
                const photoCount = item.realPhotoCount ?? item.photos?.length ?? 0;
                const meta = [item.eventDate, item.location].filter(Boolean).join(' · ');
                return html`
                  <button
                    type="button"
                    class="cover-card ${selected ? 'selected' : ''}"
                    @click=${() => this.handleItemTap(item)}
                  >
                    <md-ripple></md-ripple>
                    <div class="card-cover">
                      ${url
                        ? html`<img src=${url} alt=${item.title} />`
                        : html`<span class="m3-icon filled" style="font-size:38px;"
                            >${KIND_META[item.kind].icon}</span
                          >`}
                      <div class="glass-count label-small">
                        <span class="m3-icon" style="font-size:13px;">photo_library</span>
                        ${photoCount}
                      </div>
                      ${this.selectMode
                        ? html`
                            <div class="fav-pill" style="color:var(--md-sys-color-primary);">
                              <span class="m3-icon ${selected ? 'filled' : ''}" style="font-size:18px;">
                                ${selected ? 'check_circle' : 'radio_button_unchecked'}
                              </span>
                            </div>
                          `
                        : item.favorite
                          ? html`
                              <div class="fav-pill">
                                <span class="m3-icon filled" style="font-size:17px;">favorite</span>
                              </div>
                            `
                          : nothing}
                    </div>
                    <div class="card-body">
                      <span class="title-small ellipsis">${item.title}</span>
                      ${meta
                        ? html`
                            <span class="body-small ellipsis" style="color:var(--md-sys-color-on-surface-variant);">
                              ${meta}
                            </span>
                          `
                        : nothing}
                    </div>
                  </button>
                `;
              })}
            </div>
          `}
    `;
  }
}
