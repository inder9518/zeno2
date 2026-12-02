import { LitElement, css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import '@material/web/button/filled-tonal-button.js';
import '@material/web/button/outlined-button.js';
import '@material/web/iconbutton/icon-button.js';
import '@material/web/switch/switch.js';
import '../components/about-showcase.ts';
import {
  Album,
  AppSettings,
  DEFAULT_ABOUT,
  DEFAULT_SETTINGS,
  LinkGallery,
  MediaItem,
  PhotoCountsReport,
  PhotographerAbout,
  Route,
  UploadedPhoto,
} from '../types/media.ts';
import { blobUrlCache, createId, shareLink } from '../utils/format.ts';
import {
  fetchPhotoCountsReport,
  getPublicAlbumShareUrl,
  getPublicGalleryBaseUrl,
  getPublicLinkGalleryShareUrl,
  uploadOptimizedCover,
} from '../api/api.ts';
import { generateQrDataUrl } from '../utils/qr.ts';
import { sharedStyles } from '../styles/shared.ts';
import { isPhoneLayout } from '../utils/viewport.ts';

type AdminTab = 'events' | 'albums' | 'links' | 'photos-count' | 'profile';

@customElement('vault-admin-view')
export class VaultAdminView extends LitElement {
  @property({ type: Array }) items: MediaItem[] = [];
  @property({ type: Array }) albums: Album[] = [];
  @property({ type: Array }) linkGalleries: LinkGallery[] = [];
  @property({ type: Object }) about: PhotographerAbout = { ...DEFAULT_ABOUT };
  @property({ type: Object }) settings: AppSettings = { ...DEFAULT_SETTINGS };
  @property({ type: Boolean }) usingWorker = false;
  @property({ type: Boolean, reflect: true }) desktop = !isPhoneLayout();

  @state() private tab: AdminTab = 'events';
  @state() private countsReport?: PhotoCountsReport;
  @state() private loadingCounts = false;

  // Create/Edit Event quick form
  @state() private evTitle = '';
  @state() private evAlbumId = '';
  @state() private evShowOnMain = true;
  @state() private evDate = '';
  @state() private evLocation = '';
  @state() private evCoverBlob?: Blob;
  @state() private evCoverUrl = '';
  @state() private evCoverKey = '';

  // Create/Edit Album quick form
  @state() private albId = '';
  @state() private albName = '';
  @state() private albAliases = '';
  @state() private albDate = '';
  @state() private albLocation = '';
  @state() private albDefault = false;
  @state() private albCoverUrl = '';
  @state() private albCoverKey = '';
  @state() private albCoverBlob?: Blob;
  @state() private albHeroUrl = '';
  @state() private albHeroKey = '';

  // Link Gallery quick form
  @state() private lgName = '';
  @state() private lgDesc = '';
  @state() private lgEventIds: string[] = [];

  // Profile & Settings drafts
  @state() private aboutDraft?: PhotographerAbout;
  @state() private siteNameDraft = '';
  @state() private publicUrlDraft = '';
  @state() private logoUrlDraft = '';
  @state() private logoKeyDraft = '';
  @state() private qrModal?: { title: string; subtitle: string; url: string };

  static styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        padding: 10px 16px 96px;
      }

      :host([desktop]) {
        padding: 16px 24px 96px;
      }

      .admin-stack {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      .tab-row {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }

      .tab-pill {
        border: var(--neu-border);
        border-radius: var(--md-sys-shape-corner-full);
        padding: 9px 15px;
        background: var(--neu-bg);
        box-shadow: var(--neu-shadow-sm);
        color: var(--md-sys-color-on-surface-variant);
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 13px;
        font-weight: 500;
      }

      .tab-pill.active {
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-inset);
        color: var(--md-sys-color-primary);
      }

      .panel-card {
        border-radius: var(--md-sys-shape-corner-card);
        background: var(--neu-bg);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-raised);
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .form-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 10px;
      }

      :host([desktop]) .form-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      .neu-input,
      .neu-select,
      .neu-textarea {
        width: 100%;
        border: var(--neu-border);
        border-radius: var(--md-sys-shape-corner-medium);
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-inset-sm);
        padding: 10px 14px;
        font: inherit;
        color: var(--md-sys-color-on-surface);
        outline: none;
      }

      .list-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 12px;
      }

      :host([desktop]) .list-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      .row-card {
        border-radius: var(--md-sys-shape-corner-large);
        background: var(--neu-bg-flat);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-sm);
        padding: 12px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .row-top {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .mini-cover {
        width: 60px;
        height: 60px;
        border-radius: 14px;
        background: var(--neu-bg);
        box-shadow: var(--neu-shadow-inset-sm);
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        color: var(--md-sys-color-primary);
      }

      .mini-cover img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .kpi-box {
        border-radius: 22px;
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-inset);
        padding: 18px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }

      .count-row {
        border-radius: 16px;
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-sm);
        padding: 12px 14px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }

      .badge {
        padding: 4px 10px;
        border-radius: 9999px;
        background: var(--neu-bg);
        box-shadow: var(--neu-shadow-inset-sm);
        font-size: 12px;
        color: var(--md-sys-color-primary);
      }

      .actions-wrap {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
      }

      .qr-backdrop {
        position: fixed;
        inset: 0;
        z-index: 95;
        background: rgba(24, 22, 34, 0.56);
        backdrop-filter: blur(8px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 18px;
      }

      .qr-modal {
        width: 100%;
        max-width: 380px;
        border-radius: 28px;
        background: var(--neu-bg);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-raised);
        padding: 20px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 14px;
        text-align: center;
      }

      .qr-box {
        width: 220px;
        height: 220px;
        border-radius: 20px;
        padding: 12px;
        background: #ffffff;
        box-shadow: var(--neu-shadow-inset-sm);
      }

      .qr-box img {
        width: 100%;
        height: 100%;
        display: block;
      }

      .qr-url {
        width: 100%;
        padding: 8px 12px;
        border-radius: 12px;
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-inset-sm);
        font-size: 12px;
        word-break: break-all;
        color: var(--md-sys-color-primary);
      }
    `,
  ];

  private emitToast(message: string) {
    this.dispatchEvent(new CustomEvent('toast', { detail: { message }, bubbles: true, composed: true }));
  }

  private emitNavigate(route: Route) {
    this.dispatchEvent(new CustomEvent('navigate', { detail: { route }, bubbles: true, composed: true }));
  }

  private async openCountsTab() {
    this.tab = 'photos-count';
    this.loadingCounts = true;
    try {
      this.countsReport = await fetchPhotoCountsReport();
    } catch {
      this.emitToast('Failed to fetch photo counts');
    } finally {
      this.loadingCounts = false;
    }
  }

  private async handleOptimizeCoverPick(
    e: Event,
    target: 'event' | 'album-cover' | 'album-hero' | 'avatar' | 'logo'
  ) {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    try {
      const maxEdge = target === 'logo' || target === 'avatar' ? 800 : 1600;
      const res = await uploadOptimizedCover(file, file.name, maxEdge);
      const previewUrl = res.url || blobUrlCache.getUrl(`cov_${createId('c')}`, res.optimizedBlob) || '';
      if (target === 'event') {
        this.evCoverBlob = res.optimizedBlob;
        this.evCoverKey = res.key ?? '';
        this.evCoverUrl = res.url ?? previewUrl;
      } else if (target === 'album-cover') {
        this.albCoverBlob = res.optimizedBlob;
        this.albCoverKey = res.key ?? '';
        this.albCoverUrl = res.url ?? previewUrl;
      } else if (target === 'album-hero') {
        this.albHeroKey = res.key ?? '';
        this.albHeroUrl = res.url ?? previewUrl;
      } else if (target === 'avatar') {
        let avatarUrl = res.url ?? '';
        if (!avatarUrl && res.optimizedBlob) {
          avatarUrl = await new Promise<string>((resolve) => {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result || ''));
            reader.onerror = () => resolve(previewUrl);
            reader.readAsDataURL(res.optimizedBlob);
          });
        }
        const draft = { ...(this.aboutDraft ?? this.about), avatarKey: res.key ?? '', avatarUrl };
        this.aboutDraft = draft;
      } else if (target === 'logo') {
        this.logoKeyDraft = res.key ?? '';
        this.logoUrlDraft = previewUrl;
      }
      this.emitToast('Cover optimized' + (this.usingWorker ? ' & uploaded to site2/covers/' : ''));
    } catch {
      this.emitToast('Failed to optimize cover');
    }
  }

  private handleCreateEvent() {
    if (!this.evTitle.trim()) {
      this.emitToast('Event name is required');
      return;
    }
    const now = Date.now();
    const item: MediaItem = {
      id: createId('ev'),
      kind: 'gallery',
      title: this.evTitle.trim(),
      description: '',
      mimeType: this.evCoverBlob?.type || 'image/jpeg',
      blob: this.evCoverBlob,
      coverKey: this.evCoverKey,
      coverUrl: this.evCoverUrl,
      albumId: this.evAlbumId,
      albumIds: this.evAlbumId ? [this.evAlbumId] : [],
      showOnMainSite: this.evShowOnMain,
      eventDate: this.evDate.trim(),
      location: this.evLocation.trim(),
      tags: [],
      photos: [],
      realPhotoCount: 0,
      photosLoaded: true,
      favorite: false,
      createdAt: now,
      updatedAt: now,
    };
    this.dispatchEvent(new CustomEvent('admin-save-item', { detail: { item }, bubbles: true, composed: true }));
    this.evTitle = '';
    this.evDate = '';
    this.evLocation = '';
    this.evCoverBlob = undefined;
    this.evCoverUrl = '';
    this.evCoverKey = '';
  }

  private handleCreateAlbum() {
    if (!this.albName.trim()) {
      this.emitToast('Album name is required');
      return;
    }
    const now = Date.now();
    const id = (this.albId.trim() || createId('alb')).replace(/\s+/g, '-');
    const aliasIds = this.albAliases
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const album: Album = {
      id,
      name: this.albName.trim(),
      description: '',
      aliasIds,
      posterBlob: this.albCoverBlob,
      coverKey: this.albCoverKey,
      coverUrl: this.albCoverUrl,
      heroKey: this.albHeroKey,
      heroUrl: this.albHeroUrl,
      eventDate: this.albDate.trim(),
      location: this.albLocation.trim(),
      isDefault: this.albDefault,
      photos: [],
      favorite: false,
      createdAt: now,
      updatedAt: now,
    };
    this.dispatchEvent(new CustomEvent('admin-save-album', { detail: { album }, bubbles: true, composed: true }));
    this.albId = '';
    this.albName = '';
    this.albAliases = '';
    this.albDate = '';
    this.albLocation = '';
    this.albDefault = false;
    this.albCoverBlob = undefined;
    this.albCoverUrl = '';
    this.albCoverKey = '';
    this.albHeroUrl = '';
    this.albHeroKey = '';
  }

  private handleCreateLinkGallery() {
    if (!this.lgName.trim()) {
      this.emitToast('Link gallery name is required');
      return;
    }
    const now = Date.now();
    const id = createId('lg');
    const gallery: LinkGallery = {
      id,
      name: this.lgName.trim(),
      description: this.lgDesc.trim(),
      slug: id,
      eventIds: [...this.lgEventIds],
      favorite: false,
      createdAt: now,
      updatedAt: now,
    };
    this.dispatchEvent(
      new CustomEvent('admin-save-link-gallery', { detail: { gallery }, bubbles: true, composed: true })
    );
    this.lgName = '';
    this.lgDesc = '';
    this.lgEventIds = [];
  }

  private handleEventPhotosPick(e: Event, item: MediaItem) {
    const input = e.target as HTMLInputElement;
    const files = Array.from(input.files ?? []).filter(
      (f) => f.type.startsWith('image/') || /\.(jpe?g|png|webp|gif|heic|heif|avif)$/i.test(f.name)
    );
    input.value = '';
    if (files.length === 0) return;
    const now = Date.now();
    const photos: UploadedPhoto[] = files.map((file, idx) => ({
      id: createId(`ph_${idx}`),
      blob: file,
      fileName: file.name,
      mimeType: file.type || 'image/jpeg',
      size: file.size,
      createdAt: now + idx,
    }));
    this.dispatchEvent(
      new CustomEvent('admin-upload-event-photos', { detail: { item, photos }, bubbles: true, composed: true })
    );
  }

  render() {
    const draftAbout = this.aboutDraft ?? this.about;
    const siteName = this.siteNameDraft || this.settings.libraryName;
    const publicShareBase =
      this.publicUrlDraft ||
      this.settings.publicGalleryUrl ||
      getPublicGalleryBaseUrl();
    const totalCounts =
      this.countsReport?.totalCount ??
      this.items.reduce((s, it) => s + (it.realPhotoCount ?? it.photos?.length ?? 0), 0);

    return html`
      <div class="admin-stack">
        <div class="panel-card">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
            <div>
              <div class="title-large">Admin Studio (site2 Isolated)</div>
              <div class="body-small" style="color:var(--md-sys-color-on-surface-variant);">
                ${this.usingWorker
                  ? 'Connected to Cloudflare D1 (site2_*) & R2 (site2/)'
                  : 'Local preview mode (site2_zeno_vault_db IndexedDB)'}
              </div>
            </div>
            <span class="badge">Isolation: site2_*</span>
          </div>

          <div class="tab-row">
            <button
              type="button"
              class="tab-pill ${this.tab === 'events' ? 'active' : ''}"
              @click=${() => (this.tab = 'events')}
            >
              <span class="m3-icon" style="font-size:18px;">event</span>
              Events (${this.items.length})
            </button>
            <button
              type="button"
              class="tab-pill ${this.tab === 'albums' ? 'active' : ''}"
              @click=${() => (this.tab = 'albums')}
            >
              <span class="m3-icon" style="font-size:18px;">photo_album</span>
              Albums (${this.albums.length})
            </button>
            <button
              type="button"
              class="tab-pill ${this.tab === 'links' ? 'active' : ''}"
              @click=${() => (this.tab = 'links')}
            >
              <span class="m3-icon" style="font-size:18px;">link</span>
              Link Galleries (${this.linkGalleries.length})
            </button>
            <button
              type="button"
              class="tab-pill ${this.tab === 'photos-count' ? 'active' : ''}"
              @click=${() => void this.openCountsTab()}
            >
              <span class="m3-icon" style="font-size:18px;">analytics</span>
              All Photos (${totalCounts})
            </button>
            <button
              type="button"
              class="tab-pill ${this.tab === 'profile' ? 'active' : ''}"
              @click=${() => (this.tab = 'profile')}
            >
              <span class="m3-icon" style="font-size:18px;">person</span>
              Profile & Site
            </button>
          </div>
        </div>

        ${this.tab === 'events'
          ? html`
              <div class="panel-card">
                <div class="title-medium">Add Event (site2_events)</div>
                <div class="form-grid">
                  <input
                    class="neu-input"
                    placeholder="Event title *"
                    .value=${this.evTitle}
                    @input=${(e: Event) => (this.evTitle = (e.target as HTMLInputElement).value)}
                  />
                  <select
                    class="neu-select"
                    .value=${this.evAlbumId}
                    @change=${(e: Event) => (this.evAlbumId = (e.target as HTMLSelectElement).value)}
                  >
                    <option value="">No Album (Main site standalone)</option>
                    ${this.albums.map(
                      (a) => html`<option value=${a.id}>Album: ${a.name}</option>`
                    )}
                  </select>
                  <input
                    class="neu-input"
                    placeholder="Date (e.g. 14 Feb 2026)"
                    .value=${this.evDate}
                    @input=${(e: Event) => (this.evDate = (e.target as HTMLInputElement).value)}
                  />
                  <input
                    class="neu-input"
                    placeholder="Location"
                    .value=${this.evLocation}
                    @input=${(e: Event) => (this.evLocation = (e.target as HTMLInputElement).value)}
                  />
                </div>
                <div class="actions-wrap">
                  <label style="display:inline-flex;align-items:center;gap:8px;cursor:pointer;">
                    <input
                      type="checkbox"
                      .checked=${this.evShowOnMain}
                      @change=${(e: Event) =>
                        (this.evShowOnMain = (e.target as HTMLInputElement).checked)}
                    />
                    <span class="body-medium">Show on Main Site</span>
                  </label>
                  <label class="tab-pill" style="cursor:pointer;">
                    <span class="m3-icon" style="font-size:18px;">image</span>
                    ${this.evCoverUrl ? 'Cover Ready' : 'Optimize & Upload Cover'}
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      @change=${(e: Event) => void this.handleOptimizeCoverPick(e, 'event')}
                    />
                  </label>
                  <md-filled-tonal-button @click=${this.handleCreateEvent}>
                    Save Event
                  </md-filled-tonal-button>
                </div>
              </div>

              <div class="list-grid">
                ${this.items.map((item) => {
                  const cover =
                    item.coverUrl ||
                    (item.blob ? blobUrlCache.getUrl(`ev_${item.id}`, item.blob) : undefined);
                  const count = item.realPhotoCount ?? item.photos?.length ?? 0;
                  return html`
                    <div class="row-card">
                      <div class="row-top">
                        <div class="mini-cover">
                          ${cover
                            ? html`<img src=${cover} alt=${item.title} />`
                            : html`<span class="m3-icon">photo_library</span>`}
                        </div>
                        <div style="flex:1;min-width:0;">
                          <div class="title-small">${item.title}</div>
                          <div class="body-small" style="color:var(--md-sys-color-on-surface-variant);">
                            ${count} photos ·
                            ${item.showOnMainSite !== false ? 'Main Site: ON' : 'Album Only'}
                          </div>
                        </div>
                      </div>
                      <div class="actions-wrap">
                        <label class="tab-pill" style="cursor:pointer;">
                          <span class="m3-icon" style="font-size:16px;">add_a_photo</span>
                          Upload Photos
                          <input
                            type="file"
                            accept="image/*"
                            multiple
                            hidden
                            @change=${(e: Event) => this.handleEventPhotosPick(e, item)}
                          />
                        </label>
                        <button
                          type="button"
                          class="tab-pill"
                          @click=${() =>
                            this.dispatchEvent(
                              new CustomEvent('admin-save-item', {
                                detail: {
                                  item: {
                                    ...item,
                                    showOnMainSite: !(item.showOnMainSite !== false),
                                    updatedAt: Date.now(),
                                  },
                                },
                                bubbles: true,
                                composed: true,
                              })
                            )}
                        >
                          ${item.showOnMainSite !== false ? 'Hide from Main' : 'Show on Main'}
                        </button>
                        <button
                          type="button"
                          class="tab-pill"
                          style="color:var(--md-sys-color-error);"
                          @click=${() =>
                            this.dispatchEvent(
                              new CustomEvent('delete-item', {
                                detail: { item },
                                bubbles: true,
                                composed: true,
                              })
                            )}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  `;
                })}
              </div>
            `
          : nothing}

        ${this.tab === 'albums'
          ? html`
              <div class="panel-card">
                <div class="title-medium">Add Isolated Album (site2_albums)</div>
                <div class="form-grid">
                  <input
                    class="neu-input"
                    placeholder="Album Name *"
                    .value=${this.albName}
                    @input=${(e: Event) => (this.albName = (e.target as HTMLInputElement).value)}
                  />
                  <input
                    class="neu-input"
                    placeholder="Canonical ID (optional slug)"
                    .value=${this.albId}
                    @input=${(e: Event) => (this.albId = (e.target as HTMLInputElement).value)}
                  />
                  <input
                    class="neu-input"
                    placeholder="Alias IDs (comma separated)"
                    .value=${this.albAliases}
                    @input=${(e: Event) => (this.albAliases = (e.target as HTMLInputElement).value)}
                  />
                  <input
                    class="neu-input"
                    placeholder="Location / Date"
                    .value=${this.albLocation}
                    @input=${(e: Event) =>
                      (this.albLocation = (e.target as HTMLInputElement).value)}
                  />
                </div>
                <div class="actions-wrap">
                  <label style="display:inline-flex;align-items:center;gap:8px;cursor:pointer;">
                    <input
                      type="checkbox"
                      .checked=${this.albDefault}
                      @change=${(e: Event) =>
                        (this.albDefault = (e.target as HTMLInputElement).checked)}
                    />
                    <span class="body-medium">Default Album</span>
                  </label>
                  <label class="tab-pill" style="cursor:pointer;">
                    <span class="m3-icon" style="font-size:16px;">image</span>
                    ${this.albCoverUrl ? 'Cover Ready' : 'Cover (R2)'}
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      @change=${(e: Event) => void this.handleOptimizeCoverPick(e, 'album-cover')}
                    />
                  </label>
                  <label class="tab-pill" style="cursor:pointer;">
                    <span class="m3-icon" style="font-size:16px;">panorama</span>
                    ${this.albHeroUrl ? 'Hero Ready' : 'Hero Poster (R2)'}
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      @change=${(e: Event) => void this.handleOptimizeCoverPick(e, 'album-hero')}
                    />
                  </label>
                  <md-filled-tonal-button @click=${this.handleCreateAlbum}>
                    Save Album
                  </md-filled-tonal-button>
                </div>
              </div>

              <div class="list-grid">
                ${this.albums.map((alb) => {
                  const cover =
                    alb.coverUrl ||
                    alb.heroUrl ||
                    (alb.posterBlob
                      ? blobUrlCache.getUrl(`alb_${alb.id}`, alb.posterBlob)
                      : undefined);
                  return html`
                    <div class="row-card">
                      <div class="row-top">
                        <div class="mini-cover">
                          ${cover
                            ? html`<img src=${cover} alt=${alb.name} />`
                            : html`<span class="m3-icon">photo_album</span>`}
                        </div>
                        <div style="flex:1;min-width:0;">
                          <div class="title-small">${alb.name}</div>
                          <div class="body-small" style="color:var(--md-sys-color-on-surface-variant);">
                            ID: ${alb.id}
                            ${alb.aliasIds?.length ? ` · Aliases: ${alb.aliasIds.join(', ')}` : ''}
                          </div>
                        </div>
                      </div>
                      <div class="actions-wrap">
                        <button
                          type="button"
                          class="tab-pill"
                          @click=${() => {
                            const url = getPublicAlbumShareUrl(
                              alb.id,
                              this.albums,
                              this.settings.publicGalleryUrl
                            );
                            window.open(url, '_blank', 'noopener');
                          }}
                        >
                          <span class="m3-icon" style="font-size:16px;">open_in_new</span>
                          Open Preview
                        </button>
                        <button
                          type="button"
                          class="tab-pill"
                          @click=${async () => {
                            const url = getPublicAlbumShareUrl(
                              alb.id,
                              this.albums,
                              this.settings.publicGalleryUrl
                            );
                            const out = await shareLink(alb.name, 'Master Album Link', url);
                            this.emitToast(
                              out === 'shared' ? `Shared ${alb.name}` : `Copied: ${url}`
                            );
                          }}
                        >
                          <span class="m3-icon" style="font-size:16px;">content_copy</span>
                          Copy Share Link
                        </button>
                        <button
                          type="button"
                          class="tab-pill"
                          @click=${() =>
                            (this.qrModal = {
                              title: alb.name,
                              subtitle: 'Master Album Share Link',
                              url: getPublicAlbumShareUrl(
                                alb.id,
                                this.albums,
                                this.settings.publicGalleryUrl
                              ),
                            })}
                        >
                          <span class="m3-icon" style="font-size:16px;">qr_code_2</span>
                          QR Code
                        </button>
                        <button
                          type="button"
                          class="tab-pill"
                          @click=${() =>
                            this.emitNavigate({ screen: 'public-album', albumId: alb.id })}
                        >
                          Local View
                        </button>
                        <button
                          type="button"
                          class="tab-pill"
                          style="color:var(--md-sys-color-error);"
                          @click=${() =>
                            this.dispatchEvent(
                              new CustomEvent('delete-album', {
                                detail: { album: alb },
                                bubbles: true,
                                composed: true,
                              })
                            )}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  `;
                })}
              </div>
            `
          : nothing}

        ${this.tab === 'links'
          ? html`
              <div class="panel-card">
                <div class="title-medium">Add Link Gallery (site2_link_galleries)</div>
                <div class="form-grid">
                  <input
                    class="neu-input"
                    placeholder="Link Gallery Name *"
                    .value=${this.lgName}
                    @input=${(e: Event) => (this.lgName = (e.target as HTMLInputElement).value)}
                  />
                  <input
                    class="neu-input"
                    placeholder="Notes"
                    .value=${this.lgDesc}
                    @input=${(e: Event) => (this.lgDesc = (e.target as HTMLInputElement).value)}
                  />
                </div>
                <div class="actions-wrap">
                  ${this.items.map(
                    (ev) => html`
                      <label class="tab-pill" style="cursor:pointer;">
                        <input
                          type="checkbox"
                          .checked=${this.lgEventIds.includes(ev.id)}
                          @change=${(e: Event) => {
                            const checked = (e.target as HTMLInputElement).checked;
                            this.lgEventIds = checked
                              ? [...this.lgEventIds, ev.id]
                              : this.lgEventIds.filter((id) => id !== ev.id);
                          }}
                        />
                        ${ev.title}
                      </label>
                    `
                  )}
                </div>
                <div>
                  <md-filled-tonal-button @click=${this.handleCreateLinkGallery}>
                    Create Link Gallery
                  </md-filled-tonal-button>
                </div>
              </div>

              <div class="list-grid">
                ${this.linkGalleries.map((lg) => {
                  const shareUrl = getPublicLinkGalleryShareUrl(
                    lg.slug || lg.id,
                    this.settings.publicGalleryUrl
                  );
                  return html`
                    <div class="row-card">
                      <div class="title-small">${lg.name}</div>
                      <div class="body-small" style="color:var(--md-sys-color-on-surface-variant);">
                        ${lg.eventIds.length} linked events
                      </div>
                      <div class="actions-wrap">
                        <button
                          type="button"
                          class="tab-pill"
                          @click=${() => window.open(shareUrl, '_blank', 'noopener')}
                        >
                          <span class="m3-icon" style="font-size:16px;">open_in_new</span>
                          Open Preview
                        </button>
                        <button
                          type="button"
                          class="tab-pill"
                          @click=${async () => {
                            const out = await shareLink(lg.name, 'Gallery Share Link', shareUrl);
                            this.emitToast(
                              out === 'shared' ? `Shared ${lg.name}` : `Copied: ${shareUrl}`
                            );
                          }}
                        >
                          <span class="m3-icon" style="font-size:16px;">content_copy</span>
                          Copy Share Link
                        </button>
                        <button
                          type="button"
                          class="tab-pill"
                          @click=${() =>
                            (this.qrModal = {
                              title: lg.name,
                              subtitle: 'Gallery Share Link',
                              url: shareUrl,
                            })}
                        >
                          <span class="m3-icon" style="font-size:16px;">qr_code_2</span>
                          QR Code
                        </button>
                        <button
                          type="button"
                          class="tab-pill"
                          style="color:var(--md-sys-color-error);"
                          @click=${() =>
                            this.dispatchEvent(
                              new CustomEvent('admin-delete-link-gallery', {
                                detail: { id: lg.id },
                                bubbles: true,
                                composed: true,
                              })
                            )}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  `;
                })}
              </div>
            `
          : nothing}

        ${this.tab === 'photos-count'
          ? html`
              <div class="panel-card">
                <div class="title-medium">All Photos — Count Summary Only (Zero Thumbnail Reads)</div>
                <div class="kpi-box">
                  <div>
                    <div class="body-small" style="color:var(--md-sys-color-on-surface-variant);">
                      Total Photos in site2_photos
                    </div>
                    <div class="headline-small" style="color:var(--md-sys-color-primary);">
                      ${this.loadingCounts ? 'Refreshing…' : totalCounts}
                    </div>
                  </div>
                  <button type="button" class="tab-pill" @click=${() => void this.openCountsTab()}>
                    <span class="m3-icon" style="font-size:18px;">refresh</span>
                    Refresh Count
                  </button>
                </div>

                ${(this.countsReport?.events ?? this.items).map(
                  (ev) => html`
                    <div class="count-row">
                      <div>
                        <div class="title-small">${ev.title}</div>
                        <div class="body-small" style="color:var(--md-sys-color-on-surface-variant);">
                          ${ev.showOnMainSite !== false ? 'Main Site' : 'Isolated Album Only'}
                        </div>
                      </div>
                      <span class="badge">${ev.realPhotoCount ?? 0} photos</span>
                    </div>
                  `
                )}
              </div>
            `
          : nothing}

        ${this.tab === 'profile'
          ? html`
              <div class="panel-card">
                <div class="title-medium">Live About Us Preview (Public Album &amp; Gallery Page)</div>
                <vault-about-showcase .about=${draftAbout}></vault-about-showcase>
              </div>

              <div class="panel-card">
                <div class="title-medium">Edit About Us Page &amp; Studio Settings (site2_site_content)</div>
                <div class="form-grid">
                  <div>
                    <div class="body-small" style="margin-bottom:4px;color:var(--md-sys-color-on-surface-variant);">
                      Top Category Pill (e.g. Event &amp; Fine Art Photography)
                    </div>
                    <input
                      class="neu-input"
                      placeholder="Event & Fine Art Photography"
                      .value=${draftAbout.tagline ?? ''}
                      @input=${(e: Event) =>
                        (this.aboutDraft = {
                          ...draftAbout,
                          tagline: (e.target as HTMLInputElement).value,
                        })}
                    />
                  </div>
                  <div>
                    <div class="body-small" style="margin-bottom:4px;color:var(--md-sys-color-on-surface-variant);">
                      Display Heading Name (e.g. Inderjeet Rao)
                    </div>
                    <input
                      class="neu-input"
                      placeholder="Photographer / Display Name"
                      .value=${draftAbout.name}
                      @input=${(e: Event) =>
                        (this.aboutDraft = {
                          ...draftAbout,
                          name: (e.target as HTMLInputElement).value,
                        })}
                    />
                  </div>
                  <div>
                    <div class="body-small" style="margin-bottom:4px;color:var(--md-sys-color-on-surface-variant);">
                      Portrait Corner Badge Text (optional, defaults to Name)
                    </div>
                    <input
                      class="neu-input"
                      placeholder="Portrait pill badge text"
                      .value=${draftAbout.badgeLabel ?? ''}
                      @input=${(e: Event) =>
                        (this.aboutDraft = {
                          ...draftAbout,
                          badgeLabel: (e.target as HTMLInputElement).value,
                        })}
                    />
                  </div>
                  <div>
                    <div class="body-small" style="margin-bottom:4px;color:var(--md-sys-color-on-surface-variant);">
                      Studio Name
                    </div>
                    <input
                      class="neu-input"
                      placeholder="Studio Name"
                      .value=${draftAbout.studio}
                      @input=${(e: Event) =>
                        (this.aboutDraft = {
                          ...draftAbout,
                          studio: (e.target as HTMLInputElement).value,
                        })}
                    />
                  </div>
                  <div>
                    <div class="body-small" style="margin-bottom:4px;color:var(--md-sys-color-on-surface-variant);">
                      City / Location Pill (e.g. Gurugram)
                    </div>
                    <input
                      class="neu-input"
                      placeholder="City"
                      .value=${draftAbout.city}
                      @input=${(e: Event) =>
                        (this.aboutDraft = {
                          ...draftAbout,
                          city: (e.target as HTMLInputElement).value,
                        })}
                    />
                  </div>
                  <div>
                    <div class="body-small" style="margin-bottom:4px;color:var(--md-sys-color-on-surface-variant);">
                      Email Pill
                    </div>
                    <input
                      class="neu-input"
                      placeholder="Email"
                      .value=${draftAbout.email}
                      @input=${(e: Event) =>
                        (this.aboutDraft = {
                          ...draftAbout,
                          email: (e.target as HTMLInputElement).value,
                        })}
                    />
                  </div>
                  <div>
                    <div class="body-small" style="margin-bottom:4px;color:var(--md-sys-color-on-surface-variant);">
                      Instagram Handle / Pill Label (e.g. zenogallery.in)
                    </div>
                    <input
                      class="neu-input"
                      placeholder="Instagram handle or domain label"
                      .value=${draftAbout.instagram ?? ''}
                      @input=${(e: Event) =>
                        (this.aboutDraft = {
                          ...draftAbout,
                          instagram: (e.target as HTMLInputElement).value,
                        })}
                    />
                  </div>
                  <div>
                    <div class="body-small" style="margin-bottom:4px;color:var(--md-sys-color-on-surface-variant);">
                      External Website / Instagram URL (optional)
                    </div>
                    <input
                      class="neu-input"
                      placeholder="https://zenogallery.in"
                      .value=${draftAbout.website ?? ''}
                      @input=${(e: Event) =>
                        (this.aboutDraft = {
                          ...draftAbout,
                          website: (e.target as HTMLInputElement).value,
                        })}
                    />
                  </div>
                  <div>
                    <div class="body-small" style="margin-bottom:4px;color:var(--md-sys-color-on-surface-variant);">
                      Phone Number
                    </div>
                    <input
                      class="neu-input"
                      placeholder="Phone"
                      .value=${draftAbout.phone}
                      @input=${(e: Event) =>
                        (this.aboutDraft = {
                          ...draftAbout,
                          phone: (e.target as HTMLInputElement).value,
                        })}
                    />
                  </div>
                  <div>
                    <div class="body-small" style="margin-bottom:4px;color:var(--md-sys-color-on-surface-variant);">
                      Site Brand Title
                    </div>
                    <input
                      class="neu-input"
                      placeholder="Site Brand Title"
                      .value=${siteName}
                      @input=${(e: Event) =>
                        (this.siteNameDraft = (e.target as HTMLInputElement).value)}
                    />
                  </div>
                </div>

                <div>
                  <div class="body-small" style="margin-bottom:4px;color:var(--md-sys-color-on-surface-variant);">
                    Public Share Base URL
                  </div>
                  <input
                    class="neu-input"
                    placeholder="Public Share Base URL (https://sync.zenogallery.in)"
                    .value=${publicShareBase}
                    @input=${(e: Event) =>
                      (this.publicUrlDraft = (e.target as HTMLInputElement).value)}
                  />
                </div>

                <div>
                  <div class="body-small" style="margin-bottom:4px;color:var(--md-sys-color-on-surface-variant);">
                    About Us Tagline / Bio Paragraph
                  </div>
                  <textarea
                    class="neu-textarea"
                    rows="3"
                    placeholder="Capturing unforgettable events and timeless memories."
                    .value=${draftAbout.bio}
                    @input=${(e: Event) =>
                      (this.aboutDraft = {
                        ...draftAbout,
                        bio: (e.target as HTMLTextAreaElement).value,
                      })}
                  ></textarea>
                </div>

                <div class="actions-wrap">
                  <label class="tab-pill" style="cursor:pointer;">
                    <span class="m3-icon" style="font-size:16px;">face</span>
                    ${draftAbout.avatarUrl ? 'Change Portrait Photo (R2)' : 'Upload Portrait Photo (R2)'}
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      @change=${(e: Event) => void this.handleOptimizeCoverPick(e, 'avatar')}
                    />
                  </label>
                  ${draftAbout.avatarUrl
                    ? html`
                        <button
                          type="button"
                          class="tab-pill"
                          style="color:var(--md-sys-color-error);"
                          @click=${() =>
                            (this.aboutDraft = {
                              ...draftAbout,
                              avatarKey: '',
                              avatarUrl: '',
                            })}
                        >
                          <span class="m3-icon" style="font-size:16px;">delete</span>
                          Remove Photo
                        </button>
                      `
                    : nothing}
                  <label class="tab-pill" style="cursor:pointer;">
                    <span class="m3-icon" style="font-size:16px;">branding_watermark</span>
                    Logo (R2)
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      @change=${(e: Event) => void this.handleOptimizeCoverPick(e, 'logo')}
                    />
                  </label>
                  <md-filled-tonal-button
                    @click=${() => {
                      const cleanAbout: PhotographerAbout = {
                        ...draftAbout,
                        tagline: draftAbout.tagline?.trim() ?? '',
                        badgeLabel: draftAbout.badgeLabel?.trim() ?? '',
                        instagram: draftAbout.instagram?.trim() ?? '',
                        website: draftAbout.website?.trim() ?? '',
                      };
                      this.aboutDraft = undefined;
                      this.dispatchEvent(
                        new CustomEvent('admin-save-about', {
                          detail: { about: cleanAbout },
                          bubbles: true,
                          composed: true,
                        })
                      );
                      this.dispatchEvent(
                        new CustomEvent('update-settings', {
                          detail: {
                            settings: {
                              ...this.settings,
                              libraryName: siteName,
                              publicGalleryUrl: publicShareBase.trim()
                                ? getPublicGalleryBaseUrl(publicShareBase)
                                : '',
                              logoKey: this.logoKeyDraft || this.settings.logoKey,
                              logoUrl: this.logoUrlDraft || this.settings.logoUrl,
                            },
                          },
                          bubbles: true,
                          composed: true,
                        })
                      );
                    }}
                  >
                    Save Profile &amp; Site
                  </md-filled-tonal-button>
                </div>
              </div>
            `
          : nothing}
      </div>

      ${this.qrModal
        ? html`
            <div
              class="qr-backdrop"
              role="dialog"
              aria-label="QR Code Share"
              @click=${(e: Event) => {
                if (e.target === e.currentTarget) this.qrModal = undefined;
              }}
            >
              <div class="qr-modal">
                <div style="width:100%;display:flex;align-items:center;justify-content:space-between;">
                  <div style="text-align:left;">
                    <div class="title-medium">${this.qrModal.title}</div>
                    <div class="body-small" style="color:var(--md-sys-color-on-surface-variant);">
                      ${this.qrModal.subtitle}
                    </div>
                  </div>
                  <button
                    type="button"
                    class="tab-pill"
                    style="padding:7px;"
                    @click=${() => (this.qrModal = undefined)}
                  >
                    <span class="m3-icon" style="font-size:18px;">close</span>
                  </button>
                </div>

                <div class="qr-box">
                  <img src=${generateQrDataUrl(this.qrModal.url)} alt="Share QR Code" />
                </div>

                <div class="qr-url">${this.qrModal.url}</div>

                <div class="actions-wrap" style="justify-content:center;">
                  <button
                    type="button"
                    class="tab-pill"
                    @click=${async () => {
                      if (!this.qrModal) return;
                      await shareLink(this.qrModal.title, this.qrModal.subtitle, this.qrModal.url);
                      this.emitToast(`Copied: ${this.qrModal.url}`);
                    }}
                  >
                    <span class="m3-icon" style="font-size:16px;">content_copy</span>
                    Copy Link
                  </button>
                  <button
                    type="button"
                    class="tab-pill"
                    @click=${() => {
                      if (!this.qrModal) return;
                      window.open(this.qrModal.url, '_blank', 'noopener');
                    }}
                  >
                    <span class="m3-icon" style="font-size:16px;">open_in_new</span>
                    Open Preview
                  </button>
                </div>
              </div>
            </div>
          `
        : nothing}
    `;
  }
}
