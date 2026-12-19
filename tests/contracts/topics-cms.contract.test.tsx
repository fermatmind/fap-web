import fs from "node:fs";
import path from "node:path";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  buildTopicFrontendUrl,
  getTopicBySlug,
  mapFrontendLocaleToTopicsApiLocale,
  normalizeTopicProfileDetail,
  normalizeTopicSeoPayload,
  normalizeTopicSlug,
} from "@/lib/cms/topics";
import type { CmsTopicEntryGroups } from "@/lib/cms/topics";
import {
  extractTopicFaqItems,
  getRenderableTopicEntryGroups,
  getRenderableTopicSections,
  renderTopicEntryGroups,
  renderTopicSections,
} from "@/lib/cms/topic-sections";
import { shouldIncludeInSitemap } from "@/lib/seo/indexingPolicy";

const ROOT = process.cwd();

function read(relPath: string): string {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

describe("topics cms helpers", () => {
  it("preserves explicit follow while keeping a public topic noindex", async () => {
    const topic = normalizeTopicProfileDetail({ topic_code: "education", slug: "education", locale: "en", title: "Education", status: "published", is_public: true, is_indexable: false }, [], {}, null);
    let robots = "noindex,follow";
    vi.doMock("next/server", async () => ({
      ...await vi.importActual<typeof import("next/server")>("next/server"),
      connection: vi.fn(async () => undefined),
    }));
    vi.doMock("@/lib/cms/publicDetailBundle", () => ({
      loadPublicDetailBundle: async () => {
        const seo = normalizeTopicSeoPayload(null, topic, "en");
        seo.meta.robots = robots;
        return { detail: topic, seo };
      },
    }));
    const { generateMetadata } = await import("@/app/(localized)/[locale]/topics/[slug]/page");
    try {
      for (const [policy, follow] of [["noindex,follow", true], ["noindex,nofollow", false], ["noindex", false]] as const) {
        robots = policy;
        const metadata = await generateMetadata({ params: Promise.resolve({ locale: "en", slug: topic.slug }) });
        expect(metadata.robots).toMatchObject({ index: false, follow, googleBot: { index: false, follow } });
      }
    } finally {
      vi.doUnmock("@/lib/cms/publicDetailBundle");
      vi.doUnmock("next/server");
    }
  });
  it("does not invent a translation when the backend has one public locale", () => {
    const topic = normalizeTopicProfileDetail({ topic_code: "education", slug: "education", locale: "en", title: "Education", status: "published", is_public: true, is_indexable: false }, [], {}, null);
    const seo = normalizeTopicSeoPayload({ surface: null, meta: { title: "Education", description: "Options", canonical: "https://fermatmind.com/en/topics/education", alternates: { en: "https://fermatmind.com/en/topics/education", "zh-CN": null }, og: { title: "Education", description: "Options", image: null, type: "article" }, twitter: { card: "summary", title: "Education", description: "Options", image: null }, robots: "noindex,follow" }, jsonld: null }, topic, "en");
    expect(seo.meta.alternates["zh-CN"]).toBeNull();
    expect(seo.meta.alternates.en).toBe("http://localhost:3000/en/topics/education");
  });
  it("maps frontend locale and topic links correctly", () => {
    expect(mapFrontendLocaleToTopicsApiLocale("en")).toBe("en");
    expect(mapFrontendLocaleToTopicsApiLocale("zh")).toBe("zh-CN");
    expect(mapFrontendLocaleToTopicsApiLocale("zh-TW")).toBe("zh-TW");
    expect(normalizeTopicSlug(" MBTI ")).toBe("mbti");
    expect(buildTopicFrontendUrl("en", " MBTI ")).toBe("/en/topics/mbti");
    expect(buildTopicFrontendUrl("zh", "MBTI")).toBe("/zh/topics/mbti");
    expect(buildTopicFrontendUrl("zh-TW", "MBTI")).toBe("/zh-TW/topics/mbti");
  });

  it("rejects a simplified projection when the native Taiwan topic was requested", async () => {
    let locale = "zh-CN";
    const request = vi.fn<(input: RequestInfo | URL) => Promise<Response>>(async () => Response.json({
      ok: true,
      profile: { topic_code: "mbti", slug: "mbti", title: "人格主題", locale, status: "published", is_public: true },
      sections: [],
      entry_groups: {},
    }));
    vi.stubGlobal("fetch", request);
    try {
      expect(await getTopicBySlug("mbti", "zh-TW")).toBeNull();
      expect(String(request.mock.calls[0]?.[0])).toContain("/v0.5/topics/mbti?locale=zh-TW");
      locale = "zh-TW";
      expect(await getTopicBySlug("mbti", "zh-TW")).toMatchObject({ slug: "mbti", locale: "zh-TW" });
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("renders the published native Taiwan body with original link targets and noindex", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({
      ok: true,
      profile: { id: 17, org_id: 0, topic_code: "education", slug: "england-post16-options", title: "英格蘭升學選項", locale: "zh-TW", status: "published", is_public: true },
      sections: [{ section_key: "overview", title: "課程選項", render_variant: "rich_text", body_md: "核對[課程資訊](https://example.test/official)。", is_enabled: true }],
      entry_groups: {},
      seo_meta: { seo_title: "英格蘭升學主題" },
    })));
    try {
      const { default: Page, generateMetadata } = await import("@/app/(traditional)/zh-TW/topics/[slug]/page");
      const props = { params: Promise.resolve({ slug: "england-post16-options" }) };
      expect(await generateMetadata(props)).toMatchObject({
        title: "英格蘭升學主題", robots: { index: false }, alternates: { canonical: "/zh-TW/topics/england-post16-options" },
      });
      render(await Page(props));
      expect(screen.getByRole("heading", { name: "英格蘭升學選項" })).toBeVisible();
      expect(screen.getByRole("link", { name: "課程資訊" })).toHaveAttribute("href", "https://example.test/official");
      expect(screen.getByRole("link", { name: "主題總覽" })).toHaveAttribute("href", "/zh-TW/topics");
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("renders the existing MBTI topic scenes with Taiwan copy and test links", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({
      ok: true,
      profile: { id: 18, org_id: 0, topic_code: "mbti", slug: "mbti", title: "MBTI 人格主題", locale: "zh-TW", status: "published", is_public: true },
      sections: [],
      entry_groups: {},
    })));
    try {
      const { default: Page } = await import("@/app/(traditional)/zh-TW/topics/[slug]/page");
      render(await Page({ params: Promise.resolve({ slug: "mbti" }) }));
      expect(screen.getByRole("heading", { name: "MBTI 的日常應用情境" })).toBeVisible();
      const startLinks = screen.getAllByRole("link", { name: "免費 MBTI 測驗" });
      expect(startLinks.length).toBeGreaterThan(0);
      for (const link of startLinks) {
        const target = new URL(link.getAttribute("href") ?? "", "https://example.test");
        expect(target.pathname).toBe("/zh-TW/tests/mbti-personality-test-16-personality-types/take");
        expect(target.searchParams.get("source_page_type")).toBe("topic_detail");
      }
      expect(screen.getByRole("link", { name: /職業推薦入口|職涯推薦入口/ })).toHaveAttribute("href", "/zh-TW/career/recommendations");
      expect(screen.queryByRole("link", { name: /職業推薦入口（簡體中文）/ })).not.toBeInTheDocument();
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("normalizes detail payloads from the backend contract", () => {
    const topic = normalizeTopicProfileDetail(
      {
        id: 1,
        org_id: 0,
        topic_code: "MBTI",
        slug: "mbti",
        locale: "en",
        title: "MBTI Guide and Type Hub",
        subtitle: "A structured intro",
        excerpt: "Explore MBTI concepts, type profiles, guides, and tests.",
        hero_kicker: "Topic hub",
        hero_quote: "Start from the core ideas, then go deeper.",
        status: "published",
        is_public: true,
        is_indexable: true,
      },
      [
        {
          section_key: "overview",
          title: "Overview",
          render_variant: "rich_text",
          body_md: "Overview body",
          is_enabled: true,
        },
      ],
      {
        articles: [
          {
            entry_type: "article",
            group_key: "articles",
            target_key: "how-to-read-mbti-results",
            title: "How to read MBTI results",
            excerpt: "A practical guide.",
            url: "/en/articles/how-to-read-mbti-results",
            badge_label: "Article",
            cta_label: "Read",
          },
        ],
      },
      null
    );

    expect(topic.topicCode).toBe("mbti");
    expect(topic.slug).toBe("mbti");
    expect(topic.sections).toHaveLength(1);
    expect(topic.sections[0]?.sectionKey).toBe("overview");
    expect(topic.entryGroups.articles?.[0]?.url).toBe("/en/articles/how-to-read-mbti-results");
    expect(topic.landingSurface).toBeNull();
  });

  it("normalizes backend landing surface for topic detail", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () =>
        new Response(
          JSON.stringify({
            ok: true,
            profile: {
              topic_code: "MBTI",
              slug: "mbti",
              locale: "en",
              title: "MBTI Guide and Type Hub",
              status: "published",
              is_public: true,
              is_indexable: true,
            },
            sections: [],
            entry_groups: {},
            seo_meta: null,
            landing_surface_v1: {
              landing_contract_version: "landing.surface.v1",
              landing_scope: "public_indexable_detail",
              entry_surface: "topic_detail",
              entry_type: "topic_profile",
              cta_bundle: [
                { key: "start_test", label: "Start test", href: "/en/tests/mbti-personality-test-16-personality-types" },
              ],
            },
            answer_surface_v1: {
              answer_contract_version: "answer.surface.v1",
              answer_scope: "public_indexable_detail",
              surface_type: "topic_public_detail",
              summary_blocks: [
                {
                  key: "topic_summary",
                  body: "MBTI topic answer summary.",
                },
              ],
              faq_blocks: [
                {
                  key: "faq_0",
                  question: "Is MBTI a diagnosis?",
                  answer: "No. It is a preference model.",
                },
              ],
              next_step_blocks: [
                {
                  key: "start_test",
                  title: "Start test",
                  href: "/en/tests/mbti-personality-test-16-personality-types",
                },
              ],
            },
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        )
      )
    );

    const topic = await getTopicBySlug("mbti", "en");

    expect(topic?.landingSurface?.entrySurface).toBe("topic_detail");
    expect(topic?.landingSurface?.ctaBundle[0]?.label).toBe("Start test");
    expect(topic?.answerSurface?.surfaceType).toBe("topic_public_detail");
    expect(topic?.answerSurface?.summaryBlocks[0]?.body).toBe("MBTI topic answer summary.");
  });

  it("ignores unknown sections and entry groups safely", () => {
    const sections = getRenderableTopicSections([
      {
        sectionKey: "overview",
        title: "Overview",
        renderVariant: "rich_text",
        bodyMd: "Overview body",
        bodyHtml: "",
        payloadJson: null,
        sortOrder: 10,
        isEnabled: true,
      },
      {
        sectionKey: "mystery_section",
        title: "Mystery",
        renderVariant: "rich_text",
        bodyMd: "Ignored",
        bodyHtml: "",
        payloadJson: null,
        sortOrder: 20,
        isEnabled: true,
      },
    ]);

    const groups = getRenderableTopicEntryGroups({
      articles: [
        {
          entryType: "article",
          groupKey: "articles",
          targetKey: "article-a",
          title: "Article A",
          excerpt: "Summary",
          url: "/en/articles/article-a",
          badgeLabel: "Article",
          ctaLabel: "Read",
          imageUrl: null,
          isFeatured: false,
        },
      ],
      mystery: [
        {
          entryType: "custom_link",
          groupKey: "mystery",
          targetKey: "mystery",
          title: "Mystery",
          excerpt: "Ignored",
          url: "/en/mystery",
          badgeLabel: "Link",
          ctaLabel: "Open",
          imageUrl: null,
          isFeatured: false,
        },
      ],
    } as unknown as CmsTopicEntryGroups);

    expect(sections).toHaveLength(1);
    expect(groups).toHaveLength(1);
    expect(groups[0]?.groupKey).toBe("articles");
  });

  it("normalizes canonical and keeps CollectionPage jsonld intact", () => {
    const topic = normalizeTopicProfileDetail(
      {
        id: 1,
        org_id: 0,
        topic_code: "MBTI",
        slug: "mbti",
        locale: "en",
        title: "MBTI Guide and Type Hub",
        excerpt: "Explore MBTI concepts, type profiles, guides, and tests.",
        status: "published",
        is_public: true,
        is_indexable: true,
      },
      [],
      {},
      null
    );

    const seo = normalizeTopicSeoPayload(
      {
        surface: null,
        meta: {
          title: "MBTI Guide and Type Hub | FermatMind",
          description: "Explore MBTI concepts, type profiles, guides, and tests.",
          canonical: "https://localhost:3000/en/topics/mbti",
          alternates: {
            en: "https://localhost:3000/en/topics/mbti",
            "zh-CN": "https://localhost:3000/zh/topics/mbti",
          },
          og: {
            title: "MBTI Guide and Type Hub | FermatMind",
            description: "Explore MBTI concepts, type profiles, guides, and tests.",
            image: null,
            type: "article",
          },
          twitter: {
            card: "summary_large_image",
            title: "MBTI Guide and Type Hub | FermatMind",
            description: "Explore MBTI concepts, type profiles, guides, and tests.",
            image: null,
          },
          robots: "index,follow",
        },
        jsonld: {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          mainEntityOfPage: "https://localhost:3000/en/topics/mbti",
        },
      },
      topic,
      "zh"
    );

    expect(seo.meta.canonical).toBe("http://localhost:3000/zh/topics/mbti");
    expect(seo.meta.alternates.en).toBe("http://localhost:3000/en/topics/mbti");
    expect(seo.meta.alternates["zh-CN"]).toBe("http://localhost:3000/zh/topics/mbti");
    expect(seo.surface).toBeNull();
    const jsonld = seo.jsonld as { "@type"?: string; mainEntityOfPage?: string };

    expect(jsonld["@type"]).toBe("CollectionPage");
    expect(jsonld.mainEntityOfPage).toBe(
      "http://localhost:3000/zh/topics/mbti"
    );
  });

  it("renders known sections and known entry groups", () => {
    render(
      <>
        {renderTopicSections(
          [
            {
              sectionKey: "overview",
              title: "Overview",
              renderVariant: "rich_text",
              bodyMd: "Overview body",
              bodyHtml: "",
              payloadJson: null,
              sortOrder: 10,
              isEnabled: true,
            },
          ],
          "en"
        )}
        {renderTopicEntryGroups(
          {
            related: [
              {
                entryType: "custom_link",
                groupKey: "related",
                targetKey: "docs",
                title: "MBTI methodology",
                excerpt: "Read the methodology behind the MBTI topic hub.",
                url: "/en/about/methodology",
                badgeLabel: "Link",
                ctaLabel: "Open",
                imageUrl: null,
                isFeatured: false,
              },
            ],
          },
          "en"
        )}
      </>
    );

    expect(screen.getByText("Overview")).toBeInTheDocument();
    expect(screen.getByText("Related links")).toBeInTheDocument();
    expect(screen.getByText("MBTI methodology")).toBeInTheDocument();
  });

  it("extracts faq items from topic faq sections for FAQ schema parity", () => {
    const items = extractTopicFaqItems([
      {
        sectionKey: "faq",
        title: "FAQ",
        renderVariant: "faq",
        bodyMd: "",
        bodyHtml: "",
        payloadJson: {
          items: [
            {
              q: "Is MBTI a diagnosis?",
              a: "No. It is a preference model, not a clinical diagnosis.",
            },
          ],
        },
        sortOrder: 10,
        isEnabled: true,
      },
    ]);

    expect(items).toEqual([
      {
        question: "Is MBTI a diagnosis?",
        answer: "No. It is a preference model, not a clinical diagnosis.",
      },
    ]);
  });

  it("preserves complete topic table cells in an optional keyboard scroll region", () => {
    const sections = [{
      sectionKey: "overview", title: "Comparison", renderVariant: "rich_text",
      bodyMd: "| Method | Tasks | Interpretation |\n| --- | --- | --- |\n| Visual reasoning | Original questions | Raw performance |",
      bodyHtml: "", payloadJson: null, sortOrder: 0, isEnabled: true,
    }];
    const { unmount } = render(<>{renderTopicSections(sections, "en", { scrollableTables: true })}</>);
    const region = screen.getByRole("region", { name: "Horizontally scrollable table" });
    expect(region).toHaveAttribute("tabindex", "0");
    expect(screen.getByRole("cell", { name: "Raw performance" })).toBeVisible();
    expect(screen.getByRole("table")).toHaveStyle({ minWidth: "480px", tableLayout: "fixed" });
    unmount();
    render(<>{renderTopicSections(sections, "en")}</>);
    expect(screen.queryByRole("region")).toBeNull();
    expect(screen.getByRole("table")).not.toHaveAttribute("style");
  });

  it("topic detail page wires breadcrumb, canonical cluster, faq schema, and remains indexable", () => {
    const source = read("app/(localized)/[locale]/topics/[slug]/page.tsx");

    expect(source).toContain("buildWebPageJsonLd");
    expect(source).toContain("buildBreadcrumbJsonLd");
    expect(source).toContain("buildFAQPageJsonLd");
    expect(source).toContain("alternatesByLocale");
    expect(source).toContain("seoSurface: normalizedSeo.surface");
    expect(source).toContain("topic-detail-landing-summary");
    expect(source).toContain("landingSurface?.ctaBundle");
    expect(source).toContain("topic.answerSurface");
    expect(source).toContain("topic-detail-answer-surface");
    expect(source).toContain("topic-detail-scene-entry");
    expect(source).toContain('data-testid="mbti-topic-detail-primary-cta"');
    expect(source).toContain("topic.answerSurface?.faqBlocks.length");
    expect(source).toContain("const canonical = canonicalUrl(canonicalPath);");
    expect(source).toContain("url: canonical,");
    expect(source).not.toContain("normalizedSeo.surface?.canonicalUrl || canonicalUrl(canonicalPath)");
    expect(source).not.toContain("normalizedSeo.surface?.og.url || canonical");
    const indexSource = read("app/(localized)/[locale]/topics/page.tsx");
    expect(indexSource).not.toContain("topics-index-landing-cta");
    expect(indexSource).not.toContain("topics-index-scene-entry");
    expect(indexSource).not.toContain('data-testid="mbti-topics-index-primary-cta"');
    expect(shouldIncludeInSitemap("/en/topics/mbti")).toBe(true);
    expect(shouldIncludeInSitemap("/zh/topics/mbti")).toBe(true);
  });
});
