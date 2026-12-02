import { captureError } from "./sentry";
import { SCALE_CANONICAL_SLUG_MAP } from "@/lib/assessmentSlugMap";

const errorNames = new Set([
  "Error", "TypeError", "ReferenceError", "RangeError", "SyntaxError", "SecurityError",
  "QuotaExceededError", "NotSupportedError", "NetworkError", "AbortError",
]);
const homePaths = new Set(["/", "/zh", "/en", "/zh-TW"]);
const publicLandingSlugs = new Set<string>([
  SCALE_CANONICAL_SLUG_MAP.MBTI, SCALE_CANONICAL_SLUG_MAP.BIG5_OCEAN, SCALE_CANONICAL_SLUG_MAP.ENNEAGRAM,
  SCALE_CANONICAL_SLUG_MAP.RIASEC, SCALE_CANONICAL_SLUG_MAP.IQ_RAVEN, SCALE_CANONICAL_SLUG_MAP.EQ_60,
]);
const hostQuery = new Map([
  ["use_xbridge3", /^(?:true|false)$/],
  ["loader_name", /^forest$/],
  ["need_sec_link", /^(?:0|1)$/],
  ["sec_link_scene", /^im$/],
  ["theme", /^(?:light|dark)$/],
]);
const browserCapabilities = /\b(cookie|localStorage|sessionStorage|indexedDB|randomUUID|structuredClone|hasOwn|matchMedia|canParse|groupBy|toSorted|toReversed|toSpliced|findLast|findLastIndex|withResolvers|removeChild|insertBefore)\b/;
const surfaces = new Set(["global", "articles", "career", "personality", "research", "support", "test-landing", "tests", "topics", "traditional", "content-module"]);

export function browserErrorKind(name: unknown, message: unknown) {
  const safeName = typeof name === "string" && errorNames.has(name) ? name : "Error";
  const text = typeof message === "string" ? message.slice(0, 512) : "";
  const capability = browserCapabilities.exec(text)?.[1];
  return { name: safeName, capability, reactCode: text.match(/^Minified React error #\d{1,5}\b/)?.[0] };
}
const stackFrame = /(?:^|\s|\()(\/_next\/static\/chunks\/[\w.-]+\.js:\d+:\d+)\)?$/;

export const MAX_BROWSER_ERROR_BYTES = 4_096;

export function sanitizeBrowserErrorReport(input: unknown, origin: string) {
  if (!input || typeof input !== "object") return null;
  const { name, message, stack, digest, url, userAgent, surface } = input as Record<string, unknown>;
  if (typeof name !== "string" || typeof url !== "string") return null;

  let pageUrl: URL;
  try {
    pageUrl = new URL(url);
  } catch {
    return null;
  }
  if (pageUrl.origin !== origin) return null;

  const safeUrl = new URL(origin);
  const landingMatch = pageUrl.pathname.match(/^\/(?:en|zh|zh-TW)\/tests\/([a-z0-9-]+)\/?$/);
  safeUrl.pathname = homePaths.has(pageUrl.pathname) || (landingMatch && publicLandingSlugs.has(landingMatch[1]))
    ? pageUrl.pathname
    : "/[redacted]";
  for (const [key, value] of pageUrl.searchParams) {
    if (safeUrl.pathname !== "/[redacted]" && hostQuery.get(key)?.test(value)) {
      safeUrl.searchParams.set(key, value);
    }
  }

  // Error text can contain arbitrary application data. Keep stable diagnostics and app chunk sites.
  const kind = browserErrorKind(name, message);
  const safeMessage = kind.capability ? `${kind.name}: ${kind.capability}` : kind.reactCode ?? "[redacted]";
  const frames = typeof stack === "string"
    ? stack.slice(0, 8_192).split("\n").flatMap((line) => {
        const frame = stackFrame.exec(line.replace(origin, ""))?.[1];
        return frame ? [frame] : [];
      }).slice(0, 12)
    : [];

  return {
    name: kind.name,
    surface: typeof surface === "string" && surfaces.has(surface) ? surface : "global",
    message: safeMessage,
    stack: frames.join("\n"),
    digest: typeof digest === "string" && /^[A-Za-z0-9_-]{1,64}$/.test(digest) ? digest : undefined,
    url: safeUrl.href,
    userAgent: typeof userAgent === "string" ? userAgent.replace(/[^\x20-\x7e]/g, "").slice(0, 512) : "",
  };
}

export function reportBrowserError(error: Error & { digest?: string }, surface: string): void {
  try {
    const report = sanitizeBrowserErrorReport({
      name: error.name,
      message: error.message,
      stack: error.stack,
      digest: error.digest,
      url: window.location.href,
      userAgent: navigator.userAgent,
      surface,
    }, window.location.origin);
    if (!report) return;

    const body = JSON.stringify(report);
    let queued = false;
    try {
      // Beacon has no per-request referrer policy. Keep private URLs on the no-referrer transport.
      queued = window.location.href === report.url && typeof navigator.sendBeacon === "function"
        && navigator.sendBeacon("/client-error", new Blob([body], { type: "application/json" }));
    } catch {
      // Use fetch when a restricted WebView rejects Beacon.
    }
    if (!queued) {
      void fetch("/client-error", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        credentials: "omit",
        keepalive: true,
        referrerPolicy: "no-referrer",
      }).catch(() => {});
    }

    if (window.Sentry?.captureException) {
      const diagnostic = Object.assign(new Error(report.message), { name: report.name, stack: report.stack });
      captureError(diagnostic, { route: "error-boundary", surface: report.surface, digest: report.digest });
    }
  } catch {
    // Error reporting must leave the fallback usable.
  }
}
