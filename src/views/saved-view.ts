import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import '@material/web/button/filled-tonal-button.js';
import '@material/web/ripple/ripple.js';
import { Album, MediaItem, MultiAlbum, MultiAlbumEvent, Route } from '../types/media.ts';
import { blobUrlCache, KIND_META } from '../utils/format.ts';
import { resolvePhotoThumbSrc } from '../api/api.ts';
import { sharedStyles } from '../styles/shared.ts';
import { isPhoneLayout } from '../utils/viewport.ts';

@customElement('vault-saved-view')
export class VaultSavedView extends LitElement {
  @property({ type: Array }) items: MediaItem[] = [];
  @property({ type: Array }) albums: Album[] = [];
  @property({ type: Array }) multiAlbums: MultiAlbum[] = [];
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
        gap: 16px;
      }

      .saved-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 14px;
      }

      .saved-card {
        position: relative;
        border-radius: var(--md-sys-shape-corner-card);
        background: var(--neu-bg);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-raised);
        padding: 7px 7px 0;
        overflow: hidden;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        transition:
          transform var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
          box-shadow var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard);
      }

      .saved-card:active {
        transform: scale(0.975);
        box-shadow: var(--neu-shadow-inset);
      }

      .saved-thumb {
        position: relative;
        width: 100%;
        height: 134px;
        border-radius: var(--md-sys-shape-corner-large);
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-inset-sm);
        color: var(--md-sys-color-primary);
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
      }

      .saved-thumb img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }

      .unfav-btn {
        position: absolute;
        top: 8px;
        right: 8px;
        width: 32px;
        height: 32px;
        border: none;
        border-radius: var(--md-sys-shape-corner-full);
        background-color: rgba(255, 255, 255, 0.92);
        backdrop-filter: blur(8px);
        color: var(--md-sys-color-tertiary);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        z-index: 2;
      }

      .saved-body {
        padding: 10px 12px 12px;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }

      .ellipsis {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      :host([desktop]) {
        padding: 14px 24px 96px;
      }

      :host([desktop]) .saved-grid {
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 16px;
      }

      :host([desktop]) .saved-thumb {
        height: auto;
        aspect-ratio: 4 / 3;
      }
    `,
  ];

  private navigate(route: Route) {
    this.dispatchEvent(new CustomEvent('navigate', { detail: { route }, bubbles: true, composed: true }));
  }

  render() {
    const favItems = this.items.filter((i) => i.favorite);
    const favAlbums = this.albums.filter((a) => a.favorite);
    const favMulti = this.multiAlbums.filter((m) => m.favorite);
    const favEvents: { multiAlbumId: string; multiName: string; event: MultiAlbumEvent }[] = [];
    for (const m of this.multiAlbums) {
      for (const ev of m.events ?? []) {
        if (ev.favorite) favEvents.push({ multiAlbumId: m.id, multiName: m.name, event: ev });
      }
    }

    const total = favItems.length + favAlbums.length + favMulti.length + favEvents.length;

    if (total === 0) {
      return html`
        <div class="empty-state" style="margin-top: 8px;">
          <div class="empty-icon"><span class="m3-icon">favorite</span></div>
          <div class="title-medium">Nothing saved yet</div>
          <div class="body-medium" style="color:var(--md-sys-color-on-surface-variant);">
            Tap the heart icon on any gallery entry, album, collection, or event to keep it here.
          </div>
          <md-filled-tonal-button @click=${() => this.navigate({ screen: 'gallery', filterKind: 'all' })}>
            <span slot="icon" class="m3-icon">photo_library</span>
            Browse gallery
          </md-filled-tonal-button>
        </div>
      `;
    }

    return html`
      <div class="stack">
        ${favItems.length > 0
          ? html`
              <div class="title-small" style="color:var(--md-sys-color-on-surface-variant);">
                Gallery (${favItems.length})
              </div>
              <div class="saved-grid">
                ${favItems.map((item) => {
                  const isImg =
                    item.blob &&
                    (item.mimeType.startsWith('image/') ||
                      item.kind === 'photo' ||
                      item.kind === 'gallery');
                  const url =
                    item.coverUrl ||
                    (isImg
                      ? blobUrlCache.getUrl(item.id, item.blob)
                      : item.photos?.[0]
                        ? resolvePhotoThumbSrc(item.photos[0])
                        : undefined);
                  const sub = [item.eventDate, item.location].filter(Boolean).join(' · ');
                  return html`
                    <div
                      class="saved-card"
                      @click=${() => this.navigate({ screen: 'item-detail', itemId: item.id })}
                    >
                      <md-ripple></md-ripple>
                      <div class="saved-thumb">
                        ${url
                          ? html`<img src=${url} alt=${item.title} />`
                          : html`<span class="m3-icon" style="font-size:34px;"
                              >${KIND_META[item.kind].icon}</span
                            >`}
                        <button
                          type="button"
                          class="unfav-btn"
                          aria-label="Remove from saved"
                          @click=${(e: Event) => {
                            e.stopPropagation();
                            this.dispatchEvent(
                              new CustomEvent('toggle-item-favorite', {
                                detail: { item },
                                bubbles: true,
                                composed: true,
                              })
                            );
                          }}
                        >
                          <span class="m3-icon filled" style="font-size:17px;">favorite</span>
                        </button>
                      </div>
                      <div class="saved-body">
                        <span class="title-small ellipsis">${item.title}</span>
                        ${sub
                          ? html`
                              <span class="body-small ellipsis" style="color:var(--md-sys-color-on-surface-variant);">
                                ${sub}
                              </span>
                            `
                          : nothing}
                      </div>
                    </div>
                  `;
                })}
              </div>
            `
          : nothing}

        ${favAlbums.length > 0
          ? html`
              <div class="title-small" style="color:var(--md-sys-color-on-surface-variant);">
                Albums (${favAlbums.length})
              </div>
              <div class="saved-grid">
                ${favAlbums.map((alb) => {
                  const url =
                    alb.coverUrl ||
                    alb.heroUrl ||
                    (alb.posterBlob
                      ? blobUrlCache.getUrl(`alb_poster_${alb.id}`, alb.posterBlob)
                      : alb.photos?.[0]
                        ? resolvePhotoThumbSrc(alb.photos[0])
                        : undefined);
                  const sub = [alb.eventDate, alb.location].filter(Boolean).join(' · ');
                  return html`
                    <div
                      class="saved-card"
                      @click=${() => this.navigate({ screen: 'album-detail', albumId: alb.id })}
                    >
                      <md-ripple></md-ripple>
                      <div class="saved-thumb">
                        ${url
                          ? html`<img src=${url} alt=${alb.name} />`
                          : html`<span class="m3-icon filled" style="font-size:36px;">photo_album</span>`}
                        <button
                          type="button"
                          class="unfav-btn"
                          aria-label="Remove album from saved"
                          @click=${(e: Event) => {
                            e.stopPropagation();
                            this.dispatchEvent(
                              new CustomEvent('toggle-album-favorite', {
                                detail: { album: alb },
                                bubbles: true,
                                composed: true,
                              })
                            );
                          }}
                        >
                          <span class="m3-icon filled" style="font-size:17px;">favorite</span>
                        </button>
                      </div>
                      <div class="saved-body">
                        <span class="title-small ellipsis">${alb.name}</span>
                        ${sub
                          ? html`
                              <span class="body-small ellipsis" style="color:var(--md-sys-color-on-surface-variant);">
                                ${sub}
                              </span>
                            `
                          : nothing}
                      </div>
                    </div>
                  `;
                })}
              </div>
            `
          : nothing}

        ${favMulti.length > 0 || favEvents.length > 0
          ? html`
              <div class="title-small" style="color:var(--md-sys-color-on-surface-variant);">
                Multiple albums & events (${favMulti.length + favEvents.length})
              </div>
              <div class="saved-grid">
                ${favMulti.map((multi) => {
                  const url =
                    multi.coverUrl ||
                    (multi.posterBlob
                      ? blobUrlCache.getUrl(`multi_poster_${multi.id}`, multi.posterBlob)
                      : undefined);
                  const sub = [multi.eventDate, multi.location].filter(Boolean).join(' · ');
                  return html`
                    <div
                      class="saved-card"
                      @click=${() =>
                        this.navigate({ screen: 'multi-album-detail', multiAlbumId: multi.id })}
                    >
                      <md-ripple></md-ripple>
                      <div class="saved-thumb">
                        ${url
                          ? html`<img src=${url} alt=${multi.name} />`
                          : html`<span class="m3-icon filled" style="font-size:36px;">layers</span>`}
                        <button
                          type="button"
                          class="unfav-btn"
                          aria-label="Remove collection from saved"
                          @click=${(e: Event) => {
                            e.stopPropagation();
                            this.dispatchEvent(
                              new CustomEvent('toggle-multi-album-favorite', {
                                detail: { multiAlbum: multi },
                                bubbles: true,
                                composed: true,
                              })
                            );
                          }}
                        >
                          <span class="m3-icon filled" style="font-size:17px;">favorite</span>
                        </button>
                      </div>
                      <div class="saved-body">
                        <span class="title-small ellipsis">${multi.name}</span>
                        ${sub
                          ? html`
                              <span class="body-small ellipsis" style="color:var(--md-sys-color-on-surface-variant);">
                                ${sub}
                              </span>
                            `
                          : nothing}
                      </div>
                    </div>
                  `;
                })}
                ${favEvents.map(({ multiAlbumId, event }) => {
                  const url =
                    event.coverUrl ||
                    (event.posterBlob
                      ? blobUrlCache.getUrl(`mev_poster_${event.id}`, event.posterBlob)
                      : event.photos?.[0]
                        ? resolvePhotoThumbSrc(event.photos[0])
                        : undefined);
                  const sub = [event.eventDate, event.location].filter(Boolean).join(' · ');
                  return html`
                    <div
                      class="saved-card"
                      @click=${() =>
                        this.navigate({
                          screen: 'multi-event-detail',
                          multiAlbumId,
                          eventId: event.id,
                        })}
                    >
                      <md-ripple></md-ripple>
                      <div class="saved-thumb">
                        ${url
                          ? html`<img src=${url} alt=${event.name} />`
                          : html`<span class="m3-icon filled" style="font-size:36px;">calendar_month</span>`}
                        <button
                          type="button"
                          class="unfav-btn"
                          aria-label="Remove event from saved"
                          @click=${(e: Event) => {
                            e.stopPropagation();
                            this.dispatchEvent(
                              new CustomEvent('toggle-multi-event-favorite', {
                                detail: { multiAlbumId, event },
                                bubbles: true,
                                composed: true,
                              })
                            );
                          }}
                        >
                          <span class="m3-icon filled" style="font-size:17px;">favorite</span>
                        </button>
                      </div>
                      <div class="saved-body">
                        <span class="title-small ellipsis">${event.name}</span>
                        ${sub
                          ? html`
                              <span class="body-small ellipsis" style="color:var(--md-sys-color-on-surface-variant);">
                                ${sub}
                              </span>
                            `
                          : nothing}
                      </div>
                    </div>
                  `;
                })}
              </div>
            `
          : nothing}
      </div>
    `;
  }
}
