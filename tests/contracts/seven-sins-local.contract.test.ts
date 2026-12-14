import { expect, it, vi } from "vitest";
import {
  active,
  environmentPins,
  languages,
  locations,
  objects,
  test,
  article,
  match,
  origin,
  slug,
} from "@/lib/sevenSinsLocal/registry";
import { renderToStaticMarkup } from "react-dom/server";
import { languageLinks, peers } from "@/lib/sevenSinsLocal/alternates";
import { content } from "@/lib/sevenSinsLocal/content";
import { isConfiguredStagingSiteUrl } from "@/lib/site";
import { NextRequest } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
vi.mock("next/cache", async (original) => ({
  ...(await original<typeof import("next/cache")>()),
  revalidatePath: vi.fn(),
  revalidateTag: vi.fn(),
}));
vi.mock("@/lib/security/contentReleaseRevalidationAuth", () => ({
  authenticateContentReleaseRevalidation: vi.fn(async () => ({ ok: true })),
}));
import {
  POST,
  collectPathDecisions,
} from "@/lib/contentRelease/revalidateRoute";
it("binds reviewed article IDs and revisions to an exact site and API pair", () => {
  const site = "https://staging.fermatmind.com";
  const api = "https://staging-api.fermatmind.com";
  const productionApi = "https://api.fermatmind.com";
  expect(environmentPins(site, productionApi)).toEqual({});
  expect(environmentPins(origin, api)).toEqual({});
  expect(environmentPins(undefined, api)).toEqual({});
  languages.slice(0, 8).forEach((l, i) => {
    expect(environmentPins(origin, productionApi)[l]).toEqual([
      890 + i,
      2674 + i,
    ]);
    expect(environmentPins(site, api)[l]).toEqual([417 + i, 974 + i]);
  });
});
it("exposes only released, equivalent public objects", () => {
  expect(locations([])).toEqual([]);
  expect(new Set(locations(languages)).size).toBe(126);
  for (const suffix of objects) {
    const map = peers(suffix, languages)!;
    expect(Object.keys(map)).toHaveLength(18);
    expect(map["x-default"]).toBe(origin + "/en" + suffix);
    expect(map["zh-Hans"]).toBe(origin + "/zh" + suffix);
    expect(map["zh-Hant"]).toBe(origin + "/zh-TW" + suffix);
    for (const l of languages) {
      const path = "/" + l + suffix;
      expect(map[l]).toBe(origin + path);
      expect(match(path, languages)).toEqual({ lang: l, suffix });
      expect(match(path, [])).toBeNull();
    }
  }
  for (const path of [
    "/es",
    "/es/tests",
    "/es/articles",
    "/ES" + test,
    "/es" + test + "/results/private",
    "/es" + article + "-2",
    "/ar-SA" + test,
  ])
    expect(match(path, languages)).toBeNull();
  expect(peers(test + "/take", languages)).toBeUndefined();
});
it.each(languages)(
  "validates %s copy and publication scope",
  async (locale) => {
    const { copy } = await content(locale);
    const segmenter = new Intl.Segmenter(locale);
    const max = {
      es: 12,
      pt: 12,
      de: 14,
      fr: 13,
      it: 13,
      id: 14,
      tr: 13,
      pl: 14,
      ja: 6,
      ko: 7,
      th: 10,
      vi: 12,
      ru: 14,
      ar: 12,
    };
    expect(new Set(copy.questions).size).toBe(28);
    expect(copy.faq.every((f) => f.q && f.a)).toBe(true);
    for (const pair of copy.pairs) {
      for (const label of [pair.shortSin, pair.shortVirtue]) {
        expect(label.trim()).toBeTruthy();
        expect([...segmenter.segment(label)].length).toBeLessThanOrEqual(
          max[locale],
        );
      }
      expect(pair.sections.every((s) => s.title && s.paragraphs.length)).toBe(
        true,
      );
    }
    const path = "/" + locale + article;
    const payload = {
      content: {
        type: "article",
        slug,
        locale,
        source_article_id: isConfiguredStagingSiteUrl() ? 293 : 298,
        org_id: 0,
        translation_group_id: slug,
        published_revision_id: 1,
      },
      cache_signal: { paths: [path, "/sitemap.xml"] },
    };
    expect(collectPathDecisions(payload).accepted).toEqual(
      payload.cache_signal.paths,
    );
    for (const patch of [
      { source_article_id: 299 },
      { locale: "es-MX" },
      { locale: "ES" },
      { locale: "ar-SA" },
      { locale: "" },
      { slug: "unrelated" },
      { org_id: 1 },
      { published_revision_id: 0 },
      { translation_group_id: "other" },
    ]) {
      expect(
        collectPathDecisions({
          ...payload,
          content: { ...payload.content, ...patch },
        }).accepted,
      ).toEqual([]);
    }
    payload.cache_signal.paths.push("/en" + article);
    expect(collectPathDecisions(payload).accepted).toEqual([]);
  },
);

it("checks the published revision and both copies of the approved digest", async () => {
  const { approvedVersion } = await import("@/lib/sevenSinsLocal/article");
  const { reviewedBodies, releasedRevisions } = await import(
    "@/lib/sevenSinsLocal/registry"
  );
  const { createHash } = await import("node:crypto");
  const hash = reviewedBodies.es;
  const before = releasedRevisions.es;
  try {
    const marker = {
      revision_id: 27,
      body_sha256: createHash("sha256").update("approved").digest("hex"),
    };
    reviewedBodies.es = marker.body_sha256;
    releasedRevisions.es = 27;
    expect(approvedVersion("es", 27, "approved", marker)).toBe(true);
    expect(approvedVersion("es", 28, "approved", marker)).toBe(false);
    expect(approvedVersion("es", 27, "stale", marker)).toBe(false);
    expect(
      approvedVersion("es", 27, "approved", {
        ...marker,
        body_sha256: "stale",
      }),
    ).toBe(false);
    expect(
      approvedVersion("es", 27, "approved", { ...marker, revision_id: 26 }),
    ).toBe(false);
  } finally {
    reviewedBodies.es = hash;
    if (before === undefined) delete releasedRevisions.es;
    else releasedRevisions.es = before;
  }
});

it("removes stale article locations and inbound XML links and restores only live versions", async () => {
  const {
    buildPublicSitemapEntries,
    buildCompletePublicSitemapEntries,
    fetchBackendPublicSitemapSource,
  } = await import("@/lib/seo/publicSitemap");
  const posts = await import("@/lib/sevenSinsLocal/article");
  const live = vi.spyOn(posts, "liveArticles");
  const url = (l: string) => origin + "/" + l + article;
  const items = [
    ...["en", "zh", "zh-TW", "es", "pt"].map((l) => ({ loc: url(l) })),
    { loc: "" },
    { loc: null },
    { loc: "https://example.com/es" + article },
    { loc: url("es") + "?draft=1" },
    { loc: url("pt") + "#fragment" },
    {},
  ];
  vi.stubEnv("NODE_ENV", "development");
  vi.stubEnv("SINS_LOCAL_PREVIEW", "1");
  vi.stubGlobal("fetch", async () => Response.json({ items }));
  try {
    for (const valid of [false, true, false]) {
      live.mockResolvedValue(valid ? ["pt", "es"] : ["pt"]);
      const all = buildCompletePublicSitemapEntries(
        buildPublicSitemapEntries(await fetchBackendPublicSitemapSource()),
      );
      const same = all.filter((e) => e.loc.endsWith(article));
      expect(same.some((e) => e.loc === url("es"))).toBe(valid);
      expect(same.some((e) => e.loc === url("pt"))).toBe(true);
      for (const row of same) {
        expect(row.alternates?.pt).toBe(url("pt"));
        expect(row.alternates?.es).toBe(valid ? url("es") : undefined);
      }
    }
  } finally {
    live.mockRestore();
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  }
});

it("never promotes raw backend quiz paths or internal rewrite URLs", async () => {
  const { buildPublicSitemapEntries } = await import("@/lib/seo/publicSitemap");
  const invalid = [
    "/es" + test,
    "/es" + test + "/take",
    "/es" + test + "/results/not-valid",
    "/ar-SA" + test,
    "/es-MX" + test,
    "/es" + test.replace("/explore/", "/play/"),
    "/es" + test + "?result=1",
    "/sins-local/es" + test,
    "/ar-SA" + article,
    "/es" + article + "/private",
  ];
  const items = invalid.map((path) => ({ loc: origin + path }));
  expect(
    buildPublicSitemapEntries({
      items: [...items, { loc: origin + "/es" + article }],
    }).map((entry) => entry.loc),
  ).toEqual(active().includes("es") ? [origin + "/es" + article] : []);
  vi.stubEnv("NODE_ENV", "development");
  vi.stubEnv("SINS_LOCAL_PREVIEW", "1");
  try {
    expect(buildPublicSitemapEntries({ items })).toEqual([]);
  } finally {
    vi.unstubAllEnvs();
  }
});

it("rejects malformed signed article receipts before any invalidation", async () => {
  const content = {
    slug,
    type: "article",
    locale: "es",
    org_id: 0,
    source_article_id: isConfiguredStagingSiteUrl() ? 293 : 298,
    translation_group_id: slug,
    published_revision_id: 42,
  };
  for (const signal of [
    { ...content, type: "article ", locale: "es-MX" },
    { slug: slug.toUpperCase(), type: "article", locale: "es-MX" },
    { ...content, locale: "es-MX" },
    { ...content, locale: "en" },
    { ...content, org_id: 2 },
    { ...content, translation_group_id: "unrelated" },
  ]) {
    const request = new NextRequest(origin + "/api/internal/revalidate", {
      method: "POST",
      body: JSON.stringify({
        content: signal,
        cache_signal: { paths: ["/es" + article] },
      }),
    });
    const response = await POST(request);
    expect(response.status).toBe(400);
    expect(await response.json()).toMatchObject({
      revalidated_paths: [],
      invalidated_tags: [],
    });
  }
  for (const path of [
    "/es" + article + "/",
    "/es" + article + "?q=1",
    "/en" + article,
    "/sitemap.xml",
    "/es-MX" + article,
  ]) {
    const response = await POST(
      new NextRequest(origin + "/api/internal/revalidate", {
        method: "POST",
        body: JSON.stringify({
          content: { ...content, locale: "en" },
          cache_signal: { paths: [path] },
        }),
      }),
    );
    expect(response.status).toBe(400);
    expect(await response.json()).toMatchObject({
      revalidated_paths: [],
      invalidated_tags: [],
    });
  }
  for (const locale of ["en", "zh-CN", "zh-TW"]) {
    const segment = locale === "zh-CN" ? "zh" : locale;
    const detail = "/" + segment + article;
    const result = collectPathDecisions({
      content: { slug, locale, type: "article" },
      cache_signal: { paths: [detail, "/sitemap.xml"] },
    });
    expect(result.accepted).toContain(detail);
  }
  expect(revalidatePath).not.toHaveBeenCalled();
  expect(revalidateTag).not.toHaveBeenCalled();
});
it.each(languages)(
  "ships the complete localized result dictionary for %s",
  async (locale) => {
    const { copy } = await content(locale);
    const { report: r } = copy;
    expect(
      new Set([r.same, r.tied, r.cross, r.light, r.shadow, r.even]).size,
    ).toBe(6);
    expect(new Set([r.both, r.lightLabel, r.shadowLabel]).size).toBe(3);
    expect(new Set([r.bothEx, r.lightEx, r.shadowEx]).size).toBe(3);
    expect(Object.values(r).every((value) => value.trim())).toBe(true);
    expect(JSON.stringify(copy)).not.toMatch(
      /FermatMind Editorial|\bSeven (Deadly )?Sins\b|\bYour Results\b/i,
    );
    for (const pair of copy.pairs) {
      expect(pair.sections).toHaveLength(8);
      expect(
        pair.sections.every(
          (s) => s.title.trim() && s.paragraphs.every((t) => t.trim()),
        ),
      ).toBe(true);
      expect(
        [pair.sin, pair.virtue, pair.scene, pair.hook, pair.title].every((v) =>
          v.trim(),
        ),
      ).toBe(true);
    }
  },
);

it.each([
  ["https://staging.fermatmind.com", 293, 298],
  ["https://fermatmind.com", 298, 293],
] as const)(
  "binds the group to the configured site %s, independently of the incoming host",
  (site, allowed, denied) => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", site);
    try {
      for (const locale of languages) {
        const path = "/" + locale + article;
        const signal = (source_article_id: number) => ({
          content: {
            type: "article",
            slug,
            locale,
            org_id: 0,
            source_article_id,
            translation_group_id: slug,
            published_revision_id: 1,
          },
          cache_signal: { paths: [path] },
        });
        for (const requestOrigin of [
          origin,
          "https://staging.fermatmind.com",
        ]) {
          expect(
            collectPathDecisions(signal(allowed), requestOrigin).accepted,
          ).toEqual([path]);
          expect(
            collectPathDecisions(signal(denied), requestOrigin).accepted,
          ).toEqual([]);
        }
      }
    } finally {
      vi.unstubAllEnvs();
    }
  },
);

it("only returns Gone for tests and articles child maps on the staging host", async () => {
  const { proxy } = await import("@/proxy");
  for (const path of ["/sitemaps/tests.xml", "/sitemaps/articles.xml"]) {
    for (const host of ["staging.fermatmind.com", "fermatmind.com"]) {
      const response = await proxy(
        new NextRequest("https://" + host + path, { headers: { host } }),
      );
      expect(response.status === 410).toBe(host === "staging.fermatmind.com");
    }
  }
});

it("removes only the mismatched language from all public objects and take", async () => {
  const { readArticle, liveArticles } = await import(
    "@/lib/sevenSinsLocal/article"
  );
  const { reviewedBodies, receipts: pinned } = await import(
    "@/lib/sevenSinsLocal/registry"
  );
  const { createHash } = await import("node:crypto");
  const saved = { ...reviewedBodies };
  const base = isConfiguredStagingSiteUrl()
    ? "https://staging.fermatmind.com"
    : origin;
  const source = isConfiguredStagingSiteUrl() ? 293 : 298;
  const body = "contenido";
  const hash = createHash("sha256").update(body).digest("hex");
  let bad = "";
  vi.stubEnv("NODE_ENV", "development");
  vi.stubEnv("SINS_LOCAL_PREVIEW", "1");
  const savedPins = { ...pinned };
  const fixture = (lang: string) => {
    const url = base + "/" + lang + article;
    const author = { "@type": "Organization", name: "FermatMind Editorial" };
    const eligible = {
      current_locale: lang,
      eligible_locales: ["es", "pt"],
      alternates: { es: base + "/es" + article, pt: base + "/pt" + article },
    };
    if (lang === "es") {
      if (bad === "locale") eligible.current_locale = "pt";
      if (bad === "membership") eligible.eligible_locales = ["pt"];
      if (bad === "self") eligible.alternates.es = eligible.alternates.pt;
    }
    return {
      article: {
        slug,
        locale: lang,
        org_id: 0,
        translation_group_id: slug,
        source_article_id: source,
        published_revision_id: 1,
        content_md: body,
        is_public: true,
        is_indexable: true,
        cover_image_alt: "foto",
        cover_image_url: "https://assets.fermatmind.com/image",
        author_name: author.name,
        seo_meta: { locale: lang, seo_title: lang, seo_description: lang },
      },
      meta: {
        title: lang,
        description: lang,
        canonical: url,
        robots: "index,follow",
        sins_publication: { revision_id: 1, body_sha256: hash },
        article_authority_v1: {
          published_revision_backed: true,
          alternate_eligibility: eligible,
          structured_data_eligibility: { article: { enabled: true } },
          structured_data_fragments: { article: { url, author } },
        },
      },
    };
  };
  pinned.ja = [1, 1];
  const read = vi.fn(async (input: string) => {
    expect(new URL(input, origin).searchParams.get("seven_sins")).toBe(
      "translations-v1",
    );
    if (bad === "network") throw Error("offline");
    return Response.json({
      seven_sins_v1: { es: fixture("es"), pt: fixture("pt"), ja: {} },
    });
  });
  vi.stubGlobal("fetch", read);
  try {
    reviewedBodies.es = reviewedBodies.pt = hash;
    await Promise.all(Array.from({ length: 50 }, () => liveArticles()));
    expect(read).toHaveBeenCalledTimes(1);
    bad = "network";
    expect(await liveArticles()).toEqual([]);
    bad = "";
    expect(await liveArticles()).toEqual(["es", "pt"]);
    for (bad of ["locale", "membership", "self"]) {
      expect(await readArticle("es")).toBeNull();
      const live = await liveArticles();
      expect(live).toEqual(["pt"]);
      for (const suffix of [...objects, test + "/take"]) {
        expect(match("/es" + suffix, live)).toBeNull();
        expect(match("/pt" + suffix, live)?.lang).toBe("pt");
      }
    }
  } finally {
    if (!savedPins.ja) delete pinned.ja;
    Object.assign(pinned, savedPins);
    Object.assign(reviewedBodies, saved);
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  }
});

it("isolates unpublished language routes and never exposes private states", () => {
  for (const locale of languages.slice(8)) {
    for (const suffix of [...objects, test + "/take"]) {
      expect(match("/" + locale + suffix, languages.slice(0, 8))).toBeNull();
      expect(match("/" + locale + suffix, languages)?.lang).toBe(locale);
    }
    expect(locations(languages)).not.toContain("/" + locale + test + "/take");
  }
});

it("binds staging six-language receipts", () => {
  const pins = environmentPins(
    "https://staging.fermatmind.com",
    "https://staging-api.fermatmind.com",
  );
  expect(pins).toMatchObject({
    ja: [425, 982],
    ko: [426, 983],
    th: [427, 984],
    vi: [428, 985],
    ru: [429, 986],
    ar: [430, 987],
  });
});

it("binds production six-language receipts", () => {
  const pins = environmentPins(
    "https://fermatmind.com",
    "https://api.fermatmind.com",
  );
  expect(pins).toMatchObject({
    ja: [898, 2682],
    ko: [899, 2683],
    th: [900, 2684],
    vi: [901, 2685],
    ru: [902, 2686],
    ar: [903, 2687],
  });
});

it("server-renders a single native language menu on each equivalent page", () => {
  for (const suffix of objects) {
    expect(languageLinks("en", suffix, [])).toBeNull();
    const html = renderToStaticMarkup(languageLinks("th", suffix, languages));
    expect(html.match(/<nav /g)).toHaveLength(1);
    expect(html).toContain('id="sins-language-menu"');
    expect(html).toContain('popover="auto"');
    expect(html.match(/<a /g)).toHaveLength(17);
    expect(html.match(/aria-current="page"/g)).toHaveLength(1);
    for (const lang of ["en", "zh", "zh-TW", ...languages]) {
      expect(html).toContain('href="/' + lang + suffix + '"');
    }
  }
  expect(languageLinks("th", test + "/take", languages)).toBeNull();
});
