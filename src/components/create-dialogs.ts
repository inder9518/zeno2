import { LitElement, css, html, nothing } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import '@material/web/dialog/dialog.js';
import '@material/web/button/filled-button.js';
import '@material/web/button/filled-tonal-button.js';
import '@material/web/button/outlined-button.js';
import '@material/web/button/text-button.js';
import '@material/web/textfield/outlined-text-field.js';
import '@material/web/chips/filter-chip.js';
import '@material/web/iconbutton/icon-button.js';
import '@material/web/ripple/ripple.js';
import type { MdDialog } from '@material/web/dialog/dialog.js';
import { Album, FabActionKind, MediaItem, MultiAlbum, MultiAlbumEvent } from '../types/media.ts';
import { createId, formatBytes, KIND_META, shareItems } from '../utils/format.ts';
import { sharedStyles } from '../styles/shared.ts';

export type DialogMode =
  | { type: 'closed' }
  | { type: 'create-item'; action: FabActionKind; presetAlbumId?: string }
  | { type: 'edit-item'; item: MediaItem }
  | { type: 'create-album' }
  | { type: 'edit-album'; album: Album }
  | { type: 'create-multi-album' }
  | { type: 'edit-multi-album'; multiAlbum: MultiAlbum }
  | { type: 'create-multi-event'; multiAlbumId: string }
  | { type: 'edit-multi-event'; multiAlbumId: string; event: MultiAlbumEvent }
  | { type: 'share'; title: string; items: MediaItem[] }
  | { type: 'install-guide' }
  | { type: 'confirm-delete'; title: string; message: string; onConfirm: () => void };

@customElement('vault-dialogs')
export class VaultDialogs extends LitElement {
  @property({ type: Object }) mode: DialogMode = { type: 'closed' };
  @property({ type: Array }) albums: Album[] = [];
  @property({ type: Array }) items: MediaItem[] = [];

  @query('md-dialog') private dialogEl?: MdDialog;
  @query('#poster-input') private posterInputEl?: HTMLInputElement;
  @query('#camera-video') private cameraVideoEl?: HTMLVideoElement;

  @state() private nameVal = '';
  @state() private dateVal = '';
  @state() private locationVal = '';
  @state() private descVal = '';
  @state() private selectedAlbumIds: string[] = [];
  @state() private selectedMultiAlbumIds: string[] = [];
  @state() private selectedShareItemIds: string[] = [];
  @state() private errorText = '';

  @state() private posterBlob?: Blob;
  @state() private posterName = '';
  @state() private posterMime = '';
  @state() private previewUrl = '';
  @state() private clearExistingPoster = false;

  @state() private cameraActive = false;
  private mediaStream?: MediaStream;

  static styles = [
    sharedStyles,
    css`
      md-dialog {
        --md-dialog-container-color: var(--md-sys-color-surface-container-high);
        --md-dialog-container-shape: 28px;
        max-width: 380px;
        width: calc(100% - 32px);
      }

      .dialog-form {
        display: flex;
        flex-direction: column;
        gap: 14px;
        padding-top: 4px;
      }

      md-outlined-text-field {
        width: 100%;
      }

      .capture-box {
        border-radius: var(--md-sys-shape-corner-card);
        background: var(--neu-bg-flat);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-inset);
        padding: 14px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        text-align: center;
      }

      .capture-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        justify-content: center;
      }

      .preview-img {
        width: 100%;
        max-height: 170px;
        object-fit: cover;
        border-radius: var(--md-sys-shape-corner-large);
      }

      video.camera-feed {
        width: 100%;
        max-height: 190px;
        border-radius: var(--md-sys-shape-corner-large);
        background: var(--md-sys-color-inverse-surface);
        object-fit: cover;
      }

      .section-label {
        color: var(--md-sys-color-on-surface-variant);
        margin-bottom: 6px;
      }

      .chips-wrap {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }

      .inline-album-row {
        display: flex;
        gap: 8px;
        align-items: center;
      }

      .inline-album-row md-outlined-text-field {
        flex: 1;
        min-width: 0;
      }

      .inline-album-row md-filled-tonal-button {
        flex-shrink: 0;
      }

      .error-banner {
        padding: 10px 12px;
        border-radius: var(--md-sys-shape-corner-medium);
        background-color: var(--md-sys-color-error-container);
        color: var(--md-sys-color-on-error-container);
      }

      .share-pick-list {
        display: flex;
        flex-direction: column;
        gap: 6px;
        max-height: 220px;
        overflow-y: auto;
      }

      .share-pick-row {
        position: relative;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 12px;
        border-radius: var(--md-sys-shape-corner-large);
        background: var(--neu-bg);
        border: var(--neu-border);
        box-shadow: var(--neu-shadow-sm);
        cursor: pointer;
        width: 100%;
        text-align: left;
      }

      .share-pick-row.selected {
        background: var(--neu-bg-flat);
        box-shadow: var(--neu-shadow-inset);
        color: var(--md-sys-color-primary);
      }

      .danger-btn {
        --md-filled-button-container-color: var(--md-sys-color-error);
        --md-filled-button-label-text-color: var(--md-sys-color-on-error);
      }
    `,
  ];

  updated(changed: Map<string, unknown>) {
    if (changed.has('mode')) {
      this.cleanupMedia();
      this.errorText = '';
      if (this.mode.type !== 'closed') {
        this.initFormForMode();
        requestAnimationFrame(() => {
          this.dialogEl?.show();
        });
      } else {
        this.dialogEl?.close();
      }
    }
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.cleanupMedia();
  }

  private cleanupMedia() {
    if (this.previewUrl) {
      URL.revokeObjectURL(this.previewUrl);
      this.previewUrl = '';
    }
    this.stopCamera();
  }

  private setExistingPreview(blob?: Blob, fileName?: string, mimeType?: string) {
    if (blob) {
      this.posterBlob = blob;
      this.posterName = fileName ?? 'poster.jpg';
      this.posterMime = mimeType ?? blob.type ?? 'image/jpeg';
      this.previewUrl = URL.createObjectURL(blob);
    }
  }

  private initFormForMode() {
    this.posterBlob = undefined;
    this.posterName = '';
    this.posterMime = '';
    this.clearExistingPoster = false;

    const m = this.mode;

    if (m.type === 'create-item') {
      this.nameVal = '';
      this.dateVal = '';
      this.locationVal = '';
      this.descVal = '';
      this.selectedAlbumIds = m.presetAlbumId ? [m.presetAlbumId] : [];
      this.selectedMultiAlbumIds = [];
    } else if (m.type === 'edit-item') {
      this.nameVal = m.item.title;
      this.dateVal = m.item.eventDate ?? '';
      this.locationVal = m.item.location ?? '';
      this.descVal = m.item.description;
      this.selectedAlbumIds = [...m.item.albumIds];
      this.setExistingPreview(m.item.blob, m.item.fileName, m.item.mimeType);
    } else if (m.type === 'create-album') {
      this.nameVal = '';
      this.dateVal = '';
      this.locationVal = '';
      this.descVal = '';
    } else if (m.type === 'edit-album') {
      this.nameVal = m.album.name;
      this.dateVal = m.album.eventDate ?? '';
      this.locationVal = m.album.location ?? '';
      this.descVal = m.album.description;
      this.setExistingPreview(m.album.posterBlob, m.album.posterName, m.album.posterMimeType);
    } else if (m.type === 'create-multi-album') {
      this.nameVal = '';
      this.dateVal = '';
      this.locationVal = '';
      this.descVal = '';
      this.selectedMultiAlbumIds = [];
    } else if (m.type === 'edit-multi-album') {
      this.nameVal = m.multiAlbum.name;
      this.dateVal = m.multiAlbum.eventDate ?? '';
      this.locationVal = m.multiAlbum.location ?? '';
      this.descVal = m.multiAlbum.description;
      this.selectedMultiAlbumIds = [...m.multiAlbum.albumIds];
      this.setExistingPreview(
        m.multiAlbum.posterBlob,
        m.multiAlbum.posterName,
        m.multiAlbum.posterMimeType
      );
    } else if (m.type === 'create-multi-event') {
      this.nameVal = '';
      this.dateVal = '';
      this.locationVal = '';
      this.descVal = '';
    } else if (m.type === 'edit-multi-event') {
      this.nameVal = m.event.name;
      this.dateVal = m.event.eventDate ?? '';
      this.locationVal = m.event.location ?? '';
      this.descVal = m.event.description;
      this.setExistingPreview(
        m.event.posterBlob,
        m.event.posterName,
        m.event.posterMimeType
      );
    } else if (m.type === 'share') {
      this.selectedShareItemIds = m.items.map((i) => i.id);
    }
  }

  private closeDialog() {
    this.cleanupMedia();
    this.dispatchEvent(new CustomEvent('close-dialog', { bubbles: true, composed: true }));
  }

  private setPickedFile(file: File) {
    if (this.previewUrl) URL.revokeObjectURL(this.previewUrl);
    this.posterBlob = file;
    this.posterName = file.name;
    this.posterMime = file.type || 'image/jpeg';
    this.previewUrl = URL.createObjectURL(file);
    this.clearExistingPoster = false;
    if (!this.nameVal.trim()) {
      this.nameVal = file.name.replace(/\.[^/.]+$/, '');
    }
    this.errorText = '';
  }

  private removePoster() {
    if (this.previewUrl) {
      URL.revokeObjectURL(this.previewUrl);
      this.previewUrl = '';
    }
    this.posterBlob = undefined;
    this.posterName = '';
    this.posterMime = '';
    this.clearExistingPoster = true;
  }

  private onFileSelected(e: Event) {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    if (file) this.setPickedFile(file);
    input.value = '';
  }

  private async startCamera() {
    if (!navigator.mediaDevices?.getUserMedia) {
      this.errorText = 'Camera is unavailable here. Please choose a poster image.';
      return;
    }
    try {
      this.mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      });
      this.cameraActive = true;
      await this.updateComplete;
      if (this.cameraVideoEl) {
        this.cameraVideoEl.srcObject = this.mediaStream;
        await this.cameraVideoEl.play();
      }
      this.errorText = '';
    } catch {
      this.errorText = 'Could not access camera. Choose a poster image from your device.';
    }
  }

  private stopCamera() {
    if (this.mediaStream) {
      this.mediaStream.getTracks().forEach((t) => t.stop());
      this.mediaStream = undefined;
    }
    this.cameraActive = false;
  }

  private captureFrame() {
    const video = this.cameraVideoEl;
    if (!video || !video.videoWidth) return;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(video, 0, 0);
    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const file = new File([blob], `poster_${Date.now()}.jpg`, { type: 'image/jpeg' });
        this.setPickedFile(file);
        this.stopCamera();
      },
      'image/jpeg',
      0.92
    );
  }

  private toggleMultiAlbumSelection(id: string) {
    this.selectedMultiAlbumIds = this.selectedMultiAlbumIds.includes(id)
      ? this.selectedMultiAlbumIds.filter((a) => a !== id)
      : [...this.selectedMultiAlbumIds, id];
  }

  private handleSubmit(e: Event) {
    e.preventDefault();
    const m = this.mode;
    const now = Date.now();
    const name = this.nameVal.trim();

    if (!name) {
      this.errorText = 'Name is required.';
      return;
    }

    // Create from FAB or sub-screen
    if (m.type === 'create-item') {
      if (m.action === 'album') {
        const album: Album = {
          id: createId('alb'),
          name,
          description: this.descVal.trim(),
          posterBlob: this.posterBlob,
          posterName: this.posterName || undefined,
          posterMimeType: this.posterMime || undefined,
          eventDate: this.dateVal || undefined,
          location: this.locationVal.trim() || undefined,
          favorite: false,
          createdAt: now,
          updatedAt: now,
        };
        this.dispatchEvent(
          new CustomEvent('save-album', { detail: { album }, bubbles: true, composed: true })
        );
        this.closeDialog();
        return;
      }

      if (m.action === 'multi-album') {
        const multiAlbum: MultiAlbum = {
          id: createId('multi'),
          name,
          description: this.descVal.trim(),
          posterBlob: this.posterBlob,
          posterName: this.posterName || undefined,
          posterMimeType: this.posterMime || undefined,
          eventDate: this.dateVal || undefined,
          location: this.locationVal.trim() || undefined,
          albumIds: this.selectedMultiAlbumIds,
          favorite: false,
          createdAt: now,
          updatedAt: now,
        };
        this.dispatchEvent(
          new CustomEvent('save-multi-album', {
            detail: { multiAlbum },
            bubbles: true,
            composed: true,
          })
        );
        this.closeDialog();
        return;
      }

      // Gallery item
      const item: MediaItem = {
        id: createId('item'),
        kind: 'gallery',
        title: name,
        description: this.descVal.trim(),
        mimeType: this.posterMime || 'image/jpeg',
        fileName: this.posterName || undefined,
        fileSize: this.posterBlob?.size,
        blob: this.posterBlob,
        eventDate: this.dateVal || undefined,
        location: this.locationVal.trim() || undefined,
        tags: [],
        albumIds: this.selectedAlbumIds,
        favorite: false,
        createdAt: now,
        updatedAt: now,
      };
      this.dispatchEvent(
        new CustomEvent('save-item', { detail: { item }, bubbles: true, composed: true })
      );
      this.closeDialog();
      return;
    }

    if (m.type === 'edit-item') {
      const nextBlob = this.clearExistingPoster ? undefined : this.posterBlob ?? m.item.blob;
      const updated: MediaItem = {
        ...m.item,
        title: name,
        description: this.descVal.trim(),
        eventDate: this.dateVal || undefined,
        location: this.locationVal.trim() || undefined,
        blob: nextBlob,
        fileName: this.clearExistingPoster ? undefined : this.posterName || m.item.fileName,
        fileSize: nextBlob?.size,
        mimeType: this.clearExistingPoster ? 'text/plain' : this.posterMime || m.item.mimeType,
        albumIds: this.selectedAlbumIds,
        updatedAt: now,
      };
      this.dispatchEvent(
        new CustomEvent('save-item', { detail: { item: updated }, bubbles: true, composed: true })
      );
      this.closeDialog();
      return;
    }

    if (m.type === 'create-album' || m.type === 'edit-album') {
      const nextPoster =
        m.type === 'edit-album' && !this.clearExistingPoster
          ? this.posterBlob ?? m.album.posterBlob
          : this.posterBlob;
      const album: Album =
        m.type === 'edit-album'
          ? {
              ...m.album,
              name,
              description: this.descVal.trim(),
              eventDate: this.dateVal || undefined,
              location: this.locationVal.trim() || undefined,
              posterBlob: nextPoster,
              posterName: this.clearExistingPoster
                ? undefined
                : this.posterName || m.album.posterName,
              posterMimeType: this.clearExistingPoster
                ? undefined
                : this.posterMime || m.album.posterMimeType,
              updatedAt: now,
            }
          : {
              id: createId('alb'),
              name,
              description: this.descVal.trim(),
              eventDate: this.dateVal || undefined,
              location: this.locationVal.trim() || undefined,
              posterBlob: this.posterBlob,
              posterName: this.posterName || undefined,
              posterMimeType: this.posterMime || undefined,
              favorite: false,
              createdAt: now,
              updatedAt: now,
            };
      this.dispatchEvent(
        new CustomEvent('save-album', { detail: { album }, bubbles: true, composed: true })
      );
      this.closeDialog();
      return;
    }

    if (m.type === 'create-multi-album' || m.type === 'edit-multi-album') {
      const nextPoster =
        m.type === 'edit-multi-album' && !this.clearExistingPoster
          ? this.posterBlob ?? m.multiAlbum.posterBlob
          : this.posterBlob;
      const multiAlbum: MultiAlbum =
        m.type === 'edit-multi-album'
          ? {
              ...m.multiAlbum,
              name,
              description: this.descVal.trim(),
              eventDate: this.dateVal || undefined,
              location: this.locationVal.trim() || undefined,
              posterBlob: nextPoster,
              posterName: this.clearExistingPoster
                ? undefined
                : this.posterName || m.multiAlbum.posterName,
              posterMimeType: this.clearExistingPoster
                ? undefined
                : this.posterMime || m.multiAlbum.posterMimeType,
              albumIds: this.selectedMultiAlbumIds,
              updatedAt: now,
            }
          : {
              id: createId('multi'),
              name,
              description: this.descVal.trim(),
              eventDate: this.dateVal || undefined,
              location: this.locationVal.trim() || undefined,
              posterBlob: this.posterBlob,
              posterName: this.posterName || undefined,
              posterMimeType: this.posterMime || undefined,
              albumIds: this.selectedMultiAlbumIds,
              favorite: false,
              createdAt: now,
              updatedAt: now,
            };
      this.dispatchEvent(
        new CustomEvent('save-multi-album', {
          detail: { multiAlbum },
          bubbles: true,
          composed: true,
        })
      );
      this.closeDialog();
      return;
    }

    if (m.type === 'create-multi-event' || m.type === 'edit-multi-event') {
      const nextPoster =
        m.type === 'edit-multi-event' && !this.clearExistingPoster
          ? this.posterBlob ?? m.event.posterBlob
          : this.posterBlob;
      const event: MultiAlbumEvent =
        m.type === 'edit-multi-event'
          ? {
              ...m.event,
              name,
              description: this.descVal.trim(),
              eventDate: this.dateVal || undefined,
              location: this.locationVal.trim() || undefined,
              posterBlob: nextPoster,
              posterName: this.clearExistingPoster
                ? undefined
                : this.posterName || m.event.posterName,
              posterMimeType: this.clearExistingPoster
                ? undefined
                : this.posterMime || m.event.posterMimeType,
              updatedAt: now,
            }
          : {
              id: createId('mev'),
              name,
              description: this.descVal.trim(),
              eventDate: this.dateVal || undefined,
              location: this.locationVal.trim() || undefined,
              posterBlob: this.posterBlob,
              posterName: this.posterName || undefined,
              posterMimeType: this.posterMime || undefined,
              favorite: false,
              createdAt: now,
              updatedAt: now,
            };
      this.dispatchEvent(
        new CustomEvent('save-multi-event', {
          detail: { multiAlbumId: m.multiAlbumId, event },
          bubbles: true,
          composed: true,
        })
      );
      this.closeDialog();
      return;
    }
  }

  private async handleShareConfirm() {
    if (this.mode.type !== 'share') return;
    const chosen = this.items.filter((i) => this.selectedShareItemIds.includes(i.id));
    if (chosen.length === 0) {
      this.errorText = 'Select at least one item to share.';
      return;
    }
    const summary = chosen
      .map(
        (i) =>
          `• ${i.title}${i.eventDate ? ` (${i.eventDate})` : ''}${
            i.location ? ` · ${i.location}` : ''
          }${i.description ? `: ${i.description}` : ''}`
      )
      .join('\n');
    try {
      const outcome = await shareItems(this.mode.title, summary, chosen);
      this.dispatchEvent(
        new CustomEvent('toast', {
          detail: {
            message:
              outcome === 'shared'
                ? 'Shared successfully'
                : outcome === 'copied'
                  ? 'Share summary copied to clipboard'
                  : 'Downloaded share summary',
          },
          bubbles: true,
          composed: true,
        })
      );
      this.closeDialog();
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      this.errorText = 'Unable to share on this device.';
    }
  }

  private renderPosterPicker() {
    return html`
      <div class="capture-box">
        ${this.cameraActive
          ? html`
              <video id="camera-video" class="camera-feed" playsinline muted></video>
              <div class="capture-actions">
                <md-filled-button type="button" @click=${this.captureFrame}>
                  Capture poster
                </md-filled-button>
                <md-text-button type="button" @click=${this.stopCamera}>Cancel</md-text-button>
              </div>
            `
          : this.previewUrl
            ? html`
                <img class="preview-img" src=${this.previewUrl} alt="Poster preview" />
                <div class="body-small">
                  ${this.posterName}${this.posterBlob ? ` (${formatBytes(this.posterBlob.size)})` : ''}
                </div>
              `
            : html`
                <span class="m3-icon" style="font-size:32px;color:var(--md-sys-color-primary);">
                  image
                </span>
                <div class="body-medium">Poster (upload or capture photo)</div>
              `}
        ${!this.cameraActive
          ? html`
              <div class="capture-actions">
                <md-filled-tonal-button type="button" @click=${() => this.posterInputEl?.click()}>
                  ${this.previewUrl ? 'Change poster' : 'Choose poster'}
                </md-filled-tonal-button>
                <md-outlined-button type="button" @click=${this.startCamera}>
                  Camera
                </md-outlined-button>
                ${this.previewUrl
                  ? html`
                      <md-text-button type="button" @click=${this.removePoster}>
                        Remove
                      </md-text-button>
                    `
                  : nothing}
              </div>
            `
          : nothing}
        <input
          id="poster-input"
          type="file"
          accept="image/*"
          hidden
          @change=${this.onFileSelected}
        />
      </div>
    `;
  }

  private renderMultiAlbumPicker() {
    return html`
      <div>
        <div class="section-label label-medium">Include albums (optional)</div>
        ${this.albums.length === 0
          ? html`<div class="body-small" style="color: var(--md-sys-color-on-surface-variant);">
              No albums created yet — you can link albums later too.
            </div>`
          : html`
              <div class="chips-wrap">
                ${this.albums.map(
                  (alb) => html`
                    <md-filter-chip
                      label=${alb.name}
                      ?selected=${this.selectedMultiAlbumIds.includes(alb.id)}
                      @click=${() => this.toggleMultiAlbumSelection(alb.id)}
                    ></md-filter-chip>
                  `
                )}
              </div>
            `}
      </div>
    `;
  }

  private renderDialogBody() {
    const m = this.mode;
    if (m.type === 'closed') return nothing;

    if (m.type === 'install-guide') {
      return html`
        <span slot="headline">Install Zeno Gallery</span>
        <div slot="content" class="dialog-form">
          <div class="body-medium">
            Add Zeno Gallery to your home screen to launch it like a standalone app:
          </div>
          <div
            style="padding:12px;border-radius:var(--md-sys-shape-corner-large);background-color:var(--md-sys-color-surface-container-low);display:flex;flex-direction:column;gap:8px;"
          >
            <div class="body-small">
              <strong>Android (Chrome):</strong> Tap the browser menu (<strong>⋮</strong>) →
              <strong>Add to Home screen</strong> or <strong>Install app</strong>.
            </div>
            <div class="body-small">
              <strong>iPhone / iPad (Safari):</strong> Tap <strong>Share</strong> →
              <strong>Add to Home Screen</strong>.
            </div>
            <div class="body-small">
              <strong>Desktop (Chrome / Edge):</strong> Click the <strong>Install</strong> icon in
              the address bar (available on <code>localhost</code> or <code>https://</code>).
            </div>
          </div>
        </div>
        <div slot="actions">
          <md-filled-button @click=${this.closeDialog}>Got it</md-filled-button>
        </div>
      `;
    }

    if (m.type === 'confirm-delete') {
      return html`
        <span slot="headline">${m.title}</span>
        <div slot="content" class="body-medium">${m.message}</div>
        <div slot="actions">
          <md-text-button @click=${this.closeDialog}>Cancel</md-text-button>
          <md-filled-button
            class="danger-btn"
            @click=${() => {
              m.onConfirm();
              this.closeDialog();
            }}
          >Delete</md-filled-button>
        </div>
      `;
    }

    if (m.type === 'share') {
      return html`
        <span slot="headline">Share from library</span>
        <div slot="content" class="dialog-form">
          ${this.errorText ? html`<div class="error-banner body-small">${this.errorText}</div>` : nothing}
          ${this.items.length === 0
            ? html`<div class="body-medium">No items in your library yet to share.</div>`
            : html`
                <div class="body-medium">Choose items to share or export summary:</div>
                <div class="share-pick-list">
                  ${this.items.map((item) => {
                    const sel = this.selectedShareItemIds.includes(item.id);
                    return html`
                      <button
                        type="button"
                        class="share-pick-row ${sel ? 'selected' : ''}"
                        @click=${() => {
                          this.selectedShareItemIds = sel
                            ? this.selectedShareItemIds.filter((id) => id !== item.id)
                            : [...this.selectedShareItemIds, item.id];
                        }}
                      >
                        <md-ripple></md-ripple>
                        <span class="m3-icon">${sel ? 'check_circle' : KIND_META[item.kind].icon}</span>
                        <span
                          class="body-medium"
                          style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"
                          >${item.title}</span
                        >
                      </button>
                    `;
                  })}
                </div>
              `}
        </div>
        <div slot="actions">
          <md-text-button @click=${this.closeDialog}>Cancel</md-text-button>
          ${this.items.length > 0
            ? html`<md-filled-button @click=${this.handleShareConfirm}>Share</md-filled-button>`
            : nothing}
        </div>
      `;
    }

    const isMultiMode =
      m.type === 'create-multi-album' ||
      m.type === 'edit-multi-album' ||
      (m.type === 'create-item' && m.action === 'multi-album');

    const isMultiEventMode =
      m.type === 'create-multi-event' || m.type === 'edit-multi-event';

    let headline = 'New gallery';
    if (m.type === 'edit-item') headline = 'Edit gallery';
    else if (m.type === 'create-album' || (m.type === 'create-item' && m.action === 'album'))
      headline = 'New album';
    else if (m.type === 'edit-album') headline = 'Edit album';
    else if (
      m.type === 'create-multi-album' ||
      (m.type === 'create-item' && m.action === 'multi-album')
    )
      headline = 'New multiple';
    else if (m.type === 'edit-multi-album') headline = 'Edit multiple';
    else if (m.type === 'create-multi-event') headline = 'New event';
    else if (m.type === 'edit-multi-event') headline = 'Edit event';

    return html`
      <span slot="headline">${headline}</span>
      <form slot="content" id="vault-dialog-form" class="dialog-form" @submit=${this.handleSubmit}>
        ${this.errorText ? html`<div class="error-banner body-small">${this.errorText}</div>` : nothing}

        <md-outlined-text-field
          label="Name"
          required
          .value=${this.nameVal}
          @input=${(e: Event) => (this.nameVal = (e.target as HTMLInputElement).value)}
        ></md-outlined-text-field>

        ${this.renderPosterPicker()}

        <md-outlined-text-field
          label="Date"
          type="date"
          .value=${this.dateVal}
          @input=${(e: Event) => (this.dateVal = (e.target as HTMLInputElement).value)}
        ></md-outlined-text-field>

        <md-outlined-text-field
          label="Location"
          .value=${this.locationVal}
          @input=${(e: Event) => (this.locationVal = (e.target as HTMLInputElement).value)}
        ></md-outlined-text-field>

        <md-outlined-text-field
          label="Notes (optional)"
          type="textarea"
          rows="2"
          .value=${this.descVal}
          @input=${(e: Event) => (this.descVal = (e.target as HTMLInputElement).value)}
        ></md-outlined-text-field>

        ${!isMultiEventMode && isMultiMode ? this.renderMultiAlbumPicker() : nothing}
      </form>
      <div slot="actions">
        <md-text-button @click=${this.closeDialog}>Cancel</md-text-button>
        <md-filled-button type="submit" form="vault-dialog-form">Save</md-filled-button>
      </div>
    `;
  }

  render() {
    return html`
      <md-dialog @closed=${this.closeDialog}>
        ${this.renderDialogBody()}
      </md-dialog>
    `;
  }
}
