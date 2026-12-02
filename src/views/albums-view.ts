import { LitElement, PropertyValues, css, html, nothing } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import '@material/web/button/filled-tonal-button.js';
import '@material/web/button/outlined-button.js';
import '@material/web/iconbutton/icon-button.js';
import '@material/web/ripple/ripple.js';
import { Album, MediaItem, UploadedPhoto } from '../types/media.ts';
import { blobUrlCache, downloadBlob } from '../utils/format.ts';
import { resolvePhotoThumbSrc } from '../api/api.ts';
import { sharedStyles } from '../styles/shared.ts';
import { isPhoneLayout } from '../utils/viewport.ts';
import '../components/photo-gallery.ts';
import type { VaultPhotoGallery } from '../components/photo-gallery.ts';

@customElement('vault-albums-view')
export class VaultAlbumsView extends LitElement {
  @property({ type: Array }) albums: Album[] = [];
  @property({ type: Array }) items: MediaItem[] = [];
  @property({ type: String }) albumId?: string;
  @property({ type: Boolean, reflect: true }) desktop = !isPhoneLayout();

  @query('vault-photo-gallery') private photoGalleryEl?: VaultPhotoGallery;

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

      .album-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 14px;
      }

      .album-card {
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

      .album-card.selected {
        border: 2px solid var(--md-sys-color-primary);
        box-shadow: var(--neu-shadow-inset);
      }

      .album-card:active {
        transform: scale(0.975);
        box-shadow: var(--neu-shadow-inset);
      }

      .album-cover {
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

      .album-cover img {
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

      .album-card-body {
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

      .album-hero {
        border-radius: var(--md-sys-shape-corner-extra-large);
        background: var(--neu-bg);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-raised);
        padding: 10px;
        overflow: hidden;
        margin-bottom: 16px;
      }

      .hero-cover {
        position: relative;
        width: 100%;
        min-height: 196px;
        height: 216px;
        border-radius: var(--md-sys-shape-corner-large);
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-inset-sm);
        color: var(--md-sys-color-primary);
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
      }

      .hero-cover img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }

      .hero-fav-btn {
        position: absolute;
        top: 12px;
        right: 12px;
        width: 40px;
        height: 40px;
        border: none;
        border-radius: var(--md-sys-shape-corner-full);
        background-color: rgba(255, 255, 255, 0.9);
        backdrop-filter: blur(8px);
        color: var(--md-sys-color-tertiary);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        box-shadow: var(--md-sys-elevation-level1);
      }

      .poster-overlay {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        padding: 40px 16px 14px;
        background: linear-gradient(
          to top,
          rgba(24, 22, 34, 0.88) 0%,
          rgba(24, 22, 34, 0.45) 60%,
          rgba(24, 22, 34, 0) 100%
        );
        color: var(--md-sys-color-on-primary);
        display: flex;
        flex-direction: column;
        gap: 3px;
        pointer-events: none;
      }

      .poster-overlay.no-image {
        background: linear-gradient(
          to top,
          rgba(43, 40, 56, 0.9) 0%,
          rgba(43, 40, 56, 0.72) 100%
        );
        padding: 12px 16px;
      }

      .hero-body {
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .hero-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
      }

      :host([desktop]) {
        padding: 14px 24px 96px;
      }

      :host([desktop]) .album-grid {
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 16px;
      }

      :host([desktop]) .album-cover {
        height: auto;
        aspect-ratio: 4 / 3;
      }

      :host([desktop]) .album-hero {
        display: grid;
        grid-template-columns: minmax(180px, 32%) minmax(0, 1fr);
        gap: 18px;
        align-items: center;
      }

      :host([desktop]) .hero-cover {
        height: auto;
        aspect-ratio: 4 / 3;
      }
    `,
  ];

  public triggerPhotoUpload() {
    this.photoGalleryEl?.openPicker();
  }

  protected updated(changed: PropertyValues) {
    if ((changed.has('albumId') || changed.has('albums')) && this.albumId) {
      const alb = this.albums.find((a) => a.id === this.albumId);
      if (alb && !alb.photosLoaded) {
        this.dispatchEvent(
          new CustomEvent('request-load-album-photos', {
            detail: { albumId: alb.id },
            bubbles: true,
            composed: true,
          })
        );
      }
    }
  }

  private navigate(albumId?: string) {
    const route = albumId
      ? { screen: 'album-detail' as const, albumId }
      : { screen: 'albums' as const };
    this.dispatchEvent(new CustomEvent('navigate', { detail: { route }, bubbles: true, composed: true }));
  }

  private findCoverUrl(album: Album): string | undefined {
    if (album.coverUrl) return album.coverUrl;
    if (album.heroUrl) return album.heroUrl;
    if (album.posterBlob) {
      return blobUrlCache.getUrl(`alb_poster_${album.id}`, album.posterBlob);
    }
    const firstPhoto = album.photos?.[0];
    if (firstPhoto) {
      return resolvePhotoThumbSrc(firstPhoto);
    }
    return undefined;
  }

  private toggleSelect(id: string) {
    this.selectedIds = this.selectedIds.includes(id)
      ? this.selectedIds.filter((i) => i !== id)
      : [...this.selectedIds, id];
  }

  private handleAlbumTap(alb: Album) {
    if (this.selectMode) {
      this.toggleSelect(alb.id);
    } else {
      this.navigate(alb.id);
    }
  }

  private bulkFavorite() {
    this.dispatchEvent(
      new CustomEvent('bulk-favorite-albums', {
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
      new CustomEvent('bulk-share-albums', {
        detail: { ids: this.selectedIds },
        bubbles: true,
        composed: true,
      })
    );
  }

  private bulkDelete() {
    this.dispatchEvent(
      new CustomEvent('bulk-delete-albums', {
        detail: { ids: this.selectedIds },
        bubbles: true,
        composed: true,
      })
    );
    this.selectMode = false;
    this.selectedIds = [];
  }

  private renderAlbumsList() {
    return html`
      <div class="top-actions">
        <span class="title-small" style="color:var(--md-sys-color-on-surface-variant);">
          ${this.albums.length} ${this.albums.length === 1 ? 'album' : 'albums'}
        </span>
        <div class="top-right">
          ${this.albums.length > 0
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
          <md-filled-tonal-button
            @click=${() =>
              this.dispatchEvent(new CustomEvent('open-create-album', { bubbles: true, composed: true }))}
          >
            <span slot="icon" class="m3-icon">library_add</span>
            New album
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

      ${this.albums.length === 0
        ? html`
            <div class="empty-state">
              <div class="empty-icon"><span class="m3-icon filled">photo_album</span></div>
              <div class="title-medium">No albums yet</div>
              <div class="body-medium" style="color:var(--md-sys-color-on-surface-variant);">
                Create a single album and upload photos directly inside it.
              </div>
              <md-filled-tonal-button
                @click=${() =>
                  this.dispatchEvent(
                    new CustomEvent('open-create-album', { bubbles: true, composed: true })
                  )}
              >
                <span slot="icon" class="m3-icon">add_circle</span>
                Create album
              </md-filled-tonal-button>
            </div>
          `
        : html`
            <div class="album-grid">
              ${this.albums.map((alb) => {
                const count = alb.realPhotoCount ?? alb.photos?.length ?? 0;
                const coverUrl = this.findCoverUrl(alb);
                const selected = this.selectedIds.includes(alb.id);
                const meta = [alb.eventDate, alb.location].filter(Boolean).join(' · ');
                return html`
                  <button
                    type="button"
                    class="album-card ${selected ? 'selected' : ''}"
                    @click=${() => this.handleAlbumTap(alb)}
                  >
                    <md-ripple></md-ripple>
                    <div class="album-cover">
                      ${coverUrl
                        ? html`<img src=${coverUrl} alt=${alb.name} />`
                        : html`<span class="m3-icon filled" style="font-size:38px;">photo_album</span>`}
                      <div class="glass-count label-small">
                        <span class="m3-icon" style="font-size:13px;">photo_library</span>
                        ${count}
                      </div>
                      ${this.selectMode
                        ? html`
                            <div class="fav-pill" style="color:var(--md-sys-color-primary);">
                              <span class="m3-icon ${selected ? 'filled' : ''}" style="font-size:18px;">
                                ${selected ? 'check_circle' : 'radio_button_unchecked'}
                              </span>
                            </div>
                          `
                        : alb.favorite
                          ? html`
                              <div class="fav-pill">
                                <span class="m3-icon filled" style="font-size:17px;">favorite</span>
                              </div>
                            `
                          : nothing}
                    </div>
                    <div class="album-card-body">
                      <span class="title-small ellipsis">${alb.name}</span>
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

  private renderAlbumDetail(album: Album) {
    const photos = album.photos ?? [];
    const coverUrl = this.findCoverUrl(album);

    return html`
      <div class="album-hero">
        <div class="hero-cover">
          ${coverUrl
            ? html`<img src=${coverUrl} alt=${album.name} />`
            : html`<span class="m3-icon filled" style="font-size:48px;">photo_album</span>`}
          <button
            type="button"
            class="hero-fav-btn"
            aria-label="Toggle favorite album"
            @click=${() =>
              this.dispatchEvent(
                new CustomEvent('toggle-album-favorite', {
                  detail: { album },
                  bubbles: true,
                  composed: true,
                })
              )}
          >
            <md-ripple></md-ripple>
            <span class="m3-icon ${album.favorite ? 'filled' : ''}">favorite</span>
          </button>
          ${album.eventDate || album.location
            ? html`
                <div class="poster-overlay ${coverUrl ? '' : 'no-image'}">
                  ${album.eventDate
                    ? html`<div class="body-medium">Date: ${album.eventDate}</div>`
                    : nothing}
                  ${album.location
                    ? html`
                        <div style="display:flex;align-items:center;gap:4px;" class="title-small">
                          <span class="m3-icon" style="font-size:16px;">location_on</span>
                          <span>${album.location}</span>
                        </div>
                      `
                    : nothing}
                </div>
              `
            : nothing}
        </div>

        <div class="hero-body">
          <div>
            <div class="label-medium" style="color:var(--md-sys-color-primary);">
              Album · ${photos.length} ${photos.length === 1 ? 'photo' : 'photos'}
            </div>
            <div class="title-large">${album.name}</div>
          </div>

          ${album.description
            ? html`<div class="body-medium">${album.description}</div>`
            : nothing}

          <div class="hero-actions">
            <md-filled-tonal-button
              @click=${() =>
                this.dispatchEvent(
                  new CustomEvent('open-edit-album', {
                    detail: { album },
                    bubbles: true,
                    composed: true,
                  })
                )}
            >
              <span slot="icon" class="m3-icon">edit</span>
              Edit
            </md-filled-tonal-button>

            <md-outlined-button
              @click=${() =>
                this.dispatchEvent(
                  new CustomEvent('navigate', {
                    detail: { route: { screen: 'public-album', albumId: album.id } },
                    bubbles: true,
                    composed: true,
                  })
                )}
            >
              <span slot="icon" class="m3-icon">open_in_new</span>
              Album Page
            </md-outlined-button>

            <md-outlined-button
              @click=${() =>
                this.dispatchEvent(
                  new CustomEvent('share-album', {
                    detail: { album },
                    bubbles: true,
                    composed: true,
                  })
                )}
            >
              <span slot="icon" class="m3-icon">share</span>
              Share
            </md-outlined-button>

            ${album.posterBlob
              ? html`
                  <md-icon-button
                    aria-label="Download poster"
                    @click=${() =>
                      downloadBlob(album.posterBlob!, album.posterName || `${album.name}.jpg`)}
                  >
                    <span class="m3-icon">download</span>
                  </md-icon-button>
                `
              : nothing}

            <md-icon-button
              aria-label="Delete album"
              @click=${() =>
                this.dispatchEvent(
                  new CustomEvent('delete-album', {
                    detail: { album },
                    bubbles: true,
                    composed: true,
                  })
                )}
            >
              <span class="m3-icon" style="color:var(--md-sys-color-error);">delete</span>
            </md-icon-button>
          </div>
        </div>
      </div>

      <vault-photo-gallery
        ?desktop=${this.desktop}
        .photos=${photos}
        .ownerTitle=${album.name}
        @upload-photos=${(e: CustomEvent<{ photos: UploadedPhoto[] }>) =>
          this.dispatchEvent(
            new CustomEvent('upload-album-photos', {
              detail: { album, photos: e.detail.photos },
              bubbles: true,
              composed: true,
            })
          )}
        @delete-photo=${(e: CustomEvent<{ photo: UploadedPhoto }>) =>
          this.dispatchEvent(
            new CustomEvent('delete-album-photo', {
              detail: { album, photo: e.detail.photo },
              bubbles: true,
              composed: true,
            })
          )}
      ></vault-photo-gallery>
    `;
  }

  render() {
    if (this.albumId) {
      const album = this.albums.find((a) => a.id === this.albumId);
      if (!album) {
        return html`
          <div class="empty-state">
            <div class="title-medium">Album not found</div>
            <md-filled-tonal-button @click=${() => this.navigate()}>
              Back to albums
            </md-filled-tonal-button>
          </div>
        `;
      }
      return this.renderAlbumDetail(album);
    }
    return this.renderAlbumsList();
  }
}
