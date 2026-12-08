import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.hoisted(() => {
  process.env.NEXT_PUBLIC_SITE_URL = "https://fermatmind.com";
});

import { CareerOccupationDirectory } from "@/components/career/CareerOccupationDirectory";
import type { CareerDatasetMemberAdapter } from "@/lib/career/adapters/types";
import { generateMetadata as careerDirectoryMetadata } from "@/app/(localized)/[locale]/career/page";
import { generateMetadata as careerCompareMetadata } from "@/app/(localized)/[locale]/career/compare/page";
import { metadata as traditionalCareerCompareMetadata } from "@/app/(traditional)/zh-TW/career/compare/page";
import { generateMetadata as hollandPdfMetadata } from "@/app/(localized)/[locale]/holland-test/pdf-download/page";
import CareerTestsPage from "@/app/(localized)/[locale]/career/tests/page";
import { getSelfUnderstandingMenu, getSelfUnderstandingResources } from "@/lib/navigation/selfUnderstandingResources";
import { generateMetadata as traditionalArticleMetadata } from "@/app/(traditional)/zh-TW/articles/[slug]/page";

vi.mock("next/link", () => ({
  default: ({ href, children, prefetch: _prefetch, ...props }: { href: string; children: ReactNode; prefetch?: boolean }) => {
    void _prefetch;
    return <a href={href} {...props}>{children}</a>;
  },
}));
vi.mock("@/lib/analytics", () => ({ trackEvent: vi.fn(), trackObservableFunnelEvent: vi.fn() }));
vi.mock("@/lib/career/toolTracking", () => ({ trackCareerOfficialResourceClick: vi.fn() }));

beforeEach(() => {
  vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://fermatmind.com");
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function makeMember(overrides: Partial<CareerDatasetMemberAdapter>): CareerDatasetMemberAdapter {
  return {
    canonicalSlug: "sample-role",
    canonicalTitleEn: "Sample Role",
    canonicalTitleZh: "示例职业",
    familySlug: null,
    publicIndexState: "indexable",
    includedInPublicDataset: true,
    releaseCohort: "public_detail_indexable",
    ...overrides,
  } as CareerDatasetMemberAdapter;
}

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

describe("B-group six non-protected fixes", () => {
  it("Item 1: renders missing/__unknown__ industry labels as plain localized text across en/zh/zh-TW while preserving detail and valid industry links", () => {
    const members = [
      makeMember({ canonicalSlug: "unknown-null-role", canonicalTitleEn: "Null Family Role", canonicalTitleZh: "空行业职业", familySlug: null }),
      makeMember({ canonicalSlug: "unknown-token-role", canonicalTitleEn: "Unknown Token Role", canonicalTitleZh: "占位行业职业", familySlug: "__unknown__" }),
      makeMember({ canonicalSlug: "nurse-practitioners", canonicalTitleEn: "Nurse Practitioners", canonicalTitleZh: "执业护士", familySlug: "healthcare" }),
    ];

    const enHtml = renderToStaticMarkup(<CareerOccupationDirectory locale="en" members={members} emptyLabel="Empty" />);
    expect(enHtml).not.toContain("/career/industries/__unknown__");
    expect(enHtml).toContain("/en/career/jobs/unknown-null-role");
    expect(enHtml).toContain("/en/career/jobs/unknown-token-role");
    expect(enHtml).toContain("/en/career/industries/healthcare");
    expect(enHtml.match(/Other tracked occupations/g)).toHaveLength(2);

    const zhHtml = renderToStaticMarkup(<CareerOccupationDirectory locale="zh" members={members} emptyLabel="空" />);
    expect(zhHtml).not.toContain("/career/industries/__unknown__");
    expect(zhHtml).toContain("/zh/career/jobs/unknown-null-role");
    expect(zhHtml).toContain("/zh/career/industries/healthcare");
    expect(zhHtml.match(/其他职业/g)).toHaveLength(2);

    const twHtml = renderToStaticMarkup(
      <CareerOccupationDirectory
        locale="zh"
        members={members}
        emptyLabel="空"
        traditional={{ familyTitles: { healthcare: "醫療健康" }, familyFilterPath: "/zh-TW/career?family=" }}
      />,
    );
    expect(twHtml).not.toContain("/career/industries/__unknown__");
    expect(twHtml).not.toContain("/zh/career/industries/");
    expect(twHtml).not.toContain("其他职业");
    expect(twHtml).toContain("/zh-TW/career/jobs/unknown-null-role");
    expect(twHtml).toContain("/zh-TW/career?family=healthcare");
    expect(twHtml.match(/其他職業/g)).toHaveLength(2);
  });

  it("Item 2: emits x-default from confirmed translation-group English canonical on eligible zh-TW CMS articles and respects gates", async () => {
    const d01Slug = "riasec-holland-career-interest-test-explained";
    const d01EnCanonical = "https://fermatmind.com/en/articles/what-is-riasec-holland-code-career-interest-test";
    const d01TwCanonical = `https://fermatmind.com/zh-TW/articles/${d01Slug}`;
    const d01ZhCanonical = `https://fermatmind.com/zh/articles/${d01Slug}`;

    vi.stubGlobal("fetch", vi.fn(async (input: RequestInfo | URL) => {
      const url = new URL(String(input));
      if (url.pathname.endsWith("/seo")) {
        return jsonResponse({
          meta: {
            canonical: d01TwCanonical,
            robots: "index,follow",
            article_authority_v1: {
              contract_version: "article.seo.authority.v1",
              published_revision_backed: true,
              alternate_eligibility: {
                basis: "published_indexable_locale_siblings",
                current_locale: "zh-TW",
                eligible_locales: ["zh-TW", "en", "zh-CN"],
                alternates: {
                  "zh-TW": d01TwCanonical,
                  en: d01EnCanonical,
                  "zh-CN": d01ZhCanonical,
                },
              },
            },
          },
        });
      }
      return jsonResponse({
        article: {
          id: 101,
          org_id: 0,
          slug: d01Slug,
          locale: "zh-TW",
          title: "何倫碼（RIASEC）職業興趣測驗完整說明",
          content_md: "## 測試正文\n\n內容。",
          status: "published",
          is_public: true,
          is_indexable: true,
          published_revision_id: 1,
          seo_meta: { hreflang_gate_v1: { enabled: true } },
        },
      });
    }));

    const d01Meta = await traditionalArticleMetadata({ params: Promise.resolve({ slug: d01Slug }) });
    expect(d01Meta.alternates?.canonical).toBe(d01TwCanonical);
    expect(d01Meta.alternates?.languages).toEqual({
      "zh-TW": d01TwCanonical,
      en: d01EnCanonical,
      "x-default": d01EnCanonical,
      "zh-CN": d01ZhCanonical,
    });

    // Missing English alternate -> no x-default
    const noEnSlug = "tw-only-no-english";
    const noEnTwCanonical = `https://fermatmind.com/zh-TW/articles/${noEnSlug}`;
    vi.stubGlobal("fetch", vi.fn(async (input: RequestInfo | URL) => {
      const url = new URL(String(input));
      if (url.pathname.endsWith("/seo")) {
        return jsonResponse({
          meta: {
            canonical: noEnTwCanonical,
            robots: "index,follow",
            article_authority_v1: {
              contract_version: "article.seo.authority.v1",
              published_revision_backed: true,
              alternate_eligibility: {
                basis: "published_indexable_locale_siblings",
                current_locale: "zh-TW",
                eligible_locales: ["zh-TW", "zh-CN"],
                alternates: {
                  "zh-TW": noEnTwCanonical,
                  "zh-CN": `https://fermatmind.com/zh/articles/${noEnSlug}`,
                },
              },
            },
          },
        });
      }
      return jsonResponse({
        article: {
          id: 102,
          org_id: 0,
          slug: noEnSlug,
          locale: "zh-TW",
          title: "無英文版文章",
          content_md: "## 正文\n\n內容。",
          status: "published",
          is_public: true,
          is_indexable: true,
          published_revision_id: 2,
          seo_meta: { hreflang_gate_v1: { enabled: true } },
        },
      });
    }));

    const noEnMeta = await traditionalArticleMetadata({ params: Promise.resolve({ slug: noEnSlug }) });
    expect(noEnMeta.alternates?.languages).toEqual({
      "zh-TW": noEnTwCanonical,
      "zh-CN": `https://fermatmind.com/zh/articles/${noEnSlug}`,
    });
    expect((noEnMeta.alternates?.languages as Record<string, string>)["x-default"]).toBeUndefined();

    // Noindex article -> no alternates / no x-default
    const noindexSlug = "tw-noindex-article";
    const noindexTwCanonical = `https://fermatmind.com/zh-TW/articles/${noindexSlug}`;
    vi.stubGlobal("fetch", vi.fn(async (input: RequestInfo | URL) => {
      const url = new URL(String(input));
      if (url.pathname.endsWith("/seo")) {
        return jsonResponse({
          meta: {
            canonical: noindexTwCanonical,
            robots: "noindex,follow",
            article_authority_v1: {
              contract_version: "article.seo.authority.v1",
              published_revision_backed: true,
              alternate_eligibility: {
                basis: "published_indexable_locale_siblings",
                current_locale: "zh-TW",
                eligible_locales: ["zh-TW", "en"],
                alternates: {
                  "zh-TW": noindexTwCanonical,
                  en: `https://fermatmind.com/en/articles/${noindexSlug}`,
                },
              },
            },
          },
        });
      }
      return jsonResponse({
        article: {
          id: 103,
          org_id: 0,
          slug: noindexSlug,
          locale: "zh-TW",
          title: "不可索引文章",
          content_md: "## 正文\n\n內容。",
          status: "published",
          is_public: true,
          is_indexable: false,
          published_revision_id: 3,
          seo_meta: { hreflang_gate_v1: { enabled: true } },
        },
      });
    }));

    const noindexMeta = await traditionalArticleMetadata({ params: Promise.resolve({ slug: noindexSlug }) });
    expect(noindexMeta.alternates?.languages).toBeUndefined();
    expect(noindexMeta.robots).toMatchObject({ index: false });
  });

  it("Item 3: sets exact x-default on career directory, C1 compare (en/zh), and C2 worksheet while preserving zh-TW C1 exception", async () => {
    for (const locale of ["en", "zh"] as const) {
      const dirMeta = await careerDirectoryMetadata({
        params: Promise.resolve({ locale }),
        searchParams: Promise.resolve({}),
      });
      expect(dirMeta.alternates?.canonical).toBe(`https://fermatmind.com/${locale}/career`);
      expect(dirMeta.alternates?.languages).toMatchObject({
        en: "https://fermatmind.com/en/career",
        "zh-CN": "https://fermatmind.com/zh/career",
        "x-default": "https://fermatmind.com/en/career",
      });

      const compareMeta = await careerCompareMetadata({ params: Promise.resolve({ locale }) });
      expect(compareMeta.alternates?.canonical).toBe(`https://fermatmind.com/${locale}/career/compare`);
      expect(compareMeta.robots).toMatchObject({ index: false, follow: true });
      expect(compareMeta.alternates?.languages).toMatchObject({
        en: "https://fermatmind.com/en/career/compare",
        "zh-CN": "https://fermatmind.com/zh/career/compare",
        "x-default": "https://fermatmind.com/en/career/compare",
      });

      const pdfMeta = await hollandPdfMetadata({ params: Promise.resolve({ locale }) });
      expect(pdfMeta.alternates?.canonical).toBe(`https://fermatmind.com/${locale}/career/interest-worksheet`);
      expect(pdfMeta.alternates?.languages).toMatchObject({
        en: "https://fermatmind.com/en/career/interest-worksheet",
        "zh-CN": "https://fermatmind.com/zh/career/interest-worksheet",
        "x-default": "https://fermatmind.com/en/career/interest-worksheet",
      });
    }

    // zh-TW C1 remains canonical + noindex,follow without forced alternates
    expect(traditionalCareerCompareMetadata.alternates).toEqual({ canonical: "/zh-TW/career/compare" });
    expect(traditionalCareerCompareMetadata.robots).toEqual({ index: false, follow: true });
  });

  it("Item 4 & Item 5: replaces zh-TW cross-locale method link with D01 fragment and places EN on-site next-step card before first external link", async () => {
    const twHtml = renderToStaticMarkup(await CareerTestsPage({ params: Promise.resolve({ locale: "zh-TW" }) }));
    expect(twHtml).not.toContain("/zh/datasets/occupations/method");
    expect(twHtml).not.toContain('href="/zh/');
    expect(twHtml).toContain('href="/zh-TW/articles/riasec-holland-career-interest-test-explained#article-body-markdown-block-14"');
    expect(twHtml).toContain("看何倫碼實例：用兩個職務核對日常任務");

    const zhHtml = renderToStaticMarkup(await CareerTestsPage({ params: Promise.resolve({ locale: "zh" }) }));
    expect(zhHtml).toContain('href="/zh/datasets/occupations/method"');
    expect(zhHtml).not.toContain('data-testid="career-tests-onsite-next-steps"');

    const enHtml = renderToStaticMarkup(await CareerTestsPage({ params: Promise.resolve({ locale: "en" }) }));
    expect(enHtml).toContain('href="/en/datasets/occupations/method"');
    const cardIdx = enHtml.indexOf('data-testid="career-tests-onsite-next-steps"');
    const firstExternalIdx = enHtml.indexOf('href="https://onetinterestprofiler.org/"');
    expect(cardIdx).toBeGreaterThan(-1);
    expect(firstExternalIdx).toBeGreaterThan(cardIdx);

    const cardSegment = enHtml.slice(cardIdx, firstExternalIdx);
    expect(cardSegment).toContain('href="/en/articles/what-is-riasec-holland-code-career-interest-test"');
    expect(cardSegment).toContain('href="/en/career/compare"');
    expect(cardSegment).toContain('href="/en/career/interest-worksheet#my-worksheet"');
  });

  it("Item 6: points English RIASEC self-understanding resource to D01 article without changing header menu", () => {
    const enResources = getSelfUnderstandingResources("en");
    const riasec = enResources.find((item) => item.id === "riasec");
    expect(riasec?.paths[0].href).toBe("/articles/what-is-riasec-holland-code-career-interest-test");

    const zhResources = getSelfUnderstandingResources("zh");
    expect(zhResources.find((item) => item.id === "riasec")?.paths[0].href).toBe("/articles/riasec-holland-career-interest-test-explained");

    const enMenu = getSelfUnderstandingMenu("en");
    expect(enMenu.find((item) => item.label === "Career interests")?.href).toBe("/articles/what-is-riasec-holland-code-career-interest-test");
  });
});
