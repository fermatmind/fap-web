const errorNames = new Set([
  "Error", "TypeError", "ReferenceError", "RangeError", "SyntaxError", "SecurityError",
  "QuotaExceededError", "NotSupportedError", "NetworkError", "AbortError",
]);
const browserCapabilities = /\b(cookie|localStorage|sessionStorage|indexedDB|randomUUID|structuredClone|hasOwn|matchMedia|canParse|groupBy|toSorted|toReversed|toSpliced|findLast|findLastIndex|withResolvers|removeChild|insertBefore)\b/;
const surfaces = new Set(["global", "articles", "career", "personality", "research", "support", "test-landing", "tests", "topics", "traditional", "content-module"]);

export function browserErrorKind(name: unknown, message: unknown) {
  const safeName = typeof name === "string" && errorNames.has(name) ? name : "Error";
  const text = typeof message === "string" ? message.slice(0, 512) : "";
  const capability = browserCapabilities.exec(text)?.[1];
  return { name: safeName, capability, reactCode: text.match(/^Minified React error #\d{1,5}\b/)?.[0] };
}
const errorCodes = [
  "NEXT_CHUNK_LOAD_FAILED",
  "MODULE_IMPORT_FAILED",
  "REACT_MINIFIED",
  "BROWSER_CAPABILITY",
  "UNKNOWN",
] as const;
type BrowserErrorCode = typeof errorCodes[number];
const allowedErrorCodes: ReadonlySet<unknown> = new Set(errorCodes);
const releaseSha = /^[a-f0-9]{40}$/;
const qaMarker = /FermatMind-(?:Compat-)?QA/i;

export const MAX_BROWSER_ERROR_BYTES = 4_096;

class ModuleImportFailure extends Error {
  constructor(readonly failure: unknown) {
    super("Module import failed");
  }
}

export function moduleImportFailure(failure: unknown): Error {
  return new ModuleImportFailure(failure);
}

function classifyBrowserError(name: unknown, message: unknown): BrowserErrorCode {
  const text = typeof message === "string" ? message.slice(0, 512) : "";
  if (name === "ChunkLoadError" || /^(?:Failed to load chunk|Loading (?:CSS )?chunk .{1,200} failed|Failed to fetch dynamically imported module)(?=[: .(]|$)/i.test(text)) {
    return "NEXT_CHUNK_LOAD_FAILED";
  }
  const kind = browserErrorKind(name, text);
  if (kind.reactCode) return "REACT_MINIFIED";
  if (kind.capability) return "BROWSER_CAPABILITY";
  return "UNKNOWN";
}

function codeForError(error: Error): BrowserErrorCode {
  if (error instanceof ModuleImportFailure) {
    const cause = error.failure;
    const code = cause instanceof Error
      ? classifyBrowserError(cause.name, cause.message)
      : classifyBrowserError(undefined, cause);
    return code === "NEXT_CHUNK_LOAD_FAILED" ? code : "MODULE_IMPORT_FAILED";
  }
  return classifyBrowserError(error.name, error.message);
}

function safeSurface(value: unknown): string {
  return typeof value === "string" && surfaces.has(value) ? value : "global";
}

function safeBuildSha(value: unknown): string | null {
  return typeof value === "string" && value.length === 40 && releaseSha.test(value) ? value : null;
}

export function sanitizeBrowserErrorReport(input: unknown, origin: string, requestUserAgent: string | null) {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const report = input as Record<string, unknown>;
  if (!allowedErrorCodes.has(report.error_code)) {
    // Older clients bind their report URL to this origin. Discard it after validation.
    if (typeof report.name !== "string" || typeof report.url !== "string") return null;
    try {
      if (new URL(report.url).origin !== origin) return null;
    } catch {
      return null;
    }
  }
  return {
    error_code: allowedErrorCodes.has(report.error_code)
      ? report.error_code as BrowserErrorCode
      : classifyBrowserError(report.name, report.message),
    build_sha: safeBuildSha(report.build_sha),
    surface: safeSurface(report.surface),
    synthetic: report.synthetic === true
      || qaMarker.test(requestUserAgent ?? "")
      || (typeof report.userAgent === "string" && qaMarker.test(report.userAgent)),
  };
}

export function reportBrowserError(error: Error, surface: string): void {
  try {
    const body = JSON.stringify({
      error_code: codeForError(error),
      build_sha: safeBuildSha(process.env.NEXT_PUBLIC_RELEASE),
      surface: safeSurface(surface),
      synthetic: qaMarker.test(navigator.userAgent),
    });
    void fetch("/client-error", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      credentials: "omit",
      keepalive: true,
      referrerPolicy: "no-referrer",
    }).catch(() => {});
  } catch {
    // Error reporting must leave the fallback usable.
  }
}
