import { css } from 'lit';

export const sharedStyles = css`
  :host {
    box-sizing: border-box;
    font-family: var(--md-ref-typeface-plain);
    color: var(--md-sys-color-on-surface);
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  .m3-icon {
    font-family: 'Material Symbols Rounded';
    font-weight: normal;
    font-style: normal;
    font-size: 24px;
    line-height: 1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    user-select: none;
    font-variation-settings: 'FILL' 0, 'wght' 450, 'GRAD' 0, 'opsz' 24;
  }

  .m3-icon.filled {
    font-variation-settings: 'FILL' 1, 'wght' 500, 'GRAD' 0, 'opsz' 24;
  }

  /* M3 Typography utilities */
  .title-large {
    font-family: var(--md-sys-typescale-title-large-font);
    font-size: var(--md-sys-typescale-title-large-size);
    line-height: var(--md-sys-typescale-title-large-line-height);
    font-weight: var(--md-sys-typescale-title-large-weight);
  }

  .title-medium {
    font-family: var(--md-sys-typescale-title-medium-font);
    font-size: var(--md-sys-typescale-title-medium-size);
    line-height: var(--md-sys-typescale-title-medium-line-height);
    font-weight: var(--md-sys-typescale-title-medium-weight);
  }

  .title-small {
    font-family: var(--md-sys-typescale-title-small-font);
    font-size: var(--md-sys-typescale-title-small-size);
    line-height: var(--md-sys-typescale-title-small-line-height);
    font-weight: var(--md-sys-typescale-title-small-weight);
  }

  .body-large {
    font-family: var(--md-sys-typescale-body-large-font);
    font-size: var(--md-sys-typescale-body-large-size);
    line-height: var(--md-sys-typescale-body-large-line-height);
    font-weight: var(--md-sys-typescale-body-large-weight);
  }

  .body-medium {
    font-family: var(--md-sys-typescale-body-medium-font);
    font-size: var(--md-sys-typescale-body-medium-size);
    line-height: var(--md-sys-typescale-body-medium-line-height);
    font-weight: var(--md-sys-typescale-body-medium-weight);
  }

  .body-small {
    font-family: var(--md-sys-typescale-body-small-font);
    font-size: var(--md-sys-typescale-body-small-size);
    line-height: var(--md-sys-typescale-body-small-line-height);
    font-weight: var(--md-sys-typescale-body-small-weight);
  }

  .label-large {
    font-family: var(--md-sys-typescale-label-large-font);
    font-size: var(--md-sys-typescale-label-large-size);
    line-height: var(--md-sys-typescale-label-large-line-height);
    font-weight: var(--md-sys-typescale-label-large-weight);
  }

  .label-medium {
    font-family: var(--md-sys-typescale-label-medium-font);
    font-size: var(--md-sys-typescale-label-medium-size);
    line-height: var(--md-sys-typescale-label-medium-line-height);
    font-weight: var(--md-sys-typescale-label-medium-weight);
  }

  /* Tappable press-scale — MotionScheme.standard() smooth, no bounce */
  .tappable {
    position: relative;
    transition:
      transform var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
      background-color var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
      border-radius var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard);
    cursor: pointer;
  }

  .tappable:active {
    transform: scale(0.975);
  }

  /* Neumorphic Stacked List */
  .expressive-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 0;
    margin: 0;
  }

  .expressive-list-item-wrap {
    position: relative;
    background: var(--neu-bg);
    border: var(--neu-border);
    border-radius: var(--md-sys-shape-corner-card);
    overflow: hidden;
    box-shadow: var(--neu-shadow-sm);
    transition:
      transform var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
      box-shadow var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard);
  }

  .expressive-list-item-wrap:active {
    transform: scale(0.985);
    box-shadow: var(--neu-shadow-inset);
  }

  .expressive-list-item-wrap md-list-item {
    --md-list-item-one-line-container-height: 72px;
    --md-list-item-two-line-container-height: 72px;
    --md-list-item-label-text-color: var(--md-sys-color-on-surface);
    --md-list-item-label-text-font: var(--md-sys-typescale-body-large-font);
    --md-list-item-label-text-size: var(--md-sys-typescale-body-large-size);
    --md-list-item-label-text-line-height: var(--md-sys-typescale-body-large-line-height);
    --md-list-item-label-text-weight: var(--md-sys-typescale-body-large-weight);
    --md-list-item-supporting-text-color: var(--md-sys-color-on-surface-variant);
    --md-list-item-supporting-text-font: var(--md-sys-typescale-body-medium-font);
    --md-list-item-supporting-text-size: var(--md-sys-typescale-body-medium-size);
    --md-list-item-supporting-text-line-height: var(--md-sys-typescale-body-medium-line-height);
    --md-list-item-trailing-icon-color: var(--md-sys-color-on-surface-variant);
    --md-list-item-leading-space: 16px;
    --md-list-item-trailing-space: 16px;
    --md-list-item-top-space: 12px;
    --md-list-item-bottom-space: 12px;
    background: transparent;
    width: 100%;
  }

  .leading-circle {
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
    overflow: hidden;
  }

  .leading-circle img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .leading-circle.secondary {
    color: var(--md-sys-color-secondary);
  }

  .leading-circle.tertiary {
    color: var(--md-sys-color-tertiary);
  }

  /* Neumorphic Soft Card */
  .expressive-card {
    background: var(--neu-bg);
    border: var(--neu-border);
    border-radius: var(--md-sys-shape-corner-card);
    padding: 16px;
    box-shadow: var(--neu-shadow-raised);
    color: var(--md-sys-color-on-surface);
  }

  .expressive-card.outlined {
    background: var(--neu-bg-flat);
    border: var(--neu-border);
    box-shadow: var(--neu-shadow-inset);
  }

  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 26px 20px;
    gap: 10px;
    background: var(--neu-bg-flat);
    border: var(--neu-border);
    border-radius: var(--md-sys-shape-corner-card);
    box-shadow: var(--neu-shadow-inset);
  }

  .empty-state .empty-icon {
    width: 54px;
    height: 54px;
    border-radius: var(--md-sys-shape-corner-full);
    background: var(--neu-bg);
    border: var(--neu-border);
    box-shadow: var(--neu-shadow-sm);
    color: var(--md-sys-color-primary);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .section-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 4px 0;
  }

  .chip-row {
    display: flex;
    align-items: center;
    gap: 8px;
    overflow-x: auto;
    padding: 2px 0;
    scrollbar-width: none;
  }

  .chip-row::-webkit-scrollbar {
    display: none;
  }

  /* Recessed Inset Neumorphic Search Well */
  .m3-search-bar {
    position: relative;
    height: 54px;
    border-radius: var(--md-sys-shape-corner-full);
    background-color: var(--neu-bg-flat);
    border: 1px solid rgba(255, 255, 255, 0.5);
    box-shadow: var(--neu-shadow-inset);
    display: flex;
    align-items: center;
    padding: 0 8px 0 18px;
    gap: 8px;
    color: var(--md-sys-color-on-surface);
    transition:
      box-shadow var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard),
      border-color var(--md-sys-motion-duration-short) var(--md-sys-motion-easing-standard);
  }

  .m3-search-bar:focus-within {
    border-color: rgba(94, 67, 214, 0.35);
    box-shadow:
      inset -5px -5px 11px rgba(255, 255, 255, 0.94),
      inset 5px 5px 12px rgba(164, 156, 196, 0.54);
  }

  .m3-search-bar input {
    flex: 1;
    min-width: 0;
    height: 100%;
    border: none;
    outline: none;
    background: transparent;
    color: var(--md-sys-color-on-surface);
    font-family: var(--md-sys-typescale-body-large-font);
    font-size: var(--md-sys-typescale-body-large-size);
    line-height: var(--md-sys-typescale-body-large-line-height);
  }

  .m3-search-bar input::placeholder {
    color: var(--md-sys-color-on-surface-variant);
  }

  .m3-search-bar .search-leading {
    color: var(--md-sys-color-on-surface-variant);
    flex-shrink: 0;
  }

  .m3-search-bar md-icon-button {
    --md-icon-button-icon-color: var(--md-sys-color-on-surface-variant);
    flex-shrink: 0;
  }

  .m3-search-bar md-icon-button.listening {
    --md-icon-button-icon-color: var(--md-sys-color-primary);
    background-color: var(--md-sys-color-primary-container);
    border-radius: var(--md-sys-shape-corner-full);
  }

  /* Medium size pill buttons (56dp tall) */
  md-filled-button.medium-btn {
    --md-filled-button-container-height: 56px;
    --md-filled-button-container-shape: 28px;
    --md-filled-button-leading-space: 24px;
    --md-filled-button-trailing-space: 24px;
    --md-filled-button-label-text-size: 16px;
    --md-filled-button-icon-size: 24px;
  }

  md-filled-tonal-button.medium-btn {
    --md-filled-tonal-button-container-height: 56px;
    --md-filled-tonal-button-container-shape: 28px;
    --md-filled-tonal-button-leading-space: 24px;
    --md-filled-tonal-button-trailing-space: 24px;
    --md-filled-tonal-button-label-text-size: 16px;
    --md-filled-tonal-button-icon-size: 24px;
  }
`;
