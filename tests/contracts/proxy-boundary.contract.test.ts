import { afterEach, describe, expect, it, vi } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { NextRequest } from "next/server";
import * as testing from "next/experimental/testing/server";
import { config, proxy as proxyHandler } from "@/proxy";
import { CAREER_DETAIL_REQUEST_HEADER } from "@/lib/career/detailRuntime";
import { getCareerRequestRead } from "@/lib/career/requestHandoff";

const ROOT = process.cwd();

function readSource(relPath: string): string {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

function proxy(request: NextRequest) {
  const response = proxyHandler(request);
  if (response instanceof Promise) {
    throw new Error("Expected this proxy regression path to stay synchronous.");
  }
  return response;
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("proxy boundary contract", () => {
  it("follows archived public quiz links while preserving staging and answer privacy", () => {
    const slug = "time-of-year-context-reflection";
    for (const locale of ["en", "zh", "zh-TW"]) {
      const entry = `/${locale}/tests/explore/${slug}`;
      for (const pathname of [entry, `${entry}/results/mood-and-energy-across-the-year-reading`]) {
        const live = proxy(new NextRequest(`https://fermatmind.com${pathname}`));
        expect(live.headers.get("x-robots-tag")).toBe("noindex, follow, noarchive, nocache");
        expect(live.headers.get("cache-control")).toContain("no-store");
        const staging = proxy(new NextRequest(`https://staging.fermatmind.com${pathname}`));
        expect(staging.headers.get("x-robots-tag")).toContain("noindex, nofollow");
      }
      const take = proxy(new NextRequest(`https://fermatmind.com${entry}/take`));
      expect(take.headers.get("x-robots-tag")).toContain("noindex, nofollow");
      expect(take.headers.get("cache-control")).toContain("no-store");
    }
  });

  it("forwards all historical function profiles directly to the matching public guide", () => {
    for (const locale of ["en", "zh", "zh-TW"]) {
      for (const id of ["ni", "ne", "ti", "te", "fi", "fe", "si", "se"]) {
        const source = `https://example.com/${locale}/tests/explore/cognitive-functions-test/results/${id}?legacy=1`;
        const response = proxy(new NextRequest(source));
        expect(response.status).toBe(301);
        expect(response.headers.get("location")).toBe(`https://example.com/${locale}/tests/jung-cognitive-functions-test/results/${id}`);
      }
    }
  });

  it("redirects only known cognitive entry points without API reads", () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    for (const locale of ["en", "zh", "zh-TW"]) {
      for (const path of ["jung-cognitive-functions", "explore/cognitive-functions-test", "play/cognitive-functions-test"]) {
        for (const suffix of ["", "/take", "/results/ni"]) {
          const response = proxy(new NextRequest(`https://example.com/${locale}/tests/${path}${suffix}`));
          if (!suffix.includes("results") || path.startsWith("explore/")) {
            expect(response.status).toBe(301);
            expect(response.headers.get("location")).toContain(`/${locale}/tests/jung-cognitive-functions-test`);
            continue;
          }
          expect(response.status).toBe(404);
          expect(response.headers.get("x-robots-tag")).toContain("noindex");
          expect(response.headers.get("location")).toBeNull();
        }
      }
    }
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("retires every old MBTI career detail identity before any API read", () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    for (const locale of ["en", "zh", "zh-TW", ""]) {
      for (const first of "ie") for (const second of "ns") for (const third of "tf") for (const fourth of "jp") {
        for (const suffix of ["", "-a", "-t"]) {
          const path = `${locale ? `/${locale}` : ""}/career/recommendations/mbti/${first}${second}${third}${fourth}${suffix}`;
          // Next's two exact INTJ redirects run ahead of Proxy.
          if ((locale === "zh" || locale === "en") && path.endsWith("/intj")) continue;
          const response = proxy(new NextRequest(`https://example.com${path}?carryover_focus_key=growth.weekly_experiments`));
          expect(response.status, path).toBe(410);
          expect(response.headers.get("location"), path).toBeNull();
          expect(response.headers.get("x-robots-tag"), path).toContain("noindex");
        }
      }
    }
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it.each(["en", "zh"])("returns the authoritative held status for the %s software developers route", async (locale) => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      expect(String(input)).toContain("/api/v0.5/career/jobs/software-developers");
      expect(new URL(String(input)).searchParams.get("projection_contract")).toBe("career.detail.page.v1");
      expect(init?.method).toBe("GET");
      return new Response(null, { status: 404 });
    });
    vi.stubGlobal("fetch", fetchMock);

    const response = await proxyHandler(
      new NextRequest(`https://example.com/${locale}/career/jobs/software-developers`),
    );

    expect(response.status).toBe(404);
    expect(response.headers.get("x-robots-tag")?.toLowerCase()).toContain("noindex");
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(fetchMock).toHaveBeenCalledOnce();
    expect(fetchMock.mock.calls[0]?.[1]?.method).toBe("GET");
  });

  it.each(["en", "zh"])("leaves mismatched Current identities to the page contract error in %s", async locale => {
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({bundle_version: "career.detail.page.v1", identity: {canonical_slug: "librarians"}})));
    const response = await proxyHandler(new NextRequest(`https://example.com/${locale}/career/jobs/librarians-and-media-collections-specialists`));
    expect(response.headers.get("location")).toBeNull();
    expect(response.status).toBe(200);
  });

  it.each(["en", "zh"])("keeps same-identity Current case normalization before streaming in %s", async locale => {
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({bundle_version: "career.detail.page.v1", identity: {canonical_slug: "actors"}})));
    const response = await proxyHandler(new NextRequest(`https://example.com/${locale}/career/jobs/Actors?utm=a`));
    expect(response.status).toBe(308);
    expect(response.headers.get("location")).toBe(`https://example.com/${locale}/career/jobs/actors?utm=a`);
  });

  it.each(["en", "zh"])("handles a legacy presence-shaped response without redirecting mismatched Current identities in %s", async locale => {
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({bundle_version: "career.detail.presence.v1", identity: {canonical_slug: "librarians"}})));
    const mismatch = await proxyHandler(new NextRequest(`https://example.com/${locale}/career/jobs/librarians-and-media-collections-specialists`));
    expect(mismatch.headers.get("location")).toBeNull();
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({bundle_version: "career.detail.presence.v1", identity: {canonical_slug: "actors"}})));
    const normalized = await proxyHandler(new NextRequest(`https://example.com/${locale}/career/jobs/Actors?utm=a`));
    expect(normalized.status).toBe(308);
    expect(normalized.headers.get("location")).toBe(`https://example.com/${locale}/career/jobs/actors?utm=a`);
  });

  it("hands the page read to the renderer under a new server nonce", async () => {
    const payload = { bundle_version: "career.detail.page.v1", identity: { canonical_slug: "actors" } };
    const fetchMock = vi.fn(async () => Response.json(payload));
    vi.stubGlobal("fetch", fetchMock);

    const response = await proxyHandler(new NextRequest("https://example.com/en/career/jobs/actors", {
      headers: { [CAREER_DETAIL_REQUEST_HEADER]: "untrusted-value" },
    }));
    const id = response.headers.get(`x-middleware-request-${CAREER_DETAIL_REQUEST_HEADER}`);
    expect(id).toBeTruthy();
    expect(id).not.toBe("untrusted-value");
    expect(getCareerRequestRead(id!, "en", "actors")).toEqual({ payload });
    expect(getCareerRequestRead(id!, "zh", "actors")).toBeUndefined();
    expect(getCareerRequestRead("untrusted-value", "en", "actors")).toBeUndefined();
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it.each([410, 503])("preserves authoritative absence versus temporary probe failures (%s)", async status => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response(null, {status})));
    const response = await proxyHandler(new NextRequest("https://example.com/zh/career/jobs/actors"));
    expect(response.status).toBe(status === 410 ? 410 : 200);
    expect(response.headers.get("location")).toBeNull();
  });

  it.each(["en", "zh"])("redirects a backend-resolved alias before streaming in %s", async (locale) => {
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({
      identity: { canonical_slug: "librarians" },
    })));
    const response = await proxyHandler(new NextRequest(
      `https://example.com/${locale}/career/jobs/legacy-library-role?utm=a`,
    ));
    expect(response.status).toBe(308);
    expect(response.headers.get("location")).toBe(`https://example.com/${locale}/career/jobs/librarians?utm=a`);
  });

  it.each(["librarians", "https://evil.example", "../librarians", "", null])(
    "does not redirect a canonical or unsafe backend identity: %s", async (canonicalSlug) => {
      vi.stubGlobal("fetch", vi.fn(async () => Response.json({ identity: { canonical_slug: canonicalSlug } })));
      const response = await proxyHandler(new NextRequest("https://example.com/en/career/jobs/librarians"));
      expect(response.headers.get("location")).toBeNull();
    },
  );

  it("matches content roots and machine discoverability endpoints", () => {
    expect(testing.unstable_doesMiddlewareMatch({ config, nextConfig: {}, url: "/articles" })).toBe(true);
    expect(testing.unstable_doesMiddlewareMatch({ config, nextConfig: {}, url: "/career" })).toBe(true);
    expect(testing.unstable_doesMiddlewareMatch({ config, nextConfig: {}, url: "/topics" })).toBe(true);
    expect(testing.unstable_doesMiddlewareMatch({ config, nextConfig: {}, url: "/personality" })).toBe(true);

    expect(testing.unstable_doesMiddlewareMatch({ config, nextConfig: {}, url: "/robots.txt" })).toBe(true);
    expect(testing.unstable_doesMiddlewareMatch({ config, nextConfig: {}, url: "/sitemap.xml" })).toBe(true);
    expect(testing.unstable_doesMiddlewareMatch({ config, nextConfig: {}, url: "/llms.txt" })).toBe(true);
  });

  it("redirects locale-less legacy types routes into the localized personality hub", () => {
    const response = proxy(
      new NextRequest("https://example.com/types/intj?utm=a", {
        headers: {
          "accept-language": "zh-CN,zh;q=0.9,en;q=0.8",
        },
      })
    );

    expect(response.status).toBe(308);
    expect(response.headers.get("location")).toBe("https://example.com/zh/personality/intj-a?utm=a");
  });

  it("forces locale-less content roots to chinese for china country traffic", () => {
    const response = proxy(
      new NextRequest("https://example.com/career?utm=a", {
        headers: {
          cookie: "fm_locale=en",
          "cf-ipcountry": "CN",
          "accept-language": "en-US,en;q=0.9",
        },
      })
    );

    expect(response.status).toBe(308);
    expect(response.headers.get("location")).toBe("https://example.com/zh/career?utm=a");
  });

  it("redirects localized types detail pages into localized personality detail pages", () => {
    const response = proxy(new NextRequest("https://example.com/en/types/intj"));

    expect(response.status).toBe(308);
    expect(response.headers.get("location")).toBe("https://example.com/en/personality/intj-a");
  });

  it("keeps professions retired with 410 and noindex", () => {
    const response = proxy(new NextRequest("https://example.com/en/professions"));

    expect(response.status).toBe(410);
    expect(response.headers.get("x-robots-tag")?.toLowerCase()).toContain("noindex");
  });

  it("bypasses anon-id side effects for static asset paths", () => {
    const response = proxy(new NextRequest("https://example.com/site.webmanifest"));

    expect(response.headers.get("set-cookie")).toBeNull();
    expect(response.headers.get("x-middleware-request-x-anon-id")).toBeNull();
  });

  it("creates anon-id state when missing and forwards it to the request", () => {
    vi.spyOn(globalThis.crypto, "randomUUID").mockReturnValue("proxy-anon-id");

    const response = proxy(new NextRequest("https://example.com/en/tests/mbti-personality-test-16-personality-types/take"));

    expect(response.cookies.get("fap_anonymous_id_v1")?.value).toBe("proxy-anon-id");
    expect(response.headers.get("x-middleware-override-headers")).toContain("x-anon-id");
    expect(response.headers.get("x-middleware-request-x-anon-id")).toBe("proxy-anon-id");
  });

  it("reuses cookie anon-id and keeps take pages noindexed", () => {
    const response = proxy(
      new NextRequest("https://example.com/en/tests/mbti-personality-test-16-personality-types/take", {
        headers: {
          cookie: "fap_anonymous_id_v1=known-anon",
        },
      })
    );

    expect(response.headers.get("set-cookie")).toBeNull();
    expect(response.headers.get("x-middleware-request-x-anon-id")).toBe("known-anon");
    expect(response.headers.get("x-robots-tag")?.toLowerCase()).toContain("noindex");
  });

  it.each(["mbti", "riasec", "big5", "big5/compare", "enneagram", "eq"])(
    "serves Taiwan history %s with private response headers",
    (route) => {
      const response = proxy(new NextRequest(`https://example.com/zh-TW/history/${route}`));
      expect(response.status).toBe(200);
      expect(response.headers.get("cache-control")).toContain("no-store");
      expect(response.headers.get("referrer-policy")).toBe("no-referrer");
      expect(response.headers.get("x-robots-tag")).toContain("noindex");
      expect(response.headers.get("x-middleware-request-x-fm-private-analytics-suppressed")).toBe("true");
    },
  );

  it("marks private route requests for server-side analytics bootstrap suppression", () => {
    for (const url of [
      "https://example.com/zh/orders/lookup?orderNo=SYNTHETIC_DO_NOT_USE",
      "https://example.com/zh/orders/SYNTHETIC_DO_NOT_USE",
      "https://example.com/zh/result/SYNTHETIC_DO_NOT_USE",
      "https://example.com/zh/share/SYNTHETIC_DO_NOT_USE",
      "https://example.com/en/result/SYNTHETIC_DO_NOT_USE",
      "https://example.com/en/orders/lookup?orderNo=SYNTHETIC_DO_NOT_USE",
      "https://example.com/en/share/SYNTHETIC_DO_NOT_USE",
      ...["zh", "zh-TW", "en"].flatMap(locale => ["", "/report"].map(suffix =>
        `https://example.com/${locale}/career/assessment/result/11111111-2222-4333-8444-555555555555${suffix}`,
      )),
    ]) {
      const response = proxy(new NextRequest(url));

      expect(response.headers.get("x-middleware-request-x-fm-private-analytics-suppressed"), url).toBe("true");
      expect(response.headers.get("x-robots-tag")?.toLowerCase(), url).toContain("noindex");
      expect(response.headers.get("x-robots-tag")?.toLowerCase(), url).toContain("nocache");
      expect(response.headers.get("cache-control")?.toLowerCase(), url).toContain("no-store");
      expect(response.headers.get("referrer-policy"), url).toBe("no-referrer");
    }
  });

  it("limits the iOS WeChat document compatibility signal to private result pages", () => {
    const header = "x-fm-wechat-ios-result-root";
    const result = "https://example.com/zh/result/SYNTHETIC_DO_NOT_USE";
    const checks = [
      [result, "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) MicroMessenger/8.0", "true"],
      [result, "Mozilla/5.0 (Linux; Android 13; wv) MicroMessenger/8.0", null],
      [result, "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) Safari/605.1", null],
      ["https://example.com/zh/tests", "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) MicroMessenger/8.0", null],
    ] as const;
    for (const [url, userAgent, expected] of checks) {
      const request = new NextRequest(url, { headers: { "user-agent": userAgent, [header]: "caller-supplied" } });
      const response = proxy(request);
      expect(response.headers.get(`x-middleware-request-${header}`)).toBe(expected);
    }
  });

  it("does not mark public indexable pages for analytics bootstrap suppression", () => {
    for (const url of [
      "https://example.com/",
      "https://example.com/zh/tests",
      "https://example.com/zh/tests/mbti-personality-test-16-personality-types",
      "https://example.com/zh/tests/holland-career-interest-test-riasec",
      "https://example.com/zh/articles",
      "https://example.com/zh/personality",
    ]) {
      const response = proxy(new NextRequest(url));

      expect(response.headers.get("x-middleware-request-x-fm-private-analytics-suppressed"), url).toBeNull();
    }
  });

  it("reuses cookie anon-id on exact test landing pages for rollout consistency", () => {
    const response = proxy(
      new NextRequest("https://example.com/en/tests/mbti-personality-test-16-personality-types", {
        headers: {
          cookie: "fap_anonymous_id_v1=known-landing-anon",
        },
      })
    );

    expect(response.headers.get("set-cookie")).toBeNull();
    expect(response.headers.get("x-middleware-override-headers")).toContain("x-anon-id");
    expect(response.headers.get("x-middleware-request-x-anon-id")).toBe("known-landing-anon");
  });

  it("creates proxy-owned anon identity for test landing pages when absent", () => {
    vi.spyOn(globalThis.crypto, "randomUUID").mockReturnValue("proxy-landing-id");

    const response = proxy(new NextRequest("https://example.com/en/tests/mbti-personality-test-16-personality-types"));

    expect(response.cookies.get("fap_anonymous_id_v1")?.value).toBe("proxy-landing-id");
    expect(response.headers.get("x-middleware-request-x-anon-id")).toBe("proxy-landing-id");
  });

  it("does not attach anon identity to tests category pages", () => {
    const response = proxy(
      new NextRequest("https://example.com/en/tests/category/personality", {
        headers: {
          cookie: "fap_anonymous_id_v1=known-category-anon",
          "x-anon-id": "caller-controlled-id",
        },
      })
    );

    expect(response.headers.get("x-middleware-request-x-anon-id")).toBeNull();
    expect(response.headers.get("x-middleware-override-headers") ?? "").not.toContain("x-anon-id");
    expect(response.cookies.get("fap_anonymous_id_v1")).toBeUndefined();
  });

  it("does not persist caller-supplied anon-id headers", () => {
    vi.spyOn(globalThis.crypto, "randomUUID").mockReturnValue("proxy-generated-id");

    const response = proxy(
      new NextRequest("https://example.com/en/tests/mbti-personality-test-16-personality-types/take", {
        headers: {
          "x-anon-id": "caller-controlled-id",
        },
      })
    );

    expect(response.cookies.get("fap_anonymous_id_v1")?.value).toBe("proxy-generated-id");
    expect(response.headers.get("x-middleware-request-x-anon-id")).toBe("proxy-generated-id");
    expect(response.headers.get("x-middleware-request-x-anon-id")).not.toBe("caller-controlled-id");
  });

  it("keeps ordinary page routes sanitized when callers supply anon-id headers", async () => {
    const response = await proxyHandler(
      new NextRequest("https://example.com/en/articles/career-fit", {
        headers: {
          "x-anon-id": "caller-controlled-id",
        },
      })
    );

    expect(response.headers.get("x-middleware-request-x-anon-id")).toBeNull();
    expect(response.headers.get("x-middleware-override-headers") ?? "").not.toContain("x-anon-id");
    expect(response.cookies.get("fap_anonymous_id_v1")).toBeUndefined();
  });

  it("does not keep anonymous identity plumbing for retired SBTI fun routes", () => {
    const response = proxy(new NextRequest("https://example.com/zh/fun/sbti/result"));

    expect(response.headers.get("x-middleware-request-x-anon-id")).toBeNull();
    expect(response.headers.get("x-middleware-override-headers") ?? "").not.toContain("x-anon-id");
    expect(response.cookies.get("fap_anonymous_id_v1")).toBeUndefined();
  });

  it("forwards cookie-derived anon identity through same-origin attempt API proxy paths", () => {
    const response = proxy(
      new NextRequest("https://example.com/api/v0.3/attempts/submit", {
        headers: {
          cookie: "fap_anonymous_id_v1=known-api-anon",
          "x-anon-id": "caller-controlled-id",
        },
      })
    );

    expect(response.headers.get("x-middleware-override-headers")).toContain("x-anon-id");
    expect(response.headers.get("x-middleware-request-x-anon-id")).toBe("known-api-anon");
    expect(response.headers.get("x-middleware-request-x-anon-id")).not.toBe("caller-controlled-id");
    expect(response.headers.get("set-cookie")).toBeNull();
  });

  it("creates proxy-owned anon identity for report API proxy paths when absent", () => {
    vi.spyOn(globalThis.crypto, "randomUUID").mockReturnValue("proxy-api-generated-id");

    const response = proxy(new NextRequest("https://example.com/api/v0.3/attempts/attempt-1/report-access"));

    expect(response.cookies.get("fap_anonymous_id_v1")?.value).toBe("proxy-api-generated-id");
    expect(response.headers.get("x-middleware-request-x-anon-id")).toBe("proxy-api-generated-id");
  });

  it("replaces malformed anon cookies before forwarding identity", () => {
    vi.spyOn(globalThis.crypto, "randomUUID").mockReturnValue("proxy-recovered-id");

    const response = proxy(
      new NextRequest("https://example.com/en/tests/mbti-personality-test-16-personality-types/take", {
        headers: {
          cookie: "fap_anonymous_id_v1=<script>",
        },
      })
    );

    expect(response.cookies.get("fap_anonymous_id_v1")?.value).toBe("proxy-recovered-id");
    expect(response.headers.get("x-middleware-request-x-anon-id")).toBe("proxy-recovered-id");
  });

  it("keeps rollout gates independent from request anonymous identity", () => {
    const landingSource = readSource("app/(localized)/[locale]/tests/[slug]/page.tsx");
    const takeSource = readSource("app/(localized)/[locale]/tests/[slug]/take/page.tsx");

    expect(landingSource).not.toContain("resolveRequestAnonId");
    expect(takeSource).not.toContain("resolveRequestAnonId");
    expect(landingSource).not.toMatch(/resolveScaleRollout\(\{[\s\S]*?anonId[\s\S]*?\}\)/);
    expect(takeSource).not.toMatch(/resolveScaleRollout\(\{[\s\S]*?anonId[\s\S]*?\}\)/);
  });
});
