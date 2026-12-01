import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('zeno-logo')
export class ZenoLogo extends LitElement {
  @property({ type: String }) variant: 'topbar' | 'drawer' | 'banner' = 'topbar';

  static styles = css`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      user-select: none;
    }

    :host([variant='banner']) {
      width: 100%;
    }

    img {
      display: block;
      width: auto;
      max-width: 100%;
      object-fit: contain;
      filter: drop-shadow(0 1px 1px rgba(24, 22, 34, 0.28));
    }

    img.topbar {
      height: 50px;
      max-width: 230px;
    }

    img.drawer {
      height: 62px;
      max-width: 224px;
    }

    img.banner {
      height: 92px;
      max-width: 100%;
    }
  `;

  render() {
    return html`
      <img
        class=${this.variant}
        src="/icons/zeno-logo.png"
        alt="ZenoGallery Photography — Capturing Moments"
      />
    `;
  }
}
