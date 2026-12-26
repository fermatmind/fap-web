import { assessmentResultRoute, assessmentRoute, isAddedLocale } from "@/lib/i18n/assessmentPaths";
import { careerGuestHeaders } from "@/lib/commerce/guestOwnership";
import { getLocaleFromPathname, toApiLocale } from "@/lib/i18n/locales";
import { getFmToken } from "@/lib/auth/fmToken";
import { buildApiUrl } from "@/lib/api-base";
import { toPublicReadError } from "@/lib/public-content/readError";

export type ApiErrorShape = {
  status: number;
  errorCode: string;
  message: string;
  details?: unknown;
  requestId?: string;
};

export class ApiError extends Error {
  status: number;
  errorCode: string;
  details?: unknown;
  requestId?: string;

  constructor(shape: ApiErrorShape) {
    super(shape.message);
    this.status = shape.status;
    this.errorCode = shape.errorCode;
    this.details = shape.details;
    this.requestId = shape.requestId;
  }
}

class ClientRequestTimeout extends ApiError {
  constructor() {
    super({ status: 408, errorCode: "REQUEST_TIMEOUT", message: "Request timed out." });
  }
}

type PublicReadOptions = RequestOptions & {
  retryTransportOnce?: boolean | "early-connection-reset";
};

type ReadTiming = {
  attempt: number;
  phase: "headers" | "body" | "json" | "complete";
  elapsedMs: number;
  headersMs: number | null;
  bodyMs: number | null;
  jsonMs: number | null;
  status: number | null;
  timedOut: boolean;
  serverTiming: string | null;
};

function isConnectionReset(error: unknown): boolean {
  return error instanceof Error && (
    ("code" in error && error.code === "ECONNRESET") ||
    (error.cause instanceof Error && "code" in error.cause && error.cause.code === "ECONNRESET")
  );
}

const DEFAULT_TIMEOUT_MS = 15000;

type Json = Record<string, unknown>;
type RequestOptions = RequestInit & {
  timeoutMs?: number;
  includeResponseBodyInTimeout?: boolean;
  locale?: string;
  authToken?: string | null;
  skipAuth?: boolean;
  onReadTiming?: (timing: ReadTiming) => void;
  next?: {
    revalidate?: number | false;
    tags?: string[];
  };
};

function parseRetryAfterSeconds(value: string | null): number | undefined {
  const normalized = String(value ?? "").trim();
  if (!normalized) {
    return undefined;
  }

  const numeric = Number(normalized);
  if (Number.isFinite(numeric) && numeric > 0) {
    return Math.max(1, Math.ceil(numeric));
  }

  const parsedAt = Date.parse(normalized);
  if (!Number.isFinite(parsedAt)) {
    return undefined;
  }

  const deltaMs = parsedAt - Date.now();
  if (deltaMs <= 0) {
    return undefined;
  }

  return Math.max(1, Math.ceil(deltaMs / 1000));
}

function resolveRequestLocale(headers: Headers, localeHint?: string): string {
  if (localeHint && isAddedLocale(localeHint)) return localeHint;
  if (localeHint) {
    return toApiLocale(localeHint);
  }

  const headerLocale = headers.get("X-FAP-Locale") ?? headers.get("x-locale") ?? headers.get("X-Locale");
  if (headerLocale) {
    return toApiLocale(headerLocale);
  }

  if (typeof window !== "undefined") {
    return assessmentResultRoute(window.location.pathname)?.locale ?? assessmentRoute(window.location.pathname)?.locale ?? toApiLocale(getLocaleFromPathname(window.location.pathname));
  }

  return "en";
}

async function request<T>(method: string, path: string, body?: Json, init: RequestOptions = {}, attempt = 1): Promise<T> {
  const {
    timeoutMs = DEFAULT_TIMEOUT_MS,
    includeResponseBodyInTimeout = false,
    locale,
    authToken,
    skipAuth = false,
    onReadTiming,
    ...fetchInit
  } = init;
  const controller = new AbortController();
  let timedOut = false;
  const started = performance.now();
  let headersAt: number | undefined;
  let bodyAt: number | undefined;
  let jsonAt: number | undefined;
  let responseStatus: number | null = null;
  let serverTiming: string | null = null;
  const timeout = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);
  const signal = fetchInit.signal;
  const abort = () => controller.abort(signal?.reason);
  if (signal?.aborted) abort();
  else signal?.addEventListener("abort", abort, { once: true });

  let res: Response;
  let payload: unknown;
  try {
    const mergedHeaders = new Headers(fetchInit.headers ?? {});
    if (onReadTiming && mergedHeaders.has("X-Request-Id")) {
      mergedHeaders.set("X-Fermat-Read-Attempt", String(attempt));
    }
    if (/^\/?(?:api\/)?v0\.3\/orders(?:[/?]|$)/.test(path)) {
      for (const [name, value] of Object.entries(careerGuestHeaders())) mergedHeaders.set(name, value);
    }
    mergedHeaders.set("Content-Type", "application/json");
    mergedHeaders.set("Accept", "application/json");
    if (!mergedHeaders.has("X-FAP-Locale")) {
      mergedHeaders.set("X-FAP-Locale", resolveRequestLocale(mergedHeaders, locale));
    }
    if (!skipAuth && !mergedHeaders.has("Authorization")) {
      const resolvedAuthToken = authToken ?? getFmToken();
      if (resolvedAuthToken) {
        mergedHeaders.set("Authorization", `Bearer ${resolvedAuthToken}`);
      }
    }

    res = await fetch(buildApiUrl(path), {
      ...fetchInit,
      method,
      signal: controller.signal,
      headers: mergedHeaders,
      body: body ? JSON.stringify(body) : undefined,
    });
    headersAt = performance.now();
    responseStatus = res.status;
    serverTiming = onReadTiming ? res.headers.get("Server-Timing") : null;
    if (!includeResponseBodyInTimeout) clearTimeout(timeout);
    try {
      if (onReadTiming) {
        const bytes = await res.text();
        bodyAt = performance.now();
        payload = JSON.parse(bytes);
        jsonAt = performance.now();
      } else {
        payload = await res.json();
      }
    } catch (error) {
      if (includeResponseBodyInTimeout && (signal?.aborted || (res.ok && (timedOut || isConnectionReset(error))))) {
        throw error;
      }
      payload = null;
    }
  } catch (error) {
    if (signal?.aborted) throw signal.reason;
    if (timedOut) throw new ClientRequestTimeout();
    throw error;
  } finally {
    clearTimeout(timeout);
    signal?.removeEventListener("abort", abort);
    onReadTiming?.({
      attempt,
      phase: jsonAt !== undefined ? "complete" : bodyAt !== undefined ? "json" : headersAt !== undefined ? "body" : "headers",
      elapsedMs: Math.round(performance.now() - started),
      headersMs: headersAt === undefined ? null : Math.round(headersAt - started),
      bodyMs: bodyAt === undefined || headersAt === undefined ? null : Math.round(bodyAt - headersAt),
      jsonMs: jsonAt === undefined || bodyAt === undefined ? null : Math.round(jsonAt - bodyAt),
      status: responseStatus,
      timedOut,
      serverTiming,
    });
  }

  if (!res.ok) {
    const payloadNode =
      payload && typeof payload === "object" && !Array.isArray(payload)
        ? (payload as Record<string, unknown>)
        : null;
    const retryAfterSeconds = parseRetryAfterSeconds(res.headers.get("retry-after"));

    const fallbackErrorCode =
      res.status === 401
        ? "UNAUTHORIZED"
        : res.status === 403
          ? "FORBIDDEN"
          : res.status === 404
            ? "NOT_FOUND"
            : res.status === 422
              ? "VALIDATION_ERROR"
              : res.status === 429
                ? "RATE_LIMITED"
                : `HTTP_${res.status}`;

    const message =
      typeof payloadNode?.message === "string" && payloadNode.message.trim().length > 0
        ? payloadNode.message
        : `Request failed with status ${res.status}.`;

    const errorCode =
      typeof payloadNode?.error_code === "string" && payloadNode.error_code.trim().length > 0
        ? payloadNode.error_code.trim()
        : fallbackErrorCode;

    let details =
      payloadNode && Object.prototype.hasOwnProperty.call(payloadNode, "details")
        ? payloadNode.details
        : payloadNode;

    if (retryAfterSeconds) {
      if (!details || typeof details !== "object" || Array.isArray(details)) {
        details = {
          retry_after_seconds: retryAfterSeconds,
        };
      } else if (!Object.prototype.hasOwnProperty.call(details, "retry_after_seconds")) {
        details = {
          ...(details as Record<string, unknown>),
          retry_after_seconds: retryAfterSeconds,
        };
      }
    }

    const requestId =
      typeof payloadNode?.request_id === "string" && payloadNode.request_id.trim().length > 0
        ? payloadNode.request_id.trim()
        : undefined;

    throw new ApiError({
      status: res.status,
      errorCode,
      message,
      details,
      requestId,
    });
  }

  return payload as T;
}

export const apiClient = {
  patch: <T>(path: string, body?: Json, init?: RequestOptions) => request<T>("PATCH", path, body, init),
  get: <T>(path: string, init?: RequestOptions) => request<T>("GET", path, undefined, init),
  getPublic: async <T>(path: string, init: PublicReadOptions = {}) => {
    const { retryTransportOnce = false, ...options } = init;
    const started = performance.now();
    let receivedHeaders = false;
    const read = (attempt: number, timeoutMs = options.timeoutMs) => request<T>("GET", path, undefined, {
      ...options,
      timeoutMs,
      onReadTiming: options.onReadTiming ? (timing) => {
        receivedHeaders = timing.headersMs !== null;
        options.onReadTiming?.(timing);
      } : undefined,
    }, attempt);

    try {
      try {
        return await read(1);
      } catch (error) {
        if (retryTransportOnce && !options.signal?.aborted) {
          const elapsedMs = performance.now() - started;
          if (retryTransportOnce === "early-connection-reset") {
            const remainingMs = (options.timeoutMs ?? DEFAULT_TIMEOUT_MS) - Math.ceil(elapsedMs);
            if (!receivedHeaders && elapsedMs < 1000 && remainingMs > 0 && isConnectionReset(error)) {
              return await read(2, remainingMs);
            }
          } else if (error instanceof ClientRequestTimeout || isConnectionReset(error)) {
            return await read(2);
          }
        }
        throw error;
      }
    } catch (error) {
      throw toPublicReadError(error);
    }
  },
  post: <T>(path: string, body?: Json, init?: RequestOptions) => request<T>("POST", path, body, init),
  put: <T>(path: string, body?: Json, init?: RequestOptions) => request<T>("PUT", path, body, init),
  del: <T>(path: string, init?: RequestOptions) => request<T>("DELETE", path, undefined, init),
};
