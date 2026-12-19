import { buildApiUrl } from "@/lib/api-base";

/**
 * Server-only internal VPC transport adapter for Career Engine public reads (CAR-03B).
 *
 * Security & isolation guarantees:
 * 1. Strictly server-only (never resolves internal origin in browser contexts).
 * 2. Scoped ONLY to Career Engine public read callers (detail & canonical link targets).
 * 3. Does not alter site-wide NEXT_PUBLIC_API_URL, login, payment, or private report flows.
 * 4. Preserves Host, SNI, and standard TLS certificate validation (never disables TLS checks).
 * 5. Never hardcodes IP addresses; rejects raw IP literals in production.
 * 6. Defaults cleanly to existing verified public buildApiUrl() when unset or invalid.
 * 7. Never serializes internal origin values into client bundles or error messages.
 */

const INTERNAL_API_ORIGIN_ENV = "FERMAT_CAREER_INTERNAL_API_ORIGIN";
const API_PUBLIC_PREFIX = "/api";

const IPV4_LITERAL_RE = /^\d{1,3}(?:\.\d{1,3}){3}$/;

export type CareerApiTransportResolution = {
  url: string;
  transportMode: "public" | "vpc_internal";
};

function isLoopbackHost(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  return lower === "127.0.0.1" || lower === "localhost" || lower === "::1" || lower === "[::1]";
}

function isRawIpHostname(hostname: string): boolean {
  return IPV4_LITERAL_RE.test(hostname) || hostname.includes(":");
}

/**
 * Validate and normalize an optional server-only internal API origin.
 * In production, strictly requires HTTPS and a DNS hostname (preserving SNI/TLS verification).
 * In local/test environments, allows loopback HTTP for isolated verification only.
 */
export function resolveCareerInternalApiOrigin(
  env: Record<string, string | undefined> = process.env,
): string | null {
  if (typeof window !== "undefined") {
    return null;
  }

  const raw = String(env[INTERNAL_API_ORIGIN_ENV] ?? "").trim();
  if (!raw) {
    return null;
  }

  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    return null;
  }

  // Never allow embedded credentials, query strings, or hash fragments in base origin.
  if (parsed.username || parsed.password || parsed.search || parsed.hash) {
    return null;
  }

  const isProd = env.NODE_ENV === "production";
  const isLoopback = isLoopbackHost(parsed.hostname);

  if (parsed.protocol === "https:") {
    // Disallow raw IP literals for HTTPS so TLS SNI and hostname certificate checks remain intact.
    if (isRawIpHostname(parsed.hostname)) {
      return null;
    }
    return parsed.origin;
  }

  if (parsed.protocol === "http:" && !isProd && isLoopback) {
    return parsed.origin;
  }

  return null;
}

function normalizeApiPath(path: string): string {
  const trimmed = String(path ?? "").trim();
  if (!trimmed) return API_PUBLIC_PREFIX;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  const prefixed = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  if (prefixed === API_PUBLIC_PREFIX || prefixed.startsWith(`${API_PUBLIC_PREFIX}/`)) {
    return prefixed;
  }
  return `${API_PUBLIC_PREFIX}${prefixed}`;
}

/**
 * Resolve the target URL for a Career Engine public API read.
 * Falls back to the existing verified buildApiUrl() unless a valid server-only
 * FERMAT_CAREER_INTERNAL_API_ORIGIN is configured.
 */
export function resolveCareerPublicApiTransport(
  path: string,
  env: Record<string, string | undefined> = process.env,
): CareerApiTransportResolution {
  const normalizedPath = normalizeApiPath(path);
  if (/^https?:\/\//i.test(normalizedPath)) {
    return { url: normalizedPath, transportMode: "public" };
  }

  const internalOrigin = resolveCareerInternalApiOrigin(env);
  if (internalOrigin) {
    return {
      url: `${internalOrigin}${normalizedPath}`,
      transportMode: "vpc_internal",
    };
  }

  return {
    url: buildApiUrl(path),
    transportMode: "public",
  };
}

/**
 * Sanitize any accidental internal origin reference before logging or bubbling errors.
 */
export function sanitizeCareerTransportMessage(
  message: string,
  env: Record<string, string | undefined> = process.env,
): string {
  const internalOrigin = resolveCareerInternalApiOrigin(env);
  if (!internalOrigin || !message) {
    return message;
  }
  return message.split(internalOrigin).join("[career-internal-api]");
}
