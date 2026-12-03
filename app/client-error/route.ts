import {
  MAX_BROWSER_ERROR_BYTES,
  sanitizeBrowserErrorReport,
} from "@/lib/observability/browserErrorReport";
import { logError } from "@/lib/observability/logger";

let windowStarted = 0;
let receivedInWindow = 0;

function acceptReport() {
  const now = Date.now();
  if (now - windowStarted >= 60_000) {
    windowStarted = now;
    receivedInWindow = 0;
  }
  return ++receivedInWindow <= 60;
}

function respond(status: number) {
  return new Response(null, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const host = request.headers.get("host");
  const fetchSite = request.headers.get("sec-fetch-site");
  const origin = request.headers.get("origin");
  const local = host && /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host);
  const sameOrigin = host && (origin === `https://${host}` || (local && origin === `http://${host}`));
  if (!host || (fetchSite && fetchSite !== "same-origin")
    || (!sameOrigin && !((!origin || origin === "null") && fetchSite === "same-origin"))) {
    return respond(403);
  }

  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return respond(415);
  if (Number(request.headers.get("content-length")) > MAX_BROWSER_ERROR_BYTES) return respond(413);
  if (!acceptReport()) return respond(429);

  const reader = request.body?.getReader();
  if (!reader) return respond(400);

  const decoder = new TextDecoder();
  let bytes = 0;
  let json = "";
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_BROWSER_ERROR_BYTES) {
        void reader.cancel().catch(() => {});
        return respond(413);
      }
      json += decoder.decode(value, { stream: true });
    }

    const report = sanitizeBrowserErrorReport(
      JSON.parse(json + decoder.decode()),
      sameOrigin ? origin : `${local ? "http" : "https"}://${host}`,
      request.headers.get("user-agent"),
    );
    if (!report) return respond(400);
    // The pinned log summarizer reads name. Keep its value within the same fixed enum.
    logError(`[client-error] ${JSON.stringify({ ...report, name: report.error_code })}`);
    return respond(204);
  } catch {
    return respond(400);
  } finally {
    reader.releaseLock();
  }
}
