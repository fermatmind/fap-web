import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { CmsArticle, CmsBlog } from "@/lib/cms/articles";
import type { AnswerSurfaceViewModel } from "@/lib/answer/answerSurface";
import { articleCategoryCompareBlocks, articleCategoryLabel } from "@/lib/content/articleCategoryLabel";

vi.hoisted(() => { process.env.NEXT_PUBLIC_SITE_URL = "https://fermatmind.com"; });
vi.mock("@/lib/content/articleRelated", () => ({ loadArticleRelated: vi.fn(async () => []) }));
const category = { id: 11, slug: "career-exploration", name: "职业探索" };
const blog = (name: string): CmsBlog => ({ configurationState: "published", isIndexable: false, title: "Blog", description: "Description",
  categories: [{ slug: category.slug, name, lineKey: "career-and-learning", description: "Description", articleCount: 2 }], featuredItems: [] });
const article: CmsArticle = { id: 240, slug: "big-five-vs-riasec-personality-traits-and-career-interests", locale: "en",
  title: "Personality and interests", excerpt: "Summary", contentMd: "Body", contentHtml: "", authorName: null, readingMinutes: null,
  publicReview: { reviewState: "unknown", lastReviewedAt: null, reviewer: null },
  coverImageUrl: null, coverImageAlt: null, coverImageWidth: null, coverImageHeight: null,
  coverImageVariants: { hero: null, card: null, thumbnail: null, square: null, og: null, preload: null },
  relatedTestSlug: null, voice: null, voiceOrder: null, status: "published", isPublic: true, isIndexable: false,
  publishedRevisionId: 777, publishedAt: "2026-03-12T00:00:00Z", scheduledAt: null, createdAt: null, updatedAt: null,
  category, tags: [], seoMeta: null, landingSurface: null, answerSurface: null };
const data = (name: string) => ({ blog: blog(name), items: [article], landingSurface: null,
  pagination: { currentPage: 1, perPage: 20, total: 1, lastPage: 1 } });

afterEach(() => { vi.doUnmock("@/lib/cms/articles"); vi.resetModules(); });
describe("article badges use published CMS category labels", () => {
  it.each([
    ["en", "iq-test-tool-guide", true],
    ["zh", "iq-test-tool-guide", false],
    ["en", "another-guide", false],
  ] as const)("limits compact matrix rendering to the English guide (%s, %s)", async (locale, slug, compact) => {
    vi.resetModules();
    const matrix = "| Row | First cell | Second cell | Third cell |\n| --- | --- | --- | --- |\n| 3 | ○○○ | ○○○○ | ? |";
    const comparison = "| A | B | OR | AND | XOR | A−B |\n| --- | --- | --- | --- | --- | --- |\n| 1 | 1 | 1 | 1 | 0 | 0 |";
    vi.doMock("@/lib/cms/articles", async (original) => ({ ...await original<typeof import("@/lib/cms/articles")>(),
      getCmsArticleWithLastKnownGood: vi.fn(async () => ({ value: { ...article, locale, slug, contentMd: `${matrix}\n\n${comparison}` }, source: "fresh" })),
      getCmsArticleSeoWithLastKnownGood: vi.fn(async () => ({ value: null, source: "fresh" })),
      getCmsArticlesWithLastKnownGood: vi.fn(async () => ({ value: data("Career and learning choices"), source: "fresh", stale: false })),
    }));
    const { default: Page } = await import("@/app/(localized)/[locale]/articles/[slug]/page");
    const html = renderToStaticMarkup(await Page({ params: Promise.resolve({ locale, slug }) }));
    expect(html.includes('<colgroup>')).toBe(compact);
    expect(html.includes('min-width:640px')).toBe(!compact);
    expect(html).toContain('min-width:960px;table-layout:fixed');
    expect(html).toContain("○○○○");
  });
  it.each(["en", "zh"] as const)("keeps C02 seven-day records readable and fillable in %s", async (locale) => {
    vi.resetModules();
    const slug = "big-five-conscientiousness-low-procrastination-task-plan";
    const contentMd = "| Day | Avoided task | Trigger | Start action | Artifact | Completion | Blocker | Tomorrow |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n" + Array.from({ length: 7 }, (_, day) => `| ${day + 1} | | | | | | | |`).join("\n");
    vi.doMock("@/lib/cms/articles", async (original) => ({ ...await original<typeof import("@/lib/cms/articles")>(),
      getCmsArticleWithLastKnownGood: vi.fn(async () => ({ value: { ...article, locale, slug, contentMd }, source: "fresh" })),
      getCmsArticleSeoWithLastKnownGood: vi.fn(async () => ({ value: null, source: "fresh" })),
      getCmsArticlesWithLastKnownGood: vi.fn(async () => ({ value: data("Career and learning choices"), source: "fresh", stale: false })),
    }));
    const { default: Page } = await import("@/app/(localized)/[locale]/articles/[slug]/page");
    const html = renderToStaticMarkup(await Page({ params: Promise.resolve({ locale, slug }) }));
    expect(html).toContain('role="region"');
    expect(html).toContain('tabindex="0"');
    expect(html).toContain(`aria-label="${locale === "zh" ? "可横向滚动的表格" : "Horizontally scrollable table"}"`);
    expect(html).toContain('min-width:1280px;table-layout:fixed');
    expect(html.match(/<tr(?:\s[^>]*)?>/g)).toHaveLength(8);
    expect(html.match(/<td[^>]*><\/td>/g)).toHaveLength(49);
    expect(html).toContain("Tomorrow");
  });

  it.each(["en", "zh"] as const)("keeps C01 observation columns readable and blank in %s", async (locale) => {
    vi.resetModules();
    const slug = "holland-career-interest-test-can-and-cannot-tell-you";
    const contentMd = "| Observation | Activity card A | Activity card B |\n| --- | --- | --- |\n| What you actually did | | |\n| Time and spending | | |\n| Interest | | |\n| Completion | | |\n| Support | | |\n| Evidence | | |\n| Confidence | | |\n| Unknowns or stopping | | |";
    vi.doMock("@/lib/cms/articles", async (original) => ({ ...await original<typeof import("@/lib/cms/articles")>(),
      getCmsArticleWithLastKnownGood: vi.fn(async () => ({ value: { ...article, locale, slug, contentMd }, source: "fresh" })),
      getCmsArticleSeoWithLastKnownGood: vi.fn(async () => ({ value: null, source: "fresh" })),
      getCmsArticlesWithLastKnownGood: vi.fn(async () => ({ value: data("Career and learning choices"), source: "fresh", stale: false })),
    }));
    const { default: Page } = await import("@/app/(localized)/[locale]/articles/[slug]/page");
    const html = renderToStaticMarkup(await Page({ params: Promise.resolve({ locale, slug }) }));
    expect(html).toContain('role="region"');
    expect(html).toContain('tabindex="0"');
    expect(html).toContain(`aria-label="${locale === "zh" ? "可横向滚动的表格" : "Horizontally scrollable table"}"`);
    expect(html).toContain('min-width:480px;table-layout:fixed');
    expect(html.match(/<tr(?:\s[^>]*)?>/g)).toHaveLength(9);
    expect(html.match(/<td[^>]*><\/td>/g)).toHaveLength(16);
    expect(html).toContain("Unknowns or stopping");
  });

  it.each([
    ["en", "gaokao-major-adjustment-unacceptable-major-checklist"],
    ["zh", "gaokao-major-adjustment-unacceptable-major-checklist"],
    ["en", "eq60-score-and-results-guide"],
    ["zh", "eq60-score-and-results-guide"],
    ["en", article.slug],
    ["en", "enneagram-workplace-friction-core-motivations"],
    ["zh", "enneagram-workplace-friction-core-motivations"],
  ] as const)("gives Markdown article tables a consistent keyboard-accessible scroll region (%s, %s)", async (locale, slug) => {
    vi.resetModules();
    const contentMd = "| Sequence | Do not ask first | Check first | Output |\n| --- | --- | --- | --- |\n| 1 | Is this school worth applying for? | Check the application model | A verified list |";
    vi.doMock("@/lib/cms/articles", async (original) => ({ ...await original<typeof import("@/lib/cms/articles")>(),
      getCmsArticleWithLastKnownGood: vi.fn(async () => ({ value: { ...article, locale, slug, contentMd }, source: "fresh" })),
      getCmsArticleSeoWithLastKnownGood: vi.fn(async () => ({ value: null, source: "fresh" })),
      getCmsArticlesWithLastKnownGood: vi.fn(async () => ({ value: data("Career and learning choices"), source: "fresh", stale: false })),
    }));
    const { default: Page } = await import("@/app/(localized)/[locale]/articles/[slug]/page");
    const html = renderToStaticMarkup(await Page({ params: Promise.resolve({ locale, slug }) }));
    expect(html).toContain('role="region"');
    expect(html).toContain('min-width:640px;table-layout:fixed');
    expect(html).toContain(`aria-label="${locale === "zh" ? "可横向滚动的表格" : "Horizontally scrollable table"}" tabindex="0"`);
    expect(html).toContain("A verified list");
  });

  it.each(["Career and learning choices", "职业探索"])("uses locale authority for EQ category comparison cards: %s", async (name) => {
    vi.resetModules();
    const compareBlocks = [
      { key: "article_category", title: "Content category", body: "职业探索", href: null, kind: "content_compare" },
      { key: "other", title: "Evidence", body: "Reader evidence retained", href: null, kind: "content_compare" },
    ];
    const surface: AnswerSurfaceViewModel = {
      version: "answer.surface.v1", answerContractVersion: "answer.surface.v1", answerFingerprint: "fixture", answerScope: "public_detail",
      surfaceType: "article_public_detail", summaryBlocks: [], faqBlocks: [], compareBlocks, sceneSummaryBlocks: [], nextStepBlocks: [], answerBundle: [],
      evidenceRefs: [], publicSafetyState: null, indexabilityState: "noindex", attributionScope: "article_detail", seoSurfaceRef: null, landingSurfaceRef: null,
      publicSurfaceRef: null, primaryContentRef: null, relatedSurfaceKeys: [], runtimeArtifactRef: null,
    };
    vi.doMock("@/lib/cms/articles", async (original) => ({ ...await original<typeof import("@/lib/cms/articles")>(),
      getCmsArticleWithLastKnownGood: vi.fn(async () => ({ value: { ...article, slug: "eq-models-measurement", answerSurface: surface }, source: "fresh" })),
      getCmsArticleSeoWithLastKnownGood: vi.fn(async () => ({ value: null, source: "fresh" })),
      getCmsArticlesWithLastKnownGood: vi.fn(async () => ({ value: data(name), source: "fresh", stale: false })),
    }));
    const { default: Page } = await import("@/app/(localized)/[locale]/articles/[slug]/page");
    const html = renderToStaticMarkup(await Page({ params: Promise.resolve({ locale: "en", slug: "eq-models-measurement" }) }));
    expect(html).not.toContain("职业探索");
    expect(html).toContain("Reader evidence retained");
    if (name === "职业探索") expect(html).not.toContain("Content category");
    else expect(html).toContain("Content category");
    expect(surface.compareBlocks).toEqual(compareBlocks);
    expect(articleCategoryCompareBlocks(compareBlocks, null, "zh")).toEqual(compareBlocks);
    expect(articleCategoryCompareBlocks([{ ...compareBlocks[0], body: "Valid English" }], null, "en")[0].body).toBe("Valid English");
  });
  it.each([["en", "Career and learning choices"], ["zh", "职业与学习选择"]] as const)("renders the %s label in the archive without repeating it in the detail header", async (locale, name) => {
    vi.resetModules();
    const getBlog = vi.fn(async () => ({ value: data(name), source: "fresh", stale: false }));
    vi.doMock("@/lib/cms/articles", async (original) => ({ ...await original<typeof import("@/lib/cms/articles")>(),
      getCmsArticleWithLastKnownGood: vi.fn(async () => ({ value: { ...article, locale }, source: "fresh" })),
      getCmsArticleSeoWithLastKnownGood: vi.fn(async () => ({ value: null, source: "fresh" })),
      getCmsArticlesWithLastKnownGood: getBlog,
    }));
    const { default: Page } = await import("@/app/(localized)/[locale]/articles/[slug]/page");
    const { BlogArchiveView } = await import("@/components/articles/BlogArchiveView");
    const html = renderToStaticMarkup(await Page({ params: Promise.resolve({ locale, slug: article.slug }) }));
    expect(html).not.toContain(name);
    expect(html).not.toContain("职业探索");
    expect(getBlog).toHaveBeenCalledWith(expect.objectContaining({ locale, includeBlog: true }));
    const archive = renderToStaticMarkup(<BlogArchiveView locale={locale} state={{ data: data(name), stale: false, failed: false }} />);
    expect(archive).toContain(name);
    expect(archive).not.toContain("职业探索");
    expect(archive).toContain(`href="/${locale}/articles/${article.slug}"`);
    expect(category).toEqual({ id: 11, slug: "career-exploration", name: "职业探索" });
    expect(article).toMatchObject({ id: 240, publishedRevisionId: 777, isIndexable: false });
  });
  it("preserves legacy same-language names and never substitutes an unrelated or invalid CMS label", () => {
    const wrong = { ...blog("Unrelated"), categories: [{ ...blog("Unrelated").categories[0], slug: "other" }] };
    for (const config of [undefined, wrong, { ...blog("Unpublished"), configurationState: "invalid" as const }]) {
      expect(articleCategoryLabel(category, config, "en")).toBeNull();
      expect(articleCategoryLabel(category, config, "zh")).toBe("职业探索");
      expect(articleCategoryLabel({ ...category, name: "Legacy category" }, config, "en")).toBe("Legacy category");
    }
    expect(articleCategoryLabel(null, blog("Career"), "en")).toBeNull();
  });
});
