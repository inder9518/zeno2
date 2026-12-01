import { LitElement, PropertyValues, css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import '@material/web/button/filled-tonal-button.js';
import '@material/web/button/outlined-button.js';
import '@material/web/iconbutton/icon-button.js';
import '@material/web/ripple/ripple.js';
import {
  Album,
  LinkGallery,
  MediaItem,
  PhotographerAbout,
  UploadedPhoto,
} from '../types/media.ts';
import { blobUrlCache } from '../utils/format.ts';
import {
  findCanonicalAlbum,
  getPublicAlbumShareUrl,
  getPublicLinkGalleryShareUrl,
} from '../api/api.ts';
import { sharedStyles } from '../styles/shared.ts';
import { isPhoneLayout } from '../utils/viewport.ts';
import '../components/photo-gallery.ts';

@customElement('vault-public-album-view')
export class VaultPublicAlbumView extends LitElement {
  @property({ type: Array }) albums: Album[] = [];
  @property({ type: Array }) events: MediaItem[] = [];
  @property({ type: Array }) linkGalleries: LinkGallery[] = [];
  @property({ type: Object }) about!: PhotographerAbout;
  @property({ type: String }) albumId = '';
  @property({ type: String }) shareSlug = '';
  @property({ type: String }) publicGalleryUrl = '';
  @property({ type: String }) loadingEventId = '';
  @property({ type: Boolean, reflect: true }) desktop = !isPhoneLayout();

  @state() private selectedEventId = '';
  @state() private profileModalOpen = false;

  static styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        min-height: 100%;
        padding: 12px 16px 96px;
        background: #e8edf5;
        --matte-bg: #e8edf5;
        --matte-shadow-out: -8px -8px 16px rgba(255, 255, 255, 0.9),
          8px 8px 18px rgba(174, 184, 204, 0.55);
        --matte-shadow-sm: -4px -4px 10px rgba(255, 255, 255, 0.88),
          4px 4px 10px rgba(174, 184, 204, 0.45);
        --matte-shadow-in: inset -4px -4px 9px rgba(255, 255, 255, 0.9),
          inset 4px 4px 10px rgba(174, 184, 204, 0.55);
      }

      :host([desktop]) {
        padding: 18px 28px 96px;
      }

      .album-shell {
        display: flex;
        flex-direction: column;
        gap: 18px;
      }

      .matte-hero {
        border-radius: 26px;
        background: var(--matte-bg);
        box-shadow: var(--matte-shadow-out);
        border: 1px solid rgba(255, 255, 255, 0.72);
        padding: 14px;
        display: flex;
        flex-direction: column;
        gap: 14px;
      }

      :host([desktop]) .matte-hero {
        display: grid;
        grid-template-columns: minmax(220px, 38%) minmax(0, 1fr);
        gap: 20px;
        align-items: center;
        padding: 18px;
      }

      .hero-media {
        width: 100%;
        aspect-ratio: 16 / 10;
        border-radius: 20px;
        background: var(--matte-bg);
        box-shadow: var(--matte-shadow-in);
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--md-sys-color-primary);
      }

      .hero-media img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }

      .hero-body {
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .chip-row {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }

      .matte-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 7px 13px;
        border-radius: 9999px;
        background: var(--matte-bg);
        box-shadow: var(--matte-shadow-in);
        color: var(--md-sys-color-on-surface-variant);
        font-size: 13px;
      }

      .matte-btn {
        border: 1px solid rgba(255, 255, 255, 0.75);
        border-radius: 9999px;
        padding: 10px 16px;
        background: var(--matte-bg);
        box-shadow: var(--matte-shadow-sm);
        color: var(--md-sys-color-primary);
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 7px;
        font-weight: 500;
        font-size: 13px;
        transition: transform 140ms ease, box-shadow 140ms ease;
      }

      .matte-btn:active {
        transform: scale(0.97);
        box-shadow: var(--matte-shadow-in);
      }

      .matte-btn.active {
        box-shadow: var(--matte-shadow-in);
        color: var(--md-sys-color-on-primary-container);
      }

      .profile-strip {
        border-radius: 22px;
        background: var(--matte-bg);
        box-shadow: var(--matte-shadow-out);
        border: 1px solid rgba(255, 255, 255, 0.72);
        padding: 12px 16px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        cursor: pointer;
      }

      .profile-left {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
      }

      .avatar-box {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        background: var(--matte-bg);
        box-shadow: var(--matte-shadow-in);
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--md-sys-color-primary);
        flex-shrink: 0;
      }

      .avatar-box img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .events-tabs {
        display: flex;
        gap: 10px;
        overflow-x: auto;
        padding: 4px 2px 8px;
      }

      .event-card-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 14px;
      }

      :host([desktop]) .event-card-grid {
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 16px;
      }

      .event-matte-card {
        border-radius: 22px;
        background: var(--matte-bg);
        box-shadow: var(--matte-shadow-out);
        border: 1px solid rgba(255, 255, 255, 0.7);
        padding: 8px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        text-align: left;
        cursor: pointer;
        transition: transform 140ms ease, box-shadow 140ms ease;
      }

      .event-matte-card.selected {
        box-shadow: var(--matte-shadow-in);
        border-color: var(--md-sys-color-primary);
      }

      .event-thumb {
        width: 100%;
        aspect-ratio: 4 / 3;
        border-radius: 16px;
        background: var(--matte-bg);
        box-shadow: var(--matte-shadow-in);
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--md-sys-color-primary);
      }

      .event-thumb img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }

      .gallery-card {
        border-radius: 24px;
        background: var(--matte-bg);
        box-shadow: var(--matte-shadow-out);
        border: 1px solid rgba(255, 255, 255, 0.72);
        padding: 14px;
      }

      .modal-backdrop {
        position: fixed;
        inset: 0;
        z-index: 90;
        background: rgba(24, 22, 34, 0.52);
        backdrop-filter: blur(8px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 18px;
      }

      .profile-modal {
        width: 100%;
        max-width: 440px;
        border-radius: 28px;
        background: var(--matte-bg);
        box-shadow: var(--matte-shadow-out);
        border: 1px solid rgba(255, 255, 255, 0.8);
        padding: 20px;
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
    `,
  ];

  private resolveTarget(): {
    mode: 'album' | 'link' | 'event';
    title: string;
    description: string;
    eventDate?: string;
    location?: string;
    coverUrl?: string;
    heroUrl?: string;
    posterBlob?: Blob;
    id: string;
    shareUrl: string;
    isolatedEvents: MediaItem[];
  } | null {
    if (this.shareSlug) {
      const cleanSlug = this.shareSlug.trim();
      const lg = this.linkGalleries.find(
        (g) => g.slug === cleanSlug || g.id === cleanSlug
      );
      if (lg) {
        const idSet = new Set(lg.eventIds);
        return {
          mode: 'link',
          id: lg.id,
          title: lg.name,
          description: lg.description,
          eventDate: lg.eventDate,
          location: lg.location,
          coverUrl: lg.coverUrl,
          shareUrl: getPublicLinkGalleryShareUrl(lg.slug || lg.id, this.publicGalleryUrl),
          isolatedEvents: this.events.filter((ev) => idSet.has(ev.id)),
        };
      }
      const singleEv = this.events.find((ev) => ev.id === cleanSlug);
      if (singleEv) {
        return {
          mode: 'event',
          id: singleEv.id,
          title: singleEv.title,
          description: singleEv.description,
          eventDate: singleEv.eventDate,
          location: singleEv.location,
          coverUrl: singleEv.coverUrl,
          posterBlob: singleEv.blob,
          shareUrl: getPublicLinkGalleryShareUrl(singleEv.id, this.publicGalleryUrl),
          isolatedEvents: [singleEv],
        };
      }
      return null;
    }

    const album =
      findCanonicalAlbum(this.albums, this.albumId) ??
      (!this.albumId ? this.albums.find((a) => a.isDefault) ?? this.albums[0] : undefined);
    if (!album) return null;
    const aliases = new Set([album.id, ...(album.aliasIds ?? [])].map((x) => x.trim()));
    return {
      mode: 'album',
      id: album.id,
      title: album.name,
      description: album.description,
      eventDate: album.eventDate,
      location: album.location,
      coverUrl: album.coverUrl,
      heroUrl: album.heroUrl,
      posterBlob: album.posterBlob,
      shareUrl: getPublicAlbumShareUrl(album.id, this.albums, this.publicGalleryUrl),
      isolatedEvents: this.events.filter(
        (ev) =>
          (ev.albumId && aliases.has(ev.albumId)) ||
          ev.albumIds.some((id) => aliases.has(id))
      ),
    };
  }

  protected updated(changed: PropertyValues) {
    if (
      changed.has('albumId') ||
      changed.has('shareSlug') ||
      changed.has('albums') ||
      changed.has('linkGalleries') ||
      changed.has('events')
    ) {
      const target = this.resolveTarget();
      const isolated = target?.isolatedEvents ?? [];
      if (isolated.length > 0 && !isolated.some((ev) => ev.id === this.selectedEventId)) {
        this.selectEvent(isolated[0]);
      }
    }
  }

  private selectEvent(ev: MediaItem) {
    this.selectedEventId = ev.id;
    if (!ev.photosLoaded) {
      this.dispatchEvent(
        new CustomEvent('request-load-event-photos', {
          detail: { eventId: ev.id },
          bubbles: true,
          composed: true,
        })
      );
    }
  }

  private getTargetHeroSrc(
    target: NonNullable<ReturnType<VaultPublicAlbumView['resolveTarget']>>
  ): string | undefined {
    if (target.heroUrl) return target.heroUrl;
    if (target.coverUrl) return target.coverUrl;
    if (target.posterBlob) {
      return blobUrlCache.getUrl(`pub_${target.id}`, target.posterBlob);
    }
    const firstEvWithCover = target.isolatedEvents.find((e) => e.coverUrl || e.blob);
    if (firstEvWithCover?.coverUrl) return firstEvWithCover.coverUrl;
    if (firstEvWithCover?.blob) {
      return blobUrlCache.getUrl(`ev_${firstEvWithCover.id}`, firstEvWithCover.blob);
    }
    return undefined;
  }

  private getEventCoverSrc(ev: MediaItem): string | undefined {
    if (ev.coverUrl) return ev.coverUrl;
    if (ev.blob) return blobUrlCache.getUrl(`ev_${ev.id}`, ev.blob);
    const first: UploadedPhoto | undefined = ev.photos?.[0];
    if (first?.thumbUrl) return first.thumbUrl;
    if (first?.url) return first.url;
    if (first?.blob) return blobUrlCache.getUrl(`up_${first.id}`, first.blob);
    return undefined;
  }

  render() {
    const target = this.resolveTarget();
    if (!target) {
      return html`
        <div class="matte-hero">
          <div class="title-medium">Gallery Inactive or Not Found</div>
          <div class="body-medium" style="color:var(--md-sys-color-on-surface-variant);">
            This link is not active or has been removed from this site.
          </div>
        </div>
      `;
    }

    const isolatedEvents = target.isolatedEvents;
    const heroSrc = this.getTargetHeroSrc(target);
    const selectedEvent =
      isolatedEvents.find((ev) => ev.id === this.selectedEventId) ?? isolatedEvents[0];
    const totalAlbumPhotos = isolatedEvents.reduce(
      (sum, ev) => sum + (ev.realPhotoCount ?? ev.photos?.length ?? 0),
      0
    );

    return html`
      <div class="album-shell">
        <section class="matte-hero" aria-label="Album hero">
          <div class="hero-media">
            ${heroSrc
              ? html`<img src=${heroSrc} alt=${target.title} />`
              : html`<span class="m3-icon" style="font-size:48px;">photo_album</span>`}
          </div>

          <div class="hero-body">
            <h1 class="headline-small" style="margin:0;">${target.title}</h1>
            <div class="chip-row">
              ${target.eventDate
                ? html`<span class="matte-pill"
                    ><span class="m3-icon" style="font-size:16px;">calendar_today</span>${target.eventDate}</span
                  >`
                : nothing}
              ${target.location
                ? html`<span class="matte-pill"
                    ><span class="m3-icon" style="font-size:16px;">location_on</span>${target.location}</span
                  >`
                : nothing}
              <span class="matte-pill">
                <span class="m3-icon" style="font-size:16px;">collections</span>
                ${isolatedEvents.length} events · ${totalAlbumPhotos} photos
              </span>
            </div>
            ${target.description
              ? html`<p class="body-medium" style="margin:0;color:var(--md-sys-color-on-surface-variant);">
                  ${target.description}
                </p>`
              : nothing}
            <div class="chip-row">
              <button
                type="button"
                class="matte-btn"
                @click=${() =>
                  this.dispatchEvent(
                    new CustomEvent('share-public-album', {
                      detail: {
                        album: {
                          id: target.id,
                          name: target.title,
                          eventDate: target.eventDate,
                          location: target.location,
                        },
                        url: target.shareUrl,
                      },
                      bubbles: true,
                      composed: true,
                    })
                  )}
              >
                <span class="m3-icon" style="font-size:18px;">share</span>
                Share Link
              </button>
              <button
                type="button"
                class="matte-btn"
                @click=${() => (this.profileModalOpen = true)}
              >
                <span class="m3-icon" style="font-size:18px;">person</span>
                Photographer Profile
              </button>
            </div>
          </div>
        </section>

        <section
          class="profile-strip"
          role="button"
          tabindex="0"
          @click=${() => (this.profileModalOpen = true)}
          @keydown=${(e: KeyboardEvent) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              this.profileModalOpen = true;
            }
          }}
        >
          <div class="profile-left">
            <div class="avatar-box">
              ${this.about?.avatarUrl
                ? html`<img src=${this.about.avatarUrl} alt=${this.about.name} />`
                : html`<span class="m3-icon">photo_camera</span>`}
            </div>
            <div style="min-width:0;">
              <div class="title-medium">${this.about?.studio || 'ZenoGallery Photography'}</div>
              <div
                class="body-small"
                style="color:var(--md-sys-color-on-surface-variant);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"
              >
                ${this.about?.name || 'Photographer'}${this.about?.city ? ` · ${this.about.city}` : ''}
              </div>
            </div>
          </div>
          <span class="m3-icon" style="color:var(--md-sys-color-primary);">chevron_right</span>
        </section>

        ${isolatedEvents.length === 0
          ? html`
              <div class="gallery-card">
                <div class="title-medium">No events added yet</div>
                <div class="body-medium" style="color:var(--md-sys-color-on-surface-variant);margin-top:4px;">
                  Events assigned to "${target.title}" will appear here exclusively.
                </div>
              </div>
            `
          : html`
              <div class="events-tabs" role="tablist" aria-label="Album events">
                ${isolatedEvents.map((ev) => {
                  const count = ev.realPhotoCount ?? ev.photos?.length ?? 0;
                  const active = selectedEvent?.id === ev.id;
                  return html`
                    <button
                      type="button"
                      role="tab"
                      aria-selected=${active}
                      class="matte-btn ${active ? 'active' : ''}"
                      @click=${() => this.selectEvent(ev)}
                    >
                      <span>${ev.title}</span>
                      <span style="opacity:0.75;">(${count})</span>
                    </button>
                  `;
                })}
              </div>

              <div class="event-card-grid">
                ${isolatedEvents.map((ev) => {
                  const cover = this.getEventCoverSrc(ev);
                  const count = ev.realPhotoCount ?? ev.photos?.length ?? 0;
                  const active = selectedEvent?.id === ev.id;
                  return html`
                    <button
                      type="button"
                      class="event-matte-card ${active ? 'selected' : ''}"
                      @click=${() => this.selectEvent(ev)}
                    >
                      <div class="event-thumb">
                        ${cover
                          ? html`<img src=${cover} alt=${ev.title} loading="lazy" />`
                          : html`<span class="m3-icon" style="font-size:32px;">photo_library</span>`}
                      </div>
                      <div class="title-small">${ev.title}</div>
                      <div class="body-small" style="color:var(--md-sys-color-on-surface-variant);">
                        ${count} photos${ev.eventDate ? ` · ${ev.eventDate}` : ''}
                      </div>
                    </button>
                  `;
                })}
              </div>

              ${selectedEvent
                ? html`
                    <section class="gallery-card">
                      <div
                        style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;"
                      >
                        <div>
                          <div class="title-medium">${selectedEvent.title}</div>
                          ${selectedEvent.eventDate || selectedEvent.location
                            ? html`
                                <div
                                  class="body-small"
                                  style="color:var(--md-sys-color-on-surface-variant);"
                                >
                                  ${[selectedEvent.eventDate, selectedEvent.location]
                                    .filter(Boolean)
                                    .join(' · ')}
                                </div>
                              `
                            : nothing}
                        </div>
                        ${this.loadingEventId === selectedEvent.id
                          ? html`<span class="matte-pill">Loading photos…</span>`
                          : nothing}
                      </div>

                      <vault-photo-gallery
                        ?desktop=${this.desktop}
                        ?readonly=${true}
                        .photos=${selectedEvent.photos ?? []}
                        .ownerTitle=${selectedEvent.title}
                      ></vault-photo-gallery>
                    </section>
                  `
                : nothing}
            `}
      </div>

      ${this.profileModalOpen
        ? html`
            <div
              class="modal-backdrop"
              role="dialog"
              aria-label="Photographer profile"
              @click=${(e: Event) => {
                if (e.target === e.currentTarget) this.profileModalOpen = false;
              }}
            >
              <div class="profile-modal">
                <div style="display:flex;align-items:center;justify-content:space-between;">
                  <div class="title-large">${this.about?.studio || 'Photographer Profile'}</div>
                  <button
                    type="button"
                    class="matte-btn"
                    style="padding:8px;"
                    @click=${() => (this.profileModalOpen = false)}
                  >
                    <span class="m3-icon" style="font-size:18px;">close</span>
                  </button>
                </div>
                <div class="profile-left">
                  <div class="avatar-box" style="width:64px;height:64px;">
                    ${this.about?.avatarUrl
                      ? html`<img src=${this.about.avatarUrl} alt=${this.about.name} />`
                      : html`<span class="m3-icon" style="font-size:28px;">photo_camera</span>`}
                  </div>
                  <div>
                    <div class="title-medium">${this.about?.name}</div>
                    ${this.about?.city
                      ? html`<div class="body-small" style="color:var(--md-sys-color-on-surface-variant);">
                          ${this.about.city}
                        </div>`
                      : nothing}
                  </div>
                </div>
                ${this.about?.bio
                  ? html`<div class="body-medium" style="color:var(--md-sys-color-on-surface-variant);">
                      ${this.about.bio}
                    </div>`
                  : nothing}
                <div class="chip-row">
                  ${this.about?.phone
                    ? html`<span class="matte-pill"
                        ><span class="m3-icon" style="font-size:16px;">call</span>${this.about.phone}</span
                      >`
                    : nothing}
                  ${this.about?.email
                    ? html`<span class="matte-pill"
                        ><span class="m3-icon" style="font-size:16px;">mail</span>${this.about.email}</span
                      >`
                    : nothing}
                  ${this.about?.instagram
                    ? html`<span class="matte-pill"
                        ><span class="m3-icon" style="font-size:16px;">alternate_email</span>${this.about.instagram}</span
                      >`
                    : nothing}
                </div>
              </div>
            </div>
          `
        : nothing}
    `;
  }
}
