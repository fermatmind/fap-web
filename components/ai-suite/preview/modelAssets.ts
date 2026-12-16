// Embedded by the worker build. No user-derived keys, URLs or buffers.
declare const VISION_ASSETS: {
  root: string;
  face: { size: number; hash: string; packedSize: number };
  age: { size: number; hash: string; packedSize: number };
};
export const modelRoot = self.location.origin + VISION_ASSETS.root;
const cacheName = "fm-ai-public-models-v1";
const ageUrl = modelRoot + "/age/weights.pack";
const faceUrl = modelRoot + "/mediapipe/face.pack";

async function verify(bytes: Uint8Array<ArrayBuffer>, spec: { size: number; hash: string }) {
  if (bytes.length !== spec.size) throw Error("MODEL_SIZE");
  if (self.crypto.subtle) {
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    const hash = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
    if (hash !== spec.hash) throw Error("MODEL_HASH");
  } else if (self.isSecureContext) throw Error("MODEL_INTEGRITY");
  return bytes;
}

async function download(url: string, size: number, stage: "face" | "age") {
  const response = await fetch(url, {credentials: "omit", redirect: "error", mode: "same-origin"});
  if (!response.ok) throw Error("MODEL_HTTP");
  const reader = response.body?.getReader();
  if (!reader) return new Uint8Array(await response.arrayBuffer());
  const bytes = new Uint8Array(size);
  let loaded = 0, percent = -1;
  while (true) {
    const chunk = await reader.read();
    if (chunk.done) break;
    bytes.set(chunk.value, loaded);
    loaded += chunk.value.length;
    const next = Math.floor(100 * loaded / size);
    if (next !== percent) {
      percent = next;
      self.postMessage({type: "progress", stage, loaded, size});
    }
  }
  if (loaded !== size) throw Error("MODEL_TRUNCATED");
  return bytes;
}

export async function faceWeights() {
  const spec = VISION_ASSETS.face;
  if (typeof DecompressionStream !== "undefined" && self.crypto.subtle) {
    try {
      const packed = await download(faceUrl, spec.packedSize, "face");
      const stream = new Blob([packed]).stream().pipeThrough(new DecompressionStream("gzip"));
      return await verify(new Uint8Array(await new Response(stream).arrayBuffer()), spec);
    } catch {
      // Retry the original same-origin bytes once.
    }
  }
  return verify(await download(self.location.origin + "/models/ai-suite/mediapipe/face_landmarker.task", spec.size, "face"), spec);
}

async function unpack(buffer: Uint8Array<ArrayBuffer>) {
  const spec = VISION_ASSETS.age;
  if (buffer.length !== spec.packedSize) throw Error("PACK_SIZE");
  const stream = new Blob([buffer]).stream().pipeThrough(new DecompressionStream("gzip"));
  const planes = new Uint8Array(await new Response(stream).arrayBuffer());
  if (planes.length !== spec.size) throw Error("MODEL_SIZE");
  const bytes = new Uint8Array(spec.size);
  let k = 0;
  for (let lane = 0; lane < 4; lane++)
    for (let i = lane; i < bytes.length; i += 4) bytes[i] = planes[k++];
  return verify(bytes, spec);
}

export async function ageWeights() {
  const spec = VISION_ASSETS.age;
  if (typeof DecompressionStream !== "undefined" && self.crypto.subtle) {
    let cache: Cache | undefined;
    try {
      cache = await caches.open(cacheName);
      const hit = await cache.match(ageUrl);
      if (hit) return await unpack(new Uint8Array(await hit.arrayBuffer()));
    } catch {
      await cache?.delete(ageUrl).catch(() => false);
    }
    try {
      const packed = await download(ageUrl, spec.packedSize, "age");
      const verified = await unpack(packed);
      if (cache) {
        // Best effort only. Keep no photo, EXIF, pixels, inference or response headers.
        void cache.put(ageUrl, new Response(packed)).catch(() => {});
      }
      return verified;
    } catch {
      // A missing/corrupt packed asset falls back once to the original pinned file.
    }
  }
  return verify(await download(self.location.origin + "/models/ai-suite/age/age_googlenet.onnx", spec.size, "age"), spec);
}
