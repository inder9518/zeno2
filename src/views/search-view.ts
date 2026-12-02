import { LitElement, css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import '@material/web/chips/filter-chip.js';
import '@material/web/iconbutton/icon-button.js';
import '@material/web/list/list.js';
import '@material/web/list/list-item.js';
import { Album, MediaItem, MediaKind, MultiAlbum, Route } from '../types/media.ts';
import {
  blobUrlCache,
  KIND_META,
  matchesAlbumQuery,
  matchesItemQuery,
  matchesMultiAlbumQuery,
} from '../utils/format.ts';
import { resolvePhotoThumbSrc } from '../api/api.ts';
import { sharedStyles } from '../styles/shared.ts';
import { isPhoneLayout } from '../utils/viewport.ts';

const KINDS: { key: MediaKind | 'all'; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'gallery', label: 'Gallery' },
  { key: 'photo', label: 'Photos' },
];

@customElement('vault-search-view')
export class VaultSearchView extends LitElement {
  @property({ type: Array }) items: MediaItem[] = [];
  @property({ type: Array }) albums: Album[] = [];
  @property({ type: Array }) multiAlbums: MultiAlbum[] = [];
  @property({ type: String }) initialQuery = '';
  @property({ type: Boolean }) voiceListening = false;
  @property({ type: Boolean, reflect: true }) desktop = !isPhoneLayout();

  @state() private query = '';
  @state() private kindFilter: MediaKind | 'all' = 'all';

  updated(changed: Map<string, unknown>) {
    if (changed.has('initialQuery') && this.initialQuery) {
      this.query = this.initialQuery;
    }
  }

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

      .group-label {
        color: var(--md-sys-color-on-surface-variant);
        padding: 2px 4px;
      }

      :host([desktop]) {
        padding: 14px 24px 96px;
      }
    `,
  ];

  private navigate(route: Route) {
    this.dispatchEvent(new CustomEvent('navigate', { detail: { route }, bubbles: true, composed: true }));
  }

  private triggerVoiceSearch() {
    this.dispatchEvent(
      new CustomEvent('voice-search', {
        detail: {
          onResult: (text: string) => {
            this.query = text;
          },
        },
        bubbles: true,
        composed: true,
      })
    );
  }

  render() {
    const q = this.query.trim();
    const matchedItems = this.items.filter(
      (i) =>
        (this.kindFilter === 'all' || i.kind === this.kindFilter) &&
        matchesItemQuery(i, q, this.albums)
    );
    const matchedAlbums =
      this.kindFilter === 'all' ? this.albums.filter((a) => matchesAlbumQuery(a, q)) : [];
    const matchedMulti =
      this.kindFilter === 'all'
        ? this.multiAlbums.filter((m) => matchesMultiAlbumQuery(m, q, this.albums))
        : [];

    const totalResults = matchedItems.length + matchedAlbums.length + matchedMulti.length;
    const visibleKinds = KINDS.filter(
      (k) => k.key === 'all' || k.key === 'gallery' || this.items.some((i) => i.kind === k.key)
    );

    return html`
      <div class="stack">
        <div class="m3-search-bar" role="search">
          <span class="m3-icon search-leading">search</span>
          <input
            type="search"
            aria-label="Search everything"
            placeholder="Search events, albums, locations…"
            .value=${this.query}
            @input=${(e: Event) => (this.query = (e.target as HTMLInputElement).value)}
          />
          ${this.query
            ? html`
                <md-icon-button aria-label="Clear search" @click=${() => (this.query = '')}>
                  <span class="m3-icon">close</span>
                </md-icon-button>
              `
            : nothing}
          <md-icon-button
            class=${this.voiceListening ? 'listening' : ''}
            aria-label="Voice search"
            @click=${this.triggerVoiceSearch}
          >
            <span class="m3-icon ${this.voiceListening ? 'filled' : ''}">mic</span>
          </md-icon-button>
        </div>

        <div class="chip-row">
          ${visibleKinds.map(
            (k) => html`
              <md-filter-chip
                label=${k.label}
                ?selected=${this.kindFilter === k.key}
                @click=${() => (this.kindFilter = k.key)}
              ></md-filter-chip>
            `
          )}
        </div>

        ${totalResults === 0
          ? html`
              <div class="empty-state">
                <div class="empty-icon"><span class="m3-icon">search</span></div>
                <div class="title-medium">
                  ${q ? `No matches for "${q}"` : 'Nothing to search yet'}
                </div>
                <div class="body-medium" style="color:var(--md-sys-color-on-surface-variant);">
                  ${q
                    ? 'Try different names, dates, or locations.'
                    : 'Create gallery items, albums, or events and search them here.'}
                </div>
              </div>
            `
          : html`
              ${matchedItems.length > 0
                ? html`
                    <div class="title-small group-label">Gallery (${matchedItems.length})</div>
                    <md-list class="expressive-list">
                      ${matchedItems.map((item) => {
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
                          <div class="expressive-list-item-wrap">
                            <md-list-item
                              type="button"
                              @click=${() =>
                                this.navigate({ screen: 'item-detail', itemId: item.id })}
                            >
                              <div slot="start" class="leading-circle" style="border-radius:14px;">
                                ${url
                                  ? html`<img src=${url} alt=${item.title} />`
                                  : html`<span class="m3-icon">${KIND_META[item.kind].icon}</span>`}
                              </div>
                              <div slot="headline">${item.title}</div>
                              ${sub ? html`<div slot="supporting-text">${sub}</div>` : nothing}
                              <span slot="end" class="m3-icon">chevron_right</span>
                            </md-list-item>
                          </div>
                        `;
                      })}
                    </md-list>
                  `
                : nothing}

              ${matchedAlbums.length > 0
                ? html`
                    <div class="title-small group-label">Albums (${matchedAlbums.length})</div>
                    <md-list class="expressive-list">
                      ${matchedAlbums.map((alb) => {
                        const cover =
                          alb.coverUrl ||
                          alb.heroUrl ||
                          (alb.posterBlob
                            ? blobUrlCache.getUrl(`alb_poster_${alb.id}`, alb.posterBlob)
                            : alb.photos?.[0]
                              ? resolvePhotoThumbSrc(alb.photos[0])
                              : undefined);
                        const sub = [alb.eventDate, alb.location].filter(Boolean).join(' · ');
                        return html`
                          <div class="expressive-list-item-wrap">
                            <md-list-item
                              type="button"
                              @click=${() =>
                                this.navigate({ screen: 'album-detail', albumId: alb.id })}
                            >
                              <div
                                slot="start"
                                class="leading-circle secondary"
                                style="border-radius:14px;"
                              >
                                ${cover
                                  ? html`<img src=${cover} alt=${alb.name} />`
                                  : html`<span class="m3-icon filled">photo_album</span>`}
                              </div>
                              <div slot="headline">${alb.name}</div>
                              ${sub ? html`<div slot="supporting-text">${sub}</div>` : nothing}
                              <span slot="end" class="m3-icon">chevron_right</span>
                            </md-list-item>
                          </div>
                        `;
                      })}
                    </md-list>
                  `
                : nothing}

              ${matchedMulti.length > 0
                ? html`
                    <div class="title-small group-label">
                      Multiple albums (${matchedMulti.length})
                    </div>
                    <md-list class="expressive-list">
                      ${matchedMulti.map((multi) => {
                        const cover =
                          multi.coverUrl ||
                          (multi.posterBlob
                            ? blobUrlCache.getUrl(`multi_poster_${multi.id}`, multi.posterBlob)
                            : undefined);
                        const sub = [
                          `${(multi.events ?? []).length} events`,
                          multi.eventDate,
                          multi.location,
                        ]
                          .filter(Boolean)
                          .join(' · ');
                        return html`
                          <div class="expressive-list-item-wrap">
                            <md-list-item
                              type="button"
                              @click=${() =>
                                this.navigate({
                                  screen: 'multi-album-detail',
                                  multiAlbumId: multi.id,
                                })}
                            >
                              <div
                                slot="start"
                                class="leading-circle tertiary"
                                style="border-radius:14px;"
                              >
                                ${cover
                                  ? html`<img src=${cover} alt=${multi.name} />`
                                  : html`<span class="m3-icon filled">layers</span>`}
                              </div>
                              <div slot="headline">${multi.name}</div>
                              <div slot="supporting-text">${sub}</div>
                              <span slot="end" class="m3-icon">chevron_right</span>
                            </md-list-item>
                          </div>
                        `;
                      })}
                    </md-list>
                  `
                : nothing}
            `}
      </div>
    `;
  }
}
