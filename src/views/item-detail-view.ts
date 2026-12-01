import { LitElement, PropertyValues, css, html, nothing } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import '@material/web/button/filled-tonal-button.js';
import '@material/web/button/outlined-button.js';
import '@material/web/iconbutton/icon-button.js';
import '@material/web/chips/filter-chip.js';
import '@material/web/divider/divider.js';
import '@material/web/ripple/ripple.js';
import { Album, MediaItem, Route } from '../types/media.ts';
import {
  blobUrlCache,
  downloadBlob,
  formatBytes,
  KIND_META,
} from '../utils/format.ts';
import { sharedStyles } from '../styles/shared.ts';
import { isPhoneLayout } from '../utils/viewport.ts';
import '../components/photo-gallery.ts';
import type { VaultPhotoGallery } from '../components/photo-gallery.ts';

@customElement('vault-item-detail-view')
export class VaultItemDetailView extends LitElement {
  @property({ type: Object }) item?: MediaItem;
  @property({ type: Array }) albums: Album[] = [];
  @property({ type: Boolean, reflect: true }) desktop = !isPhoneLayout();

  @query('vault-photo-gallery') private photoGalleryEl?: VaultPhotoGallery;

  protected updated(changed: PropertyValues) {
    if (changed.has('item') && this.item && !this.item.photosLoaded) {
      this.dispatchEvent(
        new CustomEvent('request-load-event-photos', {
          detail: { eventId: this.item.id },
          bubbles: true,
          composed: true,
        })
      );
    }
  }

  public triggerPhotoUpload() {
    this.photoGalleryEl?.openPicker();
  }

  static styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        padding: 8px 16px 96px;
      }

      .media-card {
        border-radius: var(--md-sys-shape-corner-extra-large);
        background: var(--neu-bg);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-raised);
        padding: 10px;
        overflow: hidden;
        margin-bottom: 16px;
      }

      .poster-wrap {
        position: relative;
        width: 100%;
        border-radius: var(--md-sys-shape-corner-large);
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-inset-sm);
        overflow: hidden;
      }

      .media-preview {
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-height: 224px;
        gap: 8px;
        padding: 20px 16px 76px;
      }

      .media-preview.has-img {
        padding: 0;
        min-height: 256px;
      }

      .media-preview img {
        width: 100%;
        min-height: 256px;
        max-height: 360px;
        object-fit: cover;
        display: block;
      }

      .media-preview video {
        width: 100%;
        max-height: 280px;
        background: var(--md-sys-color-inverse-surface);
      }

      .media-preview audio {
        width: 100%;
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

      .overlay-row {
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .detail-body {
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .action-bar {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
      }

      :host([desktop]) {
        padding: 14px 24px 96px;
      }

      :host([desktop]) .media-card {
        display: grid;
        grid-template-columns: minmax(200px, 34%) minmax(0, 1fr);
        gap: 18px;
        align-items: center;
      }

      :host([desktop]) .media-preview.has-img,
      :host([desktop]) .media-preview img {
        min-height: 160px;
        height: auto;
        aspect-ratio: 4 / 3;
      }
    `,
  ];

  private navigate(route: Route) {
    this.dispatchEvent(new CustomEvent('navigate', { detail: { route }, bubbles: true, composed: true }));
  }

  render() {
    const item = this.item;
    if (!item) {
      return html`
        <div class="empty-state">
          <div class="title-medium">Item not found</div>
          <md-filled-tonal-button @click=${() => this.navigate({ screen: 'gallery', filterKind: 'all' })}>
            Back to gallery
          </md-filled-tonal-button>
        </div>
      `;
    }

    const blobUrl = item.coverUrl || (item.blob ? blobUrlCache.getUrl(item.id, item.blob) : undefined);
    const isImage = Boolean(
      item.coverUrl ||
        (blobUrl &&
          (item.mimeType.startsWith('image/') || item.kind === 'photo' || item.kind === 'gallery'))
    );
    const isVideo = Boolean(!item.coverUrl && blobUrl && item.mimeType.startsWith('video/'));
    const isAudio = Boolean(
      !item.coverUrl && blobUrl && (item.mimeType.startsWith('audio/') || item.kind === 'audio')
    );
    const photoCount = item.realPhotoCount ?? item.photos?.length ?? 0;

    return html`
      <div class="media-card">
        <div class="poster-wrap">
          <div class="media-preview ${isImage ? 'has-img' : ''}">
            ${isImage
              ? html`<img src=${blobUrl!} alt=${item.title} />`
              : isVideo
                ? html`<video controls src=${blobUrl!}></video>`
                : isAudio
                  ? html`
                      <span class="m3-icon" style="font-size:44px;color:var(--md-sys-color-primary);">
                        graphic_eq
                      </span>
                      <audio controls src=${blobUrl!}></audio>
                    `
                  : html`
                      <span class="m3-icon" style="font-size:44px;color:var(--md-sys-color-primary);">
                        ${KIND_META[item.kind].icon}
                      </span>
                      ${item.fileName
                        ? html`<div class="title-small">${item.fileName}</div>`
                        : nothing}
                      ${item.fileSize
                        ? html`<div class="body-small" style="color:var(--md-sys-color-on-surface-variant);">
                            ${formatBytes(item.fileSize)}
                          </div>`
                        : nothing}
                    `}
          </div>

          <button
            type="button"
            class="hero-fav-btn"
            aria-label=${item.favorite ? 'Remove favorite' : 'Favorite item'}
            @click=${() =>
              this.dispatchEvent(
                new CustomEvent('toggle-item-favorite', {
                  detail: { item },
                  bubbles: true,
                  composed: true,
                })
              )}
          >
            <md-ripple></md-ripple>
            <span class="m3-icon ${item.favorite ? 'filled' : ''}">favorite</span>
          </button>

          ${item.eventDate || item.location
            ? html`
                <div class="poster-overlay ${isImage ? '' : 'no-image'}">
                  ${item.eventDate
                    ? html`<div class="body-medium">Date: ${item.eventDate}</div>`
                    : nothing}
                  ${item.location
                    ? html`
                        <div class="overlay-row title-small">
                          <span class="m3-icon" style="font-size:16px;">location_on</span>
                          <span>${item.location}</span>
                        </div>
                      `
                    : nothing}
                </div>
              `
            : nothing}
        </div>

        <div class="detail-body">
          <div>
            <div class="label-medium" style="color:var(--md-sys-color-primary);">
              ${KIND_META[item.kind].label}${photoCount > 0
                ? ` · ${photoCount} ${photoCount === 1 ? 'photo' : 'photos'}`
                : ''}
            </div>
            <div class="title-large">${item.title}</div>
          </div>

          ${item.description
            ? html`<div class="body-large" style="white-space:pre-wrap;">${item.description}</div>`
            : nothing}

          <div class="action-bar">
            <md-filled-tonal-button
              @click=${() =>
                this.dispatchEvent(
                  new CustomEvent('open-edit-item', {
                    detail: { item },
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
                  new CustomEvent('share-gallery-item', {
                    detail: { item },
                    bubbles: true,
                    composed: true,
                  })
                )}
            >
              <span slot="icon" class="m3-icon">share</span>
              Share
            </md-outlined-button>

            ${item.blob
              ? html`
                  <md-icon-button
                    aria-label="Download poster"
                    @click=${() =>
                      downloadBlob(item.blob!, item.fileName || `${item.title || 'media'}.jpg`)}
                  >
                    <span class="m3-icon">download</span>
                  </md-icon-button>
                `
              : nothing}

            <md-icon-button
              aria-label="Delete item"
              @click=${() =>
                this.dispatchEvent(
                  new CustomEvent('delete-item', {
                    detail: { item },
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
        .photos=${item.photos ?? []}
        .ownerTitle=${item.title}
        @upload-photos=${(e: CustomEvent<{ photos: MediaItem['photos'] }>) =>
          this.dispatchEvent(
            new CustomEvent('upload-item-photos', {
              detail: { item, photos: e.detail.photos },
              bubbles: true,
              composed: true,
            })
          )}
        @delete-photo=${(e: CustomEvent<{ photo: NonNullable<MediaItem['photos']>[number] }>) =>
          this.dispatchEvent(
            new CustomEvent('delete-item-photo', {
              detail: { item, photo: e.detail.photo },
              bubbles: true,
              composed: true,
            })
          )}
      ></vault-photo-gallery>
    `;
  }
}
