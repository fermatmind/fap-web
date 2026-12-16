import type { ImageQualityIssueCode } from "../schemas/types";

export interface PreparedImage {
  imageToken: string;
  width: number;
  height: number;
  rgba: Uint8ClampedArray;
  previewObjectUrl: string;
  dispose: () => void;
}

const MAX_FILE_BYTES = 20 * 1024 * 1024; // 20 MB
const MAX_LONG_EDGE = 1024;
const MAX_RAW_PIXELS = 40_000_000;

let tokenSeq = 0;

export function createImageToken(): string {
  tokenSeq += 1;
  return `img_${Date.now().toString(36)}_${tokenSeq}`;
}

export class ImageDecodeError extends Error {
  readonly code: ImageQualityIssueCode;
  constructor(code: ImageQualityIssueCode, message: string) {
    super(message);
    this.code = code;
  }
}

export function isHeicFile(file: Blob & { name?: string }): boolean {
  const type = (file.type || "").toLowerCase();
  const name = (file.name || "").toLowerCase();
  return (
    type.includes("heic") ||
    type.includes("heif") ||
    name.endsWith(".heic") ||
    name.endsWith(".heif")
  );
}

/**
 * Decodes an uploaded File/Blob or fetched sample Blob into an EXIF-oriented,
 * downscaled RGBA buffer + revocable preview Object URL.
 * Zero persistence, zero network upload.
 */
export async function prepareImageFromBlob(blob: Blob & { name?: string }): Promise<PreparedImage> {
  if (blob.size > MAX_FILE_BYTES) {
    throw new ImageDecodeError("image_too_large", "Image exceeds 20 MB limit.");
  }

  let bitmap: ImageBitmap | null = null;
  try {
    if (typeof createImageBitmap === "function") {
      bitmap = await createImageBitmap(blob, { imageOrientation: "from-image" });
    }
  } catch {
    if (isHeicFile(blob)) {
      throw new ImageDecodeError("unsupported_heic", "HEIC/HEIF image could not be decoded by this browser.");
    }
    bitmap = null;
  }

  let srcW = 0;
  let srcH = 0;
  let fallbackImg: HTMLImageElement | null = null;
  let tempUrl: string | null = null;

  if (bitmap) {
    srcW = bitmap.width;
    srcH = bitmap.height;
  } else {
    tempUrl = URL.createObjectURL(blob);
    try {
      fallbackImg = await new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error("decode_failed"));
        img.src = tempUrl!;
      });
      srcW = fallbackImg.naturalWidth;
      srcH = fallbackImg.naturalHeight;
    } catch {
      URL.revokeObjectURL(tempUrl);
      if (isHeicFile(blob)) {
        throw new ImageDecodeError("unsupported_heic", "HEIC/HEIF image is not supported.");
      }
      throw new ImageDecodeError("corrupt_image", "Image file appears corrupted or unsupported.");
    }
  }

  if (srcW < 32 || srcH < 32) {
    bitmap?.close();
    if (tempUrl) URL.revokeObjectURL(tempUrl);
    throw new ImageDecodeError("corrupt_image", "Image dimensions are too small.");
  }
  if (srcW * srcH > MAX_RAW_PIXELS) {
    bitmap?.close();
    if (tempUrl) URL.revokeObjectURL(tempUrl);
    throw new ImageDecodeError("image_too_large", "Image pixel count exceeds safety limit.");
  }

  const scale = Math.min(1, MAX_LONG_EDGE / Math.max(srcW, srcH));
  const width = Math.max(1, Math.round(srcW * scale));
  const height = Math.max(1, Math.round(srcH * scale));

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) {
    bitmap?.close();
    if (tempUrl) URL.revokeObjectURL(tempUrl);
    throw new ImageDecodeError("corrupt_image", "Canvas 2D context unavailable.");
  }

  if (bitmap) {
    ctx.drawImage(bitmap, 0, 0, width, height);
    bitmap.close();
  } else if (fallbackImg) {
    ctx.drawImage(fallbackImg, 0, 0, width, height);
    if (tempUrl) URL.revokeObjectURL(tempUrl);
  }

  const imageData = ctx.getImageData(0, 0, width, height);
  const rgba = new Uint8ClampedArray(imageData.data.buffer.slice(0));

  const previewBlob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("blob_failed"))),
      "image/jpeg",
      0.9
    );
  });
  const previewObjectUrl = URL.createObjectURL(previewBlob);

  // Release canvas memory immediately
  canvas.width = 0;
  canvas.height = 0;

  let disposed = false;
  return {
    imageToken: createImageToken(),
    width,
    height,
    rgba,
    previewObjectUrl,
    dispose: () => {
      if (disposed) return;
      disposed = true;
      URL.revokeObjectURL(previewObjectUrl);
      rgba.fill(0);
    },
  };
}
