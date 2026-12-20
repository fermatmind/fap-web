// @vitest-environment node
import { isExcludedResult } from "@/lib/seo/resultSearchPolicy";
import { isModeABatchFour } from "@/lib/entertainment/modeABatchFour";
import { isModeABatchThree } from "@/lib/entertainment/modeABatchThree";
import { isModeABatchTwo } from "@/lib/entertainment/modeABatchTwo";
import fs from "node:fs";
import path from "node:path";
import type { CmsArticleLlmsEntry } from "@/lib/cms/articles";
import catalog from "@/lib/questionnaires/catalog.json";
import { gta6IndexablePaths } from "@/lib/questionnaires/gta6CharacterQuiz";
import { listNativeTestLlmsEntries } from "@/lib/seo/nativeTestLlmsSource";
import { isArchivedEntertainmentPath } from "@/lib/seo/discoverabilityExposurePolicy";
import { afterEach, describe, expect, it, vi } from "vitest";

const ROOT = process.cwd();
const SITE_URL = "https://fermatmind.com";
const SIX_ASSESSMENT_TEST_PATHS = [
  "/en/tests/mbti-personality-test-16-personality-types",
  "/zh/tests/mbti-personality-test-16-personality-types",
  "/en/tests/big-five-personality-test-ocean-model",
  "/zh/tests/big-five-personality-test-ocean-model",
  "/en/tests/enneagram-personality-test-nine-types",
  "/zh/tests/enneagram-personality-test-nine-types",
  "/en/tests/holland-career-interest-test-riasec",
  "/zh/tests/holland-career-interest-test-riasec",
  "/en/tests/iq-test-intelligence-quotient-assessment",
  "/zh/tests/iq-test-intelligence-quotient-assessment",
  "/en/tests/eq-test-emotional-intelligence-assessment",
  "/zh/tests/eq-test-emotional-intelligence-assessment",
] as const;

type ParityPolicy = {
  version: string;
  approved_intentional_differences: {
    approved_canonical_urls_only_in_llms: string[];
    approved_canonical_urls_only_in_llms_full: string[];
  };
  route_family_policy: {
    denied_route_families: string[];
  };
};

function readPolicy(): ParityPolicy {
  return JSON.parse(
    fs.readFileSync(path.join(ROOT, "tests/contracts/fixtures/url-truth/llms-parity-policy.v1.json"), "utf8")
  ) as ParityPolicy;
}

function normalizeCanonicalUrl(value: string): string {
  const url = new URL(value, SITE_URL);
  url.hash = "";
  url.search = "";
  const normalized = url.toString();
  return normalized.endsWith("/") && url.pathname !== "/" ? normalized.slice(0, -1) : normalized;
}

function isSiteCanonicalUrl(value: string): boolean {
  try {
    return new URL(value).origin === SITE_URL;
  } catch {
    return false;
  }
}

function extractCanonicalUrls(text: string): string[] {
  return [...text.matchAll(/https?:\/\/[^\s<>'"`]+/g)]
    .map((match) => normalizeCanonicalUrl(match[0].replace(/[),.;]+$/, "")))
    .filter(isSiteCanonicalUrl);
}

function uniqueSorted(values: string[]): string[] {
  return [...new Set(values)].sort();
}

function pathForUrl(value: string): string {
  return new URL(value).pathname;
}

function classifyRouteFamily(pathname: string): string {
  if (pathname === "/sitemap.xml") return "sitemap";
  if (pathname === "/" || pathname === "/en" || pathname === "/zh") return "home";
  if (/^\/(?:en|zh)\/(?:personality|topics|support|career)$/i.test(pathname)) return "primary_page";
  if (/^\/(?:en|zh)\/personality\/[^/]+$/i.test(pathname)) return "personality_detail";
  if (/^\/(?:en|zh)\/topics\/[^/]+$/i.test(pathname)) return "topic_detail";
  if (/^\/(?:en|zh)\/tests\/[^/]+$/i.test(pathname)) return "test_detail";
  if (/^\/(?:en|zh)\/articles\/[^/]+$/i.test(pathname)) return "article_detail";
  if (/^\/(?:en|zh)\/career\/guides$/i.test(pathname)) return "career_guides_index";
  if (/^\/(?:en|zh)\/career\/industries\/[^/]+$/i.test(pathname)) return "career_industry";
  if (/^\/(?:en|zh)\/career\/family\/[^/]+$/i.test(pathname)) return "career_family";
  if (/^\/(?:en|zh)\/career$/i.test(pathname)) return "career_index";
  if (/\/take(?:\/|$)/i.test(pathname)) return "take_flow";
  if (/^\/(?:en|zh)?\/?result(?:\/|$)/i.test(pathname)) return "result";
  if (/^\/(?:en|zh)?\/?orders(?:\/|$)/i.test(pathname)) return "order";
  if (/^\/(?:en|zh)?\/?share(?:\/|$)/i.test(pathname)) return "share";
  if (/^\/api(?:\/|$)/i.test(pathname)) return "api";
  if (/^\/(?:pay|payment)(?:\/|$)/i.test(pathname)) return "payment";
  return "unknown";
}

function mockLlmsDependencies(
  articleRows?: Record<"en" | "zh", CmsArticleLlmsEntry[]>,
  unavailableLocale: "en" | "zh" | null = null
) {
  vi.resetModules();


  const pageTwoZhArticle = {
    slug: "big-five-tool-guide",
    locale: "zh",
    title: "大五人格测试是什么？OCEAN 五大特质比 MBTI 更适合回答什么",
    excerpt: "大五人格测试基于 OCEAN 五个连续特质维度。",
    href: "/zh/articles/big-five-tool-guide",
    isIndexable: true,
    llmsEligible: true,
    updatedAt: "2026-06-13T17:55:28Z",
  };
  const articleEnumerationCalls: Array<{ locale: "en" | "zh"; maxPages?: number }> = [];

  vi.doMock("@/lib/site", () => ({
    getSiteUrlOrThrow: vi.fn(() => SITE_URL),
    isConfiguredStagingSiteUrl: vi.fn(() => false),
  }));
  vi.doMock("@/lib/seo/indexingPolicy", () => ({
    shouldIncludeInSitemap: vi.fn((value: string) => {
      const path = String(value);
      return !/\/(?:take|result|orders|share|api|pay|payment|history)(?:\/|$)/i.test(path) &&
        (!path.includes("/career/jobs") || path.endsWith("/accountants-and-auditors"));
    }),
  }));
  vi.doMock("@/lib/career/datasetDirectory", () => ({
    CAREER_DATASET_FAMILY_SLUGS: ["business-and-financial"],
  }));
  vi.doMock("@/lib/career/urls", () => ({
    buildCareerFamilyFrontendUrl: vi.fn((locale: string, slug: string) => `/${locale}/career/family/${slug}`),
  }));
  vi.doMock("@/lib/career/api/fetchCareerFamilyHub", () => ({
    fetchCareerFamilyHub: vi.fn(async ({ locale, slug }: { locale: "en" | "zh"; slug: string }) => ({
      family: {
        canonical_slug: slug,
        canonicalSlug: slug,
        title: locale === "zh" ? "商业与金融" : "Business and financial",
        summary: "Career family summary.",
      },
      counts: { visible_children_count: 3, visibleChildrenCount: 3 },
    })),
  }));
  vi.doMock("@/lib/career/adapters/adaptCareerFamilyHub", () => ({
    adaptCareerFamilyHub: vi.fn(({ locale, payload }: { locale: "en" | "zh"; payload: unknown }) => {
      if (!payload || typeof payload !== "object") return null;
      return {
        family: {
          canonicalSlug: "business-and-financial",
          title: locale === "zh" ? "商业与金融" : "Business and financial",
          summary: "Career family summary.",
        },
        counts: { visibleChildrenCount: 3 },
      };
    }),
  }));
  vi.doMock("@/lib/career/api/fetchCareerFirstWaveDiscoverabilityManifest", () => ({
    fetchCareerFirstWaveDiscoverabilityManifest: vi.fn(async () => ({
      routes: [{ routeKind: "career_family_hub", canonicalSlug: "business-and-financial" }],
      discoverableFamilyHubSlugs: ["business-and-financial"],
    })),
  }));
  vi.doMock("@/lib/career/adapters/adaptCareerFirstWaveDiscoverabilityManifest", () => ({
    adaptCareerFirstWaveDiscoverabilityManifest: vi.fn(() => ({
      routes: [{ routeKind: "career_family_hub", canonicalSlug: "business-and-financial" }],
      discoverableFamilyHubSlugs: ["business-and-financial"],
    })),
  }));
  vi.doMock("@/lib/career/launchPolicy", () => ({
    isCareerFamilyHubDiscoverableByManifest: vi.fn(() => true),
  }));
  vi.doMock("@/lib/career/api/fetchCareerRecommendationIndex", () => ({
    fetchCareerRecommendationIndex: vi.fn(async () => ({ items: [] })),
  }));
  vi.doMock("@/lib/career/adapters/adaptCareerRecommendationIndex", () => ({
    adaptCareerRecommendationIndex: vi.fn(() => []),
  }));
  vi.doMock("@/lib/seo/backendSitemapSource", () => ({
    listBackendSitemapMbtiPersonalityPaths: vi.fn(async () => []),
    listBackendSitemapBigFiveZhPaths: vi.fn(async () => []),
    listBackendSitemapCareerJobPaths: vi.fn(async () => [
      "/en/career/jobs/private-denied-by-policy",
      "/en/career/jobs/accountants-and-auditors",
      "/zh/career/jobs/accountants-and-auditors",
    ]),
  }));
  vi.doMock("@/lib/seo/backendSitemapMbtiAuthorityCache", () => ({
    readMbtiAuthorityLastKnownGood: vi.fn(async () => []),
  }));
  vi.doMock("@/lib/seo/enneagramLlmsSource", () => ({
    listEnneagramLlmsPaths: vi.fn(async () => []),
    listEnneagramLlmsFullEntries: vi.fn(async () => []),
  }));
  vi.doMock("@/lib/foundation/dailyGivingSeo", () => ({
    listDailyGivingDiscoverabilityEntries: vi.fn(async () => []),
  }));
  vi.doMock("@/lib/cms/articles", () => ({
    listCmsArticlesForLlmsWithLastKnownGood: vi.fn(
      async ({ locale, maxPages }: { locale: "en" | "zh"; maxPages?: number }) => {
        articleEnumerationCalls.push({ locale, maxPages });
        if (locale === unavailableLocale) throw new Error("CMS article source unavailable");

        return {
          value: articleRows?.[locale] ?? (
            locale === "en"
              ? [
                  {
                    slug: "mbti-basics",
                    locale: "en",
                    title: "MBTI Basics",
                    excerpt: "Article summary.",
                    href: "/en/articles/mbti-basics",
                    isIndexable: true,
                    updatedAt: "2026-05-01T00:00:00Z",
                  },
                ]
              : maxPages && maxPages > 1
                ? [pageTwoZhArticle]
                : []),
        };
      }
    ),
    getCmsArticleWithLastKnownGood: vi.fn(async () => ({
      value: {
        slug: "mbti-basics",
        title: "MBTI Basics",
        answerSurface: {
          summaryBlocks: [{ key: "summary", title: "", body: "Article evidence summary.", href: null, kind: null }],
          faqBlocks: [{ key: "faq-1", question: "What is MBTI?", answer: "A personality framework." }],
          nextStepBlocks: [
            {
              key: "next-1",
              title: "Take MBTI",
              body: "",
              href: "/en/tests/mbti-personality-test-16-personality-types",
              kind: null,
            },
            {
              key: "private-take",
              title: "Private take",
              body: "",
              href: "/en/tests/mbti-personality-test-16-personality-types/take",
              kind: null,
            },
          ],
        },
        landingSurface: null,
      },
    })),
    __articleEnumerationCalls: articleEnumerationCalls,
  }));
  vi.doMock("@/lib/cms/career-guides", () => ({
    listCareerGuidesFromCms: vi.fn(async (locale: "en" | "zh") =>
      locale === "en"
        ? [
            {
              slug: "career-planning",
              href: "/en/career/guides/career-planning",
              title: "Career Planning",
              isIndexable: true,
              updatedAt: "2026-05-02T00:00:00Z",
            },
          ]
        : []
    ),
    getCareerGuideFromCmsBySlug: vi.fn(async () => ({ answerSurface: null, landingSurface: null })),
  }));
  vi.doMock("@/lib/cms/content-pages", () => ({
    listDiscoverableContentPagesWithLastKnownGood: vi.fn(async (locale: "en" | "zh") => ({
      value: locale === "en" ? [{ path: "/support", title: "Support", summary: "Support summary.", kind: "help" }] : [],
    })),
    listContentPagesWithLastKnownGood: vi.fn(async (locale: "en" | "zh") => ({
      value: locale === "en" ? [{ path: "/support", title: "Support", summary: "Support summary." }] : [],
    })),
    listApprovedEnglishContentPagesWithLastKnownGood: vi.fn(async () => ({ value: [] })),
  }));
  vi.doMock("@/lib/cms/personality", () => ({
    buildDefaultPublicPersonalitySlug: vi.fn((value: string) => `${String(value).toLowerCase()}-a`),
    listPersonalityProfiles: vi.fn(async ({ locale }: { locale: "en" | "zh" }) => ({
      items:
        locale === "en"
          ? [{ typeCode: "INFJ", slug: "infj-a", title: "INFJ", summary: "INFJ summary.", isIndexable: true }]
          : [],
    })),
    listPersonalityComparisons: vi.fn(async (input: { locale: "en" | "zh" } | "en" | "zh") => {
      const normalizedLocale = typeof input === "string" ? input : input.locale;
      return {
        groups: normalizedLocale === "en"
          ? [
              {
                key: "at_comparisons",
                items: [
                  {
                    slug: "infj-a-vs-infj-t",
                    href: "/en/personality/infj-a-vs-infj-t",
                    title: "INFJ-A vs INFJ-T",
                    description: "INFJ comparison.",
                    summary: "INFJ comparison.",
                    isPublic: true,
                    isIndexable: true,
                  },
                  {
                    slug: "intj-vs-intp",
                    href: "/en/personality/intj-vs-intp",
                    title: "INTJ vs INTP",
                    description: "Draft cross-type comparison.",
                    summary: "Draft cross-type comparison.",
                    isPublic: true,
                    isIndexable: false,
                  },
                ],
              },
            ]
          : [],
      };
    }),
    getPersonalityComparisonBySlug: vi.fn(async () => ({ answerSurface: null, landingSurface: null })),
    getPersonalityProjectionDetailBySlugOrType: vi.fn(async () => ({ answerSurface: null, landingSurface: null })),
  }));
  vi.doMock("@/lib/cms/topics", () => ({
    listTopics: vi.fn(async ({ locale }: { locale: "en" | "zh" }) => ({
      items: locale === "en" ? [{ slug: "mbti", title: "MBTI", summary: "MBTI topic.", isIndexable: true }] : [],
    })),
    getTopicBySlug: vi.fn(async () => ({ answerSurface: null, landingSurface: null })),
  }));
  vi.doMock("@/lib/seo/backendTestDiscoverabilitySource", () => ({
    listBackendDiscoverabilityTestEntries: vi.fn(async () =>
      [...SIX_ASSESSMENT_TEST_PATHS, "/zh-TW/tests/iq-test-intelligence-quotient-assessment"].map((path) => {
        const [, locale, , slug] = path.split("/");
        return {
          locale,
          slug,
          path,
          title: `${slug} test`,
          description: `${slug} summary.`,
          scaleCode: slug,
          highlightExcerptI18n: {},
          llmsFullEligible: true,
        };
      })
    ),
  }));

  return { articleEnumerationCalls };
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.resetModules();
});

describe("llms parity governance", () => {
  it("keeps llms.txt and llms-full.txt unique canonical URL sets in parity", async () => {
    mockLlmsDependencies();
    const policy = readPolicy();

    const [llmsRoute, llmsFullRoute] = await Promise.all([
      import("@/app/llms.txt/route"),
      import("@/lib/seo/llmsFullRoute"),
    ]);
    const artifactText = await llmsFullRoute.buildLlmsFullText(SITE_URL, { buildProfile: "artifact" });
    await expect(llmsFullRoute.buildAndCacheLlmsFullText(SITE_URL, artifactText)).resolves.toMatchObject({ ok: true });
    const [llmsText, llmsFullText] = await Promise.all([
      llmsRoute.GET().then((response) => response.text()),
      llmsFullRoute.GET().then((response) => response.text()),
    ]);

    const llmsUrls = uniqueSorted(extractCanonicalUrls(llmsText));
    const llmsFullUrls = uniqueSorted(extractCanonicalUrls(llmsFullText));
    const approvedOnlyInLlms = new Set(policy.approved_intentional_differences.approved_canonical_urls_only_in_llms);
    const approvedOnlyInLlmsFull = new Set(policy.approved_intentional_differences.approved_canonical_urls_only_in_llms_full);
    const onlyInLlms = llmsUrls.filter((url) => !llmsFullUrls.includes(url) && !approvedOnlyInLlms.has(url));
    const onlyInLlmsFull = llmsFullUrls.filter((url) => !llmsUrls.includes(url) && !approvedOnlyInLlmsFull.has(url));

    expect(policy.version).toBe("url_truth.llms_parity_policy.v1");
    expect(onlyInLlms).toEqual([]);
    expect(onlyInLlmsFull).toEqual([]);
    expect(policy.approved_intentional_differences.approved_canonical_urls_only_in_llms).toEqual(
      expect.arrayContaining([
        "https://fermatmind.com/zh/topics/mbti",
      ])
    );
    expect(extractCanonicalUrls(llmsFullText).length).toBeGreaterThan(llmsFullUrls.length);

    const degraded = await llmsFullRoute.buildDegradedLlmsFullText(SITE_URL);
    for (const [mode, text] of Object.entries({ llmsText, llmsFullText, degraded })) {
      const lines = text.split("\n");
      const careerPaths = [
        "/zh/tests/holland-career-interest-test-riasec",
        "/zh/career/tests",
        "/zh/career",
        "/zh/career/jobs/accountants-and-auditors",
        "/zh/datasets/occupations/method",
      ];
      const positions = careerPaths.map((pathname) => {
        const url = SITE_URL + pathname;
        const records = lines.filter((line) => line === `- ${url}` || line === `- URL: ${url}`);
        expect(records, `${mode}: ${pathname}`).toHaveLength(1);
        return lines.indexOf(records[0]);
      });
      expect(positions).toEqual([...positions].sort((a, b) => a - b));
      expect(positions.at(-1)).toBeLessThan(lines.findIndex((line) => line.includes("Friendship quiz")));
      expect(text).not.toMatch(/\/career\/compare[?\s]/);
    }
  });

  it.each([
    { en: 60, zh: 60, expectedEn: 20, expectedZh: 20, unavailableLocale: null },
    { en: 60, zh: 2, expectedEn: 38, expectedZh: 2, unavailableLocale: null },
    { en: 0, zh: 60, expectedEn: 0, expectedZh: 40, unavailableLocale: "en" as const },
    { en: 60, zh: 0, expectedEn: 40, expectedZh: 0, unavailableLocale: "zh" as const },
  ])("shares the fixed article budget without starving a locale: $en en / $zh zh", async ({ en, zh, expectedEn, expectedZh, unavailableLocale }) => {
    const rows = (locale: "en" | "zh", count: number): CmsArticleLlmsEntry[] => [
      { slug: "noindex", locale, title: "Hidden", excerpt: "", updatedAt: null, href: `/${locale}/articles/noindex`, isIndexable: false, llmsEligible: true },
      { slug: "held", locale, title: "Held", excerpt: "", updatedAt: null, href: `/${locale}/articles/held`, isIndexable: true, llmsEligible: false },
      ...Array.from({ length: count }, (_, index) => ({
        slug: `article-${index}`, locale, title: `Article ${index}`, excerpt: "", updatedAt: null,
        href: `/${locale}/articles/article-${index}`, isIndexable: true, llmsEligible: true,
      })),
    ];
    const enRows = rows("en", en);
    // A duplicate must not consume a slot and displace another eligible article.
    mockLlmsDependencies({ en: en > 0 ? [enRows[2], ...enRows] : enRows, zh: rows("zh", zh) }, unavailableLocale);
    const { GET } = await import("@/app/llms.txt/route");
    const text = await (await GET()).text();
    const articles = uniqueSorted(extractCanonicalUrls(text)).filter((url) => /\/(?:en|zh)\/articles\//.test(url));
    expect(articles).toHaveLength(40);
    expect(articles.filter((url) => url.includes("/en/articles/"))).toHaveLength(expectedEn);
    expect(articles.filter((url) => url.includes("/zh/articles/"))).toHaveLength(expectedZh);
    if (en > 0) expect(articles).toContain(`${SITE_URL}/en/articles/article-0`);
    if (zh > 0) expect(articles).toContain(`${SITE_URL}/zh/articles/article-0`);
    expect(text).not.toContain("/articles/noindex");
    expect(text).not.toContain("/articles/held");
  });

  it("includes eligible code-owned tests and guides alongside backend authority", async () => {
    mockLlmsDependencies();
    const [{ GET }, { buildLlmsFullText, buildDegradedLlmsFullText }] = await Promise.all([
      import("@/app/llms.txt/route"),
      import("@/lib/seo/llmsFullRoute"),
    ]);
    const entries = listNativeTestLlmsEntries();
    const paths = entries.map((entry) => entry.path);
    const gta6Paths = ["en", "zh", "zh-TW"].flatMap((locale) => gta6IndexablePaths.map((path) => `/${locale}${path}`));
    expect(gta6Paths).toHaveLength(27);
    const historyPaths = ["en", "zh", "zh-TW"].flatMap((locale) =>
      ["", "/personality-atlas", "/cox-1926"].map((suffix) => `/${locale}/tests/explore/global-history-quiz${suffix}`));
    expect(paths.filter((path) => path.includes("/global-history-quiz"))).toEqual(historyPaths);
    const taiwanModeAPaths = paths.filter((path) =>
      path.startsWith("/zh-TW/") && !gta6Paths.includes(path) && !historyPaths.includes(path));
    const batchTwo = catalog.filter(({ slug }) => isModeABatchTwo(slug));
    expect(batchTwo).toHaveLength(25);
    const batchTwoPaths = batchTwo.flatMap(({ slug, resultSlugs }) => {
      const base = `/zh-TW/tests/explore/${slug}`;
      return [base, ...resultSlugs.map((id) => `${base}/results/${id}`)];
    });
    expect(batchTwoPaths).toHaveLength(216);
    const batchThree = catalog.filter(({ slug }) => isModeABatchThree(slug));
    expect(batchThree).toHaveLength(25);
    const batchThreePaths = batchThree.flatMap(({ slug, resultSlugs }) => {
      const base = `/zh-TW/tests/explore/${slug}`;
      return [base, ...resultSlugs.map((id) => `${base}/results/${id}`)];
    });
    expect(batchThreePaths).toHaveLength(219);
    const batchFour = catalog.filter(({ slug }) => isModeABatchFour(slug));
    expect(batchFour).toHaveLength(25);
    const batchFourPaths = batchFour.flatMap(({ slug, resultSlugs }) => {
      const base = `/zh-TW/tests/explore/${slug}`;
      return [base, ...resultSlugs.map((id) => `${base}/results/${id}`)];
    });
    expect(batchFourPaths).toHaveLength(154);
    expect(taiwanModeAPaths).toHaveLength(147 + batchTwoPaths.length + batchThreePaths.length + batchFourPaths.length);
    expect(taiwanModeAPaths).toEqual(expect.arrayContaining(batchFourPaths));
    expect(taiwanModeAPaths).toEqual(expect.arrayContaining(batchThreePaths));
    expect(taiwanModeAPaths).toEqual(expect.arrayContaining(batchTwoPaths));
    expect(taiwanModeAPaths).toContain("/zh-TW/tests/explore/cyberpunk-edgerunners/results/lucy");
    expect(taiwanModeAPaths).toContain("/zh-TW/tests/explore/friendship-quiz/scores");
    expect(taiwanModeAPaths).not.toContain("/zh-TW/tests/explore/weekend-pace");
    const publicCatalog = catalog.filter(({ slug }) => slug !== "career-match");
    expect(new Set(paths).size).toBe(2 * publicCatalog.reduce((sum, test) => sum + 1 + test.resultSlugs.length, 0) + gta6Paths.length + historyPaths.length + taiwanModeAPaths.length);
    expect(paths.filter((path) => path.includes("/gta-6-character-quiz"))).toEqual(gta6Paths);
    expect(entries.filter((entry) => entry.type === "native_test")).toHaveLength(2 * publicCatalog.length + 3 + 3 + 19 + batchTwo.length + batchThree.length + batchFour.length);
    expect(entries.every((entry) => !/\?|#|\/(?:take|result|share|api|pay|payment)(?:\/|$)/.test(entry.path))).toBe(true);
    expect(entries.every((entry) => Object.keys(entry).sort().join(",") === "locale,path,summary,title,type,updatedAt")).toBe(true);
    const [short, full, degraded] = await Promise.all([
      GET().then((response) => response.text()),
      buildLlmsFullText(SITE_URL, { buildProfile: "artifact" }),
      buildDegradedLlmsFullText(SITE_URL),
    ]);
    for (const body of [short, full, degraded]) {
      const urls = new Set(extractCanonicalUrls(body));
      expect(paths.filter((entry) => !urls.has(`${SITE_URL}${entry}`)))
        .toEqual(paths.filter(path => isArchivedEntertainmentPath(path) || isExcludedResult(path)));
      expect([...urls].filter(url => isExcludedResult(new URL(url).pathname))).toEqual([]);
      for (const locale of ["en", "zh", "zh-TW"]) {
        const prefix = SITE_URL + "/" + locale;
        expect(urls.has(prefix + "/tests")).toBe(true);
        expect(urls.has(prefix + "/tests/explore/autobattler-playstyle-quiz")).toBe(true);
        expect(urls.has(prefix + "/tests/will-ai-replace-my-job")).toBe(true);
        expect([...urls].filter(url => url.startsWith(prefix + "/career-compare/"))).toHaveLength(735);
        for (const entry of SIX_ASSESSMENT_TEST_PATHS) {
          expect(urls.has(prefix + entry.slice(3))).toBe(true);
        }
      }
      expect(SIX_ASSESSMENT_TEST_PATHS.every((entry) => urls.has(`${SITE_URL}${entry}`))).toBe(true);
    }
    expect(full).not.toContain("Mode: degraded");
    expect(degraded).toContain("Mode: degraded");
  });

  it("includes eligible CMS articles beyond the first article list page in both llms surfaces", async () => {
    const { articleEnumerationCalls } = mockLlmsDependencies();

    const [{ GET: getLlms }, { buildLlmsFullText }] = await Promise.all([
      import("@/app/llms.txt/route"),
      import("@/lib/seo/llmsFullRoute"),
    ]);
    const [llmsText, llmsFullText] = await Promise.all([
      getLlms().then((response) => response.text()),
      buildLlmsFullText(SITE_URL),
    ]);

    const zhArticleCalls = articleEnumerationCalls.filter((call) => call.locale === "zh");
    expect(zhArticleCalls.length).toBeGreaterThan(0);
    expect(zhArticleCalls.every((call) => (call.maxPages ?? 0) > 1)).toBe(true);
    expect(llmsText).toContain(`${SITE_URL}/zh/articles/big-five-tool-guide`);
    expect(llmsFullText).toContain(`${SITE_URL}/zh/articles/big-five-tool-guide`);
  });

  it("keeps private and denied route families out of both llms surfaces", async () => {
    mockLlmsDependencies();
    const policy = readPolicy();

    const [llmsRoute, llmsFullRoute] = await Promise.all([
      import("@/app/llms.txt/route"),
      import("@/lib/seo/llmsFullRoute"),
    ]);
    const artifactText = await llmsFullRoute.buildLlmsFullText(SITE_URL, { buildProfile: "artifact" });
    await expect(llmsFullRoute.buildAndCacheLlmsFullText(SITE_URL, artifactText)).resolves.toMatchObject({ ok: true });
    const [llmsText, llmsFullText] = await Promise.all([
      llmsRoute.GET().then((response) => response.text()),
      llmsFullRoute.GET().then((response) => response.text()),
    ]);
    const deniedFamilies = new Set(policy.route_family_policy.denied_route_families);

    for (const text of [llmsText, llmsFullText]) {
      const urls = uniqueSorted(extractCanonicalUrls(text));
      const families = urls.map((url) => classifyRouteFamily(pathForUrl(url)));

      expect(families.filter((family) => deniedFamilies.has(family))).toEqual([]);
      expect(text).not.toContain("/take");
      expect(text).not.toContain("/result/");
      expect(text).not.toContain("/orders/");
      expect(text).not.toContain("/share/");
      expect(text).not.toContain("/api/");
      expect(text).not.toMatch(/\/(?:pay|payment)(?:\/|$)/);
      expect(text).not.toContain("/results/pay-and-benefits");
      expect(text).not.toContain("/history");
      expect(text).not.toMatch(/\/career\/jobs(?:[?\s]|\/private-denied-by-policy)/);
      expect(text).not.toContain("/career/industries");
    }
  });
});
