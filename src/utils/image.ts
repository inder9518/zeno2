import { UploadedPhoto } from '../types/media.ts';

function canvasToBlob(canvas: HTMLCanvasElement, mime: string, quality: number): Promise<Blob | undefined> {
  return new Promise((resolve) => {
    canvas.toBlob(
      (b) => {
        if (b) {
          resolve(b);
          return;
        }
        canvas.toBlob((fallback) => resolve(fallback ?? undefined), 'image/jpeg', quality);
      },
      mime,
      quality
    );
  });
}

/**
 * Optimizes Event Cover, Album Cover, Hero Poster, or Brand Logo in-browser
 * before uploading to Cloudflare R2 (`site2/covers/...`).
 */
export async function optimizeCoverImage(
  blob: Blob,
  maxEdge = 1600,
  quality = 0.84
): Promise<{ blob: Blob; mimeType: string }> {
  const fallbackMime = blob.type || 'image/jpeg';
  if (blob.type === 'image/svg+xml') {
    return { blob, mimeType: 'image/svg+xml' };
  }
  const optimized = await generateFastThumbnail(blob, maxEdge, quality);
  if (!optimized) {
    return { blob, mimeType: fallbackMime };
  }
  return { blob: optimized, mimeType: optimized.type || 'image/webp' };
}

/**
 * Generates a compact thumbnail (~360px max edge) using hardware-accelerated createImageBitmap.
 * Falls back cleanly to undefined if the browser cannot decode the blob.
 */
export async function generateFastThumbnail(
  blob: Blob,
  maxEdge = 360,
  quality = 0.72
): Promise<Blob | undefined> {
  if (typeof createImageBitmap !== 'function') return undefined;
  let bitmap: ImageBitmap | undefined;
  try {
    bitmap = await createImageBitmap(blob, {
      resizeWidth: maxEdge,
      resizeQuality: 'medium',
      imageOrientation: 'from-image',
    });
  } catch {
    try {
      bitmap = await createImageBitmap(blob);
    } catch {
      return undefined;
    }
  }

  try {
    const srcW = bitmap.width || maxEdge;
    const srcH = bitmap.height || maxEdge;
    const scale = Math.min(1, maxEdge / Math.max(srcW, srcH));
    const dstW = Math.max(1, Math.round(srcW * scale));
    const dstH = Math.max(1, Math.round(srcH * scale));

    if (typeof OffscreenCanvas !== 'undefined') {
      const off = new OffscreenCanvas(dstW, dstH);
      const ctx = off.getContext('2d');
      if (ctx) {
        ctx.drawImage(bitmap, 0, 0, dstW, dstH);
        try {
          return await off.convertToBlob({ type: 'image/webp', quality });
        } catch {
          return await off.convertToBlob({ type: 'image/jpeg', quality: Math.min(0.9, quality + 0.02) });
        }
      }
    }

    const canvas = document.createElement('canvas');
    canvas.width = dstW;
    canvas.height = dstH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    ctx.drawImage(bitmap, 0, 0, dstW, dstH);
    return await canvasToBlob(canvas, 'image/webp', quality);
  } catch {
    return undefined;
  } finally {
    bitmap.close();
  }
}

export interface ThumbUpdate {
  id: string;
  thumbBlob: Blob;
}

/**
 * Generates thumbnails in bounded concurrency and reports batches incrementally
 * so the main thread stays responsive during 100+ photo uploads.
 */
export async function processThumbnailsConcurrent(
  photos: UploadedPhoto[],
  onBatchReady: (updates: ThumbUpdate[]) => Promise<void> | void,
  concurrency = 4
): Promise<void> {
  if (photos.length === 0) return;

  let cursor = 0;
  let pendingBatch: ThumbUpdate[] = [];
  const FLUSH_SIZE = 8;

  const flush = async () => {
    if (pendingBatch.length === 0) return;
    const batch = pendingBatch;
    pendingBatch = [];
    await onBatchReady(batch);
  };

  const worker = async () => {
    while (cursor < photos.length) {
      const idx = cursor++;
      const photo = photos[idx];
      if (!photo || photo.thumbBlob || !photo.blob) continue;
      const thumbBlob = await generateFastThumbnail(photo.blob);
      if (thumbBlob) {
        pendingBatch.push({ id: photo.id, thumbBlob });
        if (pendingBatch.length >= FLUSH_SIZE) {
          await flush();
        }
      }
      // Yield back to UI frame periodically
      if (idx % 4 === 3) {
        await new Promise((r) => setTimeout(r, 0));
      }
    }
  };

  const workerCount = Math.min(concurrency, photos.length);
  await Promise.all(Array.from({ length: workerCount }, () => worker()));
  await flush();
}
