import fs from "node:fs";
import path from "node:path";
import { NextRequest } from "next/server";
import { afterEach, describe, expect, it, vi } from "vitest";

import { GET as llmsFullRoute } from "@/lib/seo/llmsFullRoute";
import { GET as llmsRoute } from "@/app/llms.txt/route";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { proxy as proxyHandler } from "@/proxy";

const ROOT = process.cwd();
const STAGING_HOST = "staging.fermatmind.com";
const STAGING_URL = `https://${STAGING_HOST}`;
const NOINDEX = "noindex, nofollow, noarchive";

function proxy(request: NextRequest) {
  const response = proxyHandler(request);
  if (response instanceof Promise) {
    throw new Error("Expected staging discoverability proxy paths to stay synchronous.");
  }
  return response;
}

function read(relPath: string): string {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("staging discoverability containment", () => {
  it("records the generated deindex fix report and no-mutation boundaries", () => {
    const report = JSON.parse(read("docs/seo/generated/discoverability-staging-deindex-fix-01.v1.json"));

    expect(report.task).toBe("DISCOVERABILITY-STAGING-DEINDEX-FIX-01");
    expect(report.staging_noindex_header_enabled).toBe(true);
    expect(report.staging_meta_noindex_enabled).toBe(true);
    expect(report.staging_self_canonical_disabled).toBe(true);
    expect(report.staging_robots_public_sitemap_disabled).toBe(true);
    expect(report.staging_sitemap_staging_urls_removed).toBe(true);
    expect(report.staging_llms_staging_urls_removed).toBe(true);
    expect(report.production_indexability_preserved).toBe(true);
    expect(report.production_canonical_preserved).toBe(true);
    expect(report.production_sitemap_preserved).toBe(true);
    expect(report.production_llms_preserved).toBe(true);
    expect(report.search_submission_performed).toBe(false);
    expect(report.baidu_console_mutation_performed).toBe(false);
    expect(report.dns_mutation_performed).toBe(false);
    expect(report.deploy_performed).toBe(false);
    expect(report.next_task).toBe("FRONTEND-DEPLOY-READINESS｜Deploy staging deindex fix");
  });

  it("adds noindex headers for staging HTML page responses without affecting production pages", () => {
    const staging = proxy(new NextRequest(`${STAGING_URL}/en/tests/mbti-personality-test-16-personality-types`));
    const production = proxy(
      new NextRequest("https://fermatmind.com/en/tests/mbti-personality-test-16-personality-types")
    );

    expect(staging.headers.get("x-robots-tag")).toBe(NOINDEX);
    expect(production.headers.get("x-robots-tag")).toBeNull();
  });

  it("retains the staging noindex header for the public World Edition portraits", () => {
    for (const locale of ["en", "zh", "zh-TW"]) {
      const portrait = `/${locale}/tests/explore/global-history-quiz/results/isaac-newton`;
      expect(proxy(new NextRequest(STAGING_URL + portrait)).headers.get("x-robots-tag")).toBe(NOINDEX);
      expect(proxy(new NextRequest("https://fermatmind.com" + portrait)).headers.get("x-robots-tag")).toBeNull();
    }
  });

  it("blocks staging robots from advertising a public staging sitemap", async () => {
    const response = proxy(new NextRequest(`${STAGING_URL}/robots.txt`));
    const body = await response.text();

    expect(response.status).toBe(200);
    expect(response.headers.get("x-robots-tag")).toBe(NOINDEX);
    expect(body).toContain("Disallow: /");
    expect(body).not.toContain("Sitemap:");
    expect(body).not.toContain(STAGING_HOST);
  });

  it("returns gone for staging sitemap and llms machine-readable surfaces", async () => {
    for (const pathname of ["/sitemap.xml", "/llms.txt", "/llms-full.txt"]) {
      const response = proxy(new NextRequest(`${STAGING_URL}${pathname}`));
      const body = await response.text();

      expect(response.status).toBe(410);
      expect(response.headers.get("x-robots-tag")).toBe(NOINDEX);
      expect(body).not.toContain(STAGING_HOST);
    }
  });

  it.each(["/sitemaps/career.xml", "/sitemaps/other.xml"])(
    "returns an uncached 410 for %s only on the staging host",
    async (pathname) => {
      const staging = proxy(new NextRequest(STAGING_URL + pathname));
      expect(staging.status).toBe(410);
      expect(staging.headers.get("x-robots-tag")).toBe(NOINDEX);
      expect(staging.headers.get("cache-control")).toBe("no-store, max-age=0");
      expect(await staging.text()).toBe("sitemap is unavailable on staging.\n");

      const production = proxy(new NextRequest("https://fermatmind.com" + pathname));
      expect(production.status).toBe(200);
      expect(production.headers.get("x-middleware-next")).toBe("1");
      expect(production.headers.get("x-robots-tag")).toBeNull();
    },
  );

  it("staging llms route handlers fail closed without listing staging URLs", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", STAGING_URL);

    for (const response of [await llmsRoute(), await llmsFullRoute()]) {
      const body = await response.text();

      expect(response.status).toBe(410);
      expect(response.headers.get("x-robots-tag")).toBe(NOINDEX);
      expect(body).not.toContain(STAGING_HOST);
    }
  });

  it("staging metadata cannot self-canonicalize and production remains indexable", () => {
    expect(read("lib/site.ts")).toContain("STAGING_SITE_HOSTS");
    expect(read("lib/site.ts")).toContain("STAGING_SITE_HOSTS.has(hostname)");
    expect(read("lib/site.ts")).toContain("? CANONICAL_SITE_URL : value");
    expect(read("app/(root)/layout.tsx")).toContain("isConfiguredStagingSiteUrl()");
    expect(read("app/(localized)/[locale]/layout.tsx")).toContain("isConfiguredStagingSiteUrl()");
    expect(read("app/(root)/layout.tsx")).toContain("index: false");
    expect(read("app/(localized)/[locale]/layout.tsx")).toContain("follow: false");
  });

  it("forces page-level staging metadata to noindex while keeping production pages indexable", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", STAGING_URL);

    const stagingMetadata = buildPageMetadata({
      locale: "en",
      pathname: "/en/tests/mbti-personality-test-16-personality-types",
      canonicalPathname: "/en/tests/mbti-personality-test-16-personality-types",
      canonicalRouteFamily: "test_detail",
      title: "MBTI Test",
      description: "MBTI test page.",
      alternatesByLocale: {
        en: "/en/tests/mbti-personality-test-16-personality-types",
        zh: "/zh/tests/mbti-personality-test-16-personality-types",
        xDefault: "/en/tests/mbti-personality-test-16-personality-types",
      },
    });

    expect(stagingMetadata.robots).toMatchObject({
      index: false,
      follow: false,
      noarchive: true,
      googleBot: {
        index: false,
        follow: false,
        noarchive: true,
      },
    });
    expect(stagingMetadata.alternates?.canonical).toBe(
      "https://fermatmind.com/en/tests/mbti-personality-test-16-personality-types"
    );

    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://fermatmind.com");

    const productionMetadata = buildPageMetadata({
      locale: "en",
      pathname: "/en/tests/mbti-personality-test-16-personality-types",
      canonicalPathname: "/en/tests/mbti-personality-test-16-personality-types",
      canonicalRouteFamily: "test_detail",
      title: "MBTI Test",
      description: "MBTI test page.",
      alternatesByLocale: {
        en: "/en/tests/mbti-personality-test-16-personality-types",
        zh: "/zh/tests/mbti-personality-test-16-personality-types",
        xDefault: "/en/tests/mbti-personality-test-16-personality-types",
      },
    });

    expect(productionMetadata.robots).toMatchObject({
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
      },
    });
    expect(productionMetadata.alternates?.canonical).toBe(
      "https://fermatmind.com/en/tests/mbti-personality-test-16-personality-types"
    );
  });

  it("staging host is denied in headers while production sitemap and llms routes remain configured", () => {
    const nextConfigSource = read("next.config.mjs");
    const llmsSource = read("app/llms.txt/route.ts");
    const llmsFullSource = read("lib/seo/llmsFullRoute.ts");

    expect(nextConfigSource).toContain('value: "staging.fermatmind.com"');
    expect(nextConfigSource).toContain('key: "X-Robots-Tag"');
    expect(llmsSource).toContain("isConfiguredStagingDiscoverability()");
    expect(llmsFullSource).toContain("isConfiguredStagingDiscoverability()");
    expect(llmsSource).toContain("getSiteUrlOrThrow()");
    expect(llmsFullSource).toContain("getSiteUrlOrThrow()");
  });
});
