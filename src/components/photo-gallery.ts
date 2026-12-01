import { LitElement, PropertyValues, css, html, nothing } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import '@material/web/button/filled-tonal-button.js';
import '@material/web/iconbutton/icon-button.js';
import '@material/web/ripple/ripple.js';
import { UploadedPhoto } from '../types/media.ts';
import { createId, formatBytes, shareLink } from '../utils/format.ts';
import {
  downloadOriginalPhoto,
  resolvePhotoFullSrc,
  resolvePhotoThumbSrc,
} from '../api/api.ts';
import { sharedStyles } from '../styles/shared.ts';
import { isPhoneLayout } from '../utils/viewport.ts';

const PHOTO_BATCH_SIZE = 24;

@customElement('vault-photo-gallery')
export class VaultPhotoGallery extends LitElement {
  @property({ type: Array }) photos: UploadedPhoto[] = [];
  @property({ type: String }) ownerTitle = 'Event';
  @property({ type: Boolean }) readonly = false;
  @property({ type: Boolean, reflect: true }) desktop = !isPhoneLayout();

  @query('#multi-photo-input') private fileInputEl?: HTMLInputElement;
  @query('#lazy-sentinel') private sentinelEl?: HTMLElement;

  @state() private viewerIndex: number | null = null;
  @state() private renderLimit = PHOTO_BATCH_SIZE;
  private observer?: IntersectionObserver;

  static styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }

      .section-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin: 14px 0 10px;
      }

      .photo-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
      }

      .photo-tile {
        position: relative;
        aspect-ratio: 1;
        border-radius: var(--md-sys-shape-corner-large);
        overflow: hidden;
        background: var(--neu-bg);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-sm);
        padding: 4px;
        cursor: pointer;
        content-visibility: auto;
        contain-intrinsic-size: auto 130px;
        transition:
          transform var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
          box-shadow var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard);
      }

      .photo-tile:active {
        transform: scale(0.96);
        box-shadow: var(--neu-shadow-inset-sm);
      }

      .photo-tile img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        border-radius: calc(var(--md-sys-shape-corner-large) - 4px);
      }

      .lightbox {
        position: fixed;
        inset: 0;
        z-index: 80;
        background-color: rgba(24, 22, 34, 0.96);
        backdrop-filter: blur(18px);
        color: var(--md-sys-color-inverse-on-surface);
        display: flex;
        flex-direction: column;
        animation: lbFade var(--md-sys-motion-duration-short)
          var(--md-sys-motion-easing-standard) both;
      }

      @keyframes lbFade {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }

      .lb-top {
        height: 64px;
        padding: 0 8px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }

      .lb-top md-icon-button,
      .lb-nav md-icon-button {
        --md-icon-button-icon-color: var(--md-sys-color-inverse-on-surface);
      }

      .lb-stage {
        flex: 1;
        min-height: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 12px;
      }

      .lb-stage img {
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
        border-radius: var(--md-sys-shape-corner-medium);
      }

      .lb-bottom {
        padding: 10px 16px 20px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }

      .lb-nav {
        display: flex;
        align-items: center;
        gap: 4px;
      }

      :host([desktop]) .photo-grid {
        grid-template-columns: repeat(5, minmax(0, 1fr));
        gap: 14px;
      }
    `,
  ];

  disconnectedCallback() {
    super.disconnectedCallback();
    this.observer?.disconnect();
    this.observer = undefined;
  }

  protected updated(changed: PropertyValues) {
    if (changed.has('ownerTitle')) {
      this.renderLimit = PHOTO_BATCH_SIZE;
    }
    this.setupSentinelObserver();
  }

  private setupSentinelObserver() {
    this.observer?.disconnect();
    const target = this.sentinelEl;
    if (!target || this.renderLimit >= this.photos.length) return;
    if (typeof IntersectionObserver === 'undefined') {
      this.renderLimit = this.photos.length;
      return;
    }
    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          this.renderLimit = Math.min(this.photos.length, this.renderLimit + PHOTO_BATCH_SIZE);
        }
      },
      { rootMargin: '280px 0px' }
    );
    this.observer.observe(target);
  }

  public openPicker() {
    this.fileInputEl?.click();
  }

  private onFilesPicked(e: Event) {
    const input = e.target as HTMLInputElement;
    const files = Array.from(input.files ?? []).filter(
      (f) =>
        f.type.startsWith('image/') ||
        /\.(jpe?g|png|webp|gif|heic|heif|avif|bmp)$/i.test(f.name)
    );
    input.value = '';
    if (files.length === 0) return;

    const now = Date.now();
    const added: UploadedPhoto[] = files.map((file, idx) => ({
      id: createId(`ph_${idx}`),
      blob: file,
      fileName: file.name,
      mimeType: file.type || 'image/jpeg',
      size: file.size,
      createdAt: now + idx,
    }));

    this.dispatchEvent(
      new CustomEvent('upload-photos', {
        detail: { photos: added },
        bubbles: true,
        composed: true,
      })
    );
  }

  private async shareSinglePhoto(photo: UploadedPhoto) {
    if (photo.blob) {
      const file = new File([photo.blob], photo.fileName || 'photo.jpg', {
        type: photo.mimeType || 'image/jpeg',
      });
      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        try {
          await navigator.share({ title: this.ownerTitle, files: [file] });
          return;
        } catch (err) {
          if (err instanceof DOMException && err.name === 'AbortError') return;
        }
      }
      downloadOriginalPhoto(photo);
      return;
    }
    const url = resolvePhotoFullSrc(photo);
    if (url) {
      await shareLink(this.ownerTitle, photo.fileName || 'Photo', url);
    }
  }

  private requestDelete(photo: UploadedPhoto) {
    this.dispatchEvent(
      new CustomEvent('delete-photo', {
        detail: { photo },
        bubbles: true,
        composed: true,
      })
    );
    if (this.photos.length <= 1) {
      this.viewerIndex = null;
    } else if (this.viewerIndex !== null && this.viewerIndex >= this.photos.length - 1) {
      this.viewerIndex = Math.max(0, this.photos.length - 2);
    }
  }

  render() {
    const activePhoto =
      this.viewerIndex !== null && this.photos[this.viewerIndex]
        ? this.photos[this.viewerIndex]
        : null;

    return html`
      <input
        id="multi-photo-input"
        type="file"
        accept="image/*"
        multiple
        hidden
        @change=${this.onFilesPicked}
      />

      <div class="section-head">
        <span class="title-small" style="color:var(--md-sys-color-on-surface-variant);">
          Photos (${this.photos.length})
        </span>
        ${!this.readonly
          ? html`
              <md-filled-tonal-button @click=${() => this.fileInputEl?.click()}>
                <span slot="icon" class="m3-icon">add_photo_alternate</span>
                Upload photos
              </md-filled-tonal-button>
            `
          : nothing}
      </div>

      ${this.photos.length === 0
        ? html`
            <div class="empty-state">
              <div class="empty-icon"><span class="m3-icon">add_photo_alternate</span></div>
              <div class="title-medium">No photos uploaded yet</div>
              <div class="body-medium" style="color:var(--md-sys-color-on-surface-variant);">
                ${this.readonly
                  ? `Photos in ${this.ownerTitle} will appear here.`
                  : `Upload one or multiple photos to keep them inside ${this.ownerTitle}.`}
              </div>
              ${!this.readonly
                ? html`
                    <md-filled-tonal-button @click=${() => this.fileInputEl?.click()}>
                      <span slot="icon" class="m3-icon">upload</span>
                      Choose photos
                    </md-filled-tonal-button>
                  `
                : nothing}
            </div>
          `
        : html`
            <div class="photo-grid">
              ${this.photos.slice(0, this.renderLimit).map((photo, idx) => {
                const url = resolvePhotoThumbSrc(photo);
                return html`
                  <button
                    type="button"
                    class="photo-tile"
                    aria-label=${photo.fileName || `Photo ${idx + 1}`}
                    @click=${() => (this.viewerIndex = idx)}
                  >
                    <md-ripple></md-ripple>
                    <img src=${url} alt=${photo.fileName} loading="lazy" decoding="async" />
                  </button>
                `;
              })}
            </div>
            ${this.renderLimit < this.photos.length
              ? html`
                  <div
                    id="lazy-sentinel"
                    style="display:flex;justify-content:center;padding:16px 0;"
                  >
                    <md-filled-tonal-button
                      @click=${() =>
                        (this.renderLimit = Math.min(
                          this.photos.length,
                          this.renderLimit + PHOTO_BATCH_SIZE
                        ))}
                    >
                      Load more (${this.photos.length - this.renderLimit} remaining)
                    </md-filled-tonal-button>
                  </div>
                `
              : nothing}
          `}

      ${activePhoto && this.viewerIndex !== null
        ? html`
            <div class="lightbox" role="dialog" aria-label="Photo viewer">
              <div class="lb-top">
                <md-icon-button
                  aria-label="Close photo viewer"
                  @click=${() => (this.viewerIndex = null)}
                >
                  <span class="m3-icon">close</span>
                </md-icon-button>
                <span class="title-small">
                  ${this.viewerIndex + 1} / ${this.photos.length}
                </span>
                <div style="display:flex;align-items:center;">
                  <md-icon-button
                    aria-label="Download original photo"
                    @click=${() => downloadOriginalPhoto(activePhoto)}
                  >
                    <span class="m3-icon">download</span>
                  </md-icon-button>
                  <md-icon-button
                    aria-label="Share photo"
                    @click=${() => void this.shareSinglePhoto(activePhoto)}
                  >
                    <span class="m3-icon">share</span>
                  </md-icon-button>
                  ${!this.readonly
                    ? html`
                        <md-icon-button
                          aria-label="Delete photo"
                          @click=${() => this.requestDelete(activePhoto)}
                        >
                          <span class="m3-icon">delete</span>
                        </md-icon-button>
                      `
                    : nothing}
                </div>
              </div>

              <div class="lb-stage">
                <img
                  src=${resolvePhotoFullSrc(activePhoto)}
                  alt=${activePhoto.fileName}
                />
              </div>

              <div class="lb-bottom">
                <div style="min-width:0;">
                  <div
                    class="body-medium"
                    style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"
                  >
                    ${activePhoto.fileName}
                  </div>
                  <div class="body-small" style="opacity:0.75;">
                    ${formatBytes(activePhoto.size)}
                  </div>
                </div>
                ${this.photos.length > 1
                  ? html`
                      <div class="lb-nav">
                        <md-icon-button
                          aria-label="Previous photo"
                          @click=${() =>
                            (this.viewerIndex =
                              (this.viewerIndex! - 1 + this.photos.length) % this.photos.length)}
                        >
                          <span class="m3-icon">chevron_left</span>
                        </md-icon-button>
                        <md-icon-button
                          aria-label="Next photo"
                          @click=${() =>
                            (this.viewerIndex = (this.viewerIndex! + 1) % this.photos.length)}
                        >
                          <span class="m3-icon">chevron_right</span>
                        </md-icon-button>
                      </div>
                    `
                  : nothing}
              </div>
            </div>
          `
        : nothing}
    `;
  }
}
