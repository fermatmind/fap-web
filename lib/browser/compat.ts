export function last<T>(values: ArrayLike<T> | null | undefined): T | undefined {
  return values?.[values.length - 1];
}

/** The report API is JSON. Keep this copy independent from the source payload. */
export function cloneJsonPayload<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export function nativeRandomUuid(source: Crypto): string | undefined {
  if (typeof source.randomUUID === "function") return source.randomUUID();
}

export function randomUuid(): string {
  const source = globalThis.crypto;
  const native = nativeRandomUuid(source);
  if (native) return native;

  const bytes = source.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export function abortAfter(ms: number, parent?: AbortSignal): AbortSignal {
  const controller = new AbortController();
  if (parent?.aborted) {
    controller.abort(parent.reason);
    return controller.signal;
  }
  const cancel = () => controller.abort(parent?.reason);
  const timer = setTimeout(() => controller.abort(new DOMException("Request timed out", "TimeoutError")), ms);
  parent?.addEventListener("abort", cancel, { once: true });
  controller.signal.addEventListener("abort", () => {
    clearTimeout(timer);
    parent?.removeEventListener("abort", cancel);
  }, { once: true });
  return controller.signal;
}

export function querySuffix(params: URLSearchParams): string {
  const query = params.toString();
  return query ? `?${query}` : "";
}
