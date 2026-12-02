import { LitElement, css, html, nothing } from 'lit';
import { customElement, query, state } from 'lit/decorators.js';
import '@material/web/iconbutton/icon-button.js';
import '@material/web/ripple/ripple.js';
import {
  computeStats,
  exportVaultBackup,
  importVaultBackup,
  itemOwnerKey,
  albumOwnerKey,
  eventOwnerKey,
  deletePhotosByOwner,
  savePhotoBatch,
  updatePhotoThumbs,
} from './db/storage.ts';
import {
  Album,
  AppSettings,
  DEFAULT_ABOUT,
  DEFAULT_SETTINGS,
  FabActionKind,
  LinkGallery,
  MediaItem,
  MultiAlbum,
  MultiAlbumEvent,
  PhotographerAbout,
  Route,
  TopTab,
  UploadedPhoto,
} from './types/media.ts';
import { blobUrlCache, buildShareUrl, downloadBlob, shareLink } from './utils/format.ts';
import { processThumbnailsConcurrent, ThumbUpdate } from './utils/image.ts';
import { isPhoneLayout } from './utils/viewport.ts';
import {
  clearAllApi,
  deleteAlbumApi,
  deleteEventApi,
  deleteLinkGalleryApi,
  deleteMultiAlbumApi,
  deletePhotoApi,
  fetchEventPhotosLazy,
  fetchInitialVaultState,
  fetchSyncVersion,
  findCanonicalAlbum,
  buildPublicSiteUrl,
  getPublicAlbumShareUrl,
  getPublicLinkGalleryShareUrl,
  saveAboutApi,
  saveAlbumApi,
  saveEventApi,
  saveLinkGalleryApi,
  saveMultiAlbumApi,
  saveSettingsApi,
  setPublicGallerySettingsUrl,
  subscribeSite2Sync,
  uploadOptimizedCover,
  uploadPhotosToWorker,
} from './api/api.ts';
import { sharedStyles } from './styles/shared.ts';
import './components/fab-menu.ts';
import './components/nav-drawer.ts';
import './components/create-dialogs.ts';
import './components/zeno-logo.ts';
import type { DialogMode } from './components/create-dialogs.ts';
import './views/home-view.ts';
import './views/gallery-view.ts';
import type { VaultAlbumsView } from './views/albums-view.ts';
import type { VaultItemDetailView } from './views/item-detail-view.ts';
import type { VaultMultiAlbumsView } from './views/multi-albums-view.ts';
import './views/albums-view.ts';
import './views/multi-albums-view.ts';
import './views/item-detail-view.ts';
import './views/public-album-view.ts';
import './views/admin-view.ts';
import './views/search-view.ts';
import './views/saved-view.ts';
import './views/settings-view.ts';

interface HistoryEntry {
  route: Route;
  depth: number;
}

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

const TAB_ROUTES: TopTab[] = ['home', 'search', 'saved', 'settings'];

@customElement('vault-app')
export class VaultApp extends LitElement {
  @query('#scroll-container') private scrollContainerEl?: HTMLElement;

  @state() private items: MediaItem[] = [];
  @state() private albums: Album[] = [];
  @state() private multiAlbums: MultiAlbum[] = [];
  @state() private linkGalleries: LinkGallery[] = [];
  @state() private about: PhotographerAbout = { ...DEFAULT_ABOUT };
  @state() private settings: AppSettings = { ...DEFAULT_SETTINGS };
  @state() private usingWorker = false;
  @state() private loadingEventId = '';
  @state() private loaded = false;

  @state() private route: Route = { screen: 'home' };
  @state() private navDirection: 'forward' | 'backward' | 'none' = 'none';
  @state() private navAnimKey = 0;
  private navStack: Route[] = [{ screen: 'home' }];

  @state() private scrolled = false;
  @state() private drawerOpen = false;
  @state() private fabMenuOpen = false;
  @state() private favoritesOnlyOnHome = false;
  @state() private voiceListening = false;
  @state() private dialogMode: DialogMode = { type: 'closed' };
  @state() private toastMessage = '';
  @state() private isStandalone = false;
  @state() private deferredInstallPrompt?: BeforeInstallPromptEvent;
  @state() private desktopMode = !isPhoneLayout();
  @state() private pendingPublicEventId = '';
  private toastTimer?: number;
  private pointerQuery?: MediaQueryList;
  private activeUploadJobs = 0;

  static styles = [
    sharedStyles,
    css`
      :host {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100%;
        height: 100%;
      }

      /* 412x892dp Portrait Phone Frame (edge-to-edge on mobile devices) */
      .phone-shell {
        position: relative;
        width: 100%;
        height: 100dvh;
        background-color: var(--md-sys-color-surface);
        color: var(--md-sys-color-on-surface);
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }

      /* Desktop / Tablet Side Rail (hidden on phone) */
      .desktop-sidebar {
        display: none;
      }

      .desktop-header-logo {
        cursor: pointer;
      }

      :host([desktop]) {
        justify-content: flex-start;
        align-items: stretch;
        overflow-x: auto;
        overflow-y: hidden;
      }

      :host([desktop]) .phone-shell {
        max-width: none;
        width: 100%;
        min-width: 820px;
        height: 100dvh;
        border-radius: 0;
        border: none;
        box-shadow: none;
        display: grid;
        grid-template-columns: clamp(200px, 18vw, 256px) minmax(0, 1fr);
        grid-template-rows: auto minmax(0, 1fr);
      }

      :host([desktop]) .phone-shell.public-isolated {
        min-width: 0;
        grid-template-columns: minmax(0, 1fr);
        grid-template-rows: minmax(0, 1fr);
      }

      :host([desktop]) .phone-shell.public-isolated .stage-wrapper {
        grid-column: 1 / -1;
        grid-row: 1 / -1;
      }

      :host([desktop]) .desktop-sidebar {
        grid-column: 1;
        grid-row: 1 / -1;
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding: 18px 14px 20px;
        background: var(--neu-bg);
        border-right: var(--neu-border);
        box-shadow: 6px 0 18px rgba(164, 156, 196, 0.24);
        overflow-y: auto;
        z-index: 15;
      }

      :host([desktop]) .sidebar-group-label {
        padding: 10px 12px 4px;
        color: var(--md-sys-color-on-surface-variant);
      }

      :host([desktop]) .side-nav-btn {
        position: relative;
        width: 100%;
        height: 48px;
        border: 1px solid transparent;
        border-radius: var(--md-sys-shape-corner-large);
        background: transparent;
        color: var(--md-sys-color-on-surface-variant);
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 0 14px;
        cursor: pointer;
        text-align: left;
        transition:
          transform var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
          color var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
          box-shadow var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard);
      }

      :host([desktop]) .side-nav-btn:hover:not(.active) {
        color: var(--md-sys-color-primary);
      }

      :host([desktop]) .side-nav-btn:active {
        transform: scale(0.98);
      }

      :host([desktop]) .side-nav-btn.active {
        background: var(--neu-bg-flat);
        border-color: rgba(255, 255, 255, 0.55);
        box-shadow: var(--neu-shadow-inset);
        color: var(--md-sys-color-primary);
      }

      :host([desktop]) .side-nav-btn .label {
        flex: 1;
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      :host([desktop]) .side-nav-btn .count-pill {
        padding: 2px 9px;
        border-radius: var(--md-sys-shape-corner-full);
        background: var(--neu-bg);
        box-shadow: var(--neu-shadow-sm);
        color: var(--md-sys-color-on-surface-variant);
        flex-shrink: 0;
      }

      :host([desktop]) .header-wrap {
        grid-column: 2;
        grid-row: 1;
        padding: 16px 24px 6px;
      }

      :host([desktop]) header.top-app-bar {
        grid-template-columns: auto 1fr;
        padding: 6px 18px;
      }

      :host([desktop]) header.top-app-bar.root-tab {
        grid-template-columns: 1fr;
      }

      :host([desktop]) .top-title {
        justify-content: flex-start;
        text-align: left;
        padding-left: 4px;
      }

      :host([desktop]) .mobile-only-menu,
      :host([desktop]) .header-spacer,
      :host([desktop]) .nav-bar-wrap {
        display: none !important;
      }

      :host([desktop]) .stage-wrapper {
        grid-column: 2;
        grid-row: 2;
      }

      :host([desktop]) .screen-view {
        width: 100%;
        max-width: none;
      }

      /* Floating Neumorphic Capsule Header */
      .header-wrap {
        position: relative;
        z-index: 10;
        padding: 12px 14px 4px;
        background-color: var(--md-sys-color-surface);
      }

      header.top-app-bar {
        height: 62px;
        padding: 6px 10px;
        border-radius: 24px;
        background: var(--neu-bg);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-raised);
        color: var(--md-sys-color-on-surface);
        display: grid;
        grid-template-columns: 44px 1fr 44px;
        align-items: center;
        gap: 8px;
        transition: box-shadow var(--md-sys-motion-duration-short)
          var(--md-sys-motion-easing-standard);
      }

      header.top-app-bar.scrolled {
        box-shadow: var(--md-sys-elevation-level3);
      }

      header.top-app-bar md-icon-button {
        width: 44px;
        height: 44px;
        border-radius: var(--md-sys-shape-corner-full);
        background: var(--neu-bg-flat);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-sm);
        --md-icon-button-icon-color: var(--md-sys-color-on-surface);
        transition:
          transform var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
          box-shadow var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard);
      }

      header.top-app-bar md-icon-button:active {
        transform: scale(0.94);
        box-shadow: var(--neu-shadow-inset-sm);
      }

      .top-title {
        min-width: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        text-align: center;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .top-title-text {
        display: block;
        width: 100%;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .header-spacer {
        width: 44px;
        height: 44px;
      }

      /* Main scrollable stage */
      main.scroll-stage {
        position: relative;
        flex: 1;
        overflow-y: auto;
        overflow-x: hidden;
        scrollbar-width: thin;
      }

      .screen-view {
        min-height: 100%;
      }

      .screen-view.anim-forward {
        animation: enterForward var(--md-sys-motion-duration-medium)
          var(--md-sys-motion-easing-standard) both;
      }

      .screen-view.anim-backward {
        animation: enterBackward var(--md-sys-motion-duration-medium)
          var(--md-sys-motion-easing-standard) both;
      }

      @keyframes enterForward {
        from {
          opacity: 0;
          transform: translateX(24px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }

      @keyframes enterBackward {
        from {
          opacity: 0;
          transform: translateX(-24px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }

      .stage-wrapper {
        position: relative;
        flex: 1;
        min-height: 0;
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }

      /* Floating Neumorphic Capsule Navigation Dock */
      .nav-bar-wrap {
        position: relative;
        z-index: 20;
        padding: 4px 14px 14px;
        background-color: var(--md-sys-color-surface);
      }

      .nav-dock {
        height: 66px;
        padding: 6px;
        border-radius: 26px;
        background: var(--neu-bg);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-raised);
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 6px;
      }

      .nav-tab-btn {
        position: relative;
        border: 1px solid transparent;
        border-radius: 20px;
        background: transparent;
        color: var(--md-sys-color-on-surface-variant);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2px;
        padding: 0;
        cursor: pointer;
        outline: none;
        transition:
          transform var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
          color var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
          background-color var(--md-sys-motion-duration-medium) var(--md-sys-motion-easing-standard),
          box-shadow var(--md-sys-motion-duration-medium) var(--md-sys-motion-easing-standard);
      }

      .nav-tab-btn:hover:not(.active) {
        color: var(--md-sys-color-primary);
      }

      .nav-tab-btn:active {
        transform: scale(0.95);
      }

      .nav-tab-btn.active {
        background: var(--neu-bg-flat);
        border-color: rgba(255, 255, 255, 0.55);
        box-shadow: var(--neu-shadow-inset);
        color: var(--md-sys-color-primary);
      }

      .nav-tab-label {
        font-family: var(--md-sys-typescale-label-medium-font);
        font-size: 11px;
        line-height: 14px;
        font-weight: 500;
        letter-spacing: 0.02em;
      }

      .nav-tab-btn.active .nav-tab-label {
        font-weight: 600;
      }

      .snackbar {
        position: absolute;
        left: 16px;
        right: 16px;
        bottom: 96px;
        padding: 12px 16px;
        border-radius: var(--md-sys-shape-corner-extra-small);
        background-color: var(--md-sys-color-inverse-surface);
        color: var(--md-sys-color-inverse-on-surface);
        box-shadow: var(--md-sys-elevation-level2);
        z-index: 60;
        pointer-events: none;
        animation: toastIn var(--md-sys-motion-duration-short)
          var(--md-sys-motion-easing-standard) both;
      }

      @keyframes toastIn {
        from {
          opacity: 0;
          transform: translateY(8px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `,
  ];

  private unsubscribeSync?: () => void;
  private syncTimer?: number;
  private syncInFlight = false;
  private lastRemoteVersion = 0;

  private syncLayoutMode = () => {
    const isDesktop = !isPhoneLayout();
    this.desktopMode = isDesktop;
    document.documentElement.dataset.layout = isDesktop ? 'desktop' : 'mobile';
    this.toggleAttribute('desktop', isDesktop);
  };

  private handleVisibilityResume = () => {
    if (document.visibilityState === 'visible') {
      void this.syncIfRemoteChanged();
    }
  };

  private handlePageShow = (e: PageTransitionEvent) => {
    if (e.persisted) {
      void this.syncIfRemoteChanged();
    }
  };

  private handleWindowFocusOrOnline = () => {
    void this.syncIfRemoteChanged();
  };

  private async syncIfRemoteChanged() {
    if (this.syncInFlight || this.activeUploadJobs > 0) return;
    this.syncInFlight = true;
    try {
      if (!this.usingWorker) {
        await this.loadAll();
        return;
      }
      const remoteVersion = await fetchSyncVersion();
      if (remoteVersion === 0 || remoteVersion !== this.lastRemoteVersion) {
        await this.loadAll();
        this.lastRemoteVersion = remoteVersion;
        if (this.route.screen === 'item-detail') {
          void this.loadEventPhotosLazy(this.route.itemId);
        } else if (this.route.screen === 'album-detail') {
          void this.loadAlbumPhotosLazy(this.route.albumId);
        } else if (this.route.screen === 'multi-event-detail') {
          void this.loadMultiEventPhotosLazy(this.route.multiAlbumId, this.route.eventId);
        }
      }
    } finally {
      this.syncInFlight = false;
    }
  }

  private handleHashChange = () => {
    const next = this.resolveRouteFromUrl();
    if (JSON.stringify(next) !== JSON.stringify(this.route)) {
      this.applyRoute(next, 'forward', false);
    }
  };

  async connectedCallback() {
    super.connectedCallback();
    this.syncLayoutMode();
    this.pointerQuery = window.matchMedia('(pointer: coarse)');
    this.pointerQuery.addEventListener('change', this.syncLayoutMode);
    window.addEventListener('popstate', this.handlePopState);
    window.addEventListener('hashchange', this.handleHashChange);
    window.addEventListener('keydown', this.handleKeydown);
    window.addEventListener('beforeinstallprompt', this.handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', this.handleAppInstalled);
    window.addEventListener('beforeunload', this.handleBeforeUnload);
    document.addEventListener('visibilitychange', this.handleVisibilityResume);
    window.addEventListener('pageshow', this.handlePageShow);
    window.addEventListener('focus', this.handleWindowFocusOrOnline);
    window.addEventListener('online', this.handleWindowFocusOrOnline);
    this.unsubscribeSync = subscribeSite2Sync(() => void this.loadAll());
    this.isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      Boolean((navigator as unknown as { standalone?: boolean }).standalone);
    await this.loadAll();
    if (this.usingWorker) {
      this.lastRemoteVersion = await fetchSyncVersion();
    }
    this.syncTimer = window.setInterval(() => {
      if (document.visibilityState === 'visible' && this.usingWorker) {
        void this.syncIfRemoteChanged();
      }
    }, 12000);
    const initialRoute = this.resolveRouteFromUrl();
    if (initialRoute.screen === 'public-album' || initialRoute.screen === 'link-gallery') {
      this.navStack = [initialRoute];
      this.route = initialRoute;
      history.replaceState(
        { route: initialRoute, depth: 0 } satisfies HistoryEntry,
        '',
        window.location.href
      );
    } else if (initialRoute.screen !== 'home') {
      this.navStack = [{ screen: 'home' }, initialRoute];
      this.route = initialRoute;
      history.replaceState({ route: { screen: 'home' }, depth: 0 } satisfies HistoryEntry, '', buildShareUrl());
      history.pushState({ route: initialRoute, depth: 1 } satisfies HistoryEntry, '', this.getRouteUrl(initialRoute));
    } else {
      history.replaceState({ route: { screen: 'home' }, depth: 0 } satisfies HistoryEntry, '', buildShareUrl());
    }
  }

  private resolveRouteFromUrl(): Route {
    const hash = (window.location.hash || '').replace(/^#/, '').trim();
    const params = new URLSearchParams(window.location.search);
    this.pendingPublicEventId = params.get('event') || '';

    if (hash === 'admin' || params.get('admin') === '1') {
      return { screen: 'admin' };
    }
    if (hash.startsWith('album-')) {
      const rawAfter = hash.slice('album-'.length);
      const albumToken = rawAfter.split(/[?&#]|\/event\/|__event__|-event-/)[0];
      const targetId = decodeURIComponent(albumToken);
      const matched = findCanonicalAlbum(this.albums, targetId);
      if (matched) {
        return { screen: 'public-album', albumId: matched.id };
      }
      if (targetId) {
        return { screen: 'public-album', albumId: targetId };
      }
    }
    if (hash.startsWith('share-')) {
      const rawAfter = hash.slice('share-'.length);
      const slug = decodeURIComponent(rawAfter.split(/[?&#]/)[0]);
      if (slug) {
        return { screen: 'link-gallery', slug };
      }
    }

    const galleryId = params.get('gallery');
    if (galleryId) {
      return { screen: 'link-gallery', slug: galleryId };
    }
    const albumId = params.get('album');
    if (albumId) {
      const matched = findCanonicalAlbum(this.albums, albumId);
      if (matched) {
        return { screen: 'public-album', albumId: matched.id };
      }
      return { screen: 'public-album', albumId };
    }
    const multiId = params.get('multi');
    if (multiId) {
      return { screen: 'link-gallery', slug: `multi:${multiId}` };
    }
    const section = params.get('section');
    if (section === 'gallery') return { screen: 'gallery', filterKind: 'all' };
    if (section === 'albums') return { screen: 'albums' };
    if (section === 'multi') return { screen: 'multi-albums' };
    return { screen: 'home' };
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.pointerQuery?.removeEventListener('change', this.syncLayoutMode);
    window.removeEventListener('popstate', this.handlePopState);
    window.removeEventListener('hashchange', this.handleHashChange);
    window.removeEventListener('keydown', this.handleKeydown);
    window.removeEventListener('beforeinstallprompt', this.handleBeforeInstallPrompt);
    window.removeEventListener('appinstalled', this.handleAppInstalled);
    window.removeEventListener('beforeunload', this.handleBeforeUnload);
    document.removeEventListener('visibilitychange', this.handleVisibilityResume);
    window.removeEventListener('pageshow', this.handlePageShow);
    window.removeEventListener('focus', this.handleWindowFocusOrOnline);
    window.removeEventListener('online', this.handleWindowFocusOrOnline);
    if (this.syncTimer) clearInterval(this.syncTimer);
    this.unsubscribeSync?.();
    blobUrlCache.revokeAll();
  }

  private handleBeforeUnload = (e: BeforeUnloadEvent) => {
    if (this.activeUploadJobs > 0) {
      e.preventDefault();
      e.returnValue = '';
    }
  };

  private handleBeforeInstallPrompt = (e: Event) => {
    e.preventDefault();
    this.deferredInstallPrompt = e as BeforeInstallPromptEvent;
  };

  private handleAppInstalled = () => {
    this.deferredInstallPrompt = undefined;
    this.isStandalone = true;
    this.showToast('Zeno Gallery installed');
  };

  private async triggerInstallApp() {
    if (this.deferredInstallPrompt) {
      await this.deferredInstallPrompt.prompt();
      const choice = await this.deferredInstallPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        this.deferredInstallPrompt = undefined;
      }
      return;
    }
    this.dialogMode = { type: 'install-guide' };
  }

  private async loadAll() {
    const prevItems = new Map(this.items.map((it) => [it.id, it]));
    const prevAlbums = new Map(this.albums.map((a) => [a.id, a]));
    const prevMulti = new Map(this.multiAlbums.map((m) => [m.id, m]));
    const fresh = await fetchInitialVaultState();
    this.usingWorker = fresh.usingWorker;

    this.items = fresh.items.map((ev) => {
      const prev = prevItems.get(ev.id);
      if (
        fresh.usingWorker &&
        prev?.photosLoaded &&
        prev.updatedAt === ev.updatedAt &&
        (prev.realPhotoCount ?? prev.photos?.length ?? 0) === (ev.realPhotoCount ?? 0)
      ) {
        return { ...ev, photos: prev.photos, photosLoaded: true };
      }
      return ev;
    });

    this.albums = fresh.albums.map((alb) => {
      const prev = prevAlbums.get(alb.id);
      if (
        fresh.usingWorker &&
        prev?.photosLoaded &&
        prev.updatedAt === alb.updatedAt &&
        (prev.realPhotoCount ?? prev.photos?.length ?? 0) === (alb.realPhotoCount ?? 0)
      ) {
        return { ...alb, photos: prev.photos, photosLoaded: true };
      }
      return alb;
    });

    this.multiAlbums = fresh.multiAlbums.map((m) => {
      const prevM = prevMulti.get(m.id);
      if (!fresh.usingWorker || !prevM) return m;
      const prevEvMap = new Map((prevM.events ?? []).map((e) => [e.id, e]));
      return {
        ...m,
        events: (m.events ?? []).map((ev) => {
          const prevEv = prevEvMap.get(ev.id);
          if (
            prevEv?.photosLoaded &&
            prevEv.updatedAt === ev.updatedAt &&
            (prevEv.realPhotoCount ?? prevEv.photos?.length ?? 0) ===
              (ev.realPhotoCount ?? ev.photos?.length ?? 0)
          ) {
            return { ...ev, photos: prevEv.photos, photosLoaded: true };
          }
          return ev;
        }),
      };
    });

    this.linkGalleries = fresh.linkGalleries;
    this.about = fresh.about;
    this.settings = fresh.settings;
    this.loaded = true;
  }

  private async loadEventPhotosLazy(eventId: string) {
    if (!eventId || !this.usingWorker) return;
    const current = this.items.find((x) => x.id === eventId);
    if (current?.photosLoaded) return;
    this.loadingEventId = eventId;
    try {
      const photos = await fetchEventPhotosLazy(eventId);
      this.items = this.items.map((x) =>
        x.id === eventId
          ? {
              ...x,
              photos,
              realPhotoCount: photos.length,
              photosLoaded: true,
            }
          : x
      );
    } catch {
      this.showToast('Failed to load event photos');
    } finally {
      if (this.loadingEventId === eventId) {
        this.loadingEventId = '';
      }
    }
  }

  private async loadAlbumPhotosLazy(albumId: string) {
    if (!albumId || !this.usingWorker) return;
    const current = this.albums.find((a) => a.id === albumId);
    if (current?.photosLoaded) return;
    try {
      const photos = await fetchEventPhotosLazy(albumOwnerKey(albumId));
      this.albums = this.albums.map((a) =>
        a.id === albumId
          ? {
              ...a,
              photos,
              realPhotoCount: photos.length,
              photosLoaded: true,
            }
          : a
      );
    } catch {
      this.showToast('Failed to load album photos');
    }
  }

  private async loadMultiEventPhotosLazy(multiAlbumId: string, eventId: string) {
    if (!multiAlbumId || !eventId || !this.usingWorker) return;
    const m = this.multiAlbums.find((x) => x.id === multiAlbumId);
    const ev = m?.events?.find((e) => e.id === eventId);
    if (ev?.photosLoaded) return;
    try {
      const photos = await fetchEventPhotosLazy(eventOwnerKey(multiAlbumId, eventId));
      this.multiAlbums = this.multiAlbums.map((multi) =>
        multi.id === multiAlbumId
          ? {
              ...multi,
              events: (multi.events ?? []).map((e) =>
                e.id === eventId
                  ? {
                      ...e,
                      photos,
                      realPhotoCount: photos.length,
                      photosLoaded: true,
                    }
                  : e
              ),
            }
          : multi
      );
    } catch {
      this.showToast('Failed to load event photos');
    }
  }

  private handleKeydown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      if (this.fabMenuOpen) this.fabMenuOpen = false;
      if (this.drawerOpen) this.drawerOpen = false;
    }
  };

  private handlePopState = (e: PopStateEvent) => {
    const state = e.state as HistoryEntry | null;
    if (state?.route) {
      this.applyRoute(state.route, 'backward', false);
      if (this.navStack.length > 1) {
        this.navStack = this.navStack.slice(0, -1);
      }
    } else if (this.navStack.length > 1) {
      this.navStack = this.navStack.slice(0, -1);
      const prev = this.navStack[this.navStack.length - 1];
      this.applyRoute(prev, 'backward', false);
    }
  };

  private isTopTab(screen: Route['screen']): screen is TopTab {
    return (TAB_ROUTES as string[]).includes(screen);
  }

  private getActiveTabIndex(): number {
    if (this.route.screen === 'search') return 1;
    if (this.route.screen === 'saved') return 2;
    if (this.route.screen === 'settings') return 3;
    return 0;
  }

  private getRouteUrl(route: Route): string {
    switch (route.screen) {
      case 'item-detail':
        return buildShareUrl({ gallery: route.itemId });
      case 'album-detail':
        return buildShareUrl({ album: route.albumId });
      case 'public-album':
        return `${buildShareUrl()}#album-${encodeURIComponent(route.albumId)}`;
      case 'link-gallery':
        return `${buildShareUrl()}#share-${encodeURIComponent(route.slug)}`;
      case 'admin':
        return `${buildShareUrl()}#admin`;
      case 'multi-album-detail':
        return buildShareUrl({ multi: route.multiAlbumId });
      case 'multi-event-detail':
        return buildShareUrl({ multi: route.multiAlbumId, event: route.eventId });
      case 'gallery':
        return buildShareUrl({ section: 'gallery' });
      case 'albums':
        return buildShareUrl({ section: 'albums' });
      case 'multi-albums':
        return buildShareUrl({ section: 'multi' });
      default:
        return buildShareUrl();
    }
  }

  private applyRoute(next: Route, dir: 'forward' | 'backward' | 'none', pushBrowserHistory: boolean) {
    this.fabMenuOpen = false;
    this.route = next;
    this.navDirection = dir;
    this.navAnimKey += 1;
    this.scrolled = false;
    if (this.scrollContainerEl) {
      this.scrollContainerEl.scrollTop = 0;
    }
    if (pushBrowserHistory) {
      this.navStack = [...this.navStack, next];
      history.pushState(
        { route: next, depth: this.navStack.length - 1 } satisfies HistoryEntry,
        '',
        this.getRouteUrl(next)
      );
    }
  }

  private navigateTo(route: Route) {
    if (JSON.stringify(route) === JSON.stringify(this.route)) return;
    if (this.isTopTab(route.screen)) {
      this.navStack = [route];
      history.replaceState({ route, depth: 0 } satisfies HistoryEntry, '', this.getRouteUrl(route));
      this.applyRoute(route, 'forward', false);
    } else {
      this.applyRoute(route, 'forward', true);
    }
  }

  private goBack() {
    if (this.navStack.length > 1) {
      history.back();
    } else {
      this.applyRoute({ screen: 'home' }, 'backward', false);
    }
  }

  private showToast(msg: string) {
    this.toastMessage = msg;
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.toastMessage = '';
    }, 2800);
  }

  private getTopBarTitle(): string {
    switch (this.route.screen) {
      case 'home':
        return this.settings.libraryName || 'Title';
      case 'search':
        return 'Search';
      case 'saved':
        return 'Saved';
      case 'settings':
        return 'Settings';
      case 'gallery':
        return 'Gallery';
      case 'albums':
        return 'Albums';
      case 'album-detail': {
        const alb = this.albums.find((a) => a.id === (this.route as { albumId: string }).albumId);
        return alb?.name ?? 'Album';
      }
      case 'public-album': {
        const targetId = (this.route as { albumId: string }).albumId;
        const alb = findCanonicalAlbum(this.albums, targetId);
        return alb?.name ?? 'Album';
      }
      case 'link-gallery': {
        const slug = (this.route as { slug: string }).slug;
        const lg = this.linkGalleries.find((g) => g.slug === slug || g.id === slug);
        const ev = this.items.find((i) => i.id === slug);
        return lg?.name ?? ev?.title ?? 'Shared Gallery';
      }
      case 'admin':
        return 'Admin Studio';
      case 'multi-albums':
        return 'Multiple albums';
      case 'multi-album-detail': {
        const m = this.multiAlbums.find(
          (x) => x.id === (this.route as { multiAlbumId: string }).multiAlbumId
        );
        return m?.name ?? 'Collection';
      }
      case 'multi-event-detail': {
        const r = this.route as { multiAlbumId: string; eventId: string };
        const m = this.multiAlbums.find((x) => x.id === r.multiAlbumId);
        const ev = m?.events?.find((e) => e.id === r.eventId);
        return ev?.name ?? 'Event';
      }
      case 'item-detail': {
        const it = this.items.find((x) => x.id === (this.route as { itemId: string }).itemId);
        return it?.title ?? 'Details';
      }
    }
  }

  private onScroll(e: Event) {
    const el = e.target as HTMLElement;
    this.scrolled = el.scrollTop > 4;
  }

  private selectTab(index: number) {
    const targetTab = TAB_ROUTES[index] ?? 'home';
    if (this.route.screen !== targetTab) {
      this.navigateTo({ screen: targetTab });
    }
  }

  private handleVoiceSearch(onResult?: (text: string) => void) {
    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown })
        .SpeechRecognition ??
      (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;

    if (!SpeechRec) {
      this.showToast('Voice search is not supported in this browser — type to search');
      return;
    }

    try {
      const rec = new SpeechRec() as {
        lang: string;
        interimResults: boolean;
        onstart: (() => void) | null;
        onend: (() => void) | null;
        onerror: (() => void) | null;
        onresult: ((ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
        start: () => void;
      };
      rec.lang = navigator.language || 'en-US';
      rec.interimResults = false;
      rec.onstart = () => {
        this.voiceListening = true;
      };
      rec.onend = () => {
        this.voiceListening = false;
      };
      rec.onerror = () => {
        this.voiceListening = false;
        this.showToast('Could not capture speech — check microphone permissions');
      };
      rec.onresult = (ev) => {
        const text = ev.results?.[0]?.[0]?.transcript ?? '';
        if (text && onResult) onResult(text);
      };
      rec.start();
    } catch {
      this.voiceListening = false;
      this.showToast('Voice search could not start');
    }
  }

  private async handleSaveItem(item: MediaItem) {
    let toSave = {
      ...item,
      albumId: item.albumId ?? item.albumIds[0] ?? '',
      showOnMainSite: item.showOnMainSite !== false,
    };
    if (this.usingWorker && toSave.blob && !toSave.coverUrl) {
      try {
        const up = await uploadOptimizedCover(toSave.blob, toSave.fileName || 'cover.jpg');
        toSave = { ...toSave, coverKey: up.key ?? '', coverUrl: up.url ?? '' };
      } catch {
        // continue saving metadata cleanly
      }
    }
    const exists = this.items.some((x) => x.id === toSave.id);
    this.items = exists
      ? this.items.map((x) => (x.id === toSave.id ? toSave : x))
      : [toSave, ...this.items];
    await saveEventApi(toSave);
    this.showToast(`Saved "${toSave.title}"`);
  }

  private async handleSaveAlbum(album: Album) {
    let toSave = { ...album };
    if (this.usingWorker && toSave.posterBlob && !toSave.coverUrl) {
      try {
        const up = await uploadOptimizedCover(toSave.posterBlob, toSave.posterName || 'album.jpg');
        toSave = { ...toSave, coverKey: up.key ?? '', coverUrl: up.url ?? '' };
      } catch {
        // continue
      }
    }
    const exists = this.albums.some((x) => x.id === toSave.id);
    const updatedList = exists
      ? this.albums.map((x) => (x.id === toSave.id ? toSave : x))
      : [toSave, ...this.albums];
    this.albums = [...updatedList].sort((a, b) => b.updatedAt - a.updatedAt);
    await saveAlbumApi(toSave);
    this.showToast(`Saved album "${toSave.name}"`);
  }

  private async handleSaveMultiAlbum(multiAlbum: MultiAlbum) {
    let toSave = { ...multiAlbum };
    if (this.usingWorker && toSave.posterBlob && !toSave.coverUrl) {
      try {
        const up = await uploadOptimizedCover(
          toSave.posterBlob,
          toSave.posterName || 'collection.jpg'
        );
        toSave = { ...toSave, coverKey: up.key ?? '', coverUrl: up.url ?? '' };
      } catch {
        // continue
      }
    }
    const exists = this.multiAlbums.some((x) => x.id === toSave.id);
    const updatedList = exists
      ? this.multiAlbums.map((x) => (x.id === toSave.id ? toSave : x))
      : [toSave, ...this.multiAlbums];
    this.multiAlbums = [...updatedList].sort((a, b) => b.updatedAt - a.updatedAt);
    await saveMultiAlbumApi(toSave, this.multiAlbums);
    this.showToast(`Saved "${toSave.name}"`);
  }

  private async handleSaveMultiEvent(multiAlbumId: string, event: MultiAlbumEvent) {
    const multi = this.multiAlbums.find((m) => m.id === multiAlbumId);
    if (!multi) return;
    let toSave = { ...event };
    if (this.usingWorker && toSave.posterBlob && !toSave.coverUrl) {
      try {
        const up = await uploadOptimizedCover(
          toSave.posterBlob,
          toSave.posterName || 'event.jpg'
        );
        toSave = { ...toSave, coverKey: up.key ?? '', coverUrl: up.url ?? '' };
      } catch {
        // continue
      }
    }
    const existing = multi.events ?? [];
    const exists = existing.some((e) => e.id === toSave.id);
    const nextEvents = exists
      ? existing.map((e) => (e.id === toSave.id ? toSave : e))
      : [toSave, ...existing];
    const nextMulti: MultiAlbum = { ...multi, events: nextEvents, updatedAt: Date.now() };
    this.multiAlbums = this.multiAlbums.map((m) => (m.id === multiAlbumId ? nextMulti : m));
    await saveMultiAlbumApi(nextMulti, this.multiAlbums);
    this.showToast(`Saved "${toSave.name}"`);
  }

  private applyPhotoThumbBatch(
    list: UploadedPhoto[] | undefined,
    updatesById: Map<string, Blob>
  ): UploadedPhoto[] | undefined {
    if (!list || updatesById.size === 0) return list;
    let changed = false;
    const next = list.map((p) => {
      const thumbBlob = updatesById.get(p.id);
      if (thumbBlob && p.thumbBlob !== thumbBlob) {
        changed = true;
        return { ...p, thumbBlob };
      }
      return p;
    });
    return changed ? next : list;
  }

  private async runPhotoUploadPipeline(
    ownerKey: string,
    newPhotos: UploadedPhoto[],
    saveParentMeta: () => Promise<void>,
    applyThumbUpdates: (updates: ThumbUpdate[]) => void
  ) {
    const count = newPhotos.length;
    this.showToast(`Added ${count} ${count === 1 ? 'photo' : 'photos'}`);
    this.activeUploadJobs++;
    try {
      await Promise.all([savePhotoBatch(ownerKey, newPhotos), saveParentMeta()]);
      await processThumbnailsConcurrent(newPhotos, async (batch) => {
        applyThumbUpdates(batch);
        await updatePhotoThumbs(batch);
      });
    } catch {
      this.showToast('Some photos failed to save');
    } finally {
      this.activeUploadJobs = Math.max(0, this.activeUploadJobs - 1);
    }
  }

  private handleUploadItemPhotos(item: MediaItem, newPhotos: UploadedPhoto[]) {
    if (newPhotos.length === 0) return;
    const now = Date.now();
    const mergedPhotos = [...(item.photos ?? []), ...newPhotos];
    const updatedItem: MediaItem = {
      ...item,
      photos: mergedPhotos,
      realPhotoCount: (item.realPhotoCount ?? item.photos?.length ?? 0) + newPhotos.length,
      photosLoaded: true,
      updatedAt: now,
    };
    this.items = this.items.map((x) => (x.id === item.id ? updatedItem : x));

    if (this.usingWorker) {
      this.showToast(`Uploading ${newPhotos.length} photos to R2…`);
      this.activeUploadJobs++;
      void (async () => {
        try {
          const uploaded = await uploadPhotosToWorker(
            item.id,
            item.albumId ?? item.albumIds[0] ?? '',
            newPhotos
          );
          await saveEventApi(updatedItem);
          const byId = new Map(uploaded.map((u) => [u.id, u]));
          this.items = this.items.map((x) =>
            x.id === item.id
              ? {
                  ...x,
                  photos: (x.photos ?? []).map((p) => byId.get(p.id) ?? p),
                }
              : x
          );
          this.showToast(`Uploaded ${uploaded.length} photos`);
        } catch {
          this.showToast('Photo upload failed');
        } finally {
          this.activeUploadJobs = Math.max(0, this.activeUploadJobs - 1);
        }
      })();
      return;
    }

    void this.runPhotoUploadPipeline(
      itemOwnerKey(item.id),
      newPhotos,
      () => saveEventApi(updatedItem),
      (batch) => {
        const map = new Map(batch.map((b) => [b.id, b.thumbBlob]));
        this.items = this.items.map((x) =>
          x.id === item.id
            ? { ...x, photos: this.applyPhotoThumbBatch(x.photos, map) }
            : x
        );
      }
    );
  }

  private handleUploadAlbumPhotos(album: Album, newPhotos: UploadedPhoto[]) {
    if (newPhotos.length === 0) return;
    const now = Date.now();
    const updatedAlbum: Album = {
      ...album,
      photos: [...(album.photos ?? []), ...newPhotos],
      realPhotoCount: (album.realPhotoCount ?? album.photos?.length ?? 0) + newPhotos.length,
      photosLoaded: true,
      updatedAt: now,
    };
    this.albums = this.albums.map((a) => (a.id === album.id ? updatedAlbum : a));

    if (this.usingWorker) {
      this.showToast(`Uploading ${newPhotos.length} photos to R2…`);
      this.activeUploadJobs++;
      void (async () => {
        try {
          const uploaded = await uploadPhotosToWorker(
            albumOwnerKey(album.id),
            album.id,
            newPhotos
          );
          await saveAlbumApi(updatedAlbum);
          const byId = new Map(uploaded.map((u) => [u.id, u]));
          this.albums = this.albums.map((a) =>
            a.id === album.id
              ? {
                  ...a,
                  photos: (a.photos ?? []).map((p) => byId.get(p.id) ?? p),
                }
              : a
          );
          this.showToast(`Uploaded ${uploaded.length} photos`);
        } catch {
          this.showToast('Album photo upload failed');
        } finally {
          this.activeUploadJobs = Math.max(0, this.activeUploadJobs - 1);
        }
      })();
      return;
    }

    void this.runPhotoUploadPipeline(
      albumOwnerKey(album.id),
      newPhotos,
      () => saveAlbumApi(updatedAlbum),
      (batch) => {
        const map = new Map(batch.map((b) => [b.id, b.thumbBlob]));
        this.albums = this.albums.map((a) =>
          a.id === album.id
            ? { ...a, photos: this.applyPhotoThumbBatch(a.photos, map) }
            : a
        );
      }
    );
  }

  private handleUploadMultiEventPhotos(
    multiAlbumId: string,
    event: MultiAlbumEvent,
    newPhotos: UploadedPhoto[]
  ) {
    if (newPhotos.length === 0) return;
    const multi = this.multiAlbums.find((m) => m.id === multiAlbumId);
    if (!multi) return;
    const now = Date.now();
    const nextEvent: MultiAlbumEvent = {
      ...event,
      photos: [...(event.photos ?? []), ...newPhotos],
      realPhotoCount: (event.realPhotoCount ?? event.photos?.length ?? 0) + newPhotos.length,
      photosLoaded: true,
      updatedAt: now,
    };
    const nextMulti: MultiAlbum = {
      ...multi,
      events: (multi.events ?? []).map((ev) => (ev.id === event.id ? nextEvent : ev)),
      updatedAt: now,
    };
    this.multiAlbums = this.multiAlbums.map((m) => (m.id === multiAlbumId ? nextMulti : m));

    if (this.usingWorker) {
      this.showToast(`Uploading ${newPhotos.length} photos to R2…`);
      this.activeUploadJobs++;
      void (async () => {
        try {
          const uploaded = await uploadPhotosToWorker(
            eventOwnerKey(multiAlbumId, event.id),
            '',
            newPhotos
          );
          await saveMultiAlbumApi(nextMulti, this.multiAlbums);
          const byId = new Map(uploaded.map((u) => [u.id, u]));
          this.multiAlbums = this.multiAlbums.map((m) =>
            m.id === multiAlbumId
              ? {
                  ...m,
                  events: (m.events ?? []).map((ev) =>
                    ev.id === event.id
                      ? { ...ev, photos: (ev.photos ?? []).map((p) => byId.get(p.id) ?? p) }
                      : ev
                  ),
                }
              : m
          );
          this.showToast(`Uploaded ${uploaded.length} photos`);
        } catch {
          this.showToast('Event photo upload failed');
        } finally {
          this.activeUploadJobs = Math.max(0, this.activeUploadJobs - 1);
        }
      })();
      return;
    }

    void this.runPhotoUploadPipeline(
      eventOwnerKey(multiAlbumId, event.id),
      newPhotos,
      () => saveMultiAlbumApi(nextMulti, this.multiAlbums),
      (batch) => {
        const map = new Map(batch.map((b) => [b.id, b.thumbBlob]));
        this.multiAlbums = this.multiAlbums.map((m) =>
          m.id === multiAlbumId
            ? {
                ...m,
                events: (m.events ?? []).map((ev) =>
                  ev.id === event.id
                    ? { ...ev, photos: this.applyPhotoThumbBatch(ev.photos, map) }
                    : ev
                ),
              }
            : m
        );
      }
    );
  }

  private async handleDeleteItemPhoto(item: MediaItem, photo: UploadedPhoto) {
    const nextPhotos = (item.photos ?? []).filter((p) => p.id !== photo.id);
    const updatedItem: MediaItem = {
      ...item,
      photos: nextPhotos,
      realPhotoCount: Math.max(0, (item.realPhotoCount ?? item.photos?.length ?? 1) - 1),
      updatedAt: Date.now(),
    };
    this.items = this.items.map((x) => (x.id === item.id ? updatedItem : x));
    await Promise.all([deletePhotoApi(photo.id), saveEventApi(updatedItem)]);
    this.showToast('Photo removed');
  }

  private async handleDeleteAlbumPhoto(album: Album, photo: UploadedPhoto) {
    const updatedAlbum: Album = {
      ...album,
      photos: (album.photos ?? []).filter((p) => p.id !== photo.id),
      realPhotoCount: Math.max(0, (album.realPhotoCount ?? album.photos?.length ?? 1) - 1),
      updatedAt: Date.now(),
    };
    this.albums = this.albums.map((a) => (a.id === album.id ? updatedAlbum : a));
    await Promise.all([deletePhotoApi(photo.id), saveAlbumApi(updatedAlbum)]);
    this.showToast('Photo removed');
  }

  private async handleDeleteMultiEventPhoto(
    multiAlbumId: string,
    event: MultiAlbumEvent,
    photo: UploadedPhoto
  ) {
    const multi = this.multiAlbums.find((m) => m.id === multiAlbumId);
    if (!multi) return;
    const nextEvent: MultiAlbumEvent = {
      ...event,
      photos: (event.photos ?? []).filter((p) => p.id !== photo.id),
      realPhotoCount: Math.max(0, (event.realPhotoCount ?? event.photos?.length ?? 1) - 1),
      updatedAt: Date.now(),
    };
    const nextMulti: MultiAlbum = {
      ...multi,
      events: (multi.events ?? []).map((ev) => (ev.id === event.id ? nextEvent : ev)),
      updatedAt: Date.now(),
    };
    this.multiAlbums = this.multiAlbums.map((m) => (m.id === multiAlbumId ? nextMulti : m));
    await Promise.all([deletePhotoApi(photo.id), saveMultiAlbumApi(nextMulti, this.multiAlbums)]);
    this.showToast('Photo removed');
  }

  private requestDeleteMultiEvent(multiAlbumId: string, event: MultiAlbumEvent) {
    const doDelete = async () => {
      const multi = this.multiAlbums.find((m) => m.id === multiAlbumId);
      if (!multi) return;
      const nextEvents = (multi.events ?? []).filter((e) => e.id !== event.id);
      const nextMulti: MultiAlbum = { ...multi, events: nextEvents, updatedAt: Date.now() };
      this.multiAlbums = this.multiAlbums.map((m) => (m.id === multiAlbumId ? nextMulti : m));
      await Promise.all([
        saveMultiAlbumApi(nextMulti, this.multiAlbums),
        deletePhotosByOwner(eventOwnerKey(multiAlbumId, event.id)),
      ]);
      this.showToast(`Deleted "${event.name}"`);
      if (
        this.route.screen === 'multi-event-detail' &&
        this.route.eventId === event.id
      ) {
        this.goBack();
      }
    };
    if (!this.settings.confirmDelete) {
      void doDelete();
      return;
    }
    this.dialogMode = {
      type: 'confirm-delete',
      title: 'Delete event?',
      message: `Remove "${event.name}" from this collection?`,
      onConfirm: () => void doDelete(),
    };
  }

  private requestDeleteItem(item: MediaItem) {
    const doDelete = async () => {
      this.items = this.items.filter((x) => x.id !== item.id);
      await deleteEventApi(item.id);
      this.showToast(`Deleted "${item.title}"`);
      if (this.route.screen === 'item-detail' && this.route.itemId === item.id) {
        this.goBack();
      }
    };
    if (!this.settings.confirmDelete) {
      void doDelete();
      return;
    }
    this.dialogMode = {
      type: 'confirm-delete',
      title: 'Delete item?',
      message: `Permanently delete "${item.title}"? This cannot be undone.`,
      onConfirm: () => void doDelete(),
    };
  }

  private requestDeleteAlbum(album: Album) {
    const doDelete = async () => {
      const changedItems: MediaItem[] = [];
      this.items = this.items.map((item) => {
        if (!item.albumIds.includes(album.id) && item.albumId !== album.id) return item;
        const next = {
          ...item,
          albumId: item.albumId === album.id ? '' : item.albumId,
          albumIds: item.albumIds.filter((id) => id !== album.id),
        };
        changedItems.push(next);
        return next;
      });
      const changedMulti: MultiAlbum[] = [];
      this.multiAlbums = this.multiAlbums.map((multi) => {
        if (!multi.albumIds.includes(album.id)) return multi;
        const next = { ...multi, albumIds: multi.albumIds.filter((id) => id !== album.id) };
        changedMulti.push(next);
        return next;
      });
      this.albums = this.albums.filter((a) => a.id !== album.id);
      await Promise.all([
        ...changedItems.map((it) => saveEventApi(it)),
        ...changedMulti.map((m) => saveMultiAlbumApi(m, this.multiAlbums)),
        deleteAlbumApi(album.id),
      ]);
      this.showToast(`Deleted album "${album.name}"`);
      if (
        (this.route.screen === 'album-detail' || this.route.screen === 'public-album') &&
        this.route.albumId === album.id
      ) {
        this.goBack();
      }
    };
    if (!this.settings.confirmDelete) {
      void doDelete();
      return;
    }
    this.dialogMode = {
      type: 'confirm-delete',
      title: 'Delete album?',
      message: `Delete "${album.name}"?`,
      onConfirm: () => void doDelete(),
    };
  }

  private requestDeleteMultiAlbum(multi: MultiAlbum) {
    const doDelete = async () => {
      this.multiAlbums = this.multiAlbums.filter((m) => m.id !== multi.id);
      await deleteMultiAlbumApi(multi, this.multiAlbums);
      this.showToast(`Deleted "${multi.name}"`);
      if (
        this.route.screen === 'multi-album-detail' &&
        this.route.multiAlbumId === multi.id
      ) {
        this.goBack();
      }
    };
    if (!this.settings.confirmDelete) {
      void doDelete();
      return;
    }
    this.dialogMode = {
      type: 'confirm-delete',
      title: 'Delete collection?',
      message: `Remove "${multi.name}"? Linked albums and items will not be deleted.`,
      onConfirm: () => void doDelete(),
    };
  }

  private async handleBulkFavorite(ids: string[]) {
    const idSet = new Set(ids);
    const updated: MediaItem[] = [];
    const now = Date.now();
    this.items = this.items.map((x) => {
      if (!idSet.has(x.id)) return x;
      const next = { ...x, favorite: !x.favorite, updatedAt: now };
      updated.push(next);
      return next;
    });
    await Promise.all(updated.map((it) => saveEventApi(it)));
    this.showToast(`Updated favorites for ${ids.length} items`);
  }

  private handleBulkDelete(ids: string[]) {
    const doDelete = async () => {
      const idSet = new Set(ids);
      this.items = this.items.filter((x) => !idSet.has(x.id));
      await Promise.all(ids.map((id) => deleteEventApi(id)));
      this.showToast(`Deleted ${ids.length} items`);
    };
    if (!this.settings.confirmDelete) {
      void doDelete();
      return;
    }
    this.dialogMode = {
      type: 'confirm-delete',
      title: `Delete ${ids.length} items?`,
      message: 'Selected items will be permanently removed.',
      onConfirm: () => void doDelete(),
    };
  }

  private async handleBulkFavoriteAlbums(ids: string[]) {
    const idSet = new Set(ids);
    const updated: Album[] = [];
    const now = Date.now();
    this.albums = this.albums.map((a) => {
      if (!idSet.has(a.id)) return a;
      const next = { ...a, favorite: !a.favorite, updatedAt: now };
      updated.push(next);
      return next;
    });
    await Promise.all(updated.map((alb) => saveAlbumApi(alb)));
    this.showToast(`Updated favorites for ${ids.length} albums`);
  }

  private handleBulkDeleteAlbums(ids: string[]) {
    const doDelete = async () => {
      const idSet = new Set(ids);
      this.albums = this.albums.filter((a) => !idSet.has(a.id));
      await Promise.all(ids.map((id) => deleteAlbumApi(id)));
      this.showToast(`Deleted ${ids.length} albums`);
    };
    if (!this.settings.confirmDelete) {
      void doDelete();
      return;
    }
    this.dialogMode = {
      type: 'confirm-delete',
      title: `Delete ${ids.length} albums?`,
      message: 'Selected albums will be permanently deleted.',
      onConfirm: () => void doDelete(),
    };
  }

  private async shareUrlTarget(title: string, text: string, url: string) {
    try {
      const outcome = await shareLink(title, text, url);
      this.showToast(outcome === 'shared' ? `Shared ${title}` : `Link copied: ${url}`);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      this.showToast(`Share link: ${url}`);
    }
  }

  private async handleBulkShareItems(ids: string[]) {
    const chosen = this.items.filter((i) => ids.includes(i.id));
    if (chosen.length === 0) return;
    if (chosen.length === 1) {
      const it = chosen[0];
      await this.shareUrlTarget(
        it.title,
        [it.eventDate, it.location].filter(Boolean).join(' · ') || 'Zeno Gallery',
        getPublicLinkGalleryShareUrl(it.id, this.settings.publicGalleryUrl)
      );
      return;
    }
    const links = chosen
      .map((it) => `${it.title}: ${getPublicLinkGalleryShareUrl(it.id, this.settings.publicGalleryUrl)}`)
      .join('\n');
    await this.shareUrlTarget(
      'Gallery links',
      links,
      getPublicLinkGalleryShareUrl(chosen[0].id, this.settings.publicGalleryUrl)
    );
  }

  private async handleBulkShareAlbums(ids: string[]) {
    const chosen = this.albums.filter((a) => ids.includes(a.id));
    if (chosen.length === 0) return;
    if (chosen.length === 1) {
      const alb = chosen[0];
      await this.shareUrlTarget(
        alb.name,
        [alb.eventDate, alb.location].filter(Boolean).join(' · ') || 'Zeno Gallery Album',
        getPublicAlbumShareUrl(alb.id, this.albums, this.settings.publicGalleryUrl)
      );
      return;
    }
    const links = chosen
      .map((a) => `${a.name}: ${getPublicAlbumShareUrl(a.id, this.albums, this.settings.publicGalleryUrl)}`)
      .join('\n');
    await this.shareUrlTarget(
      'Album links',
      links,
      getPublicAlbumShareUrl(chosen[0].id, this.albums, this.settings.publicGalleryUrl)
    );
  }

  private async handleBulkFavoriteMulti(ids: string[]) {
    const idSet = new Set(ids);
    const now = Date.now();
    let lastSaved: MultiAlbum | undefined;
    this.multiAlbums = this.multiAlbums.map((m) => {
      if (!idSet.has(m.id)) return m;
      const next = { ...m, favorite: !m.favorite, updatedAt: now };
      lastSaved = next;
      return next;
    });
    if (lastSaved) await saveMultiAlbumApi(lastSaved, this.multiAlbums);
    this.showToast(`Updated favorites for ${ids.length} collections`);
  }

  private handleBulkDeleteMulti(ids: string[]) {
    const doDelete = async () => {
      const targets = this.multiAlbums.filter((m) => ids.includes(m.id));
      const idSet = new Set(ids);
      this.multiAlbums = this.multiAlbums.filter((m) => !idSet.has(m.id));
      await Promise.all(targets.map((m) => deleteMultiAlbumApi(m, this.multiAlbums)));
      this.showToast(`Deleted ${ids.length} collections`);
    };
    if (!this.settings.confirmDelete) {
      void doDelete();
      return;
    }
    this.dialogMode = {
      type: 'confirm-delete',
      title: `Delete ${ids.length} collections?`,
      message: 'Selected multiple-album collections will be permanently removed.',
      onConfirm: () => void doDelete(),
    };
  }

  private async handleBulkShareMulti(ids: string[]) {
    const chosen = this.multiAlbums.filter((m) => ids.includes(m.id));
    if (chosen.length === 0) return;
    if (chosen.length === 1) {
      const m = chosen[0];
      await this.shareUrlTarget(
        m.name,
        [m.eventDate, m.location].filter(Boolean).join(' · ') || 'Zeno Gallery Collection',
        buildPublicSiteUrl({ multi: m.id }, this.settings.publicGalleryUrl)
      );
      return;
    }
    const links = chosen
      .map((m) => `${m.name}: ${buildPublicSiteUrl({ multi: m.id }, this.settings.publicGalleryUrl)}`)
      .join('\n');
    await this.shareUrlTarget(
      'Multiple album links',
      links,
      buildPublicSiteUrl({ section: 'multi' }, this.settings.publicGalleryUrl)
    );
  }

  private async handleExportBackup() {
    try {
      const json = await exportVaultBackup(
        this.items,
        this.albums,
        this.multiAlbums,
        this.settings
      );
      const blob = new Blob([json], { type: 'application/json' });
      downloadBlob(blob, `media-vault-backup-${new Date().toISOString().slice(0, 10)}.json`);
      this.showToast('Backup exported');
    } catch {
      this.showToast('Failed to export backup');
    }
  }

  private async handleImportBackup(rawJson: string) {
    try {
      const summary = await importVaultBackup(rawJson);
      await this.loadAll();
      this.showToast(
        `Imported ${summary.items} items, ${summary.albums} albums, ${summary.multiAlbums} collections`
      );
    } catch {
      this.showToast('Invalid backup file');
    }
  }

  private handleClearAll() {
    this.dialogMode = {
      type: 'confirm-delete',
      title: 'Clear all library data?',
      message: 'All photos, memos, files, events, notes, albums, and collections will be erased.',
      onConfirm: async () => {
        await clearAllApi(this.items, this.albums, this.linkGalleries);
        blobUrlCache.revokeAll();
        await this.loadAll();
        this.showToast('Library cleared');
      },
    };
  }

  private renderCurrentScreen() {
    const r = this.route;
    switch (r.screen) {
      case 'home':
        return html`
          <vault-home-view
            ?desktop=${this.desktopMode}
            .items=${this.items}
            .albums=${this.albums}
            .multiAlbums=${this.multiAlbums}
            .favoritesOnly=${this.favoritesOnlyOnHome}
            .voiceListening=${this.voiceListening}
            @toggle-favorites-filter=${() => {
              this.favoritesOnlyOnHome = !this.favoritesOnlyOnHome;
            }}
            @open-share=${() =>
              void this.shareUrlTarget(
                'Zeno Gallery',
                'Check out Zeno Gallery',
                buildPublicSiteUrl(undefined, this.settings.publicGalleryUrl)
              )}
            @voice-search=${(e: CustomEvent<{ onResult: (t: string) => void }>) =>
              this.handleVoiceSearch(e.detail.onResult)}
          ></vault-home-view>
        `;
      case 'gallery':
        return html`
          <vault-gallery-view
            ?desktop=${this.desktopMode}
            .items=${this.items}
            .albums=${this.albums}
            .settings=${this.settings}
            .filterKind=${r.filterKind ?? 'all'}
            @open-create=${(e: CustomEvent<{ action: FabActionKind }>) =>
              (this.dialogMode = { type: 'create-item', action: e.detail.action })}
            @bulk-favorite=${(e: CustomEvent<{ ids: string[] }>) =>
              void this.handleBulkFavorite(e.detail.ids)}
            @bulk-delete=${(e: CustomEvent<{ ids: string[] }>) =>
              this.handleBulkDelete(e.detail.ids)}
            @bulk-share-items=${(e: CustomEvent<{ ids: string[] }>) =>
              void this.handleBulkShareItems(e.detail.ids)}
          ></vault-gallery-view>
        `;
      case 'albums':
      case 'album-detail':
        return html`
          <vault-albums-view
            ?desktop=${this.desktopMode}
            .albums=${this.albums}
            .items=${this.items}
            .albumId=${r.screen === 'album-detail' ? r.albumId : undefined}
            @open-create-album=${() => (this.dialogMode = { type: 'create-album' })}
            @open-edit-album=${(e: CustomEvent<{ album: Album }>) =>
              (this.dialogMode = { type: 'edit-album', album: e.detail.album })}
            @open-create=${(e: CustomEvent<{ action: FabActionKind; presetAlbumId?: string }>) =>
              (this.dialogMode = {
                type: 'create-item',
                action: e.detail.action,
                presetAlbumId: e.detail.presetAlbumId,
              })}
            @toggle-album-favorite=${(e: CustomEvent<{ album: Album }>) =>
              void this.handleSaveAlbum({
                ...e.detail.album,
                favorite: !e.detail.album.favorite,
                updatedAt: Date.now(),
              })}
            @toggle-item-album=${(e: CustomEvent<{ item: MediaItem; albumId: string }>) => {
              const { item, albumId } = e.detail;
              const nextAlbums = item.albumIds.includes(albumId)
                ? item.albumIds.filter((id) => id !== albumId)
                : [...item.albumIds, albumId];
              void this.handleSaveItem({ ...item, albumIds: nextAlbums, updatedAt: Date.now() });
            }}
            @delete-album=${(e: CustomEvent<{ album: Album }>) =>
              this.requestDeleteAlbum(e.detail.album)}
            @bulk-favorite-albums=${(e: CustomEvent<{ ids: string[] }>) =>
              void this.handleBulkFavoriteAlbums(e.detail.ids)}
            @bulk-share-albums=${(e: CustomEvent<{ ids: string[] }>) =>
              void this.handleBulkShareAlbums(e.detail.ids)}
            @bulk-delete-albums=${(e: CustomEvent<{ ids: string[] }>) =>
              this.handleBulkDeleteAlbums(e.detail.ids)}
            @share-album=${(e: CustomEvent<{ album: Album }>) =>
              void this.shareUrlTarget(
                e.detail.album.name,
                [e.detail.album.eventDate, e.detail.album.location].filter(Boolean).join(' · ') ||
                  'Zeno Gallery Album',
                getPublicAlbumShareUrl(
                  e.detail.album.id,
                  this.albums,
                  this.settings.publicGalleryUrl
                )
              )}
            @upload-album-photos=${(
              e: CustomEvent<{ album: Album; photos: UploadedPhoto[] }>
            ) => this.handleUploadAlbumPhotos(e.detail.album, e.detail.photos)}
            @delete-album-photo=${(
              e: CustomEvent<{ album: Album; photo: UploadedPhoto }>
            ) => void this.handleDeleteAlbumPhoto(e.detail.album, e.detail.photo)}
            @request-load-album-photos=${(e: CustomEvent<{ albumId: string }>) =>
              void this.loadAlbumPhotosLazy(e.detail.albumId)}
            @request-load-event-photos=${(e: CustomEvent<{ eventId: string }>) =>
              void this.loadEventPhotosLazy(e.detail.eventId)}
            @open-share-items=${(e: CustomEvent<{ title: string; items: MediaItem[] }>) =>
              (this.dialogMode = {
                type: 'share',
                title: e.detail.title,
                items: e.detail.items,
              })}
          ></vault-albums-view>
        `;
      case 'multi-albums':
      case 'multi-album-detail':
      case 'multi-event-detail':
        return html`
          <vault-multi-albums-view
            ?desktop=${this.desktopMode}
            .multiAlbums=${this.multiAlbums}
            .albums=${this.albums}
            .items=${this.items}
            .multiAlbumId=${r.screen === 'multi-album-detail' || r.screen === 'multi-event-detail'
              ? r.multiAlbumId
              : undefined}
            .eventId=${r.screen === 'multi-event-detail' ? r.eventId : undefined}
            @open-create-multi-album=${() => (this.dialogMode = { type: 'create-multi-album' })}
            @open-edit-multi-album=${(e: CustomEvent<{ multiAlbum: MultiAlbum }>) =>
              (this.dialogMode = {
                type: 'edit-multi-album',
                multiAlbum: e.detail.multiAlbum,
              })}
            @open-create-multi-event=${(e: CustomEvent<{ multiAlbumId: string }>) =>
              (this.dialogMode = {
                type: 'create-multi-event',
                multiAlbumId: e.detail.multiAlbumId,
              })}
            @open-edit-multi-event=${(
              e: CustomEvent<{ multiAlbumId: string; event: MultiAlbumEvent }>
            ) =>
              (this.dialogMode = {
                type: 'edit-multi-event',
                multiAlbumId: e.detail.multiAlbumId,
                event: e.detail.event,
              })}
            @toggle-multi-album-favorite=${(e: CustomEvent<{ multiAlbum: MultiAlbum }>) =>
              void this.handleSaveMultiAlbum({
                ...e.detail.multiAlbum,
                favorite: !e.detail.multiAlbum.favorite,
                updatedAt: Date.now(),
              })}
            @toggle-multi-event-favorite=${(
              e: CustomEvent<{ multiAlbumId: string; event: MultiAlbumEvent }>
            ) =>
              void this.handleSaveMultiEvent(e.detail.multiAlbumId, {
                ...e.detail.event,
                favorite: !e.detail.event.favorite,
                updatedAt: Date.now(),
              })}
            @delete-multi-album=${(e: CustomEvent<{ multiAlbum: MultiAlbum }>) =>
              this.requestDeleteMultiAlbum(e.detail.multiAlbum)}
            @bulk-favorite-multi=${(e: CustomEvent<{ ids: string[] }>) =>
              void this.handleBulkFavoriteMulti(e.detail.ids)}
            @bulk-share-multi=${(e: CustomEvent<{ ids: string[] }>) =>
              void this.handleBulkShareMulti(e.detail.ids)}
            @bulk-delete-multi=${(e: CustomEvent<{ ids: string[] }>) =>
              this.handleBulkDeleteMulti(e.detail.ids)}
            @share-multi-album=${(e: CustomEvent<{ multiAlbum: MultiAlbum }>) =>
              void this.shareUrlTarget(
                e.detail.multiAlbum.name,
                [e.detail.multiAlbum.eventDate, e.detail.multiAlbum.location]
                  .filter(Boolean)
                  .join(' · ') || 'Zeno Gallery Collection',
                buildPublicSiteUrl({ multi: e.detail.multiAlbum.id }, this.settings.publicGalleryUrl)
              )}
            @share-multi-event=${(
              e: CustomEvent<{ multiAlbum: MultiAlbum; event: MultiAlbumEvent }>
            ) =>
              void this.shareUrlTarget(
                e.detail.event.name,
                [e.detail.event.eventDate, e.detail.event.location].filter(Boolean).join(' · ') ||
                  e.detail.multiAlbum.name,
                buildPublicSiteUrl(
                  {
                    multi: e.detail.multiAlbum.id,
                    event: e.detail.event.id,
                  },
                  this.settings.publicGalleryUrl
                )
              )}
            @delete-multi-event=${(
              e: CustomEvent<{ multiAlbumId: string; event: MultiAlbumEvent }>
            ) => this.requestDeleteMultiEvent(e.detail.multiAlbumId, e.detail.event)}
            @upload-multi-event-photos=${(
              e: CustomEvent<{
                multiAlbumId: string;
                event: MultiAlbumEvent;
                photos: UploadedPhoto[];
              }>
            ) =>
              this.handleUploadMultiEventPhotos(
                e.detail.multiAlbumId,
                e.detail.event,
                e.detail.photos
              )}
            @delete-multi-event-photo=${(
              e: CustomEvent<{
                multiAlbumId: string;
                event: MultiAlbumEvent;
                photo: UploadedPhoto;
              }>
            ) =>
              void this.handleDeleteMultiEventPhoto(
                e.detail.multiAlbumId,
                e.detail.event,
                e.detail.photo
              )}
            @request-load-multi-event-photos=${(
              e: CustomEvent<{ multiAlbumId: string; eventId: string }>
            ) => void this.loadMultiEventPhotosLazy(e.detail.multiAlbumId, e.detail.eventId)}
            @request-load-event-photos=${(e: CustomEvent<{ eventId: string }>) =>
              void this.loadEventPhotosLazy(e.detail.eventId)}
            @open-share-items=${(e: CustomEvent<{ title: string; items: MediaItem[] }>) =>
              (this.dialogMode = {
                type: 'share',
                title: e.detail.title,
                items: e.detail.items,
              })}
          ></vault-multi-albums-view>
        `;
      case 'item-detail': {
        const item = this.items.find((i) => i.id === r.itemId);
        return html`
          <vault-item-detail-view
            ?desktop=${this.desktopMode}
            .item=${item}
            .albums=${this.albums}
            @open-edit-item=${(e: CustomEvent<{ item: MediaItem }>) =>
              (this.dialogMode = { type: 'edit-item', item: e.detail.item })}
            @toggle-item-favorite=${(e: CustomEvent<{ item: MediaItem }>) =>
              void this.handleSaveItem({
                ...e.detail.item,
                favorite: !e.detail.item.favorite,
                updatedAt: Date.now(),
              })}
            @delete-item=${(e: CustomEvent<{ item: MediaItem }>) =>
              this.requestDeleteItem(e.detail.item)}
            @share-gallery-item=${(e: CustomEvent<{ item: MediaItem }>) =>
              void this.shareUrlTarget(
                e.detail.item.title,
                [e.detail.item.eventDate, e.detail.item.location].filter(Boolean).join(' · ') ||
                  'Zeno Gallery',
                getPublicLinkGalleryShareUrl(e.detail.item.id, this.settings.publicGalleryUrl)
              )}
            @upload-item-photos=${(
              e: CustomEvent<{ item: MediaItem; photos: UploadedPhoto[] }>
            ) => this.handleUploadItemPhotos(e.detail.item, e.detail.photos)}
            @delete-item-photo=${(
              e: CustomEvent<{ item: MediaItem; photo: UploadedPhoto }>
            ) => void this.handleDeleteItemPhoto(e.detail.item, e.detail.photo)}
            @request-load-event-photos=${(e: CustomEvent<{ eventId: string }>) =>
              void this.loadEventPhotosLazy(e.detail.eventId)}
            @open-share-items=${(e: CustomEvent<{ title: string; items: MediaItem[] }>) =>
              (this.dialogMode = {
                type: 'share',
                title: e.detail.title,
                items: e.detail.items,
              })}
          ></vault-item-detail-view>
        `;
      }
      case 'search':
        return html`
          <vault-search-view
            ?desktop=${this.desktopMode}
            .items=${this.items}
            .albums=${this.albums}
            .multiAlbums=${this.multiAlbums}
            .initialQuery=${r.initialQuery ?? ''}
            .voiceListening=${this.voiceListening}
            @voice-search=${(e: CustomEvent<{ onResult: (t: string) => void }>) =>
              this.handleVoiceSearch(e.detail.onResult)}
          ></vault-search-view>
        `;
      case 'saved':
        return html`
          <vault-saved-view
            ?desktop=${this.desktopMode}
            .items=${this.items}
            .albums=${this.albums}
            .multiAlbums=${this.multiAlbums}
            @toggle-item-favorite=${(e: CustomEvent<{ item: MediaItem }>) =>
              void this.handleSaveItem({
                ...e.detail.item,
                favorite: !e.detail.item.favorite,
                updatedAt: Date.now(),
              })}
            @toggle-album-favorite=${(e: CustomEvent<{ album: Album }>) =>
              void this.handleSaveAlbum({
                ...e.detail.album,
                favorite: !e.detail.album.favorite,
                updatedAt: Date.now(),
              })}
            @toggle-multi-album-favorite=${(e: CustomEvent<{ multiAlbum: MultiAlbum }>) =>
              void this.handleSaveMultiAlbum({
                ...e.detail.multiAlbum,
                favorite: !e.detail.multiAlbum.favorite,
                updatedAt: Date.now(),
              })}
            @toggle-multi-event-favorite=${(
              e: CustomEvent<{ multiAlbumId: string; event: MultiAlbumEvent }>
            ) =>
              void this.handleSaveMultiEvent(e.detail.multiAlbumId, {
                ...e.detail.event,
                favorite: !e.detail.event.favorite,
                updatedAt: Date.now(),
              })}
          ></vault-saved-view>
        `;
      case 'public-album':
      case 'link-gallery':
        return html`
          <vault-public-album-view
            ?desktop=${this.desktopMode}
            .albums=${this.albums}
            .events=${this.items}
            .multiAlbums=${this.multiAlbums}
            .linkGalleries=${this.linkGalleries}
            .about=${this.about}
            .albumId=${r.screen === 'public-album' ? r.albumId : ''}
            .shareSlug=${r.screen === 'link-gallery' ? r.slug : ''}
            .initialEventId=${this.pendingPublicEventId}
            .publicGalleryUrl=${this.settings.publicGalleryUrl || ''}
            .studioSiteName=${this.settings.libraryName || 'Zeno Gallery'}
            .loadingEventId=${this.loadingEventId}
            @request-load-event-photos=${(e: CustomEvent<{ eventId: string }>) =>
              void this.loadEventPhotosLazy(e.detail.eventId)}
            @request-load-album-photos=${(e: CustomEvent<{ albumId: string }>) =>
              void this.loadAlbumPhotosLazy(e.detail.albumId)}
            @request-load-multi-event-photos=${(
              e: CustomEvent<{ multiAlbumId: string; eventId: string }>
            ) => void this.loadMultiEventPhotosLazy(e.detail.multiAlbumId, e.detail.eventId)}
            @share-public-album=${(e: CustomEvent<{ album: Album; url: string }>) =>
              void this.shareUrlTarget(
                e.detail.album.name,
                [e.detail.album.eventDate, e.detail.album.location].filter(Boolean).join(' · ') ||
                  'Zeno Gallery Album',
                e.detail.url
              )}
          ></vault-public-album-view>
        `;
      case 'admin':
        return html`
          <vault-admin-view
            ?desktop=${this.desktopMode}
            .items=${this.items}
            .albums=${this.albums}
            .linkGalleries=${this.linkGalleries}
            .about=${this.about}
            .settings=${this.settings}
            .usingWorker=${this.usingWorker}
            @admin-save-item=${(e: CustomEvent<{ item: MediaItem }>) =>
              void this.handleSaveItem(e.detail.item)}
            @delete-item=${(e: CustomEvent<{ item: MediaItem }>) =>
              this.requestDeleteItem(e.detail.item)}
            @admin-upload-event-photos=${(
              e: CustomEvent<{ item: MediaItem; photos: UploadedPhoto[] }>
            ) => this.handleUploadItemPhotos(e.detail.item, e.detail.photos)}
            @admin-save-album=${(e: CustomEvent<{ album: Album }>) =>
              void this.handleSaveAlbum(e.detail.album)}
            @delete-album=${(e: CustomEvent<{ album: Album }>) =>
              this.requestDeleteAlbum(e.detail.album)}
            @admin-save-link-gallery=${async (e: CustomEvent<{ gallery: LinkGallery }>) => {
              const g = e.detail.gallery;
              const exists = this.linkGalleries.some((x) => x.id === g.id);
              this.linkGalleries = exists
                ? this.linkGalleries.map((x) => (x.id === g.id ? g : x))
                : [g, ...this.linkGalleries];
              await saveLinkGalleryApi(g);
              this.showToast(`Saved "${g.name}"`);
            }}
            @admin-delete-link-gallery=${async (e: CustomEvent<{ id: string }>) => {
              this.linkGalleries = this.linkGalleries.filter((x) => x.id !== e.detail.id);
              await deleteLinkGalleryApi(e.detail.id);
              this.showToast('Link gallery removed');
            }}
            @admin-save-about=${async (e: CustomEvent<{ about: PhotographerAbout }>) => {
              this.about = e.detail.about;
              await saveAboutApi(this.about);
              this.showToast('Photographer profile saved');
            }}
            @update-settings=${async (e: CustomEvent<{ settings: AppSettings }>) => {
              this.settings = e.detail.settings;
              setPublicGallerySettingsUrl(this.settings.publicGalleryUrl);
              await saveSettingsApi(this.settings);
              this.showToast('Site settings saved');
            }}
          ></vault-admin-view>
        `;
      case 'settings':
        return html`
          <vault-settings-view
            ?desktop=${this.desktopMode}
            .settings=${this.settings}
            .stats=${computeStats(this.items, this.albums, this.multiAlbums)}
            .isStandalone=${this.isStandalone}
            .canPromptInstall=${Boolean(this.deferredInstallPrompt)}
            @install-app=${() => void this.triggerInstallApp()}
            @update-settings=${async (e: CustomEvent<{ settings: AppSettings }>) => {
              this.settings = e.detail.settings;
              setPublicGallerySettingsUrl(this.settings.publicGalleryUrl);
              await saveSettingsApi(this.settings);
              this.showToast('Preferences saved');
            }}
            @export-backup=${() => void this.handleExportBackup()}
            @import-backup=${(e: CustomEvent<{ rawJson: string }>) =>
              void this.handleImportBackup(e.detail.rawJson)}
            @clear-all-data=${() => this.handleClearAll()}
          ></vault-settings-view>
        `;
    }
  }

  private getFabConfig(): {
    show: boolean;
    expandable: boolean;
    icon: string;
    label: string;
  } {
    switch (this.route.screen) {
      case 'home':
        return { show: true, expandable: true, icon: 'add', label: 'Create' };
      case 'gallery':
        return { show: true, expandable: false, icon: 'add_photo_alternate', label: 'New gallery' };
      case 'item-detail':
      case 'album-detail':
      case 'multi-event-detail':
        return {
          show: true,
          expandable: false,
          icon: 'add_a_photo',
          label: 'Upload photos',
        };
      case 'albums':
        return { show: true, expandable: false, icon: 'library_add', label: 'New album' };
      case 'multi-albums':
        return { show: true, expandable: false, icon: 'layers', label: 'New multiple' };
      case 'multi-album-detail':
        return { show: true, expandable: false, icon: 'calendar_add_on', label: 'Add event' };
      default:
        return { show: false, expandable: false, icon: 'add', label: 'Create' };
    }
  }

  private handleDirectFabClick() {
    switch (this.route.screen) {
      case 'gallery':
        this.dialogMode = { type: 'create-item', action: 'gallery' };
        break;
      case 'albums':
        this.dialogMode = { type: 'create-album' };
        break;
      case 'multi-albums':
        this.dialogMode = { type: 'create-multi-album' };
        break;
      case 'multi-album-detail':
        this.dialogMode = {
          type: 'create-multi-event',
          multiAlbumId: this.route.multiAlbumId,
        };
        break;
      case 'item-detail': {
        const el = this.shadowRoot?.querySelector('vault-item-detail-view') as
          | VaultItemDetailView
          | null;
        el?.triggerPhotoUpload();
        break;
      }
      case 'album-detail': {
        const el = this.shadowRoot?.querySelector('vault-albums-view') as VaultAlbumsView | null;
        el?.triggerPhotoUpload();
        break;
      }
      case 'multi-event-detail': {
        const el = this.shadowRoot?.querySelector('vault-multi-albums-view') as
          | VaultMultiAlbumsView
          | null;
        el?.triggerPhotoUpload();
        break;
      }
    }
  }

  render() {
    const isPublicView =
      this.route.screen === 'public-album' || this.route.screen === 'link-gallery';
    const isRootTab = this.isTopTab(this.route.screen);
    const stats = computeStats(this.items, this.albums, this.multiAlbums);
    const animClass =
      this.navDirection === 'forward'
        ? 'anim-forward'
        : this.navDirection === 'backward'
          ? 'anim-backward'
          : '';
    const activeTabIdx = this.getActiveTabIndex();
    const fabCfg = this.getFabConfig();

    return html`
      <div class="phone-shell ${isPublicView ? 'public-isolated' : ''}">
        ${isPublicView
          ? nothing
          : html`
              <aside class="desktop-sidebar" aria-label="Desktop navigation">
          <div class="sidebar-group-label label-medium">Menu</div>

          <button
            type="button"
            class="side-nav-btn ${this.route.screen === 'home' ? 'active' : ''}"
            @click=${() => this.navigateTo({ screen: 'home' })}
          >
            <span class="m3-icon ${this.route.screen === 'home' ? 'filled' : ''}">home</span>
            <span class="label label-large">Home</span>
          </button>

          <button
            type="button"
            class="side-nav-btn ${this.route.screen === 'search' ? 'active' : ''}"
            @click=${() => this.navigateTo({ screen: 'search' })}
          >
            <span class="m3-icon ${this.route.screen === 'search' ? 'filled' : ''}">search</span>
            <span class="label label-large">Search</span>
          </button>

          <button
            type="button"
            class="side-nav-btn ${this.route.screen === 'saved' ? 'active' : ''}"
            @click=${() => this.navigateTo({ screen: 'saved' })}
          >
            <span class="m3-icon ${this.route.screen === 'saved' ? 'filled' : ''}">favorite</span>
            <span class="label label-large">Saved</span>
            <span class="count-pill label-medium">${stats.favoriteCount}</span>
          </button>

          <div class="sidebar-group-label label-medium">Collections</div>

          <button
            type="button"
            class="side-nav-btn ${this.route.screen === 'gallery' || this.route.screen === 'item-detail'
              ? 'active'
              : ''}"
            @click=${() => this.navigateTo({ screen: 'gallery', filterKind: 'all' })}
          >
            <span
              class="m3-icon ${this.route.screen === 'gallery' ||
              this.route.screen === 'item-detail'
                ? 'filled'
                : ''}"
            >
              photo_library
            </span>
            <span class="label label-large">Gallery</span>
            <span class="count-pill label-medium">${stats.itemCount}</span>
          </button>

          <button
            type="button"
            class="side-nav-btn ${this.route.screen === 'albums' || this.route.screen === 'album-detail'
              ? 'active'
              : ''}"
            @click=${() => this.navigateTo({ screen: 'albums' })}
          >
            <span
              class="m3-icon ${this.route.screen === 'albums' ||
              this.route.screen === 'album-detail'
                ? 'filled'
                : ''}"
            >
              photo_album
            </span>
            <span class="label label-large">Albums</span>
            <span class="count-pill label-medium">${stats.albumCount}</span>
          </button>

          <button
            type="button"
            class="side-nav-btn ${this.route.screen === 'multi-albums' ||
            this.route.screen === 'multi-album-detail' ||
            this.route.screen === 'multi-event-detail'
              ? 'active'
              : ''}"
            @click=${() => this.navigateTo({ screen: 'multi-albums' })}
          >
            <span
              class="m3-icon ${this.route.screen === 'multi-albums' ||
              this.route.screen === 'multi-album-detail' ||
              this.route.screen === 'multi-event-detail'
                ? 'filled'
                : ''}"
            >
              layers
            </span>
            <span class="label label-large">Multiple albums</span>
            <span class="count-pill label-medium">${stats.multiAlbumCount}</span>
          </button>

          <div style="margin-top:auto;display:flex;flex-direction:column;gap:6px;">
            <button
              type="button"
              class="side-nav-btn ${this.route.screen === 'admin' ? 'active' : ''}"
              @click=${() => this.navigateTo({ screen: 'admin' })}
            >
              <span class="m3-icon ${this.route.screen === 'admin' ? 'filled' : ''}">
                admin_panel_settings
              </span>
              <span class="label label-large">Admin Studio</span>
            </button>

            <button
              type="button"
              class="side-nav-btn ${this.route.screen === 'settings' ? 'active' : ''}"
              @click=${() => this.navigateTo({ screen: 'settings' })}
            >
              <span class="m3-icon ${this.route.screen === 'settings' ? 'filled' : ''}">settings</span>
              <span class="label label-large">Settings</span>
            </button>

            ${!this.isStandalone
              ? html`
                  <button
                    type="button"
                    class="side-nav-btn"
                    @click=${() => void this.triggerInstallApp()}
                  >
                    <span class="m3-icon">install_mobile</span>
                    <span class="label label-large">Install as app</span>
                  </button>
                `
              : nothing}
          </div>
        </aside>
        `}

        ${isPublicView
          ? nothing
          : html`
              <div class="header-wrap">
                <header class="top-app-bar ${this.scrolled ? 'scrolled' : ''} ${isRootTab ? 'root-tab' : ''}">
                  ${isRootTab
                    ? html`
                        <md-icon-button
                          class="mobile-only-menu"
                          aria-label="Open navigation menu"
                          @click=${() => (this.drawerOpen = true)}
                        >
                          <span class="m3-icon">menu</span>
                        </md-icon-button>
                      `
                    : html`
                        <md-icon-button aria-label="Go back" @click=${this.goBack}>
                          <span class="m3-icon">arrow_back</span>
                        </md-icon-button>
                      `}

                  <div class="top-title">
                    ${this.desktopMode
                      ? html`
                          <zeno-logo
                            class="desktop-header-logo"
                            variant="topbar"
                            @click=${() => this.navigateTo({ screen: 'home' })}
                          ></zeno-logo>
                        `
                      : this.route.screen === 'home'
                        ? html`<zeno-logo variant="topbar"></zeno-logo>`
                        : html`<h1 class="title-large top-title-text" style="margin:0;">${this.getTopBarTitle()}</h1>`}
                  </div>

                  <div class="header-spacer" aria-hidden="true"></div>
                </header>
              </div>
            `}

        <div class="stage-wrapper">
          <main
            id="scroll-container"
            class="scroll-stage"
            @scroll=${this.onScroll}
            @navigate=${(e: CustomEvent<{ route: Route }>) => this.navigateTo(e.detail.route)}
            @toast=${(e: CustomEvent<{ message: string }>) => this.showToast(e.detail.message)}
          >
            ${this.loaded
              ? html`
                  <div class="screen-view ${animClass}" data-anim=${this.navAnimKey}>
                    ${this.renderCurrentScreen()}
                  </div>
                `
              : nothing}
          </main>

          ${!isPublicView && fabCfg.show
            ? html`
                <vault-fab-menu
                  .open=${this.fabMenuOpen}
                  .expandable=${fabCfg.expandable}
                  .fabIcon=${fabCfg.icon}
                  .fabLabel=${fabCfg.label}
                  @toggle-menu=${(e: CustomEvent<{ open: boolean }>) =>
                    (this.fabMenuOpen = e.detail.open)}
                  @direct-click=${() => this.handleDirectFabClick()}
                  @select-action=${(e: CustomEvent<{ action: FabActionKind }>) => {
                    this.fabMenuOpen = false;
                    this.dialogMode = {
                      type: 'create-item',
                      action: e.detail.action,
                    };
                  }}
                ></vault-fab-menu>
              `
            : nothing}
        </div>

        ${isPublicView
          ? nothing
          : html`
              <div class="nav-bar-wrap">
                <nav class="nav-dock" role="tablist" aria-label="Main navigation">
                  ${(
                    [
                      { idx: 0, label: 'Home', icon: 'home' },
                      { idx: 1, label: 'Search', icon: 'search' },
                      { idx: 2, label: 'Saved', icon: 'favorite' },
                      { idx: 3, label: 'Settings', icon: 'settings' },
                    ] as const
                  ).map((tab) => {
                    const active = activeTabIdx === tab.idx;
                    return html`
                      <button
                        type="button"
                        role="tab"
                        aria-selected=${active}
                        class="nav-tab-btn ${active ? 'active' : ''}"
                        @click=${() => this.selectTab(tab.idx)}
                      >
                        <span class="m3-icon ${active ? 'filled' : ''}" style="font-size:22px;">
                          ${tab.icon}
                        </span>
                        <span class="nav-tab-label">${tab.label}</span>
                      </button>
                    `;
                  })}
                </nav>
              </div>
            `}

        ${isPublicView
          ? nothing
          : html`
              <vault-nav-drawer
                .open=${this.drawerOpen}
                .currentRoute=${this.route}
                .stats=${stats}
                .libraryName=${this.settings.libraryName || 'Title'}
                .isStandalone=${this.isStandalone}
                .canPromptInstall=${Boolean(this.deferredInstallPrompt)}
                @close-drawer=${() => (this.drawerOpen = false)}
                @install-app=${() => void this.triggerInstallApp()}
                @navigate=${(e: CustomEvent<{ route: Route }>) => this.navigateTo(e.detail.route)}
              ></vault-nav-drawer>

              <vault-dialogs
                .mode=${this.dialogMode}
                .albums=${this.albums}
                .items=${this.items}
                @close-dialog=${() => (this.dialogMode = { type: 'closed' })}
                @save-item=${(e: CustomEvent<{ item: MediaItem }>) =>
                  void this.handleSaveItem(e.detail.item)}
                @save-album=${(e: CustomEvent<{ album: Album }>) =>
                  void this.handleSaveAlbum(e.detail.album)}
                @save-multi-album=${(e: CustomEvent<{ multiAlbum: MultiAlbum }>) =>
                  void this.handleSaveMultiAlbum(e.detail.multiAlbum)}
                @save-multi-event=${(
                  e: CustomEvent<{ multiAlbumId: string; event: MultiAlbumEvent }>
                ) => void this.handleSaveMultiEvent(e.detail.multiAlbumId, e.detail.event)}
                @toast=${(e: CustomEvent<{ message: string }>) => this.showToast(e.detail.message)}
              ></vault-dialogs>
            `}

        ${this.toastMessage
          ? html`<div class="snackbar body-medium" role="status">${this.toastMessage}</div>`
          : nothing}
      </div>
    `;
  }
}
