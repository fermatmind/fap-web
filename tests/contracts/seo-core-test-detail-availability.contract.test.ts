import { bindSeoLanding, finishSeoEntry, seoEntryParams } from "@/lib/tracking/seoEntry";
import { getConsent, setAnalyticsConsent } from "@/lib/consent/store";
import fs from "node:fs";
import { renderToReadableStream, renderToStaticMarkup } from "react-dom/server";
import path from "node:path";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { resetTestLandingLastKnownGoodForTests } from "@/lib/tests/testLandingLastKnownGood";
import { PublicReadError } from "@/lib/public-content/readError";
import { SCALE_CANONICAL_SLUG_MAP } from "@/lib/assessmentSlugMap";

vi.mock("next/navigation", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/navigation")>()),
  useRouter: () => ({ push: vi.fn() }),
}));

vi.mock("@/lib/eq/loadResultSample", () => ({ loadEqResultSample: async () => null }));

const routeMocks = vi.hoisted(() => ({
  getAllTests: vi.fn(),
  getTestBySlug: vi.fn(),
  getTestLookup: vi.fn(),
  getCmsLandingSurfaceWithLastKnownGood: vi.fn(),
  getCmsArticlesWithLastKnownGood: vi.fn(),
  getIqSeoRampAuthorityForLocale: vi.fn(),
}));

vi.mock("@/lib/content", async () => {
  const actual = await vi.importActual<typeof import("@/lib/content")>("@/lib/content");

  return {
    ...actual,
    getAllTests: routeMocks.getAllTests,
    getTestBySlug: routeMocks.getTestBySlug,
    getTestLookup: routeMocks.getTestLookup,
  };
});

vi.mock("@/lib/cms/landing-surfaces", async () => {
  const actual = await vi.importActual<typeof import("@/lib/cms/landing-surfaces")>(
    "@/lib/cms/landing-surfaces"
  );

  return {
    ...actual,
    getCmsLandingSurfaceWithLastKnownGood: routeMocks.getCmsLandingSurfaceWithLastKnownGood,
  };
});

vi.mock("@/lib/cms/articles", async () => {
  const actual = await vi.importActual<typeof import("@/lib/cms/articles")>("@/lib/cms/articles");

  return {
    ...actual,
    getCmsArticlesWithLastKnownGood: routeMocks.getCmsArticlesWithLastKnownGood,
  };
});

vi.mock("@/lib/seo/iqSeoRampAuthority", async () => {
  const actual = await vi.importActual<typeof import("@/lib/seo/iqSeoRampAuthority")>(
    "@/lib/seo/iqSeoRampAuthority"
  );

  return {
    ...actual,
    getIqSeoRampAuthorityForLocale: routeMocks.getIqSeoRampAuthorityForLocale,
  };
});

import TestLandingPage, {
  generateMetadata,
  generateStaticParams,
} from "@/app/(localized)/[locale]/tests/[slug]/page";

type CoreScale = {
  code: "MBTI" | "BIG5_OCEAN" | "ENNEAGRAM" | "RIASEC" | "IQ_RAVEN" | "EQ_60";
  slug: string;
};

const CORE_SCALES: CoreScale[] = [
  { code: "MBTI", slug: SCALE_CANONICAL_SLUG_MAP.MBTI },
  { code: "BIG5_OCEAN", slug: SCALE_CANONICAL_SLUG_MAP.BIG5_OCEAN },
  { code: "ENNEAGRAM", slug: SCALE_CANONICAL_SLUG_MAP.ENNEAGRAM },
  { code: "RIASEC", slug: SCALE_CANONICAL_SLUG_MAP.RIASEC },
  { code: "IQ_RAVEN", slug: SCALE_CANONICAL_SLUG_MAP.IQ_RAVEN },
  { code: "EQ_60", slug: SCALE_CANONICAL_SLUG_MAP.EQ_60 },
];

const CORE_ROUTE_MATRIX = CORE_SCALES.flatMap((scale) =>
  (["en", "zh"] as const).map((locale) => ({
    ...scale,
    locale,
    path: `/${locale}/tests/${scale.slug}`,
  }))
);

const IQ_RAMP_AUTHORITY = {
  schema: "iq.seo_ramp_authority.v1",
  authoritySource: "backend_cms_landing_surface",
  locale: "en",
  testSlug: SCALE_CANONICAL_SLUG_MAP.IQ_RAVEN,
  scaleCode: "IQ_INTELLIGENCE_QUOTIENT",
  formCode: "IQ_MIXED_52",
  questionCount: 52,
  localizedPaths: Object.fromEntries(["en", "zh", "zh-TW"].map(locale => [
    locale, `/${locale}/tests/${SCALE_CANONICAL_SLUG_MAP.IQ_RAVEN}`,
  ])),
  robots: "index,follow",
  isIndexable: true,
  sitemapEligible: true,
  llmsEligible: true,
  llmsFullEligible: true,
  jsonLdEligible: true,
  media: {
    cardAssetKey: "cms-card",
    ogAssetKey: "cms-og",
    reportCoverAssetKey: "",
    authority: "backend_cms_media_library",
    source: "media_library_required",
    fallbackAllowed: false,
  },
  claimPolicy: {
    normAuthorityRequired: true,
    normAuthorityPr: "IQ-NORM-03",
    publicCopyIqEstimateClaimsEnabled: false,
    publicCopyPercentileClaimsEnabled: false,
    resultContextIqEstimateRequiresBackendReport: true,
    paidReportClaimsRequireBackendEntitlement: true,
    copyBoundary: "Educational reasoning assessment only.",
  },
};

function testFor(slug: string, locale: "en" | "zh") {
  const scale = CORE_SCALES.find((item) => item.slug === slug);
  if (!scale) return null;

  return {
    slug,
    scale_code: scale.code,
    title: `${scale.code} test`,
    title_i18n: {
      en: `${scale.code} test`,
      zh: `${scale.code} 测评`,
    },
    description: locale === "zh" ? "后端权威测评说明。" : "Backend-authoritative assessment description.",
    cover_image: "https://api.fermatmind.com/storage/test-cover.png",
    questions_count: scale.code === "RIASEC" ? 60 : 30,
    time_minutes: 10,
    is_public: true,
    is_active: true,
    is_indexable: true,
  };
}

function lookupFor(slug: string, locale: "en" | "zh") {
  const test = testFor(slug, locale);
  if (!test) return null;

  return {
    ok: true,
    primary_slug: slug,
    slug,
    requested_slug: slug,
    resolved_from_alias: false,
    scale_code: test.scale_code,
    locale: locale === "zh" ? "zh-CN" : "en",
    is_public: true,
    seo_title: locale === "zh" ? `${slug} 测评` : `${slug} test`,
    seo_description: locale === "zh" ? "后端权威 SEO 说明。" : "Backend-authoritative SEO description.",
    og_image_url: "https://api.fermatmind.com/storage/test-og.png",
    is_indexable: true,
    capabilities: {
      enabled_in_prod: true,
      paywall_mode: "free_only",
      default_form_code: `${test.scale_code.toLowerCase()}_default`,
    },
    commercial: {
      price_tier: "FREE",
      offers: [],
    },
    price_tier: "FREE",
    offers: [],
    forms: [{
      form_code: `${test.scale_code.toLowerCase()}_default`,
      question_count: test.questions_count,
    }],
    content_i18n_json: {
      [locale]: {
        title: test.title_i18n[locale],
        description: test.description,
        catalog: {
          cover_image: test.cover_image,
          questions_count: test.questions_count,
          time_minutes: test.time_minutes,
        },
        landing_copy: locale === "zh" ? "后端权威可见正文。" : "Backend-authoritative visible body.",
        disclaimer: locale === "zh" ? "仅用于自我认知参考。" : "For self-understanding only.",
        faq: [
          {
            q: locale === "zh" ? "如何使用结果？" : "How should I use the result?",
            a: locale === "zh" ? "把结果作为可复盘的工作假设。" : "Use it as a reviewable working hypothesis.",
          },
        ],
      },
    },
    report_summary_i18n_json: {
      [locale]: {
        summary: locale === "zh" ? "后端权威结果摘要。" : "Backend-authoritative result summary.",
      },
    },
    landing_surface_v1: {
      version: "landing.surface.v1",
      entry_surface: "test_detail",
      start_test_target: `/${locale}/tests/${slug}/take`,
      cta_bundle: [
        {
          key: "start_test",
          label: locale === "zh" ? "开始测评" : "Start test",
          href: `/${locale}/tests/${slug}/take`,
          kind: "start_test",
        },
      ],
    },
  };
}

async function renderLanding(tree: ReactNode) {
  const stream = await renderToReadableStream(tree);
  const root = document.createElement("div");
  root.innerHTML = await new Response(stream).text();
  return root;
}

describe("SEO core test detail availability", () => {
  beforeEach(() => {
    resetTestLandingLastKnownGoodForTests();
    process.env.NEXT_PUBLIC_SITE_URL = "https://fermatmind.com";
    routeMocks.getAllTests.mockReset();
    routeMocks.getTestBySlug.mockReset();
    routeMocks.getTestLookup.mockReset();
    routeMocks.getCmsLandingSurfaceWithLastKnownGood.mockReset();
    routeMocks.getCmsArticlesWithLastKnownGood.mockReset();
    routeMocks.getIqSeoRampAuthorityForLocale.mockReset();

    routeMocks.getAllTests.mockImplementation(async (locale: "en" | "zh") =>
      CORE_SCALES.map((scale) => testFor(scale.slug, locale))
    );
    routeMocks.getTestBySlug.mockImplementation(async (slug: string, locale: "en" | "zh") =>
      testFor(slug, locale)
    );
    routeMocks.getTestLookup.mockImplementation(async (slug: string, locale: "en" | "zh") =>
      lookupFor(slug, locale)
    );
    routeMocks.getCmsLandingSurfaceWithLastKnownGood.mockResolvedValue({
      value: null,
      source: "fresh",
      stale: false,
      updatedAt: "2026-07-24T00:00:00.000Z",
      error: null,
    });
    routeMocks.getCmsArticlesWithLastKnownGood.mockResolvedValue({
      value: { items: [] },
      source: "fresh",
      stale: false,
      updatedAt: "2026-07-24T00:00:00.000Z",
      error: null,
    });
    routeMocks.getIqSeoRampAuthorityForLocale.mockImplementation(async (locale: string) => ({
      ...IQ_RAMP_AUTHORITY,
      locale: locale === "zh" ? "zh-CN" : locale,
      canonicalPath: IQ_RAMP_AUTHORITY.localizedPaths[locale],
    }));
  });

  it.each((["en", "zh"] as const).flatMap((locale) =>
    [SCALE_CANONICAL_SLUG_MAP.CLINICAL_COMBO_68, SCALE_CANONICAL_SLUG_MAP.SDS_20].map((slug) => ({ locale, slug }))
  ))("renders a held $slug contract failure with unavailable SSR and noindex ($locale)", async ({ locale, slug }) => {
    routeMocks.getTestLookup.mockRejectedValue(new PublicReadError({ kind: "contract", cause: { forms: [], private_marker: "do-not-render" } }));
    const metadata = await generateMetadata({ params: Promise.resolve({ locale, slug }) });
    expect(metadata.robots).toMatchObject({ index: false, follow: true });
    expect(metadata.alternates?.canonical).toBe(`https://fermatmind.com/${locale}/tests/${slug}`);
    expect(metadata.alternates?.languages).toBeUndefined();
    const tree = await TestLandingPage({ params: Promise.resolve({ locale, slug }), searchParams: Promise.resolve({}) });
    const markup = renderToStaticMarkup(tree);
    const root = document.createElement("div");
    root.innerHTML = markup;
    expect(root.querySelector('[data-testid="test-landing-held-unavailable"]')).not.toBeNull();
    expect(root.querySelector("h1")?.textContent).toBe(locale === "zh" ? "测评暂不可用" : "Assessment temporarily unavailable");
    expect(root.querySelector('[role="status"]')).not.toBeNull();
    expect([...root.querySelectorAll("a")].map((link) => link.getAttribute("href"))).toEqual([`/${locale}/tests`]);
    expect(markup).not.toContain("/take");
    expect(markup).not.toContain("application/ld+json");
    expect(markup).not.toContain("do-not-render");
    expect(markup).not.toContain("loading");
  });

  it.each((["en", "zh"] as const).flatMap((locale) =>
    [false, true].map((empty) => ({ locale, empty }))
  ))("renders related articles for an isolated complete-form legacy scenario ($locale, empty=$empty)", async ({ locale, empty }) => {
    // Rendering scenarios are isolated from the real public lookup/cache authority.
    const slug = SCALE_CANONICAL_SLUG_MAP.CLINICAL_COMBO_68;
    routeMocks.getTestBySlug.mockResolvedValue({ ...testFor(SCALE_CANONICAL_SLUG_MAP.MBTI, locale), slug, scale_code: "CLINICAL_COMBO_68", questions_count: 68 });
    routeMocks.getTestLookup.mockResolvedValue({ ...lookupFor(SCALE_CANONICAL_SLUG_MAP.MBTI, locale), slug, primary_slug: slug, requested_slug: slug, scale_code: "CLINICAL_COMBO_68", forms: [{ form_code: "clinical_combo_68", question_count: 68 }] });
    const slugs = ["scenario-tool-guide", "scenario-growth-guide", "scenario-narrative-portrait"];
    routeMocks.getCmsArticlesWithLastKnownGood.mockResolvedValue({ value: { items: empty ? [] : slugs.map((articleSlug) => ({ slug: articleSlug, title: articleSlug, excerpt: "Isolated rendering scenario." })) } });
    const html = renderToStaticMarkup(await TestLandingPage({ params: Promise.resolve({ locale, slug }), searchParams: Promise.resolve({}) }));
    expect(html).toContain('data-testid="tests-related-articles-section"');
    if (empty) {
      expect(html).toContain(locale === "en" ? "No related articles are configured for this test yet." : "该测评暂未配置相关文章。");
      expect(html).not.toContain(`/${locale}/articles/`);
    } else {
      const links = [...html.matchAll(/href="([^"]*\/articles\/[^"]*)"/g)].map((match) => match[1]);
      expect(links).toEqual(slugs.map((articleSlug) => `/${locale}/articles/${articleSlug}`));
    }
  });

  it.each([SCALE_CANONICAL_SLUG_MAP.MBTI, SCALE_CANONICAL_SLUG_MAP.EQ_60])("keeps non-held test contract errors fail-closed (%s)", async (slug) => {
    const error = new PublicReadError({ kind: "contract" });
    routeMocks.getTestLookup.mockRejectedValue(error);
    await expect(generateMetadata({ params: Promise.resolve({ locale: "zh", slug }) })).rejects.toBe(error);
    await expect(TestLandingPage({ params: Promise.resolve({ locale: "zh", slug }), searchParams: Promise.resolve({}) })).rejects.toBe(error);
  });

  it.each(["forbidden", "unpublished", "network"] as const)("does not convert a held clinical %s into a valid response", async (kind) => {
    const error = new PublicReadError({ kind });
    routeMocks.getTestLookup.mockRejectedValue(error);
    const slug = SCALE_CANONICAL_SLUG_MAP.CLINICAL_COMBO_68;
    await expect(generateMetadata({ params: Promise.resolve({ locale: "zh", slug }) })).rejects.toBe(error);
    await expect(TestLandingPage({ params: Promise.resolve({ locale: "zh", slug }), searchParams: Promise.resolve({}) })).rejects.toBe(error);
  });

  it("locks the exact twelve EN/ZH sitemap route cohort", () => {
    expect(CORE_ROUTE_MATRIX.map((item) => item.path)).toEqual([
      `/en/tests/${SCALE_CANONICAL_SLUG_MAP.MBTI}`,
      `/zh/tests/${SCALE_CANONICAL_SLUG_MAP.MBTI}`,
      `/en/tests/${SCALE_CANONICAL_SLUG_MAP.BIG5_OCEAN}`,
      `/zh/tests/${SCALE_CANONICAL_SLUG_MAP.BIG5_OCEAN}`,
      `/en/tests/${SCALE_CANONICAL_SLUG_MAP.ENNEAGRAM}`,
      `/zh/tests/${SCALE_CANONICAL_SLUG_MAP.ENNEAGRAM}`,
      `/en/tests/${SCALE_CANONICAL_SLUG_MAP.RIASEC}`,
      `/zh/tests/${SCALE_CANONICAL_SLUG_MAP.RIASEC}`,
      `/en/tests/${SCALE_CANONICAL_SLUG_MAP.IQ_RAVEN}`,
      `/zh/tests/${SCALE_CANONICAL_SLUG_MAP.IQ_RAVEN}`,
      `/en/tests/${SCALE_CANONICAL_SLUG_MAP.EQ_60}`,
      `/zh/tests/${SCALE_CANONICAL_SLUG_MAP.EQ_60}`,
    ]);
  });

  it("keeps static generation deterministic and free of request-scoped dynamic APIs", async () => {
    const pageSource = fs.readFileSync(
      path.join(process.cwd(), "app/(localized)/[locale]/tests/[slug]/page.tsx"),
      "utf8"
    );

    expect(pageSource).toContain("export async function generateStaticParams()");
    expect(pageSource).not.toContain('from "next/headers"');
    expect(pageSource).not.toContain("readRolloutIdentitySeed");
    expect(pageSource).toContain("identitySeed: null");
    await expect(generateStaticParams()).resolves.toHaveLength(12);
  });

  it.each(["en", "zh"] as const)("hands off bounded attribution without exposing SEO context on the active Enneagram form link (%s)", async (locale) => {
    const query = {
      utm_source: "article",
      utm_medium: "content",
      utm_campaign: "enneagram-guide",
      source_slug: "enneagram-workplace",
      source_page_type: "article_detail",
      source_route_family: "article",
      entry_surface: "article_detail_seo_cta",
      content_id: "69",
      topic_id: "3",
      target_action: "seo_cta_start_test",
      test_slug: SCALE_CANONICAL_SLUG_MAP.ENNEAGRAM,
      cta_id: "article_start_test",
      target_test_slug: SCALE_CANONICAL_SLUG_MAP.ENNEAGRAM,
      landing_path: `/${locale}/articles/enneagram-workplace`,
      entrypoint: "seo_cta",
      form: "untrusted-form",
      subject_kind: "career_job",
      subject_key: "private-subject",
      token: "private-token",
    };
    const tree = await TestLandingPage({
      params: Promise.resolve({ locale, slug: SCALE_CANONICAL_SLUG_MAP.ENNEAGRAM }),
      searchParams: Promise.resolve(query),
    });
    const root = await renderLanding(tree);
    const links = [...root.querySelectorAll<HTMLAnchorElement>('a[data-testid^="test-detail-landing-cta-"]')];
    expect(links).toHaveLength(1);
    const accuracy = root.querySelectorAll<HTMLAnchorElement>('a[data-testid="enneagram-accuracy-start"]');
    expect(accuracy).toHaveLength(1);
    const forms: string[] = [];
    for (const link of [...links, ...accuracy]) {
      const href = new URL(link.getAttribute("href")!, "https://fermatmind.com");
      expect(href.pathname).toBe(`/${locale}/tests/${SCALE_CANONICAL_SLUG_MAP.ENNEAGRAM}/take`);
      for (const key of ["utm_source", "utm_medium", "utm_campaign"] as const) {
        expect(href.searchParams.get(key)).toBe(query[key]);
      }
      const fields = ["source_slug", "source_page_type", "entry_surface", "content_id", "topic_id", "target_action", "test_slug", "cta_id", "target_test_slug", "landing_path", "entrypoint"] as const;
      for (const key of [...fields, "source_route_family", "subject_kind", "subject_key", "token"]) {
        expect(href.searchParams.has(key)).toBe(false);
      }
      const previous = location.href;
      const consent = getConsent().analytics;
      try {
        setAnalyticsConsent("granted");
        history.replaceState({}, "", `/${locale}/tests/${query.test_slug}?${new URLSearchParams(query)}`);
        bindSeoLanding();
        history.replaceState({}, "", href.pathname + href.search);
        const received = seoEntryParams(href.pathname, new URLSearchParams(href.search));
        for (const key of fields) expect(received.get(key)).toBe(query[key]);
        for (const key of ["subject_kind", "subject_key", "token"]) expect(received.has(key)).toBe(false);
        expect(received.get("form")).toBe("enneagram_likert_105");
      } finally {
        finishSeoEntry(href.pathname);
        history.replaceState({}, "", previous);
        setAnalyticsConsent(consent);
      }
      forms.push(href.searchParams.get("form")!);
    }
    expect(forms).toEqual(["enneagram_likert_105", "enneagram_likert_105"]);
  });

  it.each(CORE_ROUTE_MATRIX)(
    "renders metadata and SSR body contracts for $path",
    async ({ locale, slug }) => {
      const metadata = await generateMetadata({
        params: Promise.resolve({ locale, slug }),
      });
      const expectedCanonical = `https://fermatmind.com/${locale}/tests/${slug}`;
      const expectedEn = `https://fermatmind.com/en/tests/${slug}`;
      const expectedZh = `https://fermatmind.com/zh/tests/${slug}`;

      expect(metadata.alternates?.canonical).toBe(expectedCanonical);
      expect(metadata.alternates?.languages).toMatchObject({
        en: expectedEn,
        "zh-CN": expectedZh,
        "x-default": expectedEn,
      });
      expect(metadata.robots).toMatchObject({
        index: true,
        follow: true,
      });

      const tree = await TestLandingPage({
        params: Promise.resolve({ locale, slug }),
        searchParams: Promise.resolve({}),
      });
      const root = await renderLanding(tree);
      const headings = root.querySelectorAll("h1");
      expect(headings, `${slug} must retain exactly one visible H1`).toHaveLength(1);
      expect(headings[0].textContent).toMatch(locale === "zh" ? /测试|测评/u : /test/iu);
      if (locale === "zh" && slug === SCALE_CANONICAL_SLUG_MAP.RIASEC) {
        expect(headings[0]).toHaveTextContent("霍兰德职业兴趣测试（60题免费版）");
      }
      const inlineIq = locale === "zh" && slug === SCALE_CANONICAL_SLUG_MAP.IQ_RAVEN;
      if (inlineIq) {
        expect(root.querySelector("#take-the-test [role=status]")).toBeTruthy();
        expect(root.querySelector("#take-the-test a")).toBeNull();
        const links = Array.from(root.querySelectorAll('nav[aria-label="本页导览"] a'), a => a.getAttribute("href")!);
        expect(links).toHaveLength(15);
        const bands = root.querySelector("#iq-score-ranges")!;
        const shares = Array.from(bands.querySelectorAll("dl dd:first-of-type"), node => node.textContent?.trim());
        expect(shares).toEqual(["9.1%", "16.1%", "49.5%", "16.1%", "6.8%", "2.3%"]);
        expect(bands.querySelector("[data-score-example]")).toHaveTextContent("84.1% 的分数低于 115 分");
        expect(bands.querySelector('input[type="range"]')).toHaveAttribute("value", "115");
        expect(bands.querySelector('button[aria-pressed="true"]')).toHaveTextContent("110–119");
        expect(bands.querySelector("[data-score-reading]")).toHaveTextContent("费马目前没有公开的同龄人常模");
        expect(bands.querySelector('a[href*="itl.nist.gov/"]')).toBeTruthy();
        expect(bands.querySelector('a[href*="pearsonassessments.com/"]')).toBeTruthy();
        expect(links[3]).toBe("#classic-iq-tests");
        expect(links.slice(4, 7)).toEqual(["#how-iq-is-scaled", "#iq-historical-estimates", "#average-iq-by-age"]);
        expect(Array.from(root.querySelectorAll("#how-iq-is-scaled, #iq-historical-estimates, #average-iq-by-age"), el => "#" + el.id)).toEqual(links.slice(4, 7));
        for (const hash of links) expect(root.querySelectorAll(hash)).toHaveLength(1);
        const mensa = root.querySelector("#mensa")!;
        expect(mensa.querySelectorAll("article")).toHaveLength(3);
        expect(Array.from(mensa.querySelectorAll("figure, table, a[href='#take-the-test'], aside"), el => el.tagName))
          .toEqual(["FIGURE", "TABLE"]);
        expect(mensa.querySelector('a[href="#testimonials"]')).toBeNull();
        const accuracy = root.querySelector("#online-accuracy")!;
        expect(accuracy.querySelectorAll("h3")).toHaveLength(4);
        expect(accuracy.querySelector("figure svg")?.getAttribute("aria-label")).toContain("100 至 119");
        expect(accuracy.querySelectorAll("figure")).toHaveLength(2);
        expect(accuracy.querySelectorAll("button[aria-pressed]")).toHaveLength(3);
        expect(accuracy.querySelectorAll("dt")).toHaveLength(3);
        expect(accuracy.querySelectorAll("[data-fill=correct]")).toHaveLength(13);
        expect(accuracy.querySelector('a[href="/zh/reports/samples/iq52"]')).toBeTruthy();
        expect(accuracy.querySelector('a[href="#iq-test-comparison"]')).toBeTruthy();
        expect(accuracy).toHaveTextContent("没有公开的同龄人常模");
        expect(root.querySelectorAll("#why-us article")).toHaveLength(3);
        expect(root.querySelector("#why-us")).toHaveTextContent("没有公开的人群常模");
        const taskChart = root.querySelector("#why-us figure")!;
        expect(taskChart.querySelectorAll("button[aria-pressed]")).toHaveLength(8);
        expect(taskChart.querySelector('button[aria-pressed="true"]')).toHaveTextContent("视觉空间");
        expect(Array.from(taskChart.querySelectorAll("button b"), el => el.textContent)).toEqual([
          "71.4%", "75%", "62.5%", "57.1%", "60%", "75%", "66.7%", "33.3%",
        ]);
        expect(taskChart.querySelector("#iq-task-tip")).toHaveTextContent("在脑中转动图形");
        const science = root.querySelector("#science-frameworks")!;
        expect(science.querySelectorAll('button[aria-controls="chc-example"]')).toHaveLength(3);
        expect(science.querySelector('button[aria-pressed="true"]')).toHaveTextContent("流体推理");
        expect(science.querySelector("#chc-example")).toHaveTextContent("归纳出规则");
        expect(science.querySelectorAll('a[href^="https://"]')).toHaveLength(4);
        expect(science.querySelector("aside")).toHaveTextContent("不能直接对应");
        expect(root.querySelectorAll('#career-success a[href^="/zh/tests/explore/"]')).toHaveLength(5);
        expect(root.querySelector("#career-success")).toHaveTextContent("40,740");
        const careerCharts = root.querySelectorAll("#career-success figure");
        expect(careerCharts).toHaveLength(2);
        expect(Array.from(root.querySelectorAll("#career-success button b"), el => el.textContent))
          .toEqual(["0.51", "0.31", "0.22", "0.56", "0.45", "0.23"]);
        expect(careerCharts[0].querySelector('[aria-pressed="true"]')).toHaveTextContent("2024 年");
        expect(careerCharts[1].querySelector('[aria-pressed="true"]')).toHaveTextContent("收入");
        expect(root.querySelector("#career-success details")).toHaveTextContent("8 个百分点");
        expect(root.querySelectorAll("#testimonials article")).toHaveLength(5);
        const reportGuide = root.querySelector("#testimonials")!;
        expect(reportGuide).toHaveTextContent("65.4%");
        expect(reportGuide).toHaveTextContent("100–119");
        expect(reportGuide.querySelectorAll('button[aria-controls="iq-pair-chart"]')).toHaveLength(3);
        expect(reportGuide.querySelector('button[aria-pressed="true"]')).toHaveTextContent("同样是 75%");
        expect(reportGuide.querySelectorAll("figure [data-filled]")).toHaveLength(12);
        expect(reportGuide.querySelectorAll('figure [data-filled="true"]')).toHaveLength(9);
        expect(root.querySelector("#faq")).toHaveTextContent("选购完整报告，可查看 IQ 分数、估算区间和各项表现");
        expect(root.querySelectorAll("#faq details[open]")).toHaveLength(2);
        expect(root.querySelector("#iq-faq-cost p")).toHaveTextContent("需要按次购买完整报告");
        expect(root.querySelector("#iq-faq-duration p")).toHaveTextContent("同一个浏览器");
        expect(root.querySelector("#iq-faq-accuracy p")).toHaveTextContent("没有公开的同龄人常模");
        expect(root.querySelector("#iq-faq-children summary")).toHaveTextContent("孩子");
        expect(root.querySelector("#iq-faq-privacy p")).toHaveTextContent("不会删除平台");
        expect(root.querySelectorAll("#faq details a")).toHaveLength(5);
        expect(root.querySelector('#testimonials a[href="/zh/reports/samples/iq52"]')).toBeTruthy();
        const journey = root.querySelector("#how-it-works")!;
        expect(journey.querySelector('a[href="#take-the-test"]')).toBeTruthy();
        expect(journey.querySelectorAll("ol li")).toHaveLength(3);
        expect(journey).toHaveTextContent("从第 4 题继续");
        expect(journey.querySelector("details")).toBeNull();
        expect(journey.querySelectorAll("button[aria-pressed]")).toHaveLength(3);
        expect(journey.querySelector('a[href="#iq52-scoring-formulas"]')).toBeTruthy();
        expect(journey.querySelector('a[href="/zh/reports/samples/iq52"]')).toBeTruthy();
        for (const value of ["65.4%", "100–119", "10/14", "6/8", "IQ 参考分 110"]) {
          expect(journey).toHaveTextContent(value);
        }
        const people = root.querySelector("#iq-historical-estimates")!;
        const topics = people.querySelector("#iq-topics")!;
        expect(topics.querySelectorAll("li")).toHaveLength(6);
        const topicLinks = Array.from(topics.querySelectorAll("a"), a => a.getAttribute("href")!);
        expect(new Set(topicLinks).size).toBe(13);
        for (const hash of topicLinks.filter(link => link.startsWith("#"))) {
          expect(root.querySelectorAll(hash)).toHaveLength(1);
        }
        expect(topicLinks.filter(link => link.startsWith("/zh/tests/explore/global-history-quiz/cox-1926"))).toHaveLength(5);
        expect(people.querySelector("h2")).toHaveTextContent("历史名人的智商有多高");
        expect(people).toHaveTextContent("纳入 17 至 26 岁经历后的修正估值");
        expect(people.querySelectorAll("article a [data-cox-estimate]")).toHaveLength(8);
        expect(Array.from(people.querySelectorAll("[data-cox-estimate]"), el => el.textContent))
          .toEqual([190, 180, 165, 185, 165, 160, 165, 180].map(score => `IQ ${score}历史估值`));
        expect(mensa.querySelectorAll("tbody tr")).toHaveLength(8);
        expect(mensa.querySelector("figure")).toHaveTextContent("第 99.9 百分位");
        expect(Array.from(mensa.querySelectorAll("figure svg"), row =>
          row.querySelectorAll('[data-lit="true"]').length)).toEqual([20, 10, 1]);
        expect(mensa).toHaveTextContent("费马的在线自测成绩不能作为入会证明");
        const classic = root.querySelector("#classic-iq-tests")!;
        expect(classic.querySelector("#wais")).toHaveTextContent("美版 WAIS-5 · 16 岁至 90 岁 11 个月");
        expect(classic.querySelector("#wisc")).toHaveTextContent("美版 WISC-V · 6 岁至 16 岁 11 个月");
        expect(classic.querySelector('#wechsler-online a[href="https://www.health.columbia.edu/content/guidelines-documentation-learning-disabilities"]')).toBeTruthy();
        expect(classic.querySelector("#wechsler-online")).toHaveTextContent("不能获得正式的韦氏智力测验报告");
        expect(root.querySelectorAll("#classic-iq-tests article a[href^='https://']")).toHaveLength(4);
        expect(root.querySelector('#wechsler-online a[href="#take-the-test"]')).toBeTruthy();
      } else if (slug !== SCALE_CANONICAL_SLUG_MAP.IQ_RAVEN) {
        expect(root.querySelector(`a[href^="/${locale}/tests/${slug}/take"]`)).toBeTruthy();
      }
      const details = root.querySelector('[data-testid="assessment-published-details"]');
      if (slug === SCALE_CANONICAL_SLUG_MAP.IQ_RAVEN) {
        expect(metadata.title).toMatch(locale === "zh" ? /免费在线智商测试/u : /Free Online IQ Test.*52 Questions/u);
        expect(metadata.description).toMatch(locale === "zh" ? /无需注册/u : /No account is required/iu);
        expect(root.querySelector('a[href="#take-the-test"]')).toBeTruthy();
        expect(root.querySelector("#take-the-test")).toBeTruthy();
        expect(root.querySelector("#iq52-scoring-formulas")).toHaveTextContent("100 + 15");
        expect(root.querySelector("#iq-score-ranges")).toHaveTextContent("49.5%");
        expect(root.querySelector("#iq-historical-estimates")?.querySelectorAll("article")).toHaveLength(8);
        expect(root.querySelector("#faq summary")).toHaveTextContent(
          locale === "zh" ? "费马智商测试免费吗" : "Is the FermatMind IQ test free?",
        );
        expect(root.querySelectorAll("#faq details")).toHaveLength(5);
        expect(root.querySelectorAll("#faq details[open]")).toHaveLength(2);
        expect(root.querySelectorAll("#classic-iq-tests article")).toHaveLength(4);
        expect(root.querySelectorAll("#why-us button[aria-pressed]")).toHaveLength(8);
        expect(root.querySelectorAll("#career-success figure")).toHaveLength(2);
        expect(root.querySelector(`#faq details a[href="/${locale}/privacy"]`)).toBeTruthy();
        const quiz = root.querySelector("script#iq-an-quiz");
        expect(JSON.parse(quiz?.textContent ?? "null")).toMatchObject({
          "@type": "Quiz",
          numberOfQuestions: 52,
          inLanguage: locale === "zh" ? "zh-CN" : "en",
          url: expectedCanonical,
        });
        expect(root.querySelector("#take-the-test a")).toBeNull();
        expect(root.querySelector("#take-the-test [role=status]")).toBeTruthy();
        expect(root.querySelectorAll("#take-the-test + nav ol a")).toHaveLength(15);
        expect(root.querySelector(`a[href="/${locale}/reports/samples/iq52"]`)).toBeTruthy();
        expect(root.textContent).not.toMatch(/另有 40 题|30 题 · 约 20 分钟/u);
        expect(details).toBeNull();
      } else if (slug === SCALE_CANONICAL_SLUG_MAP.EQ_60) {
        expect(root.querySelectorAll("[data-assessment-slot-nav] a")).toHaveLength(15);
        expect(root.querySelectorAll("#faq details")).toHaveLength(8);
        expect(root.querySelector("#eq-scoring")).toBeTruthy();
        expect(root.querySelectorAll("#eq-stories a[href*='global-history-quiz']")).toHaveLength(8);
        expect(root.querySelector("#trio-insight")).toBeTruthy();
        expect(root.querySelector(`a[href="/${locale}/tests/${slug}/take"]`)).toBeTruthy();
      } else if (slug === SCALE_CANONICAL_SLUG_MAP.ENNEAGRAM) {
        expect(root.querySelectorAll("[data-assessment-slot-nav] a")).toHaveLength(15);
        expect(root.querySelector("#enneagram-model")).toBeTruthy();
        expect(root.querySelectorAll("#faq details")).toHaveLength(8);
        expect(root.querySelector(`a[href="/${locale}/tests/${slug}/take?form=enneagram_likert_105"]`)).toBeTruthy();
        expect(root.querySelector(`a[href="/${locale}/reports/samples/enneagram"]`)).toBeTruthy();
        expect(details).toBeNull();
      } else if (slug === SCALE_CANONICAL_SLUG_MAP.BIG5_OCEAN) {
        expect(root.querySelectorAll("[data-assessment-slot-nav] a")).toHaveLength(15);
        expect(root.querySelectorAll("#big5-model [data-measurement-hierarchy] li")).toHaveLength(3);
        expect(root.querySelectorAll("#faq details")).toHaveLength(8);
        expect(root.querySelector(`a[href="/${locale}/tests/${slug}/take?form=big5_90"]`)).toBeTruthy();
        expect(details).toBeNull();
      } else if (slug === SCALE_CANONICAL_SLUG_MAP.RIASEC) {
        expect(root.querySelectorAll("[data-assessment-slot-nav] a")).toHaveLength(15);
        expect(root.querySelector("#holland-method")).toBeTruthy();
        expect(root.querySelector("#holland-measurement-evidence")).toBeTruthy();
        expect(root.querySelectorAll("#holland-faq details")).toHaveLength(5);
        expect(details).toBeNull();
      } else {
        expect(details).toHaveTextContent(locale === "zh" ? "后端权威可见正文。" : "Backend-authoritative visible body.");
      }
    }
  );

  it.each(CORE_SCALES.filter(({ code }) => ["BIG5_OCEAN", "ENNEAGRAM", "EQ_60"].includes(code)))(
    "renders authoritative intro for $code without redundant illustrated-page cards",
    async ({ slug }) => {
      const lookup = lookupFor(slug, "zh");
      if (!lookup) throw new Error("Missing core scale fixture");
      routeMocks.getTestLookup.mockResolvedValue({ ...lookup, content_i18n_json: { zh: {
        ...lookup.content_i18n_json.zh,
        why_choose: { title: "Reviewed introduction", intro: "Source introduction", items: [{ id: "scope", title: "Scope", body: "Direct explanation.\n\nPractical example." }] },
      } } });
      const tree = await TestLandingPage({ params: Promise.resolve({ locale: "zh", slug }), searchParams: Promise.resolve({}) });
      const root = await renderLanding(tree);
      const details = root.querySelector('[data-testid="assessment-published-details"]');
      if (slug === SCALE_CANONICAL_SLUG_MAP.EQ_60) {
        expect(root.querySelector("#how-it-works h2")).toHaveTextContent("情商测试能告诉你什么？");
        expect(root.textContent).not.toContain("Reviewed introduction");
        expect(details).toBeNull();
      } else if (slug === SCALE_CANONICAL_SLUG_MAP.BIG5_OCEAN) {
        expect(root.querySelector("#how-it-works h2")).toHaveTextContent("大五人格测试能告诉你什么？");
        expect(root.textContent).not.toContain("Reviewed introduction");
        expect(details).toBeNull();
      } else if (slug === SCALE_CANONICAL_SLUG_MAP.ENNEAGRAM) {
        expect(root.querySelector("#trio-results h2")).toHaveTextContent("九型人格测试能告诉你什么？");
        expect(root.textContent).not.toContain("Reviewed introduction");
        expect(details).toBeNull();
      } else {
        expect(details).toHaveTextContent("Reviewed introduction");
        expect(details).not.toHaveAttribute("open");
      }
      expect(root.querySelector("#about-assessment, #references")).toBeNull();
    }
  );

  it("keeps frontend titles and entry labels authoritative over stale CMS and registry copy", async () => {
    const slug = SCALE_CANONICAL_SLUG_MAP.MBTI;
    const lookup = lookupFor(slug, "zh")!;
    routeMocks.getTestLookup.mockResolvedValue({ ...lookup, content_i18n_json: { zh: {
      ...lookup.content_i18n_json.zh,
      landing_entry: { title: "Stale registry heading", labels: { mbti_144: "Stale registry button" } },
    } } });
    routeMocks.getCmsLandingSurfaceWithLastKnownGood.mockResolvedValue({
      value: { surfaceKey: "test_detail_mbti_personality_test_16_personality_types", locale: "zh", title: "Stale CMS title", payloadJson: { seo_title: "Stale CMS SEO title", h1_or_hero_title: "Stale CMS heading" }, pageBlocks: [] },
      source: "fresh", stale: false, updatedAt: "2026-09-07T00:00:00Z", error: null,
    });
    const metadata = await generateMetadata({ params: Promise.resolve({ locale: "zh", slug }) });
    expect(JSON.stringify(metadata.title)).toContain("MBTI测试免费版（93/144题完整版）：16型人格与荣格八维解析");
    expect(JSON.stringify(metadata.title)).not.toContain("Stale");
    const tree = await TestLandingPage({ params: Promise.resolve({ locale: "zh", slug }), searchParams: Promise.resolve({}) });
    const root = await renderLanding(tree);
    expect(root.querySelector("h1")).toHaveTextContent("MBTI 免费测试");
    expect(root.querySelector(`a[href^="/zh/tests/${slug}/take?form=mbti_144"]`)).toBeTruthy();
    expect(root.textContent).not.toContain("Stale");
  });

  it("keeps test lookup and CMS landing reads separated from authoritative absence", () => {
    const pageSource = fs.readFileSync(
      path.join(process.cwd(), "app/(localized)/[locale]/tests/[slug]/page.tsx"),
      "utf8"
    );

    expect(pageSource).toContain("loadTestLandingData(locale, slug)");
    expect(pageSource).not.toContain("getTestBySlug(slug, locale)");
    expect(pageSource).toContain("if (!landingData) return notFound();");
    expect(pageSource).toContain("const { test, lookup, cmsLandingSurface } = landingData;");
    expect(pageSource).toContain("const heroCopy = cmsLandingSurfaceContent.heroCopy || landingCopy || test.description;");
    expect(pageSource).toContain('data-evidence-page-family="test_detail"');
  });
});
