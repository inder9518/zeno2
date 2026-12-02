import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { resolvePhotoThumbSrc } from '../api/api.ts';
import { DEFAULT_ABOUT, PhotographerAbout, UploadedPhoto } from '../types/media.ts';

@customElement('vault-about-showcase')
export class VaultAboutShowcase extends LitElement {
  @property({ type: Object }) about: PhotographerAbout = DEFAULT_ABOUT;

  static styles = css`
    :host {
      display: block;
      width: 100%;
    }

    * {
      box-sizing: border-box;
    }

    .showcase-card {
      position: relative;
      width: 100%;
      border-radius: 28px;
      padding: 24px 20px 28px;
      background: linear-gradient(125deg, #ffffff 0%, #f5f8ff 48%, #ebf1fc 100%);
      border: 1px solid rgba(255, 255, 255, 0.95);
      box-shadow:
        0 20px 50px rgba(30, 58, 138, 0.08),
        0 4px 16px rgba(15, 23, 42, 0.04),
        inset 0 1px 0 rgba(255, 255, 255, 0.9);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 28px;
      font-family: 'Inter', 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
    }

    @media (min-width: 720px) {
      .showcase-card {
        flex-direction: row;
        align-items: center;
        gap: 40px;
        padding: 36px 42px;
      }
    }

    .portrait-wrap {
      position: relative;
      flex-shrink: 0;
      width: min(228px, 100%);
    }

    .portrait-frame {
      width: 100%;
      aspect-ratio: 3 / 4;
      border-radius: 22px;
      overflow: hidden;
      border: 5px solid #ffffff;
      background: linear-gradient(145deg, #e0e7ff 0%, #f1f5f9 100%);
      box-shadow: 0 18px 38px rgba(15, 23, 42, 0.14);
      display: grid;
      place-items: center;
      color: #6366f1;
    }

    .portrait-frame img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center top;
      display: block;
    }

    .portrait-badge {
      position: absolute;
      right: -8px;
      bottom: -8px;
      background: #0f172a;
      color: #ffffff;
      border: 2px solid #ffffff;
      border-radius: 999px;
      padding: 6px 14px;
      font-size: 12px;
      font-weight: 700;
      line-height: 1.2;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      box-shadow: 0 8px 20px rgba(15, 23, 42, 0.28);
      max-width: calc(100% + 12px);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .badge-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #3b82f6;
      box-shadow: 0 0 8px #60a5fa;
      flex-shrink: 0;
    }

    .info-col {
      flex: 1;
      min-width: 0;
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 12px;
    }

    @media (min-width: 720px) {
      .info-col {
        align-items: flex-start;
        text-align: left;
      }
    }

    .category-pill {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 5px 14px;
      border-radius: 999px;
      background: #eff6ff;
      border: 1px solid #dbeafe;
      color: #3b82f6;
      font-size: 12.5px;
      font-weight: 600;
      line-height: 1.2;
    }

    .display-name {
      margin: 2px 0 0;
      font-size: clamp(28px, 3.8vw, 44px);
      font-weight: 900;
      letter-spacing: -0.03em;
      line-height: 1.08;
      color: #090d16;
      word-break: break-word;
    }

    .bio-text {
      margin: 0;
      font-size: 16px;
      line-height: 1.6;
      color: #475569;
      max-width: 580px;
    }

    .chips-row {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 10px;
      margin-top: 6px;
    }

    @media (min-width: 720px) {
      .chips-row {
        justify-content: flex-start;
      }
    }

    .info-chip {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 8px 15px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.92);
      border: 1px solid #e2e8f0;
      color: #1e293b;
      font-size: 13px;
      font-weight: 600;
      text-decoration: none;
      box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
      transition: transform 150ms ease, box-shadow 150ms ease, border-color 150ms ease;
    }

    a.info-chip:hover {
      transform: translateY(-1px);
      border-color: #cbd5e1;
      box-shadow: 0 6px 14px rgba(15, 23, 42, 0.08);
    }

    .chip-icon {
      width: 15px;
      height: 15px;
      flex-shrink: 0;
    }
  `;

  private photoRef(url: string): UploadedPhoto {
    return {
      id: 'avatar',
      fileName: 'avatar',
      mimeType: 'image/jpeg',
      size: 0,
      createdAt: 0,
      url,
    };
  }

  private resolveExternalLink(about: PhotographerAbout): { label: string; href: string } | null {
    const rawIg = (about.instagram || '').trim();
    const rawWeb = (about.website || '').trim();
    if (!rawIg && !rawWeb) return null;

    const label = (rawIg || rawWeb).replace(/^https?:\/\//i, '').replace(/\/$/, '');
    let href = rawWeb || rawIg;
    if (rawWeb) {
      href = /^https?:\/\//i.test(rawWeb) ? rawWeb : `https://${rawWeb}`;
    } else if (/^https?:\/\//i.test(rawIg)) {
      href = rawIg;
    } else if (rawIg.includes('.') && !rawIg.startsWith('@')) {
      href = `https://${rawIg}`;
    } else {
      href = `https://instagram.com/${rawIg.replace(/^@/, '')}`;
    }
    return { label, href };
  }

  render() {
    const data = this.about ?? DEFAULT_ABOUT;
    const avatarSrc = data.avatarUrl ? resolvePhotoThumbSrc(this.photoRef(data.avatarUrl)) : '';
    const categoryText =
      (data.tagline || '').trim() ||
      (data.studio || '').trim() ||
      'Event & Fine Art Photography';
    const displayName = (data.name || '').trim() || (data.studio || '').trim() || 'Studio Photographer';
    const badgeName = (data.badgeLabel || '').trim() || displayName;
    const bioText =
      (data.bio || '').trim() || 'Capturing unforgettable events and timeless memories.';
    const extLink = this.resolveExternalLink(data);

    return html`
      <section class="showcase-card" aria-label="Photographer About Card">
        <div class="portrait-wrap">
          <div class="portrait-frame">
            ${avatarSrc
              ? html`<img src=${avatarSrc} alt=${displayName} />`
              : html`
                  <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                    <circle cx="12" cy="13" r="4"></circle>
                  </svg>
                `}
          </div>
          <div class="portrait-badge" title=${badgeName}>
            <span class="badge-dot"></span>
            <span style="overflow:hidden;text-overflow:ellipsis;">${badgeName}</span>
          </div>
        </div>

        <div class="info-col">
          <div class="category-pill">
            <svg class="chip-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>
            </svg>
            <span>${categoryText}</span>
          </div>

          <h2 class="display-name">${displayName}</h2>
          <p class="bio-text">${bioText}</p>

          <div class="chips-row">
            ${data.city?.trim()
              ? html`
                  <span class="info-chip">
                    <svg class="chip-icon" style="color:#2563eb;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    <span>${data.city.trim()}</span>
                  </span>
                `
              : nothing}

            ${data.email?.trim()
              ? html`
                  <a class="info-chip" href="mailto:${data.email.trim()}">
                    <svg class="chip-icon" style="color:#2563eb;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                    </svg>
                    <span>${data.email.trim()}</span>
                  </a>
                `
              : nothing}

            ${extLink
              ? html`
                  <a
                    class="info-chip"
                    href=${extLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg class="chip-icon" style="color:#db2777;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                    </svg>
                    <span>${extLink.label}</span>
                    <svg class="chip-icon" style="width:13px;height:13px;color:#64748b;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                      <polyline points="15 3 21 3 21 9"></polyline>
                      <line x1="10" x2="21" y1="14" y2="3"></line>
                    </svg>
                  </a>
                `
              : nothing}

            ${data.phone?.trim()
              ? html`
                  <a class="info-chip" href="tel:${data.phone.trim()}">
                    <svg class="chip-icon" style="color:#059669;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                    <span>${data.phone.trim()}</span>
                  </a>
                `
              : nothing}
          </div>
        </div>
      </section>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'vault-about-showcase': VaultAboutShowcase;
  }
}
