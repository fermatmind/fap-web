import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { ArticleEditorialLayout } from "@/components/articles/ArticleEditorialLayout";
import { editorialDeck, editorialReadingMinutes, editorialRelated, editorialScope } from "@/lib/content/articleEditorial";
import { prepareArticleHtml } from "@/lib/cms/sanitizeCmsRichText";
import { getCmsArticles, type CmsArticle, type GetCmsArticlesResult } from "@/lib/cms/articles";
import { loadArticleRelated } from "@/lib/content/articleRelated";

vi.mock("@/lib/cms/articles", async (importOriginal) => ({
  ...await importOriginal<typeof import("@/lib/cms/articles")>(),
  getCmsArticles: vi.fn(),
}));

describe("shared article editorial layout", () => {
  it("counts visible Han characters and English words at different rates", () => {
    expect(editorialReadingMinutes("字".repeat(450) + " English", "zh")).toBe(1);
    expect(editorialReadingMinutes("字".repeat(451), "zh-TW")).toBe(2);
    expect(editorialReadingMinutes("Word ".repeat(219) + "[one](https://site.tld/index)", "en")).toBe(1);
    expect(editorialReadingMinutes("Word ".repeat(221), "en")).toBe(2);
    expect(editorialReadingMinutes("", "en")).toBe(1);
  });

  it("uses the first deck sentence and only exposes explicit scope", () => {
    expect(editorialDeck("First question? Further details.", "en")).toBe("First question?");
    expect(editorialScope("导语。\n\n以下适用中国大陆劳动和税务规则。")).toBe("中国大陆劳动和税务规则");
    expect(editorialScope("Scope: mainland China’s labor and tax rules. Figures are in RMB.")).toBe("mainland China’s labor and tax rules");
    expect(editorialScope("Preliminary introduction to taxes in China.")).toBeUndefined();
  });

  it("adds stable legacy HTML anchors without changing existing fragments", () => {
    const html = '<h2 id="article-html-section-1">Existing &amp; visible</h2><h2>Next <strong>topic</strong></h2><script><h2>Bad</h2></script>';
    const result = prepareArticleHtml(html, "en");
    expect(result.headings.map(({ id, text }) => [id, text])).toEqual([
      ["article-html-section-1", "Existing & visible"], ["article-html-section-2", "Next topic"],
    ]);
    expect(result.html).toContain('<h2 id="article-html-section-2">Next <strong>topic</strong></h2>');
    expect(result.html).not.toContain("<script>");
  });

  const fixture: CmsArticle = {
    id: 1, slug: "current", locale: "zh-TW", title: "標題", excerpt: "", contentMd: "短篇文章",
    contentHtml: "", tags: [], category: { id: 1, slug: "careers", name: "職涯" }, publishedRevisionId: 6,
    isPublic: true, status: "published", isIndexable: true, authorName: null,
    publicReview: { reviewState: "unknown", lastReviewedAt: null, reviewer: null }, readingMinutes: null,
    coverImageUrl: null, coverImageAlt: null, coverImageWidth: null, coverImageHeight: null,
    coverImageVariants: { hero: null, card: null, thumbnail: null, square: null, og: null, preload: null },
    relatedTestSlug: null, voice: null, voiceOrder: null, publishedAt: null, scheduledAt: null,
    createdAt: null, updatedAt: null, seoMeta: null, landingSurface: null, answerSurface: null,
  };
  it("omits a vacant TOC, missing cover and implicit jurisdiction on short posts", () => {
    const html = renderToStaticMarkup(
      <ArticleEditorialLayout locale="zh-TW" article={fixture} headings={[]} sourceChecked={false}
        editorial={false} schema={null} navigation={null}>短篇文章</ArticleEditorialLayout>,
    );
    expect(html).not.toMatch(/fm-blog-channel|fm-article-crumbs|fm-article-eyebrow/);
    expect(html).toContain("短篇文章");
    expect(html).not.toMatch(/article-toc|fm-article-hero|<dt>適用|fm-article-related/);
  });
  it("prefers same-topic and same-assessment peers across categories, then shared tags", () => {
    const tag = { id: 2, slug: "quiet-characters", name: "話少的角色" };
    const otherCategory = { ...fixture.category!, slug: "other" };
    const article = { ...fixture, relatedTestSlug: "dere", tags: [tag],
      contentMd: "[延伸閱讀](/zh-TW/articles/same-topic) [其他語言](/zh/articles/wrong-language)" };
    const sameTest = { ...fixture, slug: "same-test", relatedTestSlug: "dere", category: otherCategory };
    const items = [
      { ...fixture, slug: "gta-6", relatedTestSlug: "gta" },
      { ...fixture, slug: "wrong-language" },
      { ...fixture, slug: "tag-outside", tags: [tag], category: otherCategory },
      { ...fixture, slug: "tag-inside", tags: [tag] },
      sameTest,
      { ...fixture, slug: "same-topic", category: otherCategory },
    ];
    expect(editorialRelated(article, items, "zh-TW").map(({ slug }) => slug)).toEqual([
      "same-topic", "same-test", "tag-inside",
    ]);
    expect(editorialRelated(article, items.slice(0, 3), "zh-TW").map(({ slug }) => slug)).toEqual(["tag-outside"]);
  });

  it("bounds Traditional Chinese related reads and keeps peers when one filter fails", async () => {
    const article = { ...fixture, relatedTestSlug: "dere" };
    const peer = { ...fixture, slug: "still-visible", relatedTestSlug: "dere" };
    const getList = vi.mocked(getCmsArticles);
    getList.mockImplementation(async ({ relatedTestSlug }) => {
      if (!relatedTestSlug) throw new Error("category unavailable");
      return { items: [peer], pagination: { lastPage: 100 } } as GetCmsArticlesResult;
    });

    await expect(loadArticleRelated(article, "zh-TW")).resolves.toEqual([peer]);
    expect(getList).toHaveBeenCalledTimes(2);
    expect(getList).toHaveBeenCalledWith({ locale: "zh-TW", page: 1, perPage: 20, allowLocalFallback: false, relatedTestSlug: "dere" });
    expect(getList).toHaveBeenCalledWith({ locale: "zh-TW", page: 1, perPage: 20, allowLocalFallback: false, categorySlug: "careers" });
  });

  it("keeps at most three unique public peers and leaves spare slots empty", () => {
    const article = { ...fixture, relatedTestSlug: "dere" };
    const items = [
      article, { ...article, slug: "draft", status: "draft" }, { ...article, slug: "hidden", isPublic: false },
      { ...article, slug: "other-locale", locale: "en" },
      { ...article, slug: "no-revision", publishedRevisionId: null },
      { ...article, slug: "next", scheduledAt: "2028-01-01" },
      { ...article, slug: "first" }, { ...article, slug: "first" },
      { ...article, slug: "second" }, { ...article, slug: "third" }, { ...article, slug: "fourth" },
    ];
    const now = Date.parse("2026-11-26");
    expect(editorialRelated(article, items, "zh-TW", now).map(({ slug }) => slug)).toEqual(["first", "second", "third"]);
    expect(editorialRelated(article, items.slice(0, 7), "zh-TW", now).map(({ slug }) => slug)).toEqual(["first"]);
  });
});
