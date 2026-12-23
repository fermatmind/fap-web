import fs from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  buildDefaultPublicPersonalitySlug,
  buildPersonalityFrontendUrl,
  getPersonalityComparisonBySlug,
  getPersonalityProjectionDetailBySlugOrType,
  getPersonalityProfileBySlugOrType,
  getPersonalitySeoBySlugOrType,
  listPersonalityComparisons,
  listPersonalityProfiles,
  mapFrontendLocaleToPersonalityApiLocale,
  normalizePersonalitySeoPayload,
  normalizePersonalitySlug,
  type CmsPersonalityProfile,
} from "@/lib/cms/personality";
import { extractPersonalityFaqItems, getRenderablePersonalitySections } from "@/lib/cms/personality-sections";

function jsonResponse(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json",
    },
  });
}

const BASE_PROFILE: CmsPersonalityProfile = {
  id: 1,
  variantId: null,
  profileId: null,
  orgId: 0,
  scaleCode: "MBTI",
  typeCode: "INTJ",
  baseTypeCode: "INTJ",
  runtimeTypeCode: null,
  variantCode: null,
  displayType: "INTJ",
  publicRouteSlug: null,
  publicRouteType: null,
  slug: "intj",
  baseSlug: "intj",
  locale: "en",
  title: "INTJ - Architect",
  subtitle: "Independent, strategic, and future-oriented.",
  excerpt: "INTJs tend to value competence, systems, and long-range thinking.",
  status: "published",
  isPublic: true,
  isIndexable: true,
  publishedAt: "2026-03-08T10:00:00Z",
  updatedAt: "2026-03-08T10:30:00Z",
  heroKicker: "The Strategist",
  heroQuote: "",
  heroImageUrl: null,
  seoMeta: {
    seoTitle: null,
    seoDescription: null,
    canonicalUrl: null,
    ogTitle: null,
    ogDescription: null,
    ogImageUrl: null,
    twitterTitle: null,
    twitterDescription: null,
    twitterImageUrl: null,
    robots: null,
    jsonldOverrides: null,
  },
  sections: [],
};
const ROOT = process.cwd();

function read(relPath: string): string {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("personality cms adapter contract", () => {
  it("maps frontend locale and slug to the expected api and frontend conventions", () => {
    expect(mapFrontendLocaleToPersonalityApiLocale("en")).toBe("en");
    expect(mapFrontendLocaleToPersonalityApiLocale("zh")).toBe("zh-CN");
    expect(normalizePersonalitySlug(" INTJ ")).toBe("intj");
    expect(buildDefaultPublicPersonalitySlug(" INTJ ")).toBe("intj-a");
    expect(buildPersonalityFrontendUrl("en", "INTJ")).toBe("/en/personality/intj");
    expect(buildPersonalityFrontendUrl("zh", "INTJ")).toBe("/zh/personality/intj");
  });

  it("treats an older API's exact Taiwan locale rejection as absence", async () => {
    const legacy = { ok: false, error_code: "INVALID_ARGUMENT", message: "validation.in" };
    const fetch = vi.fn(async () => jsonResponse(legacy, 422));
    vi.stubGlobal("fetch", fetch);

    await expect(listPersonalityProfiles({ locale: "zh-TW" })).resolves.toMatchObject({ items: [] });
    await expect(getPersonalityProfileBySlugOrType("intj", "zh-TW")).resolves.toBeNull();
    await expect(getPersonalitySeoBySlugOrType("intj", "zh-TW")).resolves.toBeNull();
    await expect(getPersonalityComparisonBySlug("intj-vs-intp", "zh-TW")).resolves.toBeNull();
    await expect(listPersonalityComparisons("zh-TW")).resolves.toMatchObject({ crossTypeComparisons: [] });
    await expect(getPersonalityProfileBySlugOrType("intj", "en")).rejects.toMatchObject({ status: 422 });

    fetch.mockImplementation(async () => jsonResponse({ ...legacy, message: "validation.integer" }, 422));
    await expect(getPersonalityProfileBySlugOrType("intj", "zh-TW")).rejects.toMatchObject({ status: 422 });
  });

  it("keeps Taiwan MBTI routes, locale headers and authoritative canonicals separate", async () => {
    const profilePath = "/zh-TW/personality/intj";
    const canonical = "https://fermatmind.com" + profilePath;
    const comparisonSlug = "intj-vs-intp";
    const comparisonCanonical = "https://fermatmind.com/zh-TW/personality/" + comparisonSlug;
    const comparison = {
      slug: comparisonSlug, comparison_type: "mbti_cross_type", public_route_type: "cross-type-comparison",
      left_type: "INTJ", right_type: "INTP", locale: "zh-TW", is_public: true,
      title: "INTJ 與 INTP", description: "比較兩種類型", canonical_url: comparisonCanonical,
    };
    const directory = {
      items: [{ slug: "intj", type_code: "INTJ", locale: "zh-TW", title: "INTJ 建築師" }],
      seo_meta: { canonical_url: "https://fermatmind.com/zh-TW/personality" },
    };
    const profile = {
      profile: directory.items[0],
      seo_meta: { canonical_url: canonical },
    };
    const fetch = vi.fn<typeof globalThis.fetch>()
      .mockImplementationOnce(async () => jsonResponse(directory))
      .mockImplementationOnce(async () => jsonResponse(profile))
      .mockImplementationOnce(async () => jsonResponse({ meta: { canonical } }))
      .mockImplementationOnce(async () => jsonResponse({
        comparison_public_projection_v1: { ...comparison, comparison_slug: comparisonSlug },
      }))
      .mockImplementationOnce(async () => jsonResponse({
        comparison_list_public_projection_v1: {
          locale: "zh-TW",
          groups: [{ key: "cross_type_comparisons", comparison_type: "mbti_cross_type", title: "類型比較", description: "比較兩種類型的偏好", items: [comparison] }],
        },
      }))
      .mockImplementationOnce(async () => jsonResponse({ ...profile, profile: { ...profile.profile, locale: "zh-CN" } }))
      .mockImplementationOnce(async () => jsonResponse({ meta: { canonical: canonical.replace("/zh-TW/", "/zh/") } }))
      .mockImplementationOnce(async () => jsonResponse({ ok: false }, 404));
    vi.stubGlobal("fetch", fetch);

    await expect(listPersonalityProfiles({ locale: "zh-TW" })).resolves.toMatchObject({ items: [{ locale: "zh-TW" }] });
    await expect(getPersonalityProfileBySlugOrType("intj", "zh-TW")).resolves.toMatchObject({ title: "INTJ 建築師" });
    await expect(getPersonalitySeoBySlugOrType("intj", "zh-TW")).resolves.toMatchObject({ meta: { canonical } });
    await expect(getPersonalityComparisonBySlug(comparisonSlug, "zh-TW")).resolves.toMatchObject({ canonicalUrl: comparisonCanonical });
    await expect(listPersonalityComparisons("zh-TW")).resolves.toMatchObject({
      crossTypeComparisons: [{ href: "/zh-TW/personality/" + comparisonSlug }],
    });
    await expect(getPersonalityProfileBySlugOrType("intj", "zh-TW")).rejects.toMatchObject({ kind: "contract" });
    await expect(getPersonalitySeoBySlugOrType("intj", "zh-TW")).rejects.toMatchObject({ kind: "contract" });
    await expect(getPersonalityComparisonBySlug(comparisonSlug, "zh-TW")).resolves.toBeNull();
    expect(fetch).toHaveBeenCalledTimes(8);
    for (const [input, options] of fetch.mock.calls) {
      expect(new URL(String(input)).searchParams.get("locale")).toBe("zh-TW");
      expect(new Headers(options?.headers).get("X-FAP-Locale")).toBe("zh-TW");
      expect(options?.cache).toBe("no-store");
      expect(options?.next).toBeUndefined();
    }
    expect(buildPersonalityFrontendUrl("zh-TW", "intj")).toBe(profilePath);
  });

  it("requests the list endpoint with the backend locale mapping", async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);

      expect(url).toContain("/api/v0.5/personality?");
      expect(url).toContain("locale=zh-CN");
      expect(url).toContain("org_id=0");
      expect(url).toContain("scale_code=MBTI");
      expect(url).not.toContain("include_variants");

      return jsonResponse({
        ok: true,
        items: [
          {
            id: 1,
            org_id: 0,
            scale_code: "MBTI",
            type_code: "INTJ",
            slug: "intj",
            locale: "zh-CN",
            title: "INTJ 人格画像",
            subtitle: "独立、战略、面向未来。",
            excerpt: "示例摘要",
            hero_image_url: "https://assets.fermatmind.com/static/personality/type-icons/intj.png",
            status: "published",
            is_public: true,
            is_indexable: true,
            published_at: "2026-03-08T10:00:00Z",
            updated_at: "2026-03-08T10:30:00Z",
            seo_meta: {
              seo_title: "INTJ 人格画像",
              seo_description: "示例 SEO 描述",
            },
          },
        ],
        pagination: {
          current_page: 1,
          per_page: 20,
          total: 1,
          last_page: 1,
        },
      });
    });

    vi.stubGlobal("fetch", fetchMock);

    const result = await listPersonalityProfiles({ locale: "zh" });

    expect(result.items).toHaveLength(1);
    expect(result.items[0]?.locale).toBe("zh-CN");
    expect(result.items[0]?.slug).toBe("intj");
    expect(result.items[0]?.typeCode).toBe("INTJ");
    expect(result.items[0]?.baseTypeCode).toBe("INTJ");
    expect(result.items[0]?.runtimeTypeCode).toBeNull();
    expect(result.items[0]?.heroImageUrl).toBe("https://assets.fermatmind.com/static/personality/type-icons/intj.png");
    expect(result.pagination.total).toBe(1);
  });

  it("requests and normalizes the backend-authored variant directory when explicitly requested", async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);

      expect(url).toContain("/api/v0.5/personality?");
      expect(url).toContain("locale=en");
      expect(url).toContain("include_variants=1");
      expect(url).toContain("per_page=100");

      return jsonResponse({
        ok: true,
        items: [
          {
            id: 101,
            variant_id: 101,
            profile_id: 1,
            org_id: 0,
            scale_code: "MBTI",
            type_code: "INTJ-A",
            base_type_code: "INTJ",
            runtime_type_code: "INTJ-A",
            variant_code: "A",
            display_type: "INTJ-A",
            slug: "intj-a",
            base_slug: "intj",
            public_route_slug: "intj-a",
            public_route_type: "32-type",
            locale: "en",
            title: "INTJ - Architect",
            subtitle: "Independent, strategic, and future-oriented.",
            excerpt: "INTJ-A summary",
            hero_image_url: "https://assets.fermatmind.com/static/personality/type-icons/intj.png",
            status: "published",
            is_public: true,
            is_indexable: true,
          },
        ],
        pagination: {
          current_page: 1,
          per_page: 100,
          total: 32,
          last_page: 1,
        },
      });
    });

    vi.stubGlobal("fetch", fetchMock);

    const result = await listPersonalityProfiles({ locale: "en", includeVariants: true, perPage: 100 });

    expect(result.items).toHaveLength(1);
    expect(result.items[0]?.typeCode).toBe("INTJ-A");
    expect(result.items[0]?.baseTypeCode).toBe("INTJ");
    expect(result.items[0]?.runtimeTypeCode).toBe("INTJ-A");
    expect(result.items[0]?.variantCode).toBe("A");
    expect(result.items[0]?.slug).toBe("intj-a");
    expect(result.items[0]?.publicRouteSlug).toBe("intj-a");
    expect(result.items[0]?.publicRouteType).toBe("32-type");
    expect(result.items[0]?.heroImageUrl).toBe("https://assets.fermatmind.com/static/personality/type-icons/intj.png");
    expect(result.pagination.total).toBe(32);
  });

  it("carries Current hub copy and SEO through the list contract", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => jsonResponse({
      ok: true,
      items: [{ type_code: "INTP-A", slug: "intp-a", locale: "en", title: "INTP-A Personality", nickname: "Logician" }],
      sections: [{ section_key: "sources_and_method", title: "Sources and method limits", render_variant: "rich_text", body_md: "Source-based copy", sort_order: 40, is_enabled: true }],
      seo_meta: { seo_title: "Current directory title", seo_description: "Current directory description", canonical_url: "https://fermatmind.com/en/personality" },
    })));
    const result = await listPersonalityProfiles({ locale: "en", includeVariants: true });
    expect(result.items[0]?.nickname).toBe("Logician");
    expect(result.sections?.[0]?.bodyMd).toBe("Source-based copy");
    expect(result.seoMeta?.seoTitle).toBe("Current directory title");
    expect(result.seoMeta?.canonicalUrl).toBe("https://fermatmind.com/en/personality");
  });

  it("drops non-managed personality list media URLs before hub consumption", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () =>
        jsonResponse({
          ok: true,
          items: [
            {
              id: 1,
              org_id: 0,
              scale_code: "MBTI",
              type_code: "INTJ",
              slug: "intj",
              locale: "en",
              title: "INTJ",
              subtitle: "Strategic.",
              excerpt: "Strategic.",
              hero_image_url: "https://static.lingcecdn.com/personality/v1/type/INTJ.png",
              status: "published",
              is_public: true,
              is_indexable: true,
            },
          ],
          pagination: {
            current_page: 1,
            per_page: 20,
            total: 1,
            last_page: 1,
          },
        })
      )
    );

    const result = await listPersonalityProfiles({ locale: "en" });

    expect(result.items[0]?.heroImageUrl).toBeNull();
  });

  it("normalizes detail payload and keeps only known sections", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () =>
        jsonResponse({
          ok: true,
          profile: {
            id: 1,
            org_id: 0,
            scale_code: "MBTI",
            type_code: "INTJ",
            slug: "intj",
            locale: "en",
            title: "INTJ - Architect",
            subtitle: "Independent, strategic, and future-oriented.",
            excerpt: "INTJs tend to value competence, systems, and long-range thinking.",
            hero_kicker: "The Strategist",
            hero_quote: "See the pattern. Build the system.",
            hero_image_url: null,
            status: "published",
            is_public: true,
            is_indexable: true,
            published_at: "2026-03-08T10:00:00Z",
            updated_at: "2026-03-08T10:30:00Z",
          },
          sections: [
            {
              section_key: "core_snapshot",
              title: "Core snapshot",
              render_variant: "rich_text",
              body_md: "Overview body",
              body_html: null,
              payload_json: null,
              sort_order: 10,
              is_enabled: true,
            },
            {
              section_key: "unknown_future_section",
              title: "Unknown",
              render_variant: "rich_text",
              body_md: "Should be ignored by the renderer layer",
              body_html: null,
              payload_json: null,
              sort_order: 20,
              is_enabled: true,
            },
          ],
          seo_meta: null,
        })
      )
    );

    const profile = await getPersonalityProfileBySlugOrType("INTJ", "en");

    expect(profile).not.toBeNull();
    expect(profile?.slug).toBe("intj");
    expect(profile?.typeCode).toBe("INTJ");
    expect(profile?.sections).toHaveLength(2);
    expect(getRenderablePersonalitySections(profile?.sections ?? [])).toHaveLength(1);
  });

  it("builds a projection-first detail view model while keeping wrapper compatibility fields", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () =>
        jsonResponse({
          ok: true,
          profile: {
            id: 1,
            org_id: 0,
            scale_code: "MBTI",
            type_code: "INTJ",
            slug: "intj",
            locale: "en",
            title: "Wrapper title should not drive the page",
            subtitle: "Wrapper subtitle",
            excerpt: "Wrapper excerpt should not drive the page",
            hero_kicker: "The strategist",
            hero_quote: "See the pattern. Build the system.",
            hero_image_url: "https://assets.fermatmind.com/static/personality/type-icons/intj.png",
            status: "published",
            is_public: true,
            is_indexable: true,
            published_at: "2026-03-08T10:00:00Z",
            updated_at: "2026-03-08T10:30:00Z",
          },
          sections: [
            {
              section_key: "faq",
              title: "FAQ",
              render_variant: "faq",
              body_md: "",
              body_html: null,
              payload_json: {
                items: [{ question: "What defines INTJ?", answer: "Pattern logic and long-range planning." }],
              },
              sort_order: 90,
              is_enabled: true,
            },
            {
              section_key: "quick_answer",
              title: null,
              render_variant: "rich_text",
              body_md: "INTJ-A meaning: promoted quick answer from the CMS revision.",
              body_html: null,
              payload_json: {
                body: "INTJ-A meaning: promoted quick answer from the CMS revision.",
                source: "mbti64_content_package_v2_1",
              },
              sort_order: 95,
              is_enabled: true,
            },
            {
              section_key: "meaning",
              title: "What does INTJ-A mean?",
              render_variant: "rich_text",
              body_md: "Promoted meaning section from the CMS revision.",
              body_html: null,
              payload_json: {
                body: "Promoted meaning section from the CMS revision.",
                source: "mbti64_content_package_v2_1",
              },
              sort_order: 96,
              is_enabled: true,
            },
            {
              section_key: "related_content",
              title: "Related content",
              render_variant: "links",
              body_md: "",
              body_html: null,
              payload_json: {
                items: [{ title: "ENTJ", slug: "entj", summary: "Compare neighboring strategy styles." }],
              },
              sort_order: 100,
              is_enabled: true,
            },
          ],
          seo_meta: {
            seo_title: "INTJ Personality Type",
            seo_description: "Projection-backed seo description.",
          },
          landing_surface_v1: {
            landing_contract_version: "landing.surface.v1",
            landing_scope: "public_indexable_detail",
            entry_surface: "personality_detail",
            entry_type: "personality_profile",
            cta_bundle: [
              { key: "start_test", label: "Start test", href: "/en/tests/mbti-personality-test-16-personality-types" },
            ],
          },
          answer_surface_v1: {
            answer_contract_version: "answer.surface.v1",
            answer_scope: "public_indexable_detail",
            surface_type: "personality_public_detail",
            summary_blocks: [
              {
                key: "hero_summary",
                title: "Quick summary",
                body: "Answer contract summary.",
              },
            ],
            faq_blocks: [
              {
                key: "faq_0",
                question: "What defines INTJ?",
                answer: "Pattern logic and long-range planning.",
              },
            ],
            compare_blocks: [
              {
                key: "EI",
                title: "Energy",
                body: "Leans inward before acting.",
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
          mbti_public_projection_v1: {
            runtime_type_code: null,
            canonical_type_code: "INTJ",
            display_type: "INTJ",
            variant_code: null,
            profile: {
              type_name: "Architect",
              nickname: "Systems builder",
              rarity: "About 2%",
              keywords: ["strategy", "independence"],
              hero_summary: "Projection hero summary.",
            },
            summary_card: {
              title: "INTJ - Architect",
              subtitle: "Independent, strategic, and future-oriented.",
              summary: "Projection summary card body.",
            },
            dimensions: [
              {
                id: "EI",
                name: "Energy",
                axis_left: "Extraversion",
                axis_right: "Introversion",
                summary: "Leans inward before acting.",
                description: "Prefers solitary synthesis before social output.",
              },
            ],
            sections: [
              {
                key: "overview",
                title: "Overview",
                render: "rich_text",
                body_md: "Projection overview body",
                payload: null,
                is_enabled: true,
                source: "base",
              },
              {
                key: "career.summary",
                title: "Career summary",
                render: "rich_text",
                body_md: "Projection career summary",
                payload: null,
                is_enabled: true,
                source: "base",
              },
            ],
            seo: {
              title: "INTJ Personality Type",
              description: "Projection-backed seo description.",
            },
            offer_set: [],
            _meta: {
              authority_source: "personality_cms_v2",
              route_mode: "base",
              public_route_type: "16-type",
              schema_version: "v2",
            },
          },
        })
      )
    );

    const detail = await getPersonalityProjectionDetailBySlugOrType("INTJ", "en");

    expect(detail).not.toBeNull();
    expect(detail?.canonicalTypeCode).toBe("INTJ");
    expect(detail?.displayType).toBe("INTJ");
    expect(detail?.title).toBe("INTJ - Architect");
    expect(detail?.subtitle).toBe("Independent, strategic, and future-oriented.");
    expect(detail?.summary).toBe("Projection summary card body.");
    expect(detail?.typeName).toBe("Architect");
    expect(detail?.nickname).toBe("Systems builder");
    expect(detail?.rarity).toBe("About 2%");
    expect(detail?.keywords).toEqual(["strategy", "independence"]);
    expect(detail?.heroSummary).toBe("Projection hero summary.");
    expect(detail?.projection.sections).toHaveLength(2);
    expect(detail?.projection.sections[0]?.key).toBe("overview");
    expect(detail?.projection.meta.publicRouteType).toBe("16-type");
    expect(detail?.slug).toBe("intj");
    expect(detail?.routeSlug).toBe("intj");
    expect(detail?.locale).toBe("en");
    expect(detail?.heroKicker).toBe("The strategist");
    expect(detail?.heroQuote).toBe("See the pattern. Build the system.");
    expect(detail?.heroImageUrl).toBe("https://assets.fermatmind.com/static/personality/type-icons/intj.png");
    expect(detail?.faqSections).toHaveLength(1);
    expect(detail?.supplementalSections.map((section) => section.sectionKey)).toEqual([
      "quick_answer",
      "meaning",
      "related_content",
    ]);
    expect(detail?.seoMeta?.seoTitle).toBe("INTJ Personality Type");
    expect(detail?.landingSurface?.entrySurface).toBe("personality_detail");
    expect(detail?.landingSurface?.ctaBundle[0]?.href).toBe("/en/tests/mbti-personality-test-16-personality-types");
    expect(detail?.answerSurface?.surfaceType).toBe("personality_public_detail");
    expect(detail?.answerSurface?.summaryBlocks[0]?.body).toBe("Answer contract summary.");
    expect(detail?.answerSurface?.faqBlocks[0]?.question).toBe("What defines INTJ?");

    const normalizedBaseSeo = normalizePersonalitySeoPayload(null, detail!, "en");
    expect(normalizedBaseSeo.meta.canonical).toBe("http://localhost:3000/en/personality/intj");
    expect(normalizedBaseSeo.meta.alternates.en).toBe("http://localhost:3000/en/personality/intj");
    expect(normalizedBaseSeo.meta.alternates["zh-CN"]).toBe("http://localhost:3000/zh/personality/intj");
    expect(
      (normalizedBaseSeo.jsonld as Record<string, unknown>).mainEntityOfPage
    ).toBe("http://localhost:3000/en/personality/intj");

    const normalizedBaseSeoWithStaleWrapperJsonLdFallback =
      normalizePersonalitySeoPayload(
        null,
        {
          ...detail!,
          seoMeta: {
            ...detail!.seoMeta!,
            seoTitle: "INTJ-A stale wrapper title",
            seoDescription: "INTJ-A stale wrapper description.",
          },
        },
        "en"
      );
    expect(normalizedBaseSeoWithStaleWrapperJsonLdFallback.jsonld).toMatchObject({
      name: "INTJ Personality Type",
      description: "Projection-backed seo description.",
      mainEntityOfPage: "http://localhost:3000/en/personality/intj",
    });
    expect(
      JSON.stringify(normalizedBaseSeoWithStaleWrapperJsonLdFallback.jsonld)
    ).not.toContain("stale wrapper");

    const normalizedVariantSeoWithoutSeoEndpoint = normalizePersonalitySeoPayload(
      null,
      {
        ...detail!,
        slug: "intj-a",
        routeSlug: "intj-a",
        displayType: "INTJ-A",
        title: "INTJ-A - Architect",
        summary: "Promoted variant summary.",
        seoMeta: {
          seoTitle: "Promoted INTJ-A detail title",
          seoDescription: "Promoted INTJ-A detail description.",
          canonicalUrl: "https://fermatmind.com/en/personality/intj-a",
          ogTitle: "Promoted INTJ-A OG title",
          ogDescription: "Promoted INTJ-A OG description.",
          ogImageUrl: "https://assets.fermatmind.com/promoted-intj-a-og.png",
          twitterTitle: "Promoted INTJ-A Twitter title",
          twitterDescription: "Promoted INTJ-A Twitter description.",
          twitterImageUrl: "https://assets.fermatmind.com/promoted-intj-a-twitter.png",
          robots: "index,follow",
          jsonldOverrides: null,
        },
        projection: {
          ...detail!.projection,
          runtimeTypeCode: "INTJ-A",
          variantCode: "A",
          seo: {
            ...detail!.projection.seo,
            title: "Stale projection INTJ-A title",
            description: "Stale projection INTJ-A description.",
            ogTitle: "Stale projection INTJ-A OG title",
            ogDescription: "Stale projection INTJ-A OG description.",
            ogImageUrl: "https://assets.fermatmind.com/stale-intj-a-og.png",
            twitterTitle: "Stale projection INTJ-A Twitter title",
            twitterDescription: "Stale projection INTJ-A Twitter description.",
            twitterImageUrl: "https://assets.fermatmind.com/stale-intj-a-twitter.png",
          },
          meta: {
            ...detail!.projection.meta,
            routeMode: "variant",
            publicRouteType: "32-type",
          },
        },
      },
      "en"
    );
    expect(normalizedVariantSeoWithoutSeoEndpoint.meta).toMatchObject({
      title: "Promoted INTJ-A detail title",
      description: "Promoted INTJ-A detail description.",
      canonical: "http://localhost:3000/en/personality/intj-a",
      og: {
        title: "Promoted INTJ-A OG title",
        description: "Promoted INTJ-A OG description.",
        image: "https://assets.fermatmind.com/promoted-intj-a-og.png",
      },
      twitter: {
        title: "Promoted INTJ-A Twitter title",
        description: "Promoted INTJ-A Twitter description.",
        image: "https://assets.fermatmind.com/promoted-intj-a-twitter.png",
      },
      robots: "index,follow",
    });

    const normalizedVariantSeoWithDetailOgOnly = normalizePersonalitySeoPayload(
      null,
      {
        ...detail!,
        slug: "intj-a",
        routeSlug: "intj-a",
        displayType: "INTJ-A",
        seoMeta: {
          ...detail!.seoMeta!,
          ogImageUrl: "https://assets.fermatmind.com/promoted-intj-a-og.png",
          twitterImageUrl: null,
        },
        projection: {
          ...detail!.projection,
          runtimeTypeCode: "INTJ-A",
          variantCode: "A",
          seo: {
            ...detail!.projection.seo,
            twitterImageUrl: "https://assets.fermatmind.com/stale-intj-a-twitter.png",
          },
          meta: {
            ...detail!.projection.meta,
            routeMode: "variant",
            publicRouteType: "32-type",
          },
        },
      },
      "en"
    );
    expect(normalizedVariantSeoWithDetailOgOnly.meta.twitter.image).toBe(
      "https://assets.fermatmind.com/promoted-intj-a-og.png"
    );

    const staleVariantSeoPayload = {
      ...normalizedBaseSeo,
      surface: {
        title: "INTJ-A stale variant surface",
        description: "Stale variant surface description.",
        robotsPolicy: "noindex,follow",
        canonicalUrl: "https://fermatmind.com/en/personality/intj-a",
        canonicalPath: "/en/personality/intj-a",
        alternates: {
          en: "https://fermatmind.com/en/personality/intj-a",
          "zh-CN": "https://fermatmind.com/zh/personality/intj-a",
        },
        og: {
          title: "INTJ-A stale variant surface OG title",
          description: "Stale variant surface OG description.",
          image: "https://assets.fermatmind.com/stale-intj-a-surface-og.png",
          type: "article",
          url: "https://fermatmind.com/en/personality/intj-a",
        },
        twitter: {
          card: "summary_large_image",
          title: "INTJ-A stale variant surface Twitter title",
          description: "Stale variant surface Twitter description.",
          image: "https://assets.fermatmind.com/stale-intj-a-surface-twitter.png",
        },
      } as unknown as NonNullable<typeof normalizedBaseSeo.surface>,
      meta: {
        ...normalizedBaseSeo.meta,
        title: "INTJ-A stale variant title",
        description: "Stale variant description.",
        robots: "noindex,follow",
        canonical: "https://fermatmind.com/en/personality/intj-a",
        alternates: {
          en: "https://fermatmind.com/en/personality/intj-a",
          "zh-CN": "https://fermatmind.com/zh/personality/intj-a",
        },
        og: {
          ...normalizedBaseSeo.meta.og,
          title: "INTJ-A stale variant OG title",
          description: "Stale variant OG description.",
        },
        twitter: {
          ...normalizedBaseSeo.meta.twitter,
          title: "INTJ-A stale variant Twitter title",
          description: "Stale variant Twitter description.",
        },
      },
      jsonld: {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        mainEntityOfPage: "https://fermatmind.com/en/personality/intj-a",
      },
    };
    const normalizedStaleVariantSeo = normalizePersonalitySeoPayload(
      staleVariantSeoPayload,
      detail!,
      "en"
    );
    expect(normalizedStaleVariantSeo.meta.title).toBe("INTJ Personality Type");
    expect(normalizedStaleVariantSeo.meta.description).toBe("Projection-backed seo description.");
    expect(normalizedStaleVariantSeo.meta.robots).toBe("noindex,follow");
    expect(normalizedStaleVariantSeo.meta.canonical).toBe("http://localhost:3000/en/personality/intj");
    expect(normalizedStaleVariantSeo.meta.alternates.en).toBe("http://localhost:3000/en/personality/intj");
    expect(normalizedStaleVariantSeo.meta.alternates["zh-CN"]).toBe("http://localhost:3000/zh/personality/intj");
    expect(normalizedStaleVariantSeo.meta.og.title).toBe("INTJ Personality Type");
    expect(normalizedStaleVariantSeo.meta.twitter.title).toBe("INTJ Personality Type");
    expect(normalizedStaleVariantSeo.surface).toBeNull();
    expect(JSON.stringify(normalizedStaleVariantSeo)).not.toContain("INTJ-A stale variant");
    expect(
      (normalizedStaleVariantSeo.jsonld as Record<string, unknown>).mainEntityOfPage
    ).toBe("http://localhost:3000/en/personality/intj");

    const normalizedWithRouteValidSeoAndStaleJsonLd = normalizePersonalitySeoPayload(
      {
        ...normalizedBaseSeo,
        jsonld: {
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "@id": "https://fermatmind.com/en/personality/intj-a#profile",
          url: "https://fermatmind.com/en/personality/intj-a",
          mainEntityOfPage: {
            "@id": "https://fermatmind.com/en/personality/intj-a",
          },
          name: "INTJ-A stale structured data",
        },
      },
      detail!,
      "en"
    );
    expect(normalizedWithRouteValidSeoAndStaleJsonLd.meta.canonical).toBe(
      "http://localhost:3000/en/personality/intj"
    );
    expect(
      (normalizedWithRouteValidSeoAndStaleJsonLd.jsonld as Record<string, unknown>).mainEntityOfPage
    ).toBe("http://localhost:3000/en/personality/intj");
    expect(JSON.stringify(normalizedWithRouteValidSeoAndStaleJsonLd.jsonld)).not.toContain(
      "/personality/intj-a"
    );
    expect(JSON.stringify(normalizedWithRouteValidSeoAndStaleJsonLd.jsonld)).not.toContain(
      "INTJ-A stale structured data"
    );

    const projectionJsonLdCanonical =
      "https://projection-authority.example/en/personality/intj";
    const normalizedWithProjectionJsonLdCanonical =
      normalizePersonalitySeoPayload(
        {
          ...normalizedBaseSeo,
          jsonld: {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            "@id": "https://fermatmind.com/en/personality/intj-a#profile",
            url: "https://fermatmind.com/en/personality/intj-a",
            mainEntityOfPage: "https://fermatmind.com/en/personality/intj-a",
          },
        },
        {
          ...detail!,
          projection: {
            ...detail!.projection,
            seo: {
              ...detail!.projection.seo,
              canonicalUrl: projectionJsonLdCanonical,
              jsonld: {
                "@context": "https://schema.org",
                "@type": "AboutPage",
                "@id": `${projectionJsonLdCanonical}#profile`,
                url: projectionJsonLdCanonical,
                mainEntityOfPage: projectionJsonLdCanonical,
                name: "INTJ projection structured data",
              },
            },
          },
        },
        "en"
      );
    expect(normalizedWithProjectionJsonLdCanonical.jsonld).toMatchObject({
      "@id": "http://localhost:3000/en/personality/intj#profile",
      url: "http://localhost:3000/en/personality/intj",
      mainEntityOfPage: "http://localhost:3000/en/personality/intj",
      name: "INTJ projection structured data",
    });
    expect(
      JSON.stringify(normalizedWithProjectionJsonLdCanonical.jsonld)
    ).not.toContain(projectionJsonLdCanonical);

    const normalizedCrossLocaleProjectionJsonLdWithoutCanonical =
      normalizePersonalitySeoPayload(
        normalizedBaseSeo,
        {
          ...detail!,
          projection: {
            ...detail!.projection,
            seo: {
              ...detail!.projection.seo,
              canonicalUrl: null,
              jsonld: {
                "@context": "https://schema.org",
                "@type": "AboutPage",
                "@id": "https://fermatmind.com/en/personality/intj#profile",
                url: "https://fermatmind.com/en/personality/intj",
                mainEntityOfPage: {
                  "@id": "https://fermatmind.com/en/personality/intj",
                },
                name: "INTJ projection structured data",
              },
            },
          },
        },
        "zh"
      );
    expect(normalizedCrossLocaleProjectionJsonLdWithoutCanonical.jsonld).toMatchObject({
      "@id": "http://localhost:3000/zh/personality/intj#profile",
      url: "http://localhost:3000/zh/personality/intj",
      mainEntityOfPage: "http://localhost:3000/zh/personality/intj",
      name: "INTJ projection structured data",
    });
    expect(
      JSON.stringify(normalizedCrossLocaleProjectionJsonLdWithoutCanonical.jsonld)
    ).not.toContain("/en/personality/intj");

    const normalizedWithRouteValidLegacyJsonLd = normalizePersonalitySeoPayload(
      {
        ...normalizedBaseSeo,
        jsonld: {
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "@id": "https://fermatmind.com/en/personality/intj#profile",
          url: "https://fermatmind.com/en/personality/intj",
          mainEntityOfPage: "https://fermatmind.com/en/personality/intj",
          name: "INTJ-A stale route-valid structured data",
        },
      },
      {
        ...detail!,
        projection: {
          ...detail!.projection,
          seo: {
            ...detail!.projection.seo,
            jsonld: {
              "@context": "https://schema.org",
              "@type": "AboutPage",
              "@id": "https://fermatmind.com/en/personality/intj#profile",
              url: "https://fermatmind.com/en/personality/intj",
              mainEntityOfPage: "https://fermatmind.com/en/personality/intj",
              name: "INTJ projection structured data",
            },
          },
        },
      },
      "en"
    );
    expect(normalizedWithRouteValidLegacyJsonLd.jsonld).toMatchObject({
      name: "INTJ projection structured data",
    });
    expect(
      JSON.stringify(normalizedWithRouteValidLegacyJsonLd.jsonld)
    ).not.toContain("INTJ-A stale route-valid structured data");

    const routeValidIndexableDetailSurface = {
      ...staleVariantSeoPayload.surface,
      robotsPolicy: "index,follow",
      robotsPolicyExplicit: true,
      indexabilityState: "indexable",
      indexEligible: true,
      indexState: "indexable",
      canonicalUrl: "https://fermatmind.com/en/personality/intj",
      canonicalPath: "/en/personality/intj",
      alternates: {
        en: "https://fermatmind.com/en/personality/intj",
        "zh-CN": "https://fermatmind.com/zh/personality/intj",
      },
      og: {
        ...staleVariantSeoPayload.surface.og,
        url: "https://fermatmind.com/en/personality/intj",
      },
    } as NonNullable<typeof normalizedBaseSeo.surface>;
    const normalizedWithIndexableDetailSurface = normalizePersonalitySeoPayload(
      staleVariantSeoPayload,
      {
        ...detail!,
        seoSurface: routeValidIndexableDetailSurface,
      },
      "en"
    );
    expect(normalizedWithIndexableDetailSurface.surface?.robotsPolicy).toBe("noindex,follow");
    expect(normalizedWithIndexableDetailSurface.surface?.robotsPolicyExplicit).toBe(true);
    expect(normalizedWithIndexableDetailSurface.surface?.indexabilityState).toBe("noindex");
    expect(normalizedWithIndexableDetailSurface.surface?.indexEligible).toBe(false);
    expect(normalizedWithIndexableDetailSurface.surface?.indexState).toBe("noindex");
    expect(normalizedWithIndexableDetailSurface.surface).toMatchObject({
      title: "INTJ Personality Type",
      description: "Projection-backed seo description.",
      og: {
        title: "INTJ Personality Type",
        description: "Projection-backed seo description.",
      },
      twitter: {
        title: "INTJ Personality Type",
        description: "Projection-backed seo description.",
      },
    });
    expect(JSON.stringify(normalizedWithIndexableDetailSurface.surface)).not.toContain(
      "INTJ-A stale variant surface"
    );

    const normalizedWithNonIndexableProfile = normalizePersonalitySeoPayload(
      normalizedBaseSeo,
      {
        ...detail!,
        isIndexable: false,
        seoSurface: routeValidIndexableDetailSurface,
      },
      "en"
    );
    expect(normalizedWithNonIndexableProfile.meta.robots).toBe("noindex,follow");
    expect(normalizedWithNonIndexableProfile.surface).toMatchObject({
      robotsPolicy: "noindex,follow",
      robotsPolicyExplicit: true,
      indexabilityState: "noindex",
      indexEligible: false,
      indexState: "noindex",
    });

    const normalizedWithConflictingDetailNoindex = normalizePersonalitySeoPayload(
      {
        ...normalizedBaseSeo,
        meta: {
          ...normalizedBaseSeo.meta,
          robots: "index,follow",
        },
        surface: routeValidIndexableDetailSurface,
      },
      {
        ...detail!,
        seoSurface: {
          ...routeValidIndexableDetailSurface,
          robotsPolicy: "noindex,follow",
          indexabilityState: "noindex",
          indexEligible: false,
          indexState: "noindex",
        },
      },
      "en"
    );
    expect(normalizedWithConflictingDetailNoindex.meta.robots).toBe("noindex,follow");
    expect(normalizedWithConflictingDetailNoindex.surface).toMatchObject({
      robotsPolicy: "noindex,follow",
      robotsPolicyExplicit: true,
      indexabilityState: "noindex",
      indexEligible: false,
      indexState: "noindex",
    });

    const normalizedWithMismatchedDetailNoindex = normalizePersonalitySeoPayload(
      null,
      {
        ...detail!,
        seoSurface: staleVariantSeoPayload.surface,
      },
      "en"
    );
    expect(normalizedWithMismatchedDetailNoindex.meta.robots).toBe("noindex,follow");
    expect(normalizedWithMismatchedDetailNoindex.surface).toBeNull();
  });

  it("personality routes consume landing surface instead of inventing local CTA truth", () => {
    const indexSource = read("app/(localized)/[locale]/personality/page.tsx");
    const detailSource = read("app/(localized)/[locale]/personality/[type]/page.tsx");

    expect(indexSource).toContain("TypeGroupBrowse");
    expect(indexSource).toContain("personality-type-group-browse");
    expect(indexSource).toContain("<MbtiHubTypeGuide");
    expect(read("components/personality/MbtiHubTypeGuide.tsx")).toContain("personality-type-directory");
    expect(indexSource).not.toContain("PersonalityHeroExecutiveSummary");
    expect(indexSource).not.toContain("ScenarioIntelligenceMatrix");
    expect(detailSource).not.toContain("personality-detail-landing-summary");
    expect(detailSource).toContain("personality-detail-scene-entry");
    expect(detailSource).toContain("const shouldRenderSceneEntry =");
    expect(detailSource).toContain(
      "const baseSceneEntryBlocks = isBaseTypeProjection"
    );
    expect(detailSource).toContain(
      "answerSurface?.sceneSummaryBlocks.filter(hasCompletePersonalitySceneAuthority)"
    );
    expect(detailSource).toContain(
      "!isBaseTypeProjection || Boolean(baseSceneEntryBlocks?.length)"
    );
    expect(detailSource).toContain("const hasAnswerSurfaceContent = Boolean(");
    expect(detailSource).toContain("hasRenderableContent =");
    expect(detailSource).toContain("hasAnswerSurfaceContent;");
    expect(detailSource).toContain("blocks={baseSceneEntryBlocks}");
    expect(detailSource).toContain("{shouldRenderSceneEntry ? (");
    expect(detailSource).toContain(
      "const { detail: loadedDetail, seo } = await loadPersonalityPublicDetail("
    );
    expect(detailSource).toContain(
      "jsonld: normalizedSeo.jsonld,"
    );
    expect(detailSource).toContain(
      "const promotedName = publicNameFromJsonLd(detail.projection.seo.jsonld);"
    );
    expect(detailSource).toContain(
      "formatPersonalityDetailHeading(detail, locale)"
    );
    expect(detailSource).toContain(
      "formatPersonalityDetailImageAlt(detail, locale)"
    );
    expect(detailSource).toContain("{!isBaseTypeProjection ? (");
    expect(detailSource).toContain("detail.answerSurface");
    expect(detailSource).toContain("personality-detail-answer-surface");
  });

  it("normalizes canonical and jsonld urls to locale-aware frontend personality urls", () => {
    const normalized = normalizePersonalitySeoPayload(
      {
        surface: null,
        meta: {
          title: "INTJ Personality Type",
          description: "Explore INTJ traits.",
          canonical: "https://staging.fermatmind.com/en/personality/intj-a",
          alternates: {
            en: "https://staging.fermatmind.com/en/personality/intj-a",
            "zh-CN": "https://staging.fermatmind.com/zh/personality/intj-a",
          },
          og: {
            title: "INTJ Personality Type",
            description: "Explore INTJ traits.",
            image: null,
            type: "article",
          },
          twitter: {
            card: "summary_large_image",
            title: "INTJ Personality Type",
            description: "Explore INTJ traits.",
            image: null,
          },
          robots: "index,follow",
        },
        jsonld: {
          "@context": "https://schema.org",
          "@type": "AboutPage",
          mainEntityOfPage: "https://staging.fermatmind.com/en/personality/intj-a",
        },
      },
      BASE_PROFILE,
      "en"
    );

    expect(normalized.meta.canonical).toBe("http://localhost:3000/en/personality/intj-a");
    expect(normalized.meta.alternates.en).toBe("http://localhost:3000/en/personality/intj-a");
    expect(normalized.meta.alternates["zh-CN"]).toBe("http://localhost:3000/zh/personality/intj-a");
    expect(normalized.surface).toBeNull();
    expect(
      (normalized.jsonld as Record<string, unknown>).mainEntityOfPage
    ).toBe("http://localhost:3000/en/personality/intj-a");
    expect((normalized.jsonld as Record<string, unknown>)["@type"]).toBe("AboutPage");
  });

  it("preserves backend-authored search-intent personality metadata over local profile fallback", () => {
    const normalized = normalizePersonalitySeoPayload(
      {
        surface: null,
        meta: {
          title: "INTJ-A Architect Personality: Traits, Careers, Love & Rarity",
          description:
            "Explore INTJ-A Architect traits, A/T differences, strengths, blind spots, relationships, career fit, rarity, and how to confirm your type with an MBTI test.",
          canonical: "https://api.fermatmind.com/en/personality/intj-a",
          alternates: {
            en: "https://api.fermatmind.com/en/personality/intj-a",
            "zh-CN": "https://api.fermatmind.com/zh/personality/intj-a",
          },
          og: {
            title: "INTJ-A Architect Personality: Traits, Careers, Love & Rarity",
            description:
              "Explore INTJ-A Architect traits, A/T differences, strengths, blind spots, relationships, career fit, rarity, and how to confirm your type with an MBTI test.",
            image: null,
            type: "article",
          },
          twitter: {
            card: "summary_large_image",
            title: "INTJ-A Architect Personality: Traits, Careers, Love & Rarity",
            description:
              "Explore INTJ-A Architect traits, A/T differences, strengths, blind spots, relationships, career fit, rarity, and how to confirm your type with an MBTI test.",
            image: null,
          },
          robots: "index,follow",
        },
        jsonld: null,
      },
      {
        ...BASE_PROFILE,
        title: "INTJ - Architect",
        subtitle: "Independent strategist.",
        excerpt: "Local fallback excerpt that should not replace backend SEO metadata.",
        seoMeta: {
          ...BASE_PROFILE.seoMeta!,
          seoTitle: "Local INTJ fallback title",
          seoDescription: "Local fallback description.",
        },
      },
      "en"
    );

    expect(normalized.meta.title).toBe("INTJ-A Architect Personality: Traits, Careers, Love & Rarity");
    expect(normalized.meta.description).toContain("A/T differences");
    expect(normalized.meta.description).toContain("career fit");
    expect(normalized.meta.description).toContain("rarity");
    expect(normalized.meta.description).toContain("MBTI test");
    expect(normalized.meta.og.title).toBe(normalized.meta.title);
    expect(normalized.meta.twitter.title).toBe(normalized.meta.title);
    expect(normalized.meta.title).not.toBe("INTJ - Architect");
    expect(normalized.meta.description).not.toBe("Local fallback description.");
  });

  it("keeps personality detail metadata generation backed by the backend seo endpoint", () => {
    const source = read("app/(localized)/[locale]/personality/[type]/page.tsx");

    expect(source).toContain("getPersonalitySeoBySlugOrType(type, locale)");
    expect(source).toContain("normalizePersonalitySeoPayload(seo, detail, locale)");
    expect(source).toContain("const effectiveMetadataTitle = normalizedSeo.surface?.title || normalizedSeo.meta.title");
    expect(source).toContain("title: effectiveMetadataTitle");
    expect(source).toContain("description: normalizedSeo.surface?.description || normalizedSeo.meta.description");
    expect(source).toContain("applyPersonalityMetadataTitleTemplateGuard");
    expect(source).not.toContain("Personality Type: Traits, Careers, and Growth");
    expect(source).not.toContain("人格类型：特质、职业与成长");
  });

  it("prevents localized title template duplication when backend personality metadata already includes the brand", async () => {
    const { applyPersonalityMetadataTitleTemplateGuard } = await import(
      "@/lib/personality/metadataTitleTemplateGuard"
    );

    const branded = applyPersonalityMetadataTitleTemplateGuard(
      {
        title: "INTJ-A Meaning | FermatMind",
        description: "Backend description.",
        robots: { index: true, follow: true },
      },
      "INTJ-A Meaning | FermatMind"
    );
    const unbranded = applyPersonalityMetadataTitleTemplateGuard(
      {
        title: "INTJ-A Meaning",
        description: "Backend description.",
        robots: { index: true, follow: true },
      },
      "INTJ-A Meaning"
    );

    expect(branded.title).toEqual({ absolute: "INTJ-A Meaning | FermatMind" });
    expect(branded.description).toBe("Backend description.");
    expect(branded.robots).toMatchObject({ index: true, follow: true });
    expect(unbranded.title).toBe("INTJ-A Meaning");
  });

  it("falls back to cms profile fields without reviving local personality content", () => {
    const normalized = normalizePersonalitySeoPayload(
      null,
      {
        ...BASE_PROFILE,
        locale: "zh-CN",
        title: "INTJ 建筑师",
        subtitle: "独立、战略、面向未来。",
        excerpt: "INTJ 倾向于重视系统、能力和长期规划。",
      },
      "zh"
    );

    expect(normalized.meta.title).toBe("INTJ 建筑师");
    expect(normalized.meta.description).toBe("INTJ 倾向于重视系统、能力和长期规划。");
    expect(normalized.meta.canonical).toBe("http://localhost:3000/zh/personality/intj-a");
    expect(normalized.meta.alternates.en).toBe("http://localhost:3000/en/personality/intj-a");
    expect(normalized.meta.alternates["zh-CN"]).toBe("http://localhost:3000/zh/personality/intj-a");
    expect(normalized.surface).toBeNull();
    expect(
      (normalized.jsonld as Record<string, unknown>).mainEntityOfPage
    ).toBe("http://localhost:3000/zh/personality/intj-a");
    expect((normalized.jsonld as Record<string, unknown>)["@type"]).toBe("AboutPage");
  });

  it("converts stale person-shaped jsonld into an about page with locale-aware mainEntityOfPage", () => {
    const normalized = normalizePersonalitySeoPayload(
      {
        surface: null,
        meta: {
          title: "INTJ Personality Guide",
          description: "Discover INTJ traits.",
          canonical: "https://staging.fermatmind.com/en/personality/intj-a",
          alternates: {
            en: "https://staging.fermatmind.com/en/personality/intj-a",
            "zh-CN": "https://staging.fermatmind.com/zh/personality/intj-a",
          },
          og: {
            title: "INTJ Personality Guide",
            description: "Discover INTJ traits.",
            image: null,
            type: "article",
          },
          twitter: {
            card: "summary_large_image",
            title: "INTJ Personality Guide",
            description: "Discover INTJ traits.",
            image: null,
          },
          robots: "index,follow",
        },
        jsonld: {
          "@context": "https://schema.org",
          "@type": "Person",
          "@id": "https://staging.fermatmind.com/en/personality/intj-a#person",
          url: "https://staging.fermatmind.com/en/personality/intj-a",
          mainEntityOfPage: "https://staging.fermatmind.com/en/personality/intj-a",
        },
      },
      BASE_PROFILE,
      "en"
    );

    expect((normalized.jsonld as Record<string, unknown>)["@type"]).toBe("AboutPage");
    expect(
      (normalized.jsonld as Record<string, unknown>).mainEntityOfPage
    ).toBe("http://localhost:3000/en/personality/intj-a");
  });

  it("extracts FAQ items from cms faq sections for FAQ schema parity", () => {
    const items = extractPersonalityFaqItems([
      {
        sectionKey: "faq",
        title: "FAQ",
        renderVariant: "faq",
        bodyMd: "",
        bodyHtml: "",
        payloadJson: {
          items: [
            {
              question: "What does INTJ optimize for?",
              answer: "Long-range clarity, leverage, and structured execution.",
            },
          ],
        },
        sortOrder: 10,
        isEnabled: true,
      },
    ]);

    expect(items).toEqual([
      {
        question: "What does INTJ optimize for?",
        answer: "Long-range clarity, leverage, and structured execution.",
      },
    ]);
  });

  it("keeps future promoted comparison sections from the backend comparison response", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () =>
        jsonResponse({
          ok: true,
          comparison_public_projection_v1: {
            comparison_contract_version: "mbti.at_comparison.v1",
            comparison_slug: "intj-a-vs-intj-t",
            base_type_code: "INTJ",
            scale_code: "MBTI",
            locale: "en",
            public_route_type: "at-comparison",
            title: "INTJ-A vs INTJ-T",
            description: "Compare confidence and stress response.",
            canonical_url: "/en/personality/intj-a-vs-intj-t",
            variants: {
              a: {
                base_type_code: "INTJ",
                runtime_type_code: "INTJ-A",
                variant_code: "A",
                public_route_slug: "intj-a",
                display_type: "INTJ-A",
                summary_card: { summary: "Assertive INTJ summary." },
              },
              t: {
                base_type_code: "INTJ",
                runtime_type_code: "INTJ-T",
                variant_code: "T",
                public_route_slug: "intj-t",
                display_type: "INTJ-T",
                summary_card: { summary: "Turbulent INTJ summary." },
              },
            },
            comparison_blocks: [],
          },
          sections: [
            {
              section_key: "mbti64_comparison_a_vs_t",
              title: "INTJ-A vs INTJ-T",
              render_variant: "rich_text",
              body_md: "Promoted quick answer.",
              payload_json: {
                content: {
                  side_by_side_summary: {
                    h2: "INTJ-A vs INTJ-T at a glance",
                    rows: [
                      {
                        dimension: "Decision confidence",
                        a_variant: "Acts once the strategy is good enough.",
                        t_variant: "Reviews assumptions before acting.",
                      },
                    ],
                  },
                },
                faq: [
                  {
                    question: "Is INTJ-A better than INTJ-T?",
                    answer: "No. They are different operating styles.",
                  },
                ],
              },
              sort_order: 920,
              is_enabled: true,
            },
          ],
          answer_surface_v1: {
            version: "answer.surface.v1",
            answer_contract_version: "answer.surface.v1",
            answer_scope: "public_indexable_detail",
            surface_type: "personality_comparison_public_detail",
            summary_blocks: [
              {
                key: "comparison_summary",
                title: "INTJ-A vs INTJ-T: Key Differences",
                body: "INTJ-A and INTJ-T share the Architect core; the main difference is confidence and pressure response.",
                kind: "answer_first",
              },
            ],
            faq_blocks: [],
            compare_blocks: [],
          },
          seo_meta: {
            seo_title: "INTJ-A vs INTJ-T",
            seo_description: "Compare confidence and stress response.",
            robots: "index,follow",
          },
        })
      )
    );

    const comparison = await getPersonalityComparisonBySlug("intj-a-vs-intj-t", "en");

    expect(comparison).not.toBeNull();
    expect(comparison?.sections).toHaveLength(1);
    expect(comparison?.answerSurface?.surfaceType).toBe("personality_comparison_public_detail");
    expect(comparison?.answerSurface?.summaryBlocks[0]?.body).toBe(
      "INTJ-A and INTJ-T share the Architect core; the main difference is confidence and pressure response."
    );
    expect(comparison?.sections[0]).toMatchObject({
      sectionKey: "mbti64_comparison_a_vs_t",
      title: "INTJ-A vs INTJ-T",
      renderVariant: "rich_text",
      sortOrder: 920,
      isEnabled: true,
    });
  });

  it("personality detail page renders 4-letter base owners while keeping cms seo wiring and faq schema hooks", () => {
    const source = read("app/(localized)/[locale]/personality/[type]/page.tsx");

    expect(source).toContain("alternatesByLocale");
    expect(source).toContain("seoSurface: normalizedSeo.surface");
    expect(source).not.toContain("redirectLegacyBaseRouteIfNeeded");
    expect(source).not.toContain("buildDefaultPublicPersonalitySlug(type)");
    expect(source).toContain("redirectNonCanonicalBaseRouteIfNeeded(type, locale, detail)");
    expect(source).toContain("permanentRedirect(buildPersonalityFrontendUrl(locale, detail.routeSlug))");
    expect(source).toContain('data-authority-source="mbti_public_projection_v1"');
    expect(source).toContain("data-public-route-type={detail.projection.meta.publicRouteType ?? undefined}");
    expect(source).toContain("getPersonalityProjectionDetailBySlugOrType");
    expect(source).toContain('en: normalizedSeo.meta.alternates.en ?? buildPersonalityFrontendUrl("en", detail.routeSlug)');
    expect(source).toContain('zh: normalizedSeo.meta.alternates["zh-CN"] ?? buildPersonalityFrontendUrl("zh", detail.routeSlug)');
    expect(source).toContain("detail.displayType");
    expect(source).toContain("extractPersonalityFaqItems");
    expect(source).toContain("extractProjectionFaqItems");
    expect(source).toContain("answerSurface?.faqBlocks.length");
    expect(source).toContain('const isBaseTypeProjection = detail.projection.meta.publicRouteType === "16-type";');
    expect(source).toContain(
      "const careerDirectionHref = !isBaseTypeProjection && fallbackProjectionGate.canRenderCareerOrRecommendationClaims"
    );
    expect(source).toContain("const profileSupplementalSections = isBaseTypeProjection ? [] : detail.supplementalSections;");
    expect(source).toContain("const profileFaqSections = isBaseTypeProjection ? [] : detail.faqSections;");
    expect(source).toContain("const projectionFaqItems = extractProjectionFaqItems(detail.projection.sections);");
    expect(source).toContain("const supplementalFaqItems = extractPersonalityFaqItems(profileSupplementalSections);");
    expect(source).toContain("const legacyFaqItems = extractPersonalityFaqItems([...profileFaqSections, ...profileSupplementalSections]);");
    expect(source).toContain("projectionFaqItems.length");
    expect(source).toContain("supplementalFaqItems.length");
    expect(source).toContain("cmsQuickAnswerBody(profileSupplementalSections)");
    expect(source).toContain("comparisonQuickAnswerBody(comparison)");
    expect(source).toContain('data-testid="personality-comparison-quick-answer"');
    expect(source).toContain("comparisonPageHeading(comparison)");
    expect(source).toContain(
      "publicNameFromJsonLd(detail.projection.seo.jsonld)"
    );
    expect(source).toContain("partitionPersonalitySectionsForV85(profileSupplementalSections)");
    expect(source).toContain("const renderedV85Sections = renderPersonalitySections(v85Sections, locale);");
    expect(source).toContain('[...legacySections.filter((section) => section.sectionKey !== "quick_answer"), ...profileFaqSections]');
    expect(source).toContain('data-testid="personality-detail-v85-primary-sections"');
    expect(source).toContain('testId="personality-detail-v85-answer-surface"');
    expect(source).toContain("AnswerSurfaceSection");
    expect(source).toContain("buildFAQPageJsonLd");
    expect(source).toContain("buildWebPageJsonLd");
    expect(source).toContain("renderProjectionSections");
    expect(source).toContain("const canonicalPath = buildCanonicalPath(detail.routeSlug, locale);");
    expect(source).toContain("const canonical = canonicalUrl(canonicalPath);");
    expect(source).toContain("url: canonical,");
    expect(source).toContain("throw detailResult.reason");
    expect(source).not.toContain("buildFallbackProjection");
    expect(source).not.toContain("frontend_gateway_fallback");
    expect(source).toContain("const fallbackProjectionGate = resolvePersonalityFallbackProjectionGate(detail);");
    expect(source).toContain("fallbackProjectionGate.canRenderPublicSchema ? <JsonLd");
  });
});
