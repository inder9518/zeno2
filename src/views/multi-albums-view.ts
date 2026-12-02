import { LitElement, PropertyValues, css, html, nothing } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import '@material/web/button/filled-button.js';
import '@material/web/button/filled-tonal-button.js';
import '@material/web/button/outlined-button.js';
import '@material/web/iconbutton/icon-button.js';
import '@material/web/list/list.js';
import '@material/web/list/list-item.js';
import '@material/web/chips/filter-chip.js';
import '@material/web/ripple/ripple.js';
import { Album, MediaItem, MultiAlbum, MultiAlbumEvent, Route, UploadedPhoto } from '../types/media.ts';
import { blobUrlCache, downloadBlob, KIND_META } from '../utils/format.ts';
import { resolvePhotoThumbSrc } from '../api/api.ts';
import { sharedStyles } from '../styles/shared.ts';
import { isPhoneLayout } from '../utils/viewport.ts';
import '../components/photo-gallery.ts';
import type { VaultPhotoGallery } from '../components/photo-gallery.ts';

@customElement('vault-multi-albums-view')
export class VaultMultiAlbumsView extends LitElement {
  @property({ type: Array }) multiAlbums: MultiAlbum[] = [];
  @property({ type: Array }) albums: Album[] = [];
  @property({ type: Array }) items: MediaItem[] = [];
  @property({ type: String }) multiAlbumId?: string;
  @property({ type: String }) eventId?: string;
  @property({ type: Boolean, reflect: true }) desktop = !isPhoneLayout();

  @query('vault-photo-gallery') private photoGalleryEl?: VaultPhotoGallery;

  @state() private reelActive = false;
  @state() private reelIndex = 0;
  @state() private reelPlaying = false;
  @state() private selectedIds: string[] = [];
  @state() private selectMode = false;
  private reelTimer?: number;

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

      .multi-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 14px;
      }

      .multi-card {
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

      .multi-card.selected {
        border: 2px solid var(--md-sys-color-primary);
        box-shadow: var(--neu-shadow-inset);
      }

      .multi-card:active,
      .event-card:active {
        transform: scale(0.975);
        box-shadow: var(--neu-shadow-inset);
      }

      .multi-cover {
        position: relative;
        width: 100%;
        height: 144px;
        border-radius: var(--md-sys-shape-corner-large);
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-inset-sm);
        color: var(--md-sys-color-tertiary);
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
      }

      .multi-cover img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }

      .glass-pill {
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

      .multi-card-body {
        padding: 10px 12px 12px;
        display: flex;
        flex-direction: column;
        gap: 3px;
      }

      .hero-card {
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

      .hero-inner {
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .events-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 14px;
      }

      .event-card {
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

      .event-thumb {
        position: relative;
        width: 100%;
        height: 138px;
        border-radius: var(--md-sys-shape-corner-large);
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-inset-sm);
        color: var(--md-sys-color-primary);
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
      }

      .event-thumb img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }

      .event-card-body {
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

      .reel-stage {
        border-radius: var(--md-sys-shape-corner-extra-large);
        background-color: var(--md-sys-color-inverse-surface);
        color: var(--md-sys-color-inverse-on-surface);
        overflow: hidden;
        margin-bottom: 16px;
        box-shadow: var(--md-sys-elevation-level2);
      }

      .reel-media {
        width: 100%;
        height: 220px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 16px;
        text-align: center;
        gap: 8px;
      }

      .reel-media img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }

      .reel-controls {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 8px 12px;
        background-color: rgba(0, 0, 0, 0.28);
      }

      .reel-controls md-icon-button {
        --md-icon-button-icon-color: var(--md-sys-color-inverse-on-surface);
      }

      .actions-row {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
      }

      .section-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin: 14px 0 10px;
      }

      :host([desktop]) {
        padding: 14px 24px 96px;
      }

      :host([desktop]) .multi-grid,
      :host([desktop]) .events-grid {
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 16px;
      }

      :host([desktop]) .multi-cover,
      :host([desktop]) .event-thumb {
        height: auto;
        aspect-ratio: 4 / 3;
      }

      :host([desktop]) .hero-card {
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
    if (
      (changed.has('multiAlbumId') || changed.has('eventId') || changed.has('multiAlbums')) &&
      this.multiAlbumId &&
      this.eventId
    ) {
      const m = this.multiAlbums.find((x) => x.id === this.multiAlbumId);
      const ev = m?.events?.find((e) => e.id === this.eventId);
      if (ev && !ev.photosLoaded) {
        this.dispatchEvent(
          new CustomEvent('request-load-multi-event-photos', {
            detail: { multiAlbumId: this.multiAlbumId, eventId: this.eventId },
            bubbles: true,
            composed: true,
          })
        );
      }
    }
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.stopReelTimer();
  }

  private stopReelTimer() {
    if (this.reelTimer) {
      clearInterval(this.reelTimer);
      this.reelTimer = undefined;
    }
    this.reelPlaying = false;
  }

  private togglePlayReel(total: number) {
    if (total <= 1) return;
    if (this.reelPlaying) {
      this.stopReelTimer();
    } else {
      this.reelPlaying = true;
      this.reelTimer = window.setInterval(() => {
        this.reelIndex = (this.reelIndex + 1) % total;
      }, 3000);
    }
  }

  private navigate(route: Route) {
    this.dispatchEvent(new CustomEvent('navigate', { detail: { route }, bubbles: true, composed: true }));
  }

  private getCombinedItems(multi: MultiAlbum): MediaItem[] {
    const albumSet = new Set(multi.albumIds);
    return this.items.filter((item) => item.albumIds.some((id) => albumSet.has(id)));
  }

  private toggleSelect(id: string) {
    this.selectedIds = this.selectedIds.includes(id)
      ? this.selectedIds.filter((i) => i !== id)
      : [...this.selectedIds, id];
  }

  private handleMultiTap(multi: MultiAlbum) {
    if (this.selectMode) {
      this.toggleSelect(multi.id);
    } else {
      this.navigate({ screen: 'multi-album-detail', multiAlbumId: multi.id });
    }
  }

  private bulkFavorite() {
    this.dispatchEvent(
      new CustomEvent('bulk-favorite-multi', {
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
      new CustomEvent('bulk-share-multi', {
        detail: { ids: this.selectedIds },
        bubbles: true,
        composed: true,
      })
    );
  }

  private bulkDelete() {
    this.dispatchEvent(
      new CustomEvent('bulk-delete-multi', {
        detail: { ids: this.selectedIds },
        bubbles: true,
        composed: true,
      })
    );
    this.selectMode = false;
    this.selectedIds = [];
  }

  private renderList() {
    return html`
      <div class="top-actions">
        <span class="title-small" style="color:var(--md-sys-color-on-surface-variant);">
          ${this.multiAlbums.length} ${this.multiAlbums.length === 1 ? 'collection' : 'collections'}
        </span>
        <div class="top-right">
          ${this.multiAlbums.length > 0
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
              this.dispatchEvent(
                new CustomEvent('open-create-multi-album', { bubbles: true, composed: true })
              )}
          >
            <span slot="icon" class="m3-icon">layers</span>
            New multiple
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

      ${this.multiAlbums.length === 0
        ? html`
            <div class="empty-state">
              <div class="empty-icon"><span class="m3-icon filled">layers</span></div>
              <div class="title-medium">No multiple albums yet</div>
              <div class="body-medium" style="color:var(--md-sys-color-on-surface-variant);">
                Create a multi-album collection and add multiple events with posters, dates, and
                locations inside.
              </div>
              <md-filled-tonal-button
                @click=${() =>
                  this.dispatchEvent(
                    new CustomEvent('open-create-multi-album', { bubbles: true, composed: true })
                  )}
              >
                <span slot="icon" class="m3-icon">add_circle</span>
                Create multiple
              </md-filled-tonal-button>
            </div>
          `
        : html`
            <div class="multi-grid">
              ${this.multiAlbums.map((multi) => {
                const eventsCount = (multi.events ?? []).length;
                const selected = this.selectedIds.includes(multi.id);
                const posterUrl =
                  multi.coverUrl ||
                  (multi.posterBlob
                    ? blobUrlCache.getUrl(`multi_poster_${multi.id}`, multi.posterBlob)
                    : multi.events?.[0]?.coverUrl ||
                      (multi.events?.[0]?.posterBlob
                        ? blobUrlCache.getUrl(
                            `mev_poster_${multi.events[0].id}`,
                            multi.events[0].posterBlob
                          )
                        : undefined));
                const subParts = [multi.eventDate, multi.location].filter(Boolean).join(' · ');
                return html`
                  <button
                    type="button"
                    class="multi-card ${selected ? 'selected' : ''}"
                    @click=${() => this.handleMultiTap(multi)}
                  >
                    <md-ripple></md-ripple>
                    <div class="multi-cover">
                      ${posterUrl
                        ? html`<img src=${posterUrl} alt=${multi.name} />`
                        : html`<span class="m3-icon filled" style="font-size:38px;">layers</span>`}
                      <div class="glass-pill label-small">
                        <span class="m3-icon" style="font-size:13px;">calendar_month</span>
                        ${eventsCount}
                      </div>
                      ${this.selectMode
                        ? html`
                            <div class="fav-pill" style="color:var(--md-sys-color-primary);">
                              <span class="m3-icon ${selected ? 'filled' : ''}" style="font-size:18px;">
                                ${selected ? 'check_circle' : 'radio_button_unchecked'}
                              </span>
                            </div>
                          `
                        : multi.favorite
                          ? html`
                              <div class="fav-pill">
                                <span class="m3-icon filled" style="font-size:17px;">favorite</span>
                              </div>
                            `
                          : nothing}
                    </div>
                    <div class="multi-card-body">
                      <span class="title-small ellipsis">${multi.name}</span>
                      ${subParts
                        ? html`
                            <span class="body-small ellipsis" style="color:var(--md-sys-color-on-surface-variant);">
                              ${subParts}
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

  private renderEventDetail(multi: MultiAlbum, ev: MultiAlbumEvent) {
    const posterUrl =
      ev.coverUrl ||
      (ev.posterBlob ? blobUrlCache.getUrl(`mev_poster_${ev.id}`, ev.posterBlob) : undefined);

    return html`
      <div class="hero-card">
        <div class="hero-cover" style="height:256px;">
          ${posterUrl
            ? html`<img src=${posterUrl} alt=${ev.name} />`
            : html`<span class="m3-icon filled" style="font-size:48px;">calendar_month</span>`}
          <button
            type="button"
            class="hero-fav-btn"
            aria-label=${ev.favorite ? 'Remove favorite' : 'Favorite event'}
            @click=${() =>
              this.dispatchEvent(
                new CustomEvent('toggle-multi-event-favorite', {
                  detail: { multiAlbumId: multi.id, event: ev },
                  bubbles: true,
                  composed: true,
                })
              )}
          >
            <md-ripple></md-ripple>
            <span class="m3-icon ${ev.favorite ? 'filled' : ''}">favorite</span>
          </button>
          ${ev.eventDate || ev.location
            ? html`
                <div class="poster-overlay ${posterUrl ? '' : 'no-image'}">
                  ${ev.eventDate
                    ? html`<div class="body-medium">Date: ${ev.eventDate}</div>`
                    : nothing}
                  ${ev.location
                    ? html`
                        <div style="display:flex;align-items:center;gap:4px;" class="title-small">
                          <span class="m3-icon" style="font-size:16px;">location_on</span>
                          <span>${ev.location}</span>
                        </div>
                      `
                    : nothing}
                </div>
              `
            : nothing}
        </div>

        <div class="hero-inner">
          <div>
            <div class="label-medium" style="color:var(--md-sys-color-primary);">
              ${multi.name} · Event
            </div>
            <div class="title-large">${ev.name}</div>
          </div>

          ${ev.description
            ? html`<div class="body-large" style="white-space:pre-wrap;">${ev.description}</div>`
            : nothing}

          <div class="actions-row">
            <md-filled-tonal-button
              @click=${() =>
                this.dispatchEvent(
                  new CustomEvent('open-edit-multi-event', {
                    detail: { multiAlbumId: multi.id, event: ev },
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
                  new CustomEvent('share-multi-event', {
                    detail: { multiAlbum: multi, event: ev },
                    bubbles: true,
                    composed: true,
                  })
                )}
            >
              <span slot="icon" class="m3-icon">share</span>
              Share
            </md-outlined-button>

            ${ev.posterBlob
              ? html`
                  <md-icon-button
                    aria-label="Download poster"
                    @click=${() =>
                      downloadBlob(ev.posterBlob!, ev.posterName || `${ev.name || 'event'}.jpg`)}
                  >
                    <span class="m3-icon">download</span>
                  </md-icon-button>
                `
              : nothing}

            <md-icon-button
              aria-label="Delete event"
              @click=${() =>
                this.dispatchEvent(
                  new CustomEvent('delete-multi-event', {
                    detail: { multiAlbumId: multi.id, event: ev },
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
        .photos=${ev.photos ?? []}
        .ownerTitle=${ev.name}
        @upload-photos=${(e: CustomEvent<{ photos: UploadedPhoto[] }>) =>
          this.dispatchEvent(
            new CustomEvent('upload-multi-event-photos', {
              detail: { multiAlbumId: multi.id, event: ev, photos: e.detail.photos },
              bubbles: true,
              composed: true,
            })
          )}
        @delete-photo=${(e: CustomEvent<{ photo: UploadedPhoto }>) =>
          this.dispatchEvent(
            new CustomEvent('delete-multi-event-photo', {
              detail: { multiAlbumId: multi.id, event: ev, photo: e.detail.photo },
              bubbles: true,
              composed: true,
            })
          )}
      ></vault-photo-gallery>
    `;
  }

  private renderDetail(multi: MultiAlbum) {
    const linkedAlbums = this.albums.filter((a) => multi.albumIds.includes(a.id));
    const combinedItems = this.getCombinedItems(multi);
    const events = multi.events ?? [];
    const reelSlides: { title: string; subtitle?: string; url?: string; icon: string }[] = [
      ...events.map((ev) => ({
        title: ev.name,
        subtitle: [ev.eventDate, ev.location].filter(Boolean).join(' · ') || undefined,
        url:
          ev.coverUrl ||
          (ev.posterBlob
            ? blobUrlCache.getUrl(`mev_poster_${ev.id}`, ev.posterBlob)
            : ev.photos?.[0]
              ? resolvePhotoThumbSrc(ev.photos[0])
              : undefined),
        icon: 'event',
      })),
      ...combinedItems.map((it) => ({
        title: it.title,
        subtitle: [it.eventDate, it.location].filter(Boolean).join(' · ') || undefined,
        url:
          it.coverUrl ||
          (it.blob &&
          (it.mimeType.startsWith('image/') || it.kind === 'photo' || it.kind === 'gallery')
            ? blobUrlCache.getUrl(it.id, it.blob)
            : undefined),
        icon: KIND_META[it.kind].icon,
      })),
    ];
    const safeIdx = reelSlides.length > 0 ? this.reelIndex % reelSlides.length : 0;
    const activeSlide = reelSlides[safeIdx];
    const posterUrl =
      multi.coverUrl ||
      (multi.posterBlob
        ? blobUrlCache.getUrl(`multi_poster_${multi.id}`, multi.posterBlob)
        : undefined);

    return html`
      <div class="hero-card">
        <div class="hero-cover">
          ${posterUrl
            ? html`<img src=${posterUrl} alt=${multi.name} />`
            : html`<span class="m3-icon filled" style="font-size:48px;">layers</span>`}
          <button
            type="button"
            class="hero-fav-btn"
            aria-label="Favorite collection"
            @click=${() =>
              this.dispatchEvent(
                new CustomEvent('toggle-multi-album-favorite', {
                  detail: { multiAlbum: multi },
                  bubbles: true,
                  composed: true,
                })
              )}
          >
            <md-ripple></md-ripple>
            <span class="m3-icon ${multi.favorite ? 'filled' : ''}">favorite</span>
          </button>
          ${multi.eventDate || multi.location
            ? html`
                <div class="poster-overlay ${posterUrl ? '' : 'no-image'}">
                  ${multi.eventDate
                    ? html`<div class="body-medium">Date: ${multi.eventDate}</div>`
                    : nothing}
                  ${multi.location
                    ? html`
                        <div style="display:flex;align-items:center;gap:4px;" class="title-small">
                          <span class="m3-icon" style="font-size:16px;">location_on</span>
                          <span>${multi.location}</span>
                        </div>
                      `
                    : nothing}
                </div>
              `
            : nothing}
        </div>

        <div class="hero-inner">
          <div>
            <div class="label-medium" style="color:var(--md-sys-color-primary);">
              ${events.length} ${events.length === 1 ? 'event' : 'events'}${linkedAlbums.length > 0
                ? ` · ${linkedAlbums.length} ${linkedAlbums.length === 1 ? 'album' : 'albums'}`
                : ''}
            </div>
            <div class="title-large">${multi.name}</div>
          </div>

          ${multi.description
            ? html`<div class="body-medium">${multi.description}</div>`
            : nothing}

          ${linkedAlbums.length > 0
            ? html`
                <div class="chip-row">
                  ${linkedAlbums.map(
                    (alb) => html`
                      <md-filter-chip
                        label=${alb.name}
                        selected
                        @click=${() => this.navigate({ screen: 'album-detail', albumId: alb.id })}
                      ></md-filter-chip>
                    `
                  )}
                </div>
              `
            : nothing}

          <div class="actions-row">
            <md-filled-tonal-button
              @click=${() =>
                this.dispatchEvent(
                  new CustomEvent('open-create-multi-event', {
                    detail: { multiAlbumId: multi.id },
                    bubbles: true,
                    composed: true,
                  })
                )}
            >
              <span slot="icon" class="m3-icon">add</span>
              Add event
            </md-filled-tonal-button>

            ${reelSlides.length > 0
              ? html`
                  <md-filled-button
                    @click=${() => {
                      this.reelActive = !this.reelActive;
                      if (!this.reelActive) this.stopReelTimer();
                    }}
                  >
                    <span slot="icon" class="m3-icon">${this.reelActive ? 'stop' : 'play_arrow'}</span>
                    ${this.reelActive ? 'Close reel' : 'Play reel'}
                  </md-filled-button>
                `
              : nothing}

            <md-outlined-button
              @click=${() =>
                this.dispatchEvent(
                  new CustomEvent('open-edit-multi-album', {
                    detail: { multiAlbum: multi },
                    bubbles: true,
                    composed: true,
                  })
                )}
            >
              <span slot="icon" class="m3-icon">edit</span>
              Edit
            </md-outlined-button>

            <md-icon-button
              aria-label="Share collection"
              @click=${() =>
                this.dispatchEvent(
                  new CustomEvent('share-multi-album', {
                    detail: { multiAlbum: multi },
                    bubbles: true,
                    composed: true,
                  })
                )}
            >
              <span class="m3-icon">share</span>
            </md-icon-button>

            <md-icon-button
              aria-label="Delete collection"
              @click=${() =>
                this.dispatchEvent(
                  new CustomEvent('delete-multi-album', {
                    detail: { multiAlbum: multi },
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

      ${this.reelActive && activeSlide
        ? html`
            <div class="reel-stage">
              <div class="reel-media">
                ${activeSlide.url
                  ? html`<img src=${activeSlide.url} alt=${activeSlide.title} />`
                  : html`
                      <span class="m3-icon" style="font-size:44px;color:var(--md-sys-color-inverse-primary);">
                        ${activeSlide.icon}
                      </span>
                      <div class="title-medium">${activeSlide.title}</div>
                      ${activeSlide.subtitle
                        ? html`<div class="body-small" style="opacity:0.85;">${activeSlide.subtitle}</div>`
                        : nothing}
                    `}
              </div>
              <div class="reel-controls">
                <md-icon-button
                  aria-label="Previous item"
                  @click=${() =>
                    (this.reelIndex = (safeIdx - 1 + reelSlides.length) % reelSlides.length)}
                >
                  <span class="m3-icon">skip_previous</span>
                </md-icon-button>
                <div style="text-align:center;">
                  <div class="label-large">${activeSlide.title}</div>
                  <div class="label-medium" style="opacity:0.8;">
                    ${safeIdx + 1} / ${reelSlides.length}
                  </div>
                </div>
                <div style="display:flex;align-items:center;">
                  <md-icon-button
                    aria-label=${this.reelPlaying ? 'Pause reel' : 'Auto-play reel'}
                    @click=${() => this.togglePlayReel(reelSlides.length)}
                  >
                    <span class="m3-icon">${this.reelPlaying ? 'pause' : 'play_arrow'}</span>
                  </md-icon-button>
                  <md-icon-button
                    aria-label="Next item"
                    @click=${() => (this.reelIndex = (safeIdx + 1) % reelSlides.length)}
                  >
                    <span class="m3-icon">skip_next</span>
                  </md-icon-button>
                </div>
              </div>
            </div>
          `
        : nothing}

      <div class="section-row">
        <span class="title-small" style="color:var(--md-sys-color-on-surface-variant);">
          Events (${events.length})
        </span>
      </div>

      ${events.length === 0
        ? html`
            <div class="empty-state">
              <div class="empty-icon"><span class="m3-icon filled">calendar_month</span></div>
              <div class="title-medium">No events yet</div>
              <div class="body-medium" style="color:var(--md-sys-color-on-surface-variant);">
                Add multiple events with Name, Poster, Date, and Location inside this collection.
              </div>
              <md-filled-tonal-button
                @click=${() =>
                  this.dispatchEvent(
                    new CustomEvent('open-create-multi-event', {
                      detail: { multiAlbumId: multi.id },
                      bubbles: true,
                      composed: true,
                    })
                  )}
              >
                <span slot="icon" class="m3-icon">add_circle</span>
                Add event
              </md-filled-tonal-button>
            </div>
          `
        : html`
            <div class="events-grid">
              ${events.map((ev) => {
                const evUrl =
                  ev.coverUrl ||
                  (ev.posterBlob
                    ? blobUrlCache.getUrl(`mev_poster_${ev.id}`, ev.posterBlob)
                    : ev.photos?.[0]
                      ? resolvePhotoThumbSrc(ev.photos[0])
                      : undefined);
                const photoCount = ev.realPhotoCount ?? ev.photos?.length ?? 0;
                const sub = [ev.eventDate, ev.location].filter(Boolean).join(' · ');
                return html`
                  <button
                    type="button"
                    class="event-card"
                    @click=${() =>
                      this.navigate({
                        screen: 'multi-event-detail',
                        multiAlbumId: multi.id,
                        eventId: ev.id,
                      })}
                  >
                    <md-ripple></md-ripple>
                    <div class="event-thumb">
                      ${evUrl
                        ? html`<img src=${evUrl} alt=${ev.name} />`
                        : html`<span class="m3-icon filled" style="font-size:36px;">calendar_month</span>`}
                      ${photoCount > 0
                        ? html`
                            <div class="glass-pill label-small" style="top:8px;left:8px;padding:3px 8px;">
                              <span class="m3-icon" style="font-size:13px;">photo_library</span>
                              ${photoCount}
                            </div>
                          `
                        : nothing}
                      ${ev.favorite
                        ? html`
                            <div class="fav-pill" style="top:8px;right:8px;width:28px;height:28px;">
                              <span class="m3-icon filled" style="font-size:16px;">favorite</span>
                            </div>
                          `
                        : nothing}
                    </div>
                    <div class="event-card-body">
                      <span class="title-small ellipsis">${ev.name}</span>
                      ${sub
                        ? html`
                            <span class="body-small ellipsis" style="color:var(--md-sys-color-on-surface-variant);">
                              ${sub}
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

  render() {
    if (this.multiAlbumId) {
      const multi = this.multiAlbums.find((m) => m.id === this.multiAlbumId);
      if (!multi) {
        return html`
          <div class="empty-state">
            <div class="title-medium">Collection not found</div>
            <md-filled-tonal-button @click=${() => this.navigate({ screen: 'multi-albums' })}>
              Back to multiple albums
            </md-filled-tonal-button>
          </div>
        `;
      }
      if (this.eventId) {
        const ev = (multi.events ?? []).find((e) => e.id === this.eventId);
        if (!ev) {
          return html`
            <div class="empty-state">
              <div class="title-medium">Event not found</div>
              <md-filled-tonal-button
                @click=${() =>
                  this.navigate({ screen: 'multi-album-detail', multiAlbumId: multi.id })}
              >
                Back to ${multi.name}
              </md-filled-tonal-button>
            </div>
          `;
        }
        return this.renderEventDetail(multi, ev);
      }
      return this.renderDetail(multi);
    }
    return this.renderList();
  }
}
