import { LitElement, css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import '@material/web/button/filled-tonal-button.js';
import '@material/web/button/outlined-button.js';
import '@material/web/button/text-button.js';
import '@material/web/iconbutton/icon-button.js';
import '@material/web/list/list.js';
import '@material/web/list/list-item.js';
import '@material/web/ripple/ripple.js';
import { Album, MediaItem, MultiAlbum, Route } from '../types/media.ts';
import {
  KIND_META,
  matchesAlbumQuery,
  matchesItemQuery,
  matchesMultiAlbumQuery,
} from '../utils/format.ts';
import { sharedStyles } from '../styles/shared.ts';
import { isPhoneLayout } from '../utils/viewport.ts';

@customElement('vault-home-view')
export class VaultHomeView extends LitElement {
  @property({ type: Array }) items: MediaItem[] = [];
  @property({ type: Array }) albums: Album[] = [];
  @property({ type: Array }) multiAlbums: MultiAlbum[] = [];
  @property({ type: Boolean }) favoritesOnly = false;
  @property({ type: Boolean }) voiceListening = false;
  @property({ type: Boolean, reflect: true }) desktop = !isPhoneLayout();

  @state() private searchQuery = '';

  static styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        padding: 10px 16px 96px;
      }

      .home-stack {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }

      .home-top-row {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }

      /* Quick action pills row — Neumorphic extruded pills */
      .action-pills {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
      }

      .pill-btn {
        position: relative;
        height: 50px;
        border-radius: var(--md-sys-shape-corner-full);
        border: var(--neu-border);
        background: var(--neu-bg);
        color: var(--md-sys-color-on-surface);
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        cursor: pointer;
        box-shadow: var(--neu-shadow-sm);
        font-family: var(--md-sys-typescale-label-large-font);
        font-size: var(--md-sys-typescale-label-large-size);
        font-weight: var(--md-sys-typescale-label-large-weight);
        transition:
          transform var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
          box-shadow var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
          color var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard);
      }

      .pill-btn:active {
        transform: scale(0.97);
        box-shadow: var(--neu-shadow-inset);
      }

      .pill-btn.fav-active {
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-inset);
        color: var(--md-sys-color-tertiary);
      }

      .pill-btn.share-pill {
        color: var(--md-sys-color-primary);
      }

      /* Uniform Neumorphic Section Cards (Gallery, Albums, Multiple albums) */
      .sections-stack {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }

      .section-card {
        position: relative;
        width: 100%;
        border: var(--neu-border);
        border-radius: var(--md-sys-shape-corner-card);
        padding: 16px;
        background: var(--neu-bg);
        color: var(--md-sys-color-on-surface);
        box-shadow: var(--neu-shadow-raised);
        cursor: pointer;
        text-align: left;
        display: flex;
        align-items: center;
        gap: 14px;
        min-height: 82px;
        overflow: hidden;
        transition:
          transform var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
          box-shadow var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard);
      }

      .section-card:active {
        transform: scale(0.985);
        box-shadow: var(--neu-shadow-inset);
      }

      .section-icon-badge {
        width: 50px;
        height: 50px;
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

      .section-icon-badge.secondary {
        color: var(--md-sys-color-secondary);
      }

      .section-icon-badge.tertiary {
        color: var(--md-sys-color-tertiary);
      }

      .section-info {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }

      .section-arrow {
        width: 36px;
        height: 36px;
        border-radius: var(--md-sys-shape-corner-full);
        background: var(--neu-bg-flat);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-inset-sm);
        color: var(--md-sys-color-primary);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }

      .tile-title {
        color: var(--md-sys-color-on-surface);
      }

      .tile-sub {
        color: var(--md-sys-color-on-surface-variant);
      }

      .filter-banner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 8px 14px;
        border-radius: var(--md-sys-shape-corner-large);
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-inset-sm);
        color: var(--md-sys-color-tertiary);
      }

      .home-empty-card {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 12px;
        padding: 14px 16px;
        border-radius: var(--md-sys-shape-corner-card);
        background: var(--neu-bg-flat);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-inset);
        text-align: left;
      }

      .home-empty-card .empty-icon {
        width: 44px;
        height: 44px;
        border-radius: var(--md-sys-shape-corner-full);
        background: var(--neu-bg);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-sm);
        color: var(--md-sys-color-primary);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }

      .home-empty-text {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }

      :host([desktop]) {
        padding: 14px 24px 96px;
      }

      :host([desktop]) .home-top-row {
        display: grid;
        grid-template-columns: minmax(0, 1.55fr) minmax(220px, 1fr);
        gap: 14px;
        align-items: center;
      }

      :host([desktop]) .sections-stack {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 16px;
      }

      :host([desktop]) .section-card {
        min-height: 112px;
        padding: 18px;
      }
    `,
  ];

  private navigate(route: Route) {
    this.dispatchEvent(
      new CustomEvent('navigate', {
        detail: { route },
        bubbles: true,
        composed: true,
      })
    );
  }

  private toggleFavoritesFilter() {
    this.dispatchEvent(
      new CustomEvent('toggle-favorites-filter', { bubbles: true, composed: true })
    );
  }

  private openShare() {
    this.dispatchEvent(new CustomEvent('open-share', { bubbles: true, composed: true }));
  }

  private triggerVoiceSearch() {
    this.dispatchEvent(
      new CustomEvent('voice-search', {
        detail: {
          onResult: (text: string) => {
            this.searchQuery = text;
          },
        },
        bubbles: true,
        composed: true,
      })
    );
  }

  private handleSearchKeydown(e: KeyboardEvent) {
    if (e.key === 'Enter' && this.searchQuery.trim()) {
      this.navigate({ screen: 'search', initialQuery: this.searchQuery.trim() });
    }
  }

  render() {
    const mainItems = this.items.filter((i) => i.showOnMainSite !== false);
    const visibleItems = this.favoritesOnly
      ? mainItems.filter((i) => i.favorite)
      : mainItems;
    const visibleAlbums = this.favoritesOnly
      ? this.albums.filter((a) => a.favorite)
      : this.albums;
    const visibleMulti = this.favoritesOnly
      ? this.multiAlbums.filter((m) => m.favorite)
      : this.multiAlbums;

    const query = this.searchQuery.trim();
    const matchedItems = query
      ? visibleItems.filter((i) => matchesItemQuery(i, query, this.albums))
      : [];
    const matchedAlbums = query
      ? visibleAlbums.filter((a) => matchesAlbumQuery(a, query))
      : [];
    const matchedMulti = query
      ? visibleMulti.filter((m) => matchesMultiAlbumQuery(m, query, this.albums))
      : [];

    const totalGalleryPhotos = visibleItems.reduce(
      (sum, it) => sum + (it.realPhotoCount ?? it.photos?.length ?? 0),
      0
    );
    const totalAlbumPhotos = visibleAlbums.reduce(
      (sum, alb) => sum + (alb.realPhotoCount ?? alb.photos?.length ?? 0),
      0
    );
    const totalMultiEvents = visibleMulti.reduce(
      (sum, m) => sum + (m.events?.length ?? 0),
      0
    );

    return html`
      <div class="home-stack">
        <div class="home-top-row">
          <div class="m3-search-bar" role="search">
            <span class="m3-icon search-leading">search</span>
            <input
              type="search"
              aria-label="Search library"
              placeholder="Search events, albums, locations…"
              .value=${this.searchQuery}
              @input=${(e: Event) => (this.searchQuery = (e.target as HTMLInputElement).value)}
              @keydown=${this.handleSearchKeydown}
            />
            ${this.searchQuery
              ? html`
                  <md-icon-button
                    aria-label="Clear search"
                    @click=${() => (this.searchQuery = '')}
                  >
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

          <div class="action-pills" role="group" aria-label="Quick actions">
            <button
              type="button"
              class="pill-btn ${this.favoritesOnly ? 'fav-active' : ''}"
              @click=${this.toggleFavoritesFilter}
            >
              <md-ripple></md-ripple>
              <span class="m3-icon ${this.favoritesOnly ? 'filled' : ''}" style="font-size:20px;">
                favorite
              </span>
              <span>Favorite</span>
            </button>

            <button type="button" class="pill-btn share-pill" @click=${this.openShare}>
              <md-ripple></md-ripple>
              <span class="m3-icon" style="font-size:20px;">share</span>
              <span>Share</span>
            </button>
          </div>
        </div>

        ${this.favoritesOnly
          ? html`
              <div class="filter-banner">
                <span class="label-medium">Showing favorites only</span>
                <md-text-button
                  style="--md-text-button-container-height:32px;--md-text-button-label-text-color:var(--md-sys-color-on-tertiary-container);"
                  @click=${this.toggleFavoritesFilter}
                >
                  Show all
                </md-text-button>
              </div>
            `
          : nothing}

        ${query
          ? html`
              <div class="section-header">
                <span class="title-small">
                  Matches (${matchedItems.length + matchedAlbums.length + matchedMulti.length})
                </span>
                <md-text-button
                  @click=${() => this.navigate({ screen: 'search', initialQuery: query })}
                >
                  Full search
                </md-text-button>
              </div>
              ${matchedItems.length + matchedAlbums.length + matchedMulti.length === 0
                ? html`
                    <div class="empty-state">
                      <div class="empty-icon"><span class="m3-icon">search_off</span></div>
                      <div class="title-medium">No results for "${query}"</div>
                      <div class="body-medium" style="color:var(--md-sys-color-on-surface-variant);">
                        Try a different name, location, or album.
                      </div>
                    </div>
                  `
                : html`
                    <md-list class="expressive-list">
                      ${matchedItems.slice(0, 6).map(
                        (item) => html`
                          <div class="expressive-list-item-wrap">
                            <md-list-item
                              type="button"
                              @click=${() => this.navigate({ screen: 'item-detail', itemId: item.id })}
                            >
                              <div slot="start" class="leading-circle">
                                <span class="m3-icon">${KIND_META[item.kind].icon}</span>
                              </div>
                              <div slot="headline">${item.title}</div>
                              <div slot="supporting-text">
                                ${KIND_META[item.kind].label}${item.eventDate
                                  ? ` · ${item.eventDate}`
                                  : ''}${item.location ? ` · ${item.location}` : ''}
                              </div>
                              <span slot="end" class="m3-icon">chevron_right</span>
                            </md-list-item>
                          </div>
                        `
                      )}
                      ${matchedAlbums.slice(0, 3).map(
                        (alb) => html`
                          <div class="expressive-list-item-wrap">
                            <md-list-item
                              type="button"
                              @click=${() =>
                                this.navigate({ screen: 'album-detail', albumId: alb.id })}
                            >
                              <div slot="start" class="leading-circle secondary">
                                <span class="m3-icon filled">photo_album</span>
                              </div>
                              <div slot="headline">${alb.name}</div>
                              <div slot="supporting-text">Album</div>
                              <span slot="end" class="m3-icon">chevron_right</span>
                            </md-list-item>
                          </div>
                        `
                      )}
                    </md-list>
                  `}
            `
          : html`
              <div class="sections-stack" aria-label="Library sections">
                <button
                  type="button"
                  class="section-card"
                  @click=${() => this.navigate({ screen: 'gallery', filterKind: 'all' })}
                >
                  <md-ripple></md-ripple>
                  <div class="section-icon-badge">
                    <span class="m3-icon filled" style="font-size:26px;">photo_library</span>
                  </div>
                  <div class="section-info">
                    <div class="title-medium tile-title">Gallery</div>
                    <div class="body-small tile-sub">
                      ${visibleItems.length === 0
                        ? this.favoritesOnly
                          ? 'No favorite items'
                          : '0 entries'
                        : `${visibleItems.length} ${
                            visibleItems.length === 1 ? 'entry' : 'entries'
                          }${totalGalleryPhotos > 0 ? ` · ${totalGalleryPhotos} photos` : ''}`}
                    </div>
                  </div>
                  <div class="section-arrow">
                    <span class="m3-icon" style="font-size:20px;">chevron_right</span>
                  </div>
                </button>

                <button
                  type="button"
                  class="section-card"
                  @click=${() => this.navigate({ screen: 'albums' })}
                >
                  <md-ripple></md-ripple>
                  <div class="section-icon-badge secondary">
                    <span class="m3-icon filled" style="font-size:26px;">photo_album</span>
                  </div>
                  <div class="section-info">
                    <div class="title-medium tile-title">Albums</div>
                    <div class="body-small tile-sub">
                      ${visibleAlbums.length === 0
                        ? this.favoritesOnly
                          ? 'No favorite albums'
                          : '0 albums'
                        : `${visibleAlbums.length} ${
                            visibleAlbums.length === 1 ? 'album' : 'albums'
                          }${totalAlbumPhotos > 0 ? ` · ${totalAlbumPhotos} photos` : ''}`}
                    </div>
                  </div>
                  <div class="section-arrow">
                    <span class="m3-icon" style="font-size:20px;">chevron_right</span>
                  </div>
                </button>

                <button
                  type="button"
                  class="section-card"
                  @click=${() => this.navigate({ screen: 'multi-albums' })}
                >
                  <md-ripple></md-ripple>
                  <div class="section-icon-badge tertiary">
                    <span class="m3-icon filled" style="font-size:26px;">layers</span>
                  </div>
                  <div class="section-info">
                    <div class="title-medium tile-title">Multiple albums</div>
                    <div class="body-small tile-sub">
                      ${visibleMulti.length === 0
                        ? this.favoritesOnly
                          ? 'No favorites'
                          : '0 collections'
                        : `${visibleMulti.length} ${
                            visibleMulti.length === 1 ? 'collection' : 'collections'
                          }${totalMultiEvents > 0 ? ` · ${totalMultiEvents} events` : ''}`}
                    </div>
                  </div>
                  <div class="section-arrow">
                    <span class="m3-icon" style="font-size:20px;">chevron_right</span>
                  </div>
                </button>
              </div>

              ${visibleItems.length === 0 && visibleAlbums.length === 0 && visibleMulti.length === 0
                ? html`
                    <div class="home-empty-card">
                      <div class="empty-icon">
                        <span class="m3-icon">${this.favoritesOnly ? 'favorite' : 'auto_awesome'}</span>
                      </div>
                      <div class="home-empty-text">
                        <div class="title-small">
                          ${this.favoritesOnly ? 'No favorite items yet' : 'Start building your gallery'}
                        </div>
                        <div class="body-small" style="color:var(--md-sys-color-on-surface-variant);">
                          ${this.favoritesOnly
                            ? 'Star items, albums, or collections to see them here.'
                            : 'Tap the edit button below to create Gallery, Album, or Multiple.'}
                        </div>
                      </div>
                    </div>
                  `
                : nothing}
            `}
      </div>
    `;
  }
}
