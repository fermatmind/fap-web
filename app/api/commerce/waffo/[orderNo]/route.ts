import type { NextRequest } from "next/server";
import { resolveApiBaseUrl } from "@/lib/api-base";

const COOKIE = "__Secure-fm_waffo_checkout";
const TOKEN = /^[A-Za-z0-9_-]{1,1600}\.[A-Za-z0-9_-]{43}$/;
const PRIVATE_HEADERS = {
  "Cache-Control": "private, no-store",
  "Referrer-Policy": "no-referrer",
  "X-Robots-Tag": "noindex",
};

type Context = { params: Promise<{ orderNo: string }> };

async function forward(request: NextRequest, { params }: Context, method: "POST" | "GET") {
  const { orderNo } = await params;
  if (!/^[A-Za-z0-9_-]{1,80}$/.test(orderNo)) return new Response(null, { status: 404, headers: PRIVATE_HEADERS });

  const headers = new Headers({ Accept: "application/json" });
  if (method === "POST") {
    const origin = request.headers.get("origin");
    const host = request.headers.get("host");
    const fetchSite = request.headers.get("sec-fetch-site");
    const explicitSameOrigin = host && (origin === `https://${host}` || (request.nextUrl.protocol === "http:"
      && /^(?:localhost|127\.0\.0\.1)(?::\d+)?$/.test(host) && origin === `http://${host}`));
    // A no-referrer request can have an opaque Origin. Fetch Metadata still verifies the caller.
    const sameOrigin = explicitSameOrigin || ((!origin || origin === "null") && fetchSite === "same-origin");
    if (!sameOrigin || (fetchSite && fetchSite !== "same-origin")) {
      return new Response(null, { status: 403, headers: PRIVATE_HEADERS });
    }

    const proof = request.headers.get("x-payment-recovery-token");
    if (!proof || !TOKEN.test(proof)) return new Response(null, { status: 404, headers: PRIVATE_HEADERS });
    headers.set("X-Payment-Recovery-Token", proof);
  } else {
    const cookie = request.cookies.get(COOKIE)?.value;
    if (!cookie || !TOKEN.test(cookie)) return new Response(null, { status: 404, headers: PRIVATE_HEADERS });
    headers.set("Cookie", `${COOKIE}=${cookie}`);
    const locale = request.nextUrl.searchParams.get("locale");
    if (locale && ["zh", "zh-TW", "en"].includes(locale)) headers.set("X-Fap-Locale", locale);
  }

  try {
    const upstream = await fetch(`${resolveApiBaseUrl()}/v0.3/orders/${orderNo}/waffo-browser`, {
      method, headers, cache: "no-store", redirect: "error", signal: AbortSignal.timeout(15000),
    });
    if (method === "GET" && upstream.ok) {
      return new Response(upstream.body, {
        status: 200, headers: { ...PRIVATE_HEADERS, "Content-Type": "application/json" },
      });
    }
    if (method === "POST" && upstream.status === 204) {
      const cookie = upstream.headers.get("set-cookie");
      if (cookie?.startsWith(`${COOKIE}=`)) {
        return new Response(null, { status: 204, headers: { ...PRIVATE_HEADERS, "Set-Cookie": cookie } });
      }
    }
    return new Response(null, { status: upstream.status === 404 ? 404 : 502, headers: PRIVATE_HEADERS });
  } catch {
    return new Response(null, { status: 502, headers: PRIVATE_HEADERS });
  }
}

export function POST(request: NextRequest, context: Context) {
  return forward(request, context, "POST");
}

export function GET(request: NextRequest, context: Context) {
  return forward(request, context, "GET");
}
