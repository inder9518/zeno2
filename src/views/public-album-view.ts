import { LitElement, css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import '../components/photo-gallery.ts';
import {
  buildPublicSiteUrl,
  findCanonicalAlbum,
  getPublicAlbumShareUrl,
  getPublicLinkGalleryShareUrl,
  resolvePhotoFullSrc,
  resolvePhotoThumbSrc,
} from '../api/api.ts';
import { sharedStyles } from '../styles/shared.ts';
import {
  Album,
  LinkGallery,
  MediaItem,
  MultiAlbum,
  PhotographerAbout,
  UploadedPhoto,
} from '../types/media.ts';

type PublicTab = 'gallery' | 'about' | 'contact';

interface PublicEventEntry {
  id: string;
  title: string;
  description: string;
  eventDate: string;
  location: string;
  coverUrl: string;
  photos: UploadedPhoto[];
  realPhotoCount: number;
  photosLoaded: boolean;
  sourceKind: 'event' | 'multi-event' | 'album-direct';
  multiAlbumId?: string;
}

interface ResolvedPublicTarget {
  kind: 'album' | 'link-gallery' | 'single-event' | 'multi-album';
  id: string;
  title: string;
  subtitle: string;
  description: string;
  eventDate: string;
  location: string;
  heroUrl: string;
  shareUrl: string;
  events: PublicEventEntry[];
  canonicalAlbum?: Album;
  inactive?: boolean;
}

export function parseEventIdFromAlbumHash(rawHash: string, currentAlbumId?: string): string | null {
  const hash = (rawHash || '').replace(/^#/, '');
  const matchParam = hash.match(/[?&]event=([^&?#]+)/);
  if (matchParam && matchParam[1]) return decodeURIComponent(matchParam[1]);

  if (hash.includes('/event/')) {
    const after = hash.split('/event/')[1];
    return after ? decodeURIComponent(after.split(/[?&#]/)[0]) : null;
  }

  if (hash.includes('__event__')) {
    const after = hash.split('__event__')[1];
    return after ? decodeURIComponent(after.split(/[?&#]/)[0]) : null;
  }

  if (hash.includes('-event-event-')) {
    const after = hash.split('-event-event-')[1];
    return after ? `event-${after.split(/[?&#]/)[0]}` : null;
  }

  if (currentAlbumId && hash.includes(currentAlbumId)) {
    const afterAlbum = hash.split(currentAlbumId)[1];
    if (afterAlbum && afterAlbum.startsWith('-event-')) {
      const eId = afterAlbum.slice(7);
      return eId ? eId.split(/[?&#]/)[0] : null;
    }
  }

  return null;
}

@customElement('vault-public-album-view')
export class VaultPublicAlbumView extends LitElement {
  @property({ type: Array }) albums: Album[] = [];
  @property({ type: Array }) events: MediaItem[] = [];
  @property({ type: Array }) multiAlbums: MultiAlbum[] = [];
  @property({ type: Array }) linkGalleries: LinkGallery[] = [];
  @property({ type: Object }) about?: PhotographerAbout;
  @property({ type: String }) albumId = '';
  @property({ type: String }) shareSlug = '';
  @property({ type: String }) initialEventId = '';
  @property({ type: String }) publicGalleryUrl = '';
  @property({ type: String }) studioSiteName = 'Zeno Gallery';
  @property({ type: String }) loadingEventId = '';
  @property({ type: Boolean, reflect: true }) desktop = false;

  @state() private activeTab: PublicTab = 'gallery';
  @state() private selectedEventId = '';
  @state() private searchQuery = '';
  @state() private mobileSearchOpen = false;
  @state() private mobileMenuOpen = false;
  @state() private eventAboutOpen = false;
  @state() private profileModalOpen = false;
  @state() private contactSent = false;
  @state() private visitorName = '';
  @state() private visitorEmail = '';
  @state() private visitorMessage = '';
  @state() private requestedLazyKeys = new Set<string>();

  static styles = [
    sharedStyles,
    css`
      :host {
        display: block;
        width: 100%;
        min-height: 100dvh;
        background: linear-gradient(180deg, #f8fafc 0%, #eff3fb 100%);
        color: #0f172a;
        font-family: 'Inter', 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      }

      * {
        box-sizing: border-box;
      }

      .page-root {
        min-height: 100dvh;
        display: flex;
        flex-direction: column;
      }

      .container {
        width: 100%;
        max-width: 1280px;
        margin: 0 auto;
        padding-left: 16px;
        padding-right: 16px;
      }

      :host([desktop]) .container {
        padding-left: 28px;
        padding-right: 28px;
      }

      /* Sticky Isolated Glass Header (No Admin button) */
      .public-header {
        position: sticky;
        top: 0;
        z-index: 40;
        backdrop-filter: saturate(180%) blur(18px);
        -webkit-backdrop-filter: saturate(180%) blur(18px);
        background: rgba(255, 255, 255, 0.86);
        border-bottom: 1px solid rgba(15, 23, 42, 0.08);
        box-shadow: 0 2px 12px rgba(15, 23, 42, 0.04);
      }

      .header-inner {
        height: 70px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
      }

      .brand-btn {
        display: flex;
        align-items: center;
        gap: 12px;
        border: none;
        background: transparent;
        padding: 0;
        cursor: pointer;
        text-align: left;
        min-width: 0;
        max-width: 280px;
      }

      .brand-avatar {
        width: 42px;
        height: 42px;
        border-radius: 12px;
        overflow: hidden;
        background: linear-gradient(135deg, #4f46e5, #7c3aed);
        color: #fff;
        display: grid;
        place-items: center;
        flex-shrink: 0;
        box-shadow: 0 4px 12px rgba(79, 70, 229, 0.24);
      }

      .brand-avatar img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }

      .brand-title {
        font-size: 16px;
        font-weight: 700;
        color: #0f172a;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.25;
      }

      .brand-sub {
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: #4f46e5;
        margin-top: 2px;
      }

      .desktop-nav {
        display: none;
      }

      :host([desktop]) .desktop-nav {
        display: flex;
        align-items: center;
        gap: 4px;
        background: rgba(15, 23, 42, 0.045);
        padding: 4px;
        border-radius: 999px;
      }

      .nav-pill-btn {
        border: none;
        background: transparent;
        color: #475569;
        font-size: 14px;
        font-weight: 600;
        padding: 7px 16px;
        border-radius: 999px;
        cursor: pointer;
        transition: all 150ms ease;
      }

      .nav-pill-btn:hover {
        color: #0f172a;
      }

      .nav-pill-btn.active {
        background: #ffffff;
        color: #0f172a;
        box-shadow: 0 2px 8px rgba(15, 23, 42, 0.08);
      }

      .header-actions {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .search-box {
        display: none;
        position: relative;
        width: 240px;
      }

      :host([desktop]) .search-box {
        display: block;
      }

      .search-input {
        width: 100%;
        padding: 8px 34px 8px 36px;
        border-radius: 999px;
        border: 1px solid rgba(15, 23, 42, 0.12);
        background: rgba(248, 250, 252, 0.9);
        color: #0f172a;
        font-size: 13.5px;
        outline: none;
        transition: border-color 150ms ease, box-shadow 150ms ease, background 150ms ease;
      }

      .search-input:focus {
        border-color: #6366f1;
        background: #ffffff;
        box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.14);
      }

      .search-icon-left {
        position: absolute;
        left: 12px;
        top: 50%;
        transform: translateY(-50%);
        color: #94a3b8;
        font-size: 18px;
        pointer-events: none;
      }

      .search-clear-btn {
        position: absolute;
        right: 8px;
        top: 50%;
        transform: translateY(-50%);
        border: none;
        background: transparent;
        color: #64748b;
        cursor: pointer;
        display: grid;
        place-items: center;
        padding: 4px;
      }

      .icon-circle-btn {
        width: 38px;
        height: 38px;
        border-radius: 999px;
        border: 1px solid rgba(15, 23, 42, 0.08);
        background: #ffffff;
        color: #334155;
        display: grid;
        place-items: center;
        cursor: pointer;
      }

      :host([desktop]) .mobile-only-btn {
        display: none;
      }

      .mobile-drawer {
        border-top: 1px solid rgba(15, 23, 42, 0.08);
        background: rgba(255, 255, 255, 0.96);
        padding: 12px 16px 16px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      .mobile-nav-item {
        width: 100%;
        text-align: left;
        padding: 11px 14px;
        border-radius: 12px;
        border: none;
        background: transparent;
        color: #334155;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
      }

      .mobile-nav-item.active {
        background: #eef2ff;
        color: #4338ca;
      }

      /* Poster Hero Banner */
      .hero-banner {
        position: relative;
        width: 100%;
        min-height: 360px;
        display: flex;
        align-items: flex-end;
        overflow: hidden;
        background: linear-gradient(135deg, #1e1b4b 0%, #312e81 45%, #0f172a 100%);
        color: #ffffff;
      }

      :host([desktop]) .hero-banner {
        min-height: 440px;
      }

      .hero-bg-img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center;
        transform: scale(1.02);
        transition: transform 0.8s ease;
      }

      .hero-scrim {
        position: absolute;
        inset: 0;
        background:
          linear-gradient(180deg, rgba(15, 23, 42, 0.25) 0%, rgba(15, 23, 42, 0.45) 45%, rgba(15, 23, 42, 0.92) 100%),
          linear-gradient(90deg, rgba(15, 23, 42, 0.72) 0%, rgba(15, 23, 42, 0.18) 70%);
      }

      .hero-content {
        position: relative;
        z-index: 2;
        padding-top: 40px;
        padding-bottom: 36px;
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      :host([desktop]) .hero-content {
        flex-direction: row;
        align-items: flex-end;
        justify-content: space-between;
        padding-bottom: 44px;
      }

      .hero-left {
        max-width: 720px;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .hero-badge {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        width: fit-content;
        padding: 5px 13px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.16);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.24);
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: #f8fafc;
      }

      .hero-title {
        margin: 0;
        font-size: clamp(28px, 4.4vw, 48px);
        font-weight: 800;
        letter-spacing: -0.025em;
        line-height: 1.08;
        color: #ffffff;
        text-shadow: 0 4px 20px rgba(0, 0, 0, 0.35);
      }

      .hero-desc {
        margin: 0;
        font-size: 15px;
        line-height: 1.6;
        color: rgba(241, 245, 249, 0.9);
        max-width: 620px;
      }

      .hero-meta-row {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }

      .hero-meta-chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 5px 12px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.14);
        backdrop-filter: blur(8px);
        border: 1px solid rgba(255, 255, 255, 0.2);
        font-size: 12.5px;
        font-weight: 600;
        color: #f8fafc;
      }

      .hero-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        flex-shrink: 0;
      }

      .btn-hero-primary {
        border: none;
        border-radius: 14px;
        background: #ffffff;
        color: #0f172a;
        font-size: 13.5px;
        font-weight: 700;
        padding: 11px 18px;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        box-shadow: 0 10px 24px rgba(0, 0, 0, 0.22);
        transition: transform 150ms ease, background 150ms ease;
      }

      .btn-hero-primary:hover {
        background: #f1f5f9;
        transform: translateY(-1px);
      }

      .btn-hero-glass {
        border: 1px solid rgba(255, 255, 255, 0.28);
        border-radius: 14px;
        background: rgba(15, 23, 42, 0.45);
        backdrop-filter: blur(10px);
        color: #ffffff;
        font-size: 13.5px;
        font-weight: 600;
        padding: 11px 16px;
        display: inline-flex;
        align-items: center;
        gap: 7px;
        cursor: pointer;
        transition: background 150ms ease, transform 150ms ease;
      }

      .btn-hero-glass:hover {
        background: rgba(15, 23, 42, 0.68);
        transform: translateY(-1px);
      }

      /* Main Section */
      .main-content {
        flex: 1;
        padding-top: 28px;
        padding-bottom: 48px;
        display: flex;
        flex-direction: column;
        gap: 24px;
      }

      .section-header-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }

      .section-heading {
        margin: 0;
        font-size: 22px;
        font-weight: 800;
        color: #0f172a;
        letter-spacing: -0.015em;
      }

      .count-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 6px 12px;
        border-radius: 999px;
        background: #eef2ff;
        color: #4338ca;
        font-size: 12.5px;
        font-weight: 600;
      }

      /* Events Grid */
      .events-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 20px;
      }

      @media (min-width: 640px) {
        .events-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }

      :host([desktop]) .events-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 24px;
      }

      .event-card {
        border: 1px solid rgba(15, 23, 42, 0.08);
        border-radius: 24px;
        background: #ffffff;
        overflow: hidden;
        padding: 0;
        text-align: left;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06);
        transition: transform 200ms ease, box-shadow 200ms ease, border-color 200ms ease;
      }

      .event-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 18px 36px rgba(79, 70, 229, 0.14);
        border-color: rgba(99, 102, 241, 0.35);
      }

      .event-cover-wrap {
        position: relative;
        aspect-ratio: 4 / 3;
        width: 100%;
        background: linear-gradient(135deg, #e0e7ff 0%, #f1f5f9 100%);
        overflow: hidden;
        display: grid;
        place-items: center;
      }

      .event-cover-wrap img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        transition: transform 0.6s ease;
      }

      .event-card:hover .event-cover-wrap img {
        transform: scale(1.06);
      }

      .event-cover-scrim {
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(0, 0, 0, 0) 38%, rgba(15, 23, 42, 0.8) 100%);
      }

      .event-date-badge {
        position: absolute;
        top: 12px;
        left: 12px;
        padding: 5px 10px;
        border-radius: 999px;
        background: rgba(15, 23, 42, 0.62);
        backdrop-filter: blur(8px);
        color: #ffffff;
        font-size: 11px;
        font-weight: 600;
        display: inline-flex;
        align-items: center;
        gap: 5px;
      }

      .event-count-badge {
        position: absolute;
        top: 12px;
        right: 12px;
        padding: 5px 10px;
        border-radius: 999px;
        background: rgba(15, 23, 42, 0.62);
        backdrop-filter: blur(8px);
        color: #ffffff;
        font-size: 11px;
        font-weight: 600;
        display: inline-flex;
        align-items: center;
        gap: 5px;
      }

      .event-cover-title {
        position: absolute;
        left: 16px;
        right: 16px;
        bottom: 14px;
        color: #ffffff;
        font-size: 18px;
        font-weight: 700;
        line-height: 1.25;
        text-shadow: 0 2px 10px rgba(0, 0, 0, 0.4);
      }

      .event-card-body {
        padding: 16px 18px 18px;
        display: flex;
        flex-direction: column;
        gap: 10px;
        flex: 1;
      }

      .event-loc-row {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 12.5px;
        font-weight: 600;
        color: #4f46e5;
      }

      .event-desc-text {
        font-size: 13.5px;
        line-height: 1.5;
        color: #475569;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }

      .event-cta {
        margin-top: auto;
        padding-top: 10px;
        border-top: 1px solid #f1f5f9;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 13px;
        font-weight: 700;
        color: #4338ca;
      }

      /* Selected Event Photo Detail Panel */
      .back-events-btn {
        width: fit-content;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 8px 16px;
        border-radius: 999px;
        border: 1px solid rgba(15, 23, 42, 0.1);
        background: #ffffff;
        color: #334155;
        font-size: 13.5px;
        font-weight: 600;
        cursor: pointer;
        box-shadow: 0 2px 8px rgba(15, 23, 42, 0.05);
      }

      .back-events-btn:hover {
        color: #4f46e5;
        border-color: rgba(79, 70, 229, 0.3);
      }

      .event-detail-card {
        border-radius: 26px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.08);
        padding: 22px;
        box-shadow: 0 8px 26px rgba(15, 23, 42, 0.05);
        display: flex;
        flex-direction: column;
        gap: 14px;
      }

      :host([desktop]) .event-detail-card {
        padding: 28px 32px;
      }

      .detail-header-flex {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }

      :host([desktop]) .detail-header-flex {
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
      }

      .detail-title {
        margin: 0;
        font-size: clamp(22px, 2.8vw, 30px);
        font-weight: 800;
        color: #0f172a;
      }

      .badge-row {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 8px;
      }

      .soft-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 5px 11px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 600;
      }

      .soft-badge.indigo {
        background: #eef2ff;
        color: #4338ca;
      }

      .soft-badge.purple {
        background: #faf5ff;
        color: #7e22ce;
      }

      .soft-badge.emerald {
        background: #ecfdf5;
        color: #047857;
      }

      .soft-badge.amber {
        background: #fffbeb;
        color: #b45309;
      }

      .gallery-card-shell {
        border-radius: 24px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.08);
        padding: 16px;
        box-shadow: 0 6px 20px rgba(15, 23, 42, 0.04);
      }

      :host([desktop]) .gallery-card-shell {
        padding: 22px;
      }

      /* Empty / Not Found States */
      .empty-box {
        border-radius: 24px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.08);
        padding: 48px 24px;
        text-align: center;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        box-shadow: 0 8px 24px rgba(15, 23, 42, 0.05);
      }

      /* About & Contact Tabs */
      .info-page-card {
        max-width: 820px;
        width: 100%;
        margin: 0 auto;
        border-radius: 26px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.08);
        overflow: hidden;
        box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06);
      }

      .info-cover {
        height: 150px;
        background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 55%, #db2777 100%);
        position: relative;
      }

      .info-body {
        padding: 24px;
      }

      :host([desktop]) .info-body {
        padding: 28px 34px 34px;
      }

      .about-avatar {
        width: 84px;
        height: 84px;
        border-radius: 22px;
        border: 4px solid #ffffff;
        overflow: hidden;
        background: #eef2ff;
        display: grid;
        place-items: center;
        color: #4f46e5;
        margin-top: -62px;
        position: relative;
        box-shadow: 0 8px 20px rgba(15, 23, 42, 0.14);
      }

      .about-avatar img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .contact-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 14px;
        margin-top: 18px;
      }

      @media (min-width: 640px) {
        .contact-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }

      .contact-tile {
        padding: 14px 16px;
        border-radius: 16px;
        border: 1px solid rgba(15, 23, 42, 0.08);
        background: #f8fafc;
        display: flex;
        align-items: center;
        gap: 12px;
        text-decoration: none;
        color: #0f172a;
      }

      .contact-form {
        margin-top: 20px;
        padding: 18px;
        border-radius: 18px;
        background: #f8fafc;
        border: 1px solid rgba(15, 23, 42, 0.08);
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .form-input {
        width: 100%;
        padding: 10px 14px;
        border-radius: 12px;
        border: 1px solid rgba(15, 23, 42, 0.14);
        background: #ffffff;
        color: #0f172a;
        font-size: 14px;
        font-family: inherit;
        outline: none;
      }

      .form-input:focus {
        border-color: #6366f1;
      }

      .btn-indigo {
        border: none;
        border-radius: 12px;
        background: #4f46e5;
        color: #ffffff;
        font-size: 13.5px;
        font-weight: 700;
        padding: 10px 18px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        cursor: pointer;
      }

      .btn-indigo:hover {
        background: #4338ca;
      }

      .btn-light {
        border: 1px solid rgba(15, 23, 42, 0.12);
        border-radius: 12px;
        background: #ffffff;
        color: #1e293b;
        font-size: 13.5px;
        font-weight: 600;
        padding: 10px 16px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        cursor: pointer;
      }

      /* Modals */
      .modal-backdrop {
        position: fixed;
        inset: 0;
        z-index: 60;
        background: rgba(15, 23, 42, 0.65);
        backdrop-filter: blur(8px);
        display: grid;
        place-items: center;
        padding: 18px;
      }

      .modal-card {
        width: min(580px, 100%);
        max-height: 88dvh;
        overflow-y: auto;
        border-radius: 26px;
        background: #ffffff;
        color: #0f172a;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
        position: relative;
      }

      .modal-close-btn {
        position: absolute;
        top: 14px;
        right: 14px;
        z-index: 5;
        width: 34px;
        height: 34px;
        border-radius: 999px;
        border: none;
        background: rgba(255, 255, 255, 0.92);
        color: #334155;
        display: grid;
        place-items: center;
        cursor: pointer;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      }

      /* Isolated Public Footer (hideAdmin = true) */
      .public-footer {
        margin-top: auto;
        border-top: 1px solid rgba(15, 23, 42, 0.08);
        background: rgba(255, 255, 255, 0.72);
        padding: 20px 16px;
      }

      .footer-inner {
        max-width: 1280px;
        margin: 0 auto;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        font-size: 13px;
        color: #64748b;
      }

      .footer-links {
        display: flex;
        flex-wrap: wrap;
        gap: 16px;
      }

      .footer-link-btn {
        border: none;
        background: transparent;
        color: #475569;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        padding: 0;
      }

      .footer-link-btn:hover {
        color: #4f46e5;
      }
    `,
  ];

  connectedCallback() {
    super.connectedCallback();
    this.syncHashNavigation();
    window.addEventListener('hashchange', this.syncHashNavigation);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener('hashchange', this.syncHashNavigation);
  }

  updated(changed: Map<string, unknown>) {
    if (
      changed.has('albumId') ||
      changed.has('shareSlug') ||
      changed.has('initialEventId') ||
      changed.has('albums') ||
      changed.has('events') ||
      changed.has('multiAlbums') ||
      changed.has('linkGalleries')
    ) {
      if (changed.has('initialEventId') && this.initialEventId) {
        this.selectedEventId = this.initialEventId;
      }
      this.syncHashNavigation();
      const target = this.resolveTarget();
      if (target && !target.inactive) {
        document.title = `${target.title} | ${this.about?.studio || this.studioSiteName}`;
        this.ensureSelectedPhotosLoaded(target);
      }
    }
  }

  private syncHashNavigation = () => {
    const rawHash = window.location.hash || '';
    const rawSearch = window.location.search || '';
    const combined = `${rawSearch}&${rawHash}`;

    const tabMatch = combined.match(/[?&]tab=(gallery|about|contact)/i);
    if (tabMatch) {
      this.activeTab = tabMatch[1].toLowerCase() as PublicTab;
    }

    const modalMatch = combined.match(/[?&]modal=(eventabout|albumabout|photographer)/i);
    if (modalMatch) {
      const m = modalMatch[1].toLowerCase();
      this.eventAboutOpen = m === 'eventabout' || m === 'albumabout';
      this.profileModalOpen = m === 'photographer';
    }

    const parsedEv = parseEventIdFromAlbumHash(rawHash, this.albumId);
    if (parsedEv) {
      this.selectedEventId = parsedEv;
    } else if (this.initialEventId) {
      this.selectedEventId = this.initialEventId;
    }
  };

  private photoRef(url: string): UploadedPhoto {
    return {
      id: 'cover',
      fileName: 'cover',
      mimeType: 'image/jpeg',
      size: 0,
      createdAt: 0,
      url,
    };
  }

  private resolveEventCover(ev: MediaItem): string {
    if (ev.coverUrl) return resolvePhotoThumbSrc(this.photoRef(ev.coverUrl));
    const first = ev.photos?.[0];
    return first ? resolvePhotoThumbSrc(first) : '';
  }

  private resolveAlbumHero(album: Album, isolatedEvents: MediaItem[]): string {
    if (album.heroUrl) return resolvePhotoFullSrc(this.photoRef(album.heroUrl));
    if (album.coverUrl) return resolvePhotoFullSrc(this.photoRef(album.coverUrl));
    const evWithCover = isolatedEvents.find((e) => e.coverUrl || e.photos?.[0]);
    if (evWithCover) {
      if (evWithCover.coverUrl) return resolvePhotoFullSrc(this.photoRef(evWithCover.coverUrl));
      const firstPhoto = evWithCover.photos?.[0];
      if (firstPhoto) return resolvePhotoFullSrc(firstPhoto);
    }
    const directFirst = album.photos?.[0];
    return directFirst ? resolvePhotoFullSrc(directFirst) : '';
  }

  private toPublicEventEntry(ev: MediaItem): PublicEventEntry {
    return {
      id: ev.id,
      title: ev.title,
      description: ev.description || '',
      eventDate: ev.eventDate || '',
      location: ev.location || '',
      coverUrl: this.resolveEventCover(ev),
      photos: ev.photos ?? [],
      realPhotoCount: ev.realPhotoCount ?? ev.photos?.length ?? 0,
      photosLoaded: Boolean(ev.photosLoaded || (ev.photos && ev.photos.length > 0)),
      sourceKind: 'event',
    };
  }

  private resolveTarget(): ResolvedPublicTarget | null {
    // 1. Share slug / gallery / multi-album routes (#share-..., ?gallery=..., ?multi=...)
    if (this.shareSlug) {
      const cleanSlug = decodeURIComponent(this.shareSlug).trim();

      // 1A. Explicit multi-album target
      const multiKey = cleanSlug.startsWith('multi:') ? cleanSlug.slice(6) : cleanSlug;
      const multiMatch = this.multiAlbums.find((m) => m.id === multiKey);
      if (multiMatch) {
        const entries: PublicEventEntry[] = (multiMatch.events ?? []).map((ev) => ({
          id: ev.id,
          title: ev.name,
          description: ev.description || '',
          eventDate: ev.eventDate || '',
          location: ev.location || '',
          coverUrl: ev.coverUrl
            ? resolvePhotoThumbSrc(this.photoRef(ev.coverUrl))
            : ev.photos?.[0]
              ? resolvePhotoThumbSrc(ev.photos[0])
              : '',
          photos: ev.photos ?? [],
          realPhotoCount: ev.realPhotoCount ?? ev.photos?.length ?? 0,
          photosLoaded: Boolean(ev.photosLoaded || (ev.photos && ev.photos.length > 0)),
          sourceKind: 'multi-event',
          multiAlbumId: multiMatch.id,
        }));
        const firstHero =
          (multiMatch.coverUrl && resolvePhotoFullSrc(this.photoRef(multiMatch.coverUrl))) ||
          (entries[0]?.coverUrl ? resolvePhotoFullSrc(this.photoRef(entries[0].coverUrl)) : '');

        return {
          kind: 'multi-album',
          id: multiMatch.id,
          title: multiMatch.name,
          subtitle: this.about?.studio || 'Multi-Event Collection',
          description: multiMatch.description || '',
          eventDate: multiMatch.eventDate || '',
          location: multiMatch.location || '',
          heroUrl: firstHero,
          shareUrl: buildPublicSiteUrl({ multi: multiMatch.id }, this.publicGalleryUrl),
          events: entries,
        };
      }

      // 1B. Link Gallery match
      const lg = this.linkGalleries.find((g) => g.slug === cleanSlug || g.id === cleanSlug);
      if (lg) {
        const matchedEvents = this.events.filter((ev) => lg.eventIds?.includes(ev.id));
        const firstCover = matchedEvents[0] ? this.resolveEventCover(matchedEvents[0]) : '';
        const hero =
          (lg.coverUrl && resolvePhotoFullSrc(this.photoRef(lg.coverUrl))) ||
          (firstCover ? resolvePhotoFullSrc(this.photoRef(firstCover)) : '');

        return {
          kind: 'link-gallery',
          id: lg.id,
          title: lg.name,
          subtitle: this.about?.studio || 'Private Gallery Share',
          description: lg.description || '',
          eventDate: matchedEvents[0]?.eventDate || '',
          location: matchedEvents[0]?.location || '',
          heroUrl: hero,
          shareUrl: getPublicLinkGalleryShareUrl(lg.slug || lg.id, this.publicGalleryUrl),
          events: matchedEvents.map((e) => this.toPublicEventEntry(e)),
        };
      }

      // 1C. Direct Gallery Event / MediaItem match (#share-<itemId> or ?gallery=<itemId>)
      const directEvent = this.events.find((ev) => ev.id === cleanSlug);
      if (directEvent) {
        const cover = this.resolveEventCover(directEvent);
        return {
          kind: 'single-event',
          id: directEvent.id,
          title: directEvent.title,
          subtitle: this.about?.studio || 'Event Photo Gallery',
          description: directEvent.description || '',
          eventDate: directEvent.eventDate || '',
          location: directEvent.location || '',
          heroUrl: directEvent.coverUrl
            ? resolvePhotoFullSrc(this.photoRef(directEvent.coverUrl))
            : cover
              ? resolvePhotoFullSrc(this.photoRef(cover))
              : '',
          shareUrl: getPublicLinkGalleryShareUrl(directEvent.id, this.publicGalleryUrl),
          events: [this.toPublicEventEntry(directEvent)],
        };
      }

      return null;
    }

    // 2. Public Album route (#album-<id> or ?album=<id>)
    if (this.albumId) {
      const album = findCanonicalAlbum(this.albums, this.albumId);
      if (!album) return null;

      const isolatedEvents = this.events
        .filter((ev) => ev.albumId === album.id || ev.albumIds?.includes(album.id))
        .map((ev) => this.toPublicEventEntry(ev));

      if (isolatedEvents.length === 0 && (album.realPhotoCount || album.photos?.length)) {
        isolatedEvents.push({
          id: `album-direct-${album.id}`,
          title: album.name,
          description: album.description || '',
          eventDate: album.eventDate || '',
          location: album.location || '',
          coverUrl: this.resolveAlbumHero(album, []),
          photos: album.photos ?? [],
          realPhotoCount: album.realPhotoCount ?? album.photos?.length ?? 0,
          photosLoaded: Boolean(album.photosLoaded || (album.photos && album.photos.length > 0)),
          sourceKind: 'album-direct',
        });
      }

      return {
        kind: 'album',
        id: album.id,
        title: album.name,
        subtitle: this.about?.studio || 'Official Album Gallery',
        description: album.description || '',
        eventDate: album.eventDate || '',
        location: album.location || '',
        heroUrl: this.resolveAlbumHero(album, this.events.filter((ev) => ev.albumId === album.id || ev.albumIds?.includes(album.id))),
        shareUrl: getPublicAlbumShareUrl(album.id, this.albums, this.publicGalleryUrl),
        events: isolatedEvents,
        canonicalAlbum: album,
      };
    }

    return null;
  }

  private ensureSelectedPhotosLoaded(target: ResolvedPublicTarget) {
    const active = this.getActiveEvent(target);
    if (!active || active.photosLoaded) return;

    const reqKey = `${active.sourceKind}:${active.multiAlbumId || ''}:${active.id}`;
    if (this.requestedLazyKeys.has(reqKey)) return;
    this.requestedLazyKeys.add(reqKey);

    if (active.sourceKind === 'event') {
      this.dispatchEvent(
        new CustomEvent('request-load-event-photos', {
          detail: { eventId: active.id },
          bubbles: true,
          composed: true,
        })
      );
    } else if (active.sourceKind === 'multi-event' && active.multiAlbumId) {
      this.dispatchEvent(
        new CustomEvent('request-load-multi-event-photos', {
          detail: { multiAlbumId: active.multiAlbumId, eventId: active.id },
          bubbles: true,
          composed: true,
        })
      );
    } else if (active.sourceKind === 'album-direct' && target.canonicalAlbum) {
      this.dispatchEvent(
        new CustomEvent('request-load-album-photos', {
          detail: { albumId: target.canonicalAlbum.id },
          bubbles: true,
          composed: true,
        })
      );
    }
  }

  private getActiveEvent(target: ResolvedPublicTarget): PublicEventEntry | null {
    if (target.events.length === 0) return null;
    if (target.events.length === 1) return target.events[0];
    if (this.selectedEventId) {
      const found = target.events.find((e) => e.id === this.selectedEventId);
      if (found) return found;
    }
    return null;
  }

  private selectEvent(ev: PublicEventEntry, target: ResolvedPublicTarget) {
    this.selectedEventId = ev.id;
    this.activeTab = 'gallery';
    this.searchQuery = '';
    if (target.kind === 'album' && target.canonicalAlbum) {
      const nextHash = `#album-${encodeURIComponent(target.canonicalAlbum.id)}?event=${encodeURIComponent(ev.id)}`;
      if (window.location.hash !== nextHash) {
        history.replaceState(history.state, '', `${window.location.pathname}${window.location.search}${nextHash}`);
      }
    }
    if (!ev.photosLoaded) {
      this.ensureSelectedPhotosLoaded(target);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  private backToEventsList(target: ResolvedPublicTarget) {
    this.selectedEventId = '';
    if (target.kind === 'album' && target.canonicalAlbum) {
      const nextHash = `#album-${encodeURIComponent(target.canonicalAlbum.id)}`;
      history.replaceState(history.state, '', `${window.location.pathname}${window.location.search}${nextHash}`);
    }
  }

  private switchTab(tab: PublicTab) {
    this.activeTab = tab;
    this.mobileMenuOpen = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  private handleCopyShare(target: ResolvedPublicTarget) {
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
    );
  }

  private submitInquiry(e: Event) {
    e.preventDefault();
    if (!this.visitorName.trim() || !this.visitorMessage.trim()) return;
    this.contactSent = true;
    setTimeout(() => {
      this.contactSent = false;
      this.visitorMessage = '';
    }, 3500);
  }

  private renderHeader(target: ResolvedPublicTarget) {
    const coverThumb = target.heroUrl || target.events[0]?.coverUrl || '';
    const studioLabel = this.about?.studio || this.studioSiteName;
    const isSingleMode = target.events.length === 1;

    return html`
      <header class="public-header">
        <div class="container header-inner">
          <button
            type="button"
            class="brand-btn"
            @click=${() => {
              this.activeTab = 'gallery';
              if (!isSingleMode) {
                this.backToEventsList(target);
              }
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <div class="brand-avatar">
              ${coverThumb
                ? html`<img src=${coverThumb} alt=${target.title} />`
                : html`<span class="m3-icon" style="font-size:20px;">auto_awesome</span>`}
            </div>
            <div style="min-width:0;">
              <div class="brand-title">${target.title}</div>
              <div class="brand-sub">${studioLabel}</div>
            </div>
          </button>

          <nav class="desktop-nav" aria-label="Public gallery navigation">
            <button
              type="button"
              class="nav-pill-btn ${this.activeTab === 'gallery' ? 'active' : ''}"
              @click=${() => this.switchTab('gallery')}
            >
              Gallery
            </button>
            <button
              type="button"
              class="nav-pill-btn ${this.activeTab === 'about' ? 'active' : ''}"
              @click=${() => this.switchTab('about')}
            >
              About Us
            </button>
            <button
              type="button"
              class="nav-pill-btn ${this.activeTab === 'contact' ? 'active' : ''}"
              @click=${() => this.switchTab('contact')}
            >
              Contact
            </button>
          </nav>

          <div class="header-actions">
            ${this.activeTab === 'gallery'
              ? html`
                  <div class="search-box">
                    <span class="m3-icon search-icon-left">search</span>
                    <input
                      class="search-input"
                      type="text"
                      placeholder="Search photos, events..."
                      .value=${this.searchQuery}
                      @input=${(e: InputEvent) =>
                        (this.searchQuery = (e.target as HTMLInputElement).value)}
                    />
                    ${this.searchQuery
                      ? html`
                          <button
                            type="button"
                            class="search-clear-btn"
                            aria-label="Clear search"
                            @click=${() => (this.searchQuery = '')}
                          >
                            <span class="m3-icon" style="font-size:16px;">close</span>
                          </button>
                        `
                      : nothing}
                  </div>
                  <button
                    type="button"
                    class="icon-circle-btn mobile-only-btn"
                    aria-label="Search gallery"
                    @click=${() => (this.mobileSearchOpen = !this.mobileSearchOpen)}
                  >
                    <span class="m3-icon" style="font-size:19px;">search</span>
                  </button>
                `
              : nothing}

            <button
              type="button"
              class="icon-circle-btn"
              title="Share Link"
              aria-label="Share link"
              @click=${() => this.handleCopyShare(target)}
            >
              <span class="m3-icon" style="font-size:19px;">share</span>
            </button>

            <button
              type="button"
              class="icon-circle-btn mobile-only-btn"
              aria-label="Menu"
              @click=${() => (this.mobileMenuOpen = !this.mobileMenuOpen)}
            >
              <span class="m3-icon" style="font-size:20px;">
                ${this.mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        ${this.mobileSearchOpen && this.activeTab === 'gallery'
          ? html`
              <div class="mobile-drawer">
                <div style="position:relative;">
                  <span class="m3-icon search-icon-left">search</span>
                  <input
                    class="search-input"
                    style="display:block;"
                    type="text"
                    placeholder="Search photos or events..."
                    .value=${this.searchQuery}
                    @input=${(e: InputEvent) =>
                      (this.searchQuery = (e.target as HTMLInputElement).value)}
                  />
                </div>
              </div>
            `
          : nothing}

        ${this.mobileMenuOpen
          ? html`
              <div class="mobile-drawer">
                <button
                  type="button"
                  class="mobile-nav-item ${this.activeTab === 'gallery' ? 'active' : ''}"
                  @click=${() => this.switchTab('gallery')}
                >
                  Gallery
                </button>
                <button
                  type="button"
                  class="mobile-nav-item ${this.activeTab === 'about' ? 'active' : ''}"
                  @click=${() => this.switchTab('about')}
                >
                  About Us
                </button>
                <button
                  type="button"
                  class="mobile-nav-item ${this.activeTab === 'contact' ? 'active' : ''}"
                  @click=${() => this.switchTab('contact')}
                >
                  Contact
                </button>
              </div>
            `
          : nothing}
      </header>
    `;
  }

  private renderHeroPoster(target: ResolvedPublicTarget, totalPhotos: number) {
    const heroImg = target.heroUrl;
    const isSingle = target.events.length === 1;

    return html`
      <section class="hero-banner" aria-label="Album poster banner">
        ${heroImg
          ? html`<img class="hero-bg-img" src=${heroImg} alt=${target.title} />`
          : nothing}
        <div class="hero-scrim"></div>

        <div class="container hero-content">
          <div class="hero-left">
            <div class="hero-badge">
              <span class="m3-icon" style="font-size:14px;">auto_awesome</span>
              ${target.kind === 'single-event'
                ? 'Private Event Gallery'
                : target.kind === 'link-gallery'
                  ? 'Curated Client Gallery'
                  : target.kind === 'multi-album'
                    ? 'Multi-Event Collection'
                    : 'Collection Album'}
            </div>

            <h1 class="hero-title">${target.title}</h1>

            ${target.description
              ? html`<p class="hero-desc">${target.description}</p>`
              : nothing}

            <div class="hero-meta-row">
              ${target.eventDate
                ? html`
                    <span class="hero-meta-chip">
                      <span class="m3-icon" style="font-size:15px;">calendar_today</span>
                      ${target.eventDate}
                    </span>
                  `
                : nothing}
              ${target.location
                ? html`
                    <span class="hero-meta-chip">
                      <span class="m3-icon" style="font-size:15px;">location_on</span>
                      ${target.location}
                    </span>
                  `
                : nothing}
              <span class="hero-meta-chip">
                <span class="m3-icon" style="font-size:15px;">photo_library</span>
                ${target.events.length} ${target.events.length === 1 ? 'Event' : 'Events'} · ${totalPhotos} Photos
              </span>
            </div>
          </div>

          <div class="hero-actions">
            ${!isSingle && target.events.length > 0
              ? html`
                  <button
                    type="button"
                    class="btn-hero-primary"
                    @click=${() => {
                      const gridEl = this.shadowRoot?.querySelector('#events-section');
                      gridEl?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    <span class="m3-icon" style="font-size:18px;">collections</span>
                    Explore ${target.events.length} Events
                  </button>
                `
              : nothing}

            <button
              type="button"
              class="btn-hero-glass"
              @click=${() => (this.eventAboutOpen = true)}
            >
              <span class="m3-icon" style="font-size:17px;">info</span>
              About Event
            </button>

            <button
              type="button"
              class="btn-hero-glass"
              @click=${() => (this.profileModalOpen = true)}
            >
              <span class="m3-icon" style="font-size:17px;">photo_camera</span>
              Photographer
            </button>
          </div>
        </div>
      </section>
    `;
  }

  private renderSelectedEventPhotos(
    target: ResolvedPublicTarget,
    activeEvent: PublicEventEntry,
    q: string
  ) {
    const filteredPhotos = q
      ? activeEvent.photos.filter((p) => p.fileName?.toLowerCase().includes(q))
      : activeEvent.photos;

    const totalCount = q
      ? filteredPhotos.length
      : Math.max(activeEvent.realPhotoCount, activeEvent.photos.length);

    return html`
      ${target.events.length > 1
        ? html`
            <button
              type="button"
              class="back-events-btn"
              @click=${() => this.backToEventsList(target)}
            >
              <span class="m3-icon" style="font-size:17px;">arrow_back</span>
              Back to Events List
            </button>
          `
        : nothing}

      <section class="event-detail-card">
        <div class="detail-header-flex">
          <div>
            <h2 class="detail-title">${activeEvent.title}</h2>
            <div class="badge-row">
              ${activeEvent.eventDate
                ? html`
                    <span class="soft-badge indigo">
                      <span class="m3-icon" style="font-size:15px;">calendar_today</span>
                      ${activeEvent.eventDate}
                    </span>
                  `
                : nothing}
              ${activeEvent.location
                ? html`
                    <span class="soft-badge purple">
                      <span class="m3-icon" style="font-size:15px;">location_on</span>
                      ${activeEvent.location}
                    </span>
                  `
                : nothing}
              <span class="soft-badge emerald">
                <span class="m3-icon" style="font-size:15px;">photo_library</span>
                ${totalCount} Photos
              </span>
              <span class="soft-badge amber">
                <span class="m3-icon" style="font-size:15px;">verified</span>
                100% Original Quality
              </span>
            </div>
            ${activeEvent.description
              ? html`
                  <p style="margin:12px 0 0;font-size:14px;line-height:1.6;color:#475569;max-width:720px;">
                    ${activeEvent.description}
                  </p>
                `
              : nothing}
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" class="btn-light" @click=${() => (this.eventAboutOpen = true)}>
              <span class="m3-icon" style="font-size:17px;color:#4f46e5;">badge</span>
              About Event
            </button>
            <button type="button" class="btn-light" @click=${() => (this.profileModalOpen = true)}>
              <span class="m3-icon" style="font-size:17px;color:#7c3aed;">person</span>
              Photographer
            </button>
          </div>
        </div>
      </section>

      <section class="gallery-card-shell">
        ${this.loadingEventId === activeEvent.id && activeEvent.photos.length === 0
          ? html`
              <div class="empty-box" style="box-shadow:none;border:none;">
                <span class="m3-icon" style="font-size:36px;color:#4f46e5;">hourglass_top</span>
                <div style="font-weight:700;font-size:16px;">Loading original gallery photos…</div>
              </div>
            `
          : filteredPhotos.length === 0
            ? html`
                <div class="empty-box" style="box-shadow:none;border:none;">
                  <span class="m3-icon" style="font-size:40px;color:#94a3b8;">photo_library</span>
                  <div style="font-weight:700;font-size:16px;">
                    ${q ? `No photos matching "${this.searchQuery}"` : 'No photos uploaded yet'}
                  </div>
                </div>
              `
            : html`
                <vault-photo-gallery
                  ?desktop=${this.desktop}
                  ?readonly=${true}
                  .photos=${filteredPhotos}
                  .ownerTitle=${activeEvent.title}
                ></vault-photo-gallery>
              `}
      </section>
    `;
  }

  private renderEventsGrid(target: ResolvedPublicTarget, q: string) {
    const visibleEvents = q
      ? target.events.filter(
          (ev) =>
            ev.title.toLowerCase().includes(q) ||
            ev.description.toLowerCase().includes(q) ||
            ev.location.toLowerCase().includes(q)
        )
      : target.events;

    return html`
      <div id="events-section" class="section-header-row">
        <h2 class="section-heading">Events in this Gallery</h2>
        ${q
          ? html`
              <span class="count-pill">
                <span class="m3-icon" style="font-size:15px;">search</span>
                "${this.searchQuery}" (${visibleEvents.length} events)
              </span>
            `
          : html`
              <span class="count-pill">
                <span class="m3-icon" style="font-size:15px;">collections_bookmark</span>
                ${target.events.length} Events
              </span>
            `}
      </div>

      ${visibleEvents.length === 0
        ? html`
            <div class="empty-box">
              <span class="m3-icon" style="font-size:44px;color:#94a3b8;">photo_album</span>
              <div style="font-weight:700;font-size:17px;">
                ${q ? `No matching events for "${this.searchQuery}"` : 'No events added yet'}
              </div>
              <div style="font-size:14px;color:#64748b;">
                Photos and events linked to "${target.title}" will appear here automatically.
              </div>
            </div>
          `
        : html`
            <div class="events-grid">
              ${visibleEvents.map((ev) => {
                const count = Math.max(ev.realPhotoCount, ev.photos.length);
                return html`
                  <button
                    type="button"
                    class="event-card"
                    @click=${() => this.selectEvent(ev, target)}
                  >
                    <div class="event-cover-wrap">
                      ${ev.coverUrl
                        ? html`<img src=${ev.coverUrl} alt=${ev.title} loading="lazy" />`
                        : html`<span class="m3-icon" style="font-size:44px;color:#6366f1;">photo_library</span>`}
                      <div class="event-cover-scrim"></div>
                      ${ev.eventDate
                        ? html`
                            <span class="event-date-badge">
                              <span class="m3-icon" style="font-size:13px;">calendar_today</span>
                              ${ev.eventDate}
                            </span>
                          `
                        : nothing}
                      <span class="event-count-badge">
                        <span class="m3-icon" style="font-size:13px;">photo</span>
                        ${count}
                      </span>
                      <div class="event-cover-title">${ev.title}</div>
                    </div>

                    <div class="event-card-body">
                      ${ev.location
                        ? html`
                            <div class="event-loc-row">
                              <span class="m3-icon" style="font-size:15px;">location_on</span>
                              ${ev.location}
                            </div>
                          `
                        : nothing}
                      ${ev.description
                        ? html`<div class="event-desc-text">${ev.description}</div>`
                        : html`<div class="event-desc-text">Tap to browse and download original photos</div>`}
                      <div class="event-cta">
                        <span>View Event Photos</span>
                        <span class="m3-icon" style="font-size:18px;">arrow_forward</span>
                      </div>
                    </div>
                  </button>
                `;
              })}
            </div>
          `}
    `;
  }

  private renderAboutTab(target: ResolvedPublicTarget) {
    const studioName = this.about?.studio || this.studioSiteName;
    return html`
      <div class="container main-content">
        <div class="info-page-card">
          <div class="info-cover"></div>
          <div class="info-body">
            <div class="about-avatar">
              ${this.about?.avatarUrl
                ? html`<img src=${resolvePhotoThumbSrc(this.photoRef(this.about.avatarUrl))} alt=${studioName} />`
                : html`<span class="m3-icon" style="font-size:36px;">photo_camera</span>`}
            </div>
            <h2 style="margin:14px 0 4px;font-size:26px;font-weight:800;color:#0f172a;">
              ${studioName}
            </h2>
            <div style="font-size:14px;font-weight:600;color:#4f46e5;">
              ${this.about?.name || 'Lead Photographer'}${this.about?.city ? ` · ${this.about.city}` : ''}
            </div>
            ${this.about?.bio
              ? html`<p style="margin:16px 0 0;font-size:15px;line-height:1.7;color:#475569;">${this.about.bio}</p>`
              : html`
                  <p style="margin:16px 0 0;font-size:15px;line-height:1.7;color:#475569;">
                    Curating timeless weddings, celebrations, and high-resolution memories for "${target.title}".
                  </p>
                `}

            <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:22px;">
              <button type="button" class="btn-indigo" @click=${() => this.switchTab('gallery')}>
                <span class="m3-icon" style="font-size:17px;">photo_library</span>
                Back to Gallery
              </button>
              <button type="button" class="btn-light" @click=${() => this.switchTab('contact')}>
                <span class="m3-icon" style="font-size:17px;">mail</span>
                Contact Studio
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private renderContactTab(target: ResolvedPublicTarget) {
    const studioName = this.about?.studio || this.studioSiteName;
    return html`
      <div class="container main-content">
        <div class="info-page-card">
          <div class="info-body">
            <h2 style="margin:0 0 6px;font-size:24px;font-weight:800;color:#0f172a;">
              Contact ${studioName}
            </h2>
            <p style="margin:0;font-size:14px;color:#64748b;">
              Have a question about "${target.title}" or want prints and full-archive assistance? Reach out directly.
            </p>

            <div class="contact-grid">
              ${this.about?.phone
                ? html`
                    <a class="contact-tile" href="tel:${this.about.phone}">
                      <span class="m3-icon" style="color:#4f46e5;">call</span>
                      <div>
                        <div style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;">Phone</div>
                        <div style="font-size:14px;font-weight:700;">${this.about.phone}</div>
                      </div>
                    </a>
                  `
                : nothing}
              ${this.about?.email
                ? html`
                    <a class="contact-tile" href="mailto:${this.about.email}">
                      <span class="m3-icon" style="color:#4f46e5;">mail</span>
                      <div>
                        <div style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;">Email</div>
                        <div style="font-size:14px;font-weight:700;">${this.about.email}</div>
                      </div>
                    </a>
                  `
                : nothing}
              ${this.about?.instagram
                ? html`
                    <div class="contact-tile">
                      <span class="m3-icon" style="color:#db2777;">alternate_email</span>
                      <div>
                        <div style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;">Instagram</div>
                        <div style="font-size:14px;font-weight:700;">${this.about.instagram}</div>
                      </div>
                    </div>
                  `
                : nothing}
              ${this.about?.city
                ? html`
                    <div class="contact-tile">
                      <span class="m3-icon" style="color:#7c3aed;">location_on</span>
                      <div>
                        <div style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;">Studio Location</div>
                        <div style="font-size:14px;font-weight:700;">${this.about.city}</div>
                      </div>
                    </div>
                  `
                : nothing}
            </div>

            <form class="contact-form" @submit=${this.submitInquiry}>
              <div style="font-size:15px;font-weight:700;color:#0f172a;">Send an Inquiry</div>
              <input
                class="form-input"
                type="text"
                required
                placeholder="Your Name"
                .value=${this.visitorName}
                @input=${(e: InputEvent) =>
                  (this.visitorName = (e.target as HTMLInputElement).value)}
              />
              <input
                class="form-input"
                type="email"
                placeholder="Your Email or Phone"
                .value=${this.visitorEmail}
                @input=${(e: InputEvent) =>
                  (this.visitorEmail = (e.target as HTMLInputElement).value)}
              />
              <textarea
                class="form-input"
                rows="3"
                required
                placeholder="Message regarding ${target.title}..."
                .value=${this.visitorMessage}
                @input=${(e: InputEvent) =>
                  (this.visitorMessage = (e.target as HTMLTextAreaElement).value)}
              ></textarea>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                ${this.contactSent
                  ? html`<span style="color:#059669;font-size:13px;font-weight:700;">Message noted! Please also reach us by phone/email above for fastest reply.</span>`
                  : html`<span></span>`}
                <button type="submit" class="btn-indigo">
                  <span class="m3-icon" style="font-size:17px;">send</span>
                  Send Inquiry
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    `;
  }

  private renderModals(target: ResolvedPublicTarget, activeEvent: PublicEventEntry | null) {
    const studioName = this.about?.studio || this.studioSiteName;
    const modalSubjectTitle = activeEvent ? activeEvent.title : target.title;
    const modalSubjectDesc = activeEvent?.description || target.description;
    const modalSubjectDate = activeEvent?.eventDate || target.eventDate;
    const modalSubjectLoc = activeEvent?.location || target.location;
    const modalCover = activeEvent?.coverUrl || target.heroUrl;

    return html`
      ${this.eventAboutOpen
        ? html`
            <div
              class="modal-backdrop"
              role="dialog"
              aria-label="About event details"
              @click=${(e: Event) => {
                if (e.target === e.currentTarget) this.eventAboutOpen = false;
              }}
            >
              <div class="modal-card">
                <button
                  type="button"
                  class="modal-close-btn"
                  aria-label="Close"
                  @click=${() => (this.eventAboutOpen = false)}
                >
                  <span class="m3-icon" style="font-size:18px;">close</span>
                </button>

                <div
                  style="height:170px;background:linear-gradient(135deg,#312e81,#1e1b4b);position:relative;overflow:hidden;"
                >
                  ${modalCover
                    ? html`<img src=${modalCover} alt=${modalSubjectTitle} style="width:100%;height:100%;object-fit:cover;opacity:0.85;" />`
                    : nothing}
                  <div
                    style="position:absolute;inset:0;background:linear-gradient(180deg,transparent 20%,rgba(15,23,42,0.88) 100%);"
                  ></div>
                  <div style="position:absolute;left:22px;right:22px;bottom:16px;color:#fff;">
                    <div style="font-size:10px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#a5b4fc;">
                      About Gallery Event
                    </div>
                    <div style="font-size:22px;font-weight:800;margin-top:2px;">
                      ${modalSubjectTitle}
                    </div>
                  </div>
                </div>

                <div style="padding:22px 24px 26px;display:flex;flex-direction:column;gap:14px;">
                  <div class="badge-row" style="margin-top:0;">
                    ${modalSubjectDate
                      ? html`<span class="soft-badge indigo">${modalSubjectDate}</span>`
                      : nothing}
                    ${modalSubjectLoc
                      ? html`<span class="soft-badge purple">${modalSubjectLoc}</span>`
                      : nothing}
                  </div>

                  <p style="margin:0;font-size:14.5px;line-height:1.65;color:#334155;">
                    ${modalSubjectDesc ||
                      `Curated full-resolution photography collection preserved in original quality by ${studioName}.`}
                  </p>

                  <div style="border-top:1px solid #f1f5f9;padding-top:14px;">
                    <div style="font-size:12px;font-weight:700;text-transform:uppercase;color:#64748b;margin-bottom:10px;">
                      Photographed By
                    </div>
                    <div
                      style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;border-radius:16px;background:#f8fafc;border:1px solid #e2e8f0;"
                    >
                      <div style="display:flex;align-items:center;gap:12px;min-width:0;">
                        <div
                          style="width:44px;height:44px;border-radius:12px;overflow:hidden;background:#e0e7ff;display:grid;place-items:center;flex-shrink:0;"
                        >
                          ${this.about?.avatarUrl
                            ? html`<img src=${resolvePhotoThumbSrc(this.photoRef(this.about.avatarUrl))} alt=${studioName} style="width:100%;height:100%;object-fit:cover;" />`
                            : html`<span class="m3-icon" style="color:#4f46e5;">photo_camera</span>`}
                        </div>
                        <div style="min-width:0;">
                          <div style="font-weight:700;font-size:14px;color:#0f172a;">
                            ${studioName}
                          </div>
                          <div style="font-size:12px;color:#64748b;">
                            ${this.about?.name || 'Lead Photographer'}${this.about?.city ? ` · ${this.about.city}` : ''}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        class="btn-light"
                        style="padding:7px 12px;font-size:12.5px;"
                        @click=${() => {
                          this.eventAboutOpen = false;
                          this.profileModalOpen = true;
                        }}
                      >
                        View Profile
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          `
        : nothing}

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
              <div class="modal-card">
                <button
                  type="button"
                  class="modal-close-btn"
                  aria-label="Close"
                  @click=${() => (this.profileModalOpen = false)}
                >
                  <span class="m3-icon" style="font-size:18px;">close</span>
                </button>

                <div class="info-cover" style="height:120px;"></div>
                <div style="padding:0 24px 26px;">
                  <div class="about-avatar" style="width:76px;height:76px;margin-top:-42px;">
                    ${this.about?.avatarUrl
                      ? html`<img src=${resolvePhotoThumbSrc(this.photoRef(this.about.avatarUrl))} alt=${studioName} />`
                      : html`<span class="m3-icon" style="font-size:32px;">photo_camera</span>`}
                  </div>

                  <h3 style="margin:12px 0 2px;font-size:21px;font-weight:800;color:#0f172a;">
                    ${studioName}
                  </h3>
                  <div style="font-size:13.5px;font-weight:600;color:#4f46e5;">
                    ${this.about?.name || 'Photographer'}${this.about?.city ? ` · ${this.about.city}` : ''}
                  </div>

                  ${this.about?.bio
                    ? html`<p style="margin:12px 0 0;font-size:14px;line-height:1.65;color:#475569;">${this.about.bio}</p>`
                    : nothing}

                  <div class="badge-row" style="margin-top:16px;">
                    ${this.about?.phone
                      ? html`
                          <a class="soft-badge indigo" style="text-decoration:none;" href="tel:${this.about.phone}">
                            <span class="m3-icon" style="font-size:15px;">call</span>
                            ${this.about.phone}
                          </a>
                        `
                      : nothing}
                    ${this.about?.email
                      ? html`
                          <a class="soft-badge purple" style="text-decoration:none;" href="mailto:${this.about.email}">
                            <span class="m3-icon" style="font-size:15px;">mail</span>
                            ${this.about.email}
                          </a>
                        `
                      : nothing}
                    ${this.about?.instagram
                      ? html`
                          <span class="soft-badge amber">
                            <span class="m3-icon" style="font-size:15px;">alternate_email</span>
                            ${this.about.instagram}
                          </span>
                        `
                      : nothing}
                  </div>
                </div>
              </div>
            </div>
          `
        : nothing}
    `;
  }

  private renderFooter(target: ResolvedPublicTarget) {
    const studioName = this.about?.studio || this.studioSiteName;
    return html`
      <footer class="public-footer">
        <div class="footer-inner">
          <div>© ${new Date().getFullYear()} ${studioName} · ${target.title}</div>
          <div class="footer-links">
            <button type="button" class="footer-link-btn" @click=${() => this.switchTab('gallery')}>
              Gallery
            </button>
            <button type="button" class="footer-link-btn" @click=${() => this.switchTab('about')}>
              About Us
            </button>
            <button type="button" class="footer-link-btn" @click=${() => this.switchTab('contact')}>
              Contact
            </button>
          </div>
        </div>
      </footer>
    `;
  }

  render() {
    const target = this.resolveTarget();

    if (!target || target.inactive) {
      return html`
        <div class="page-root">
          <div class="container main-content" style="justify-content:center;align-items:center;">
            <div class="empty-box" style="max-width:460px;width:100%;">
              <span class="m3-icon" style="font-size:48px;color:#6366f1;">link_off</span>
              <h1 style="margin:6px 0 0;font-size:22px;font-weight:800;color:#0f172a;">
                ${target?.inactive ? 'Gallery Inactive or Removed' : 'Gallery Not Found'}
              </h1>
              <p style="margin:0;font-size:14px;line-height:1.6;color:#64748b;">
                ${target?.inactive
                  ? 'This private link is no longer accessible or has been deactivated by the studio. Please reach out to your photographer for assistance.'
                  : 'We could not find this shared album or gallery link. Please verify the URL with your photographer.'}
              </p>
            </div>
          </div>
        </div>
      `;
    }

    const totalPhotos = target.events.reduce(
      (sum, ev) => sum + Math.max(ev.realPhotoCount, ev.photos.length),
      0
    );
    const activeEvent = this.getActiveEvent(target);
    const q = this.searchQuery.trim().toLowerCase();

    return html`
      <div class="page-root">
        ${this.renderHeader(target)}

        ${this.activeTab === 'gallery'
          ? html`
              ${this.renderHeroPoster(target, totalPhotos)}
              <main class="container main-content">
                ${activeEvent
                  ? this.renderSelectedEventPhotos(target, activeEvent, q)
                  : this.renderEventsGrid(target, q)}
              </main>
            `
          : this.activeTab === 'about'
            ? this.renderAboutTab(target)
            : this.renderContactTab(target)}

        ${this.renderFooter(target)}
        ${this.renderModals(target, activeEvent)}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'vault-public-album-view': VaultPublicAlbumView;
  }
}
