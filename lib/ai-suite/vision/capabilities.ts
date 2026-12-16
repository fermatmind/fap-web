export interface BrowserVisionCapabilities {
  worker: boolean;
  offscreenCanvas: boolean;
  wasm: boolean;
  wasmSimd: boolean;
  webgl: boolean;
  secureContext: boolean;
  mediaDevices: boolean;
  cameraSupported: boolean;
}

export function detectWasmSimd(): boolean {
  try {
    if (typeof WebAssembly !== "object" || typeof WebAssembly.validate !== "function") {
      return false;
    }
    // Minimal valid WASM SIMD v128.const module
    const simdProbe = new Uint8Array([
      0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00,
      0x01, 0x05, 0x01, 0x60, 0x00, 0x01, 0x7b,
      0x03, 0x02, 0x01, 0x00,
      0x0a, 0x0a, 0x01, 0x08, 0x00, 0x41, 0x00, 0xfd, 0x0f, 0x0b,
    ]);
    return WebAssembly.validate(simdProbe);
  } catch {
    return false;
  }
}

export function detectWebGL(): boolean {
  try {
    if (typeof document === "undefined") return false;
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function detectVisionCapabilities(): BrowserVisionCapabilities {
  const isBrowser = typeof window !== "undefined";
  const worker = typeof Worker !== "undefined";
  const offscreenCanvas = typeof OffscreenCanvas !== "undefined";
  const wasm = typeof WebAssembly === "object";
  const wasmSimd = detectWasmSimd();
  const webgl = isBrowser ? detectWebGL() : false;
  const secureContext = isBrowser ? Boolean(window.isSecureContext) : false;
  const mediaDevices =
    isBrowser &&
    typeof navigator !== "undefined" &&
    Boolean(navigator.mediaDevices && typeof navigator.mediaDevices.getUserMedia === "function");

  return {
    worker,
    offscreenCanvas,
    wasm,
    wasmSimd,
    webgl,
    secureContext,
    mediaDevices,
    cameraSupported: secureContext && mediaDevices,
  };
}
