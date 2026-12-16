import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { adaptCareerJobBundle } from "@/lib/career/adapters/adaptCareerJobBundle";
import { fetchCareerJobBundle } from "@/lib/career/api/fetchCareerJobBundle";
import { buildSelectedCareerDisplaySurfaceFixture } from "@/tests/contracts/careerDisplaySurface.fixture";
import emptyCareerPage from "@/tests/fixtures/career-page/health-educators.en.json";

import { publishedCareerPage } from "@/tests/fixtures/career-page/publishedCareerPage";
const pageFixture = await publishedCareerPage("zh");
const englishPageFixture = await publishedCareerPage("en");

const SEO_TITLE = "会计师和审计师｜FermatMind 职业库";
const SEO_DESCRIPTION =
  "会计师和审计师不是单纯处理数字的岗位。它的核心，是把组织经营活动转化为可核对、可比较、可追踪的财务信息。";
const CANONICAL = "https://fermatmind.com/zh/career/jobs/accountants-and-auditors";

function jsonResponse(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json",
    },
  });
}

function buildCareerJobBundlePayload() {
  return {
    locale_policy: {requested_locale: "zh-CN"},
    career_page: {...pageFixture, seo: {title: {availability: 'available', text: SEO_TITLE}, description: {availability: 'available', text: SEO_DESCRIPTION}}},
    identity: { canonical_slug: "accountants-and-auditors" },
    titles: {
      canonical_en: "Accountants and Auditors",
      canonical_zh: "会计师和审计师",
    },
    truth_layer: {
      summary: "Local bundle summary should not own SEO metadata.",
      median_pay_usd_annual: 81110,
      outlook_pct_2024_2034: 5,
      entry_education: "Bachelor's degree",
      work_experience: "None",
      on_the_job_training: "None",
    },
    score_bundle: {
      fit_score: { value: 75, integrity_state: "full", degradation_factor: 1 },
      strain_score: { value: 42, integrity_state: "full", degradation_factor: 1 },
      ai_survival_score: { value: 61, integrity_state: "full", degradation_factor: 1 },
      mobility_score: { value: 67, integrity_state: "full", degradation_factor: 1 },
      confidence_score: { value: 82, integrity_state: "full", degradation_factor: 1 },
    },
    claim_permissions: {
      allow_strong_claim: true,
      allow_salary_comparison: true,
      allow_ai_strategy: false,
      allow_transition_recommendation: true,
      allow_cross_market_pay_copy: false,
      reason_codes: [],
    },
    trust_manifest: {
      reviewer_status: "reviewed",
      reviewed: true,
      quality: { complete: true, reviewed: true, stale: false, blocked_reasons: [] },
    },
    seo_contract: {
      canonical_path: "/zh/career/jobs/accountants-and-auditors",
      canonical_target: "/zh/career/jobs/accountants-and-auditors",
      metadata_fingerprint: pageFixture.source_content_sha256,
      robots_policy: "index,follow",
      reason_codes: ["runtime_publish_projection", "release_gate_pass"],
      index_state: "indexable",
      index_eligible: true,
    },
    structured_data: {
      occupation: {
        "@context": "https://schema.org",
        "@type": "Occupation",
        name: "Bundle Occupation",
        url: "/zh/career/jobs/accountants-and-auditors",
      },
    },
    display_surface_v1: buildSelectedCareerDisplaySurfaceFixture({
      slug: "accountants-and-auditors",
      locale: "zh",
      titleEn: "Accountants and Auditors",
      titleZh: "会计师和审计师",
    }),
    seo_authority_v1: {
      seo_surface_v1: {
        metadata_contract_version: "seo.surface.v1",
        surface_type: "career_job_detail",
        canonical_url: CANONICAL,
        robots_policy: "index,follow",
        title: SEO_TITLE,
        description: SEO_DESCRIPTION,
        structured_data_keys: ["Occupation"],
        index_eligible: true,
        index_state: "indexable",
      },
      jsonld: {
        "@context": "https://schema.org",
        "@type": "Occupation",
        name: "会计师和审计师",
        url: CANONICAL,
        mainEntityOfPage: CANONICAL,
        educationRequirements: "Bachelor's degree",
      },
    },
  };
}

function buildTrustBlockedCareerJobBundlePayload() {
  return {
    ...buildCareerJobBundlePayload(),
    trust_manifest: {
      reviewer_status: "reviewed",
      reviewed: true,
      quality: { complete: false, reviewed: true, stale: false, blocked_reasons: [] },
    },
  };
}

function buildSeoAuthorityPublishedWithStaleBundlePayload() {
  return {
    ...buildCareerJobBundlePayload(),
    seo_contract: {
      ...buildCareerJobBundlePayload().seo_contract,
      robots_policy: "noindex,follow",
      index_state: "locale_not_ready",
      index_eligible: false,
    },
    seo_authority_v1: {
      seo_surface_v1: {
        metadata_contract_version: "seo.surface.v1",
        surface_type: "career_job_detail",
        canonical_url: CANONICAL,
        robots_policy: "index,follow",
        title: SEO_TITLE,
        description: SEO_DESCRIPTION,
        structured_data_keys: ["Occupation"],
        index_eligible: true,
        index_state: "indexable",
      },
      jsonld: {
        "@context": "https://schema.org",
        "@type": "Occupation",
        name: "会计师和审计师",
        url: CANONICAL,
        mainEntityOfPage: CANONICAL,
      },
    },
  };
}

function buildPartialSeoAuthorityWithStaleBundlePayload() {
  return {
    ...buildSeoAuthorityPublishedWithStaleBundlePayload(),
    seo_authority_v1: {
      seo_surface_v1: {
        metadata_contract_version: "seo.surface.v1",
        surface_type: "career_job_detail",
        canonical_url: CANONICAL,
        robots_policy: "index,follow",
        title: SEO_TITLE,
        description: SEO_DESCRIPTION,
        structured_data_keys: ["Occupation"],
      },
      jsonld: {
        "@context": "https://schema.org",
        "@type": "Occupation",
        name: "会计师和审计师",
        url: CANONICAL,
        mainEntityOfPage: CANONICAL,
      },
    },
  };
}

function buildDefaultRobotsSeoAuthorityPayload() {
  return {
    ...buildCareerJobBundlePayload(),
    seo_authority_v1: {
      seo_surface_v1: {
        metadata_contract_version: "seo.surface.v1",
        surface_type: "career_job_detail",
        canonical_url: CANONICAL,
        title: SEO_TITLE,
        description: SEO_DESCRIPTION,
        structured_data_keys: ["Occupation"],
        index_eligible: true,
        index_state: "indexable",
      },
      jsonld: {
        "@context": "https://schema.org",
        "@type": "Occupation",
        name: "会计师和审计师",
        url: CANONICAL,
        mainEntityOfPage: CANONICAL,
      },
    },
  };
}

function buildCandidateCareerJobBundlePayload() {
  return {
    ...buildCareerJobBundlePayload(),
    seo_contract: {
      ...buildCareerJobBundlePayload().seo_contract,
      robots_policy: "noindex,follow",
      index_state: "locale_not_ready",
      index_eligible: false,
    },
    seo_authority_v1: null,
  };
}

function mockCareerJobPageShell() {
  vi.doMock("next/link", () => ({
    default: ({ href, children, ...props }: { href: string; children: ReactNode }) => (
      <a href={href} {...props}>
        {children}
      </a>
    ),
  }));
  vi.doMock("next/navigation", async () => {
    const actual = await vi.importActual<typeof import("next/navigation")>("next/navigation");
    return {
      ...actual,
      notFound: vi.fn(() => {
        throw new Error("not-found");
      }),
      permanentRedirect: vi.fn((href: string) => {
        throw new Error(`redirect:${href}`);
      }),
      usePathname: vi.fn(() => "/zh/career/jobs/accountants-and-auditors"),
    };
  });
  vi.doMock("@/hooks/useAnalytics", () => ({
    AnalyticsPageViewTracker: () => null,
  }));
  vi.doMock("@/lib/career/api/fetchCareerJobBundle", () => ({
    fetchCareerJobBundle: vi.fn(async () => buildCareerJobBundlePayload()),
  }));
  vi.doMock("@/lib/career/api/fetchCareerJobExplainability", () => ({
    fetchCareerJobExplainability: vi.fn(async () => null),
  }));
  vi.doMock("@/lib/career/api/fetchCareerFirstWaveNextStepLinks", () => ({
    fetchCareerFirstWaveNextStepLinks: vi.fn(async () => null),
  }));
  vi.doMock("@/lib/career/api/fetchCareerRuntimeConfig", () => ({
    fetchCareerRuntimeConfig: vi.fn(async () => null),
  }));
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  vi.resetModules();
  vi.unmock("next/link");
  vi.unmock("next/navigation");
});

describe("career job seo.surface.v1 authority contract", () => {
  it.each(["empty", "unavailable", "error", "published"] as const)("checks the actual %s alternate without revoking the current body", async (alternateState) => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://fermatmind.com");
    mockCareerJobPageShell();
    vi.doMock("@/lib/career/api/fetchCareerJobBundle", () => ({
      fetchCareerJobBundle: vi.fn(async ({ locale }: { locale: "zh" | "en" }) => {
        const bundle = buildCareerJobBundlePayload();
        if (locale === "zh") return bundle;
        if (alternateState === "unavailable") return null;
        if (alternateState === "error") throw new Error("alternate upstream unavailable");
        const subject = { canonical_slug: "accountants-and-auditors", name: "Accountants and Auditors", summary: null };
        const page = alternateState === "empty"
          ? { ...emptyCareerPage, subject, content: { ...emptyCareerPage.content, subject } }
          : englishPageFixture;
        return { ...bundle, career_page: page, seo_contract: { ...bundle.seo_contract, canonical_path: "/en/career/jobs/accountants-and-auditors" },
          seo_authority_v1: { ...bundle.seo_authority_v1, seo_surface_v1: { ...bundle.seo_authority_v1.seo_surface_v1, canonical_url: "https://fermatmind.com/en/career/jobs/accountants-and-auditors" } } };
      }),
    }));
    const { generateMetadata } = await import("@/app/(localized)/[locale]/career/jobs/[slug]/page");
    const metadata = await generateMetadata({ params: Promise.resolve({ locale: "zh", slug: "accountants-and-auditors" }) });
    expect(metadata.robots).toMatchObject({ index: true, follow: true });
    expect(metadata.alternates?.canonical).toBe(CANONICAL);
    if (alternateState === "published") {
      expect(metadata.alternates?.languages).toMatchObject({ en: "https://fermatmind.com/en/career/jobs/accountants-and-auditors", "zh-CN": CANONICAL });
    } else {
      expect(metadata.alternates?.languages).toBeUndefined();
    }
    if (alternateState === "empty") {
      const empty = await generateMetadata({ params: Promise.resolve({ locale: "en", slug: "accountants-and-auditors" }) });
      expect(empty.robots).toMatchObject({ index: false, follow: true });
      expect(empty.alternates?.canonical).toBe("https://fermatmind.com/en/career/jobs/accountants-and-auditors");
      expect(empty.alternates?.languages).toBeUndefined();
    }
  });

  it.each([true, false])("uses the verified alternate index flag %s without fetching a second report", async (alternateIndex) => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://fermatmind.com");
    mockCareerJobPageShell();
    const fetchCareerJobBundle = vi.fn(async () => ({
      ...buildCareerJobBundlePayload(),
      alternate_index_v1: alternateIndex,
    }));
    vi.doMock("@/lib/career/api/fetchCareerJobBundle", () => ({ fetchCareerJobBundle }));

    const { generateMetadata } = await import("@/app/(localized)/[locale]/career/jobs/[slug]/page");
    const metadata = await generateMetadata({ params: Promise.resolve({ locale: "zh", slug: "accountants-and-auditors" }) });
    expect(fetchCareerJobBundle).toHaveBeenCalledTimes(1);
    expect(metadata.robots).toMatchObject({ index: true, follow: true });
    if (alternateIndex) {
      expect(metadata.alternates?.languages).toMatchObject({
        en: "https://fermatmind.com/en/career/jobs/accountants-and-auditors",
        "zh-CN": CANONICAL,
        "x-default": "https://fermatmind.com/en/career/jobs/accountants-and-auditors",
      });
    } else {
      expect(metadata.alternates?.languages).toBeUndefined();
    }
  });

  it("retains the independent SEO endpoint for legacy bundles without Current pages", async () => {
    const requestedUrls: string[] = [];
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL) => {
        const url = String(input);
        requestedUrls.push(url);

        if (url.includes("/api/v0.5/career/jobs/accountants-and-auditors?")) {
          return jsonResponse({
            data: {
              identity: { canonical_slug: "accountants-and-auditors" },
            },
          });
        }

        if (url.includes("/api/v0.5/career-jobs/accountants-and-auditors/seo?")) {
          return jsonResponse({
            seo_surface_v1: {
              metadata_contract_version: "seo.surface.v1",
              title: SEO_TITLE,
              description: SEO_DESCRIPTION,
              canonical_url: CANONICAL,
              robots_policy: "index,follow",
              structured_data_keys: ["Occupation"],
            },
            jsonld: {
              "@context": "https://schema.org",
              "@type": "Occupation",
              name: "会计师和审计师",
            },
          });
        }

        return jsonResponse({ message: "not found" }, 404);
      })
    );

    const payload = await fetchCareerJobBundle({
      locale: "zh",
      slug: "accountants-and-auditors",
      includeSeoAuthority: true,
    });

    expect(requestedUrls.some((url) => url.includes("/api/v0.5/career/jobs/accountants-and-auditors?locale=zh-CN"))).toBe(true);
    expect(
      requestedUrls.some(
        (url) =>
          url.includes("/api/v0.5/career-jobs/accountants-and-auditors/seo?") &&
          url.includes("locale=zh-CN") &&
          url.includes("org_id=0")
      )
    ).toBe(true);
    expect((payload?.data as Record<string, unknown>).seo_authority_v1).toBeTruthy();
  });

  it("adapts metadata and Occupation JSON-LD from backend seo.surface.v1 authority", () => {
    const job = adaptCareerJobBundle({
      locale: "zh",
      requestedSlug: "accountants-and-auditors",
      payload: buildCareerJobBundlePayload(),
    });

    expect(job?.seoSurface?.title).toBe(SEO_TITLE);
    expect(job?.seoSurface?.description).toBe(SEO_DESCRIPTION);
    expect(job?.seoSurface?.canonicalUrl).toBe(CANONICAL);
    expect(job?.seoSurface?.structuredDataKeys).toEqual(["Occupation"]);
    expect(job?.structuredData.occupation?.name).toBe("会计师和审计师");
  });

  it("generates metadata from the file-owned page with backend URL and index authority", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://fermatmind.com");
    mockCareerJobPageShell();

    const { generateMetadata } = await import("@/app/(localized)/[locale]/career/jobs/[slug]/page");
    const metadata = await generateMetadata({
      params: Promise.resolve({ locale: "zh", slug: "accountants-and-auditors" }),
    });

    expect(metadata.title).toBe(SEO_TITLE);
    expect(metadata.description).toBe(SEO_DESCRIPTION);
    expect(metadata.alternates?.canonical).toBe(CANONICAL);
    expect(metadata.robots).toMatchObject({ index: true, follow: true });
    expect(String(metadata.title)).not.toContain(" | FermatMind");
    expect(metadata.description).not.toBe("Local bundle summary should not own SEO metadata.");
  });

  it.each([
    ["zh", "数控机床操作员 | 费马测试", {absolute: "数控机床操作员 | FermatMind"}],
    ["zh", "机械工程技师与技术员 | 费马测试 | FermatMind", {absolute: "机械工程技师与技术员 | FermatMind"}],
    ["en", "Mechanical Engineering Technicians | FermatMind", "Mechanical Engineering Technicians | FermatMind"],
  ])("preserves source identity while resolving %s job branding", async (locale, source, expected) => {
    mockCareerJobPageShell();
    const payload = buildCareerJobBundlePayload();
    payload.career_page = {...(locale === "en" ? englishPageFixture : pageFixture), seo: {...payload.career_page.seo, title: {availability: "available", text: source}}};
    const {fetchCareerJobBundle: mockFetch} = await import("@/lib/career/api/fetchCareerJobBundle");
    vi.mocked(mockFetch).mockResolvedValue(payload);
    const {generateMetadata} = await import("@/app/(localized)/[locale]/career/jobs/[slug]/page");
    const metadata = await generateMetadata({params: Promise.resolve({locale, slug: "accountants-and-auditors"})});
    expect(metadata.title).toEqual(expected);
    expect(metadata.description).toBe(SEO_DESCRIPTION);
    expect(metadata.alternates?.canonical).toBe(CANONICAL);
    expect(metadata.robots).toMatchObject({index: true, follow: true});
  });

  it("renders only file-owned Occupation content when SEO authority allows it", async () => {
    mockCareerJobPageShell();

    const {fetchCareerJobBundle: mockFetch} = await import("@/lib/career/api/fetchCareerJobBundle");
    const payload = buildCareerJobBundlePayload();
    payload.career_page = {...englishPageFixture, seo: payload.career_page.seo};
    vi.mocked(mockFetch).mockResolvedValue(payload);
    const { default: CareerJobDetailPage } = await import("@/app/(localized)/[locale]/career/jobs/[slug]/page");
    const page = await CareerJobDetailPage({
      params: Promise.resolve({ locale: "en", slug: "accountants-and-auditors" }),
      searchParams: Promise.resolve({}),
    });
    const html = renderToStaticMarkup(page as ReactNode);

    expect(html).toContain('"@type":"Occupation"');
    expect(html).toContain(JSON.stringify({name:englishPageFixture.subject.name}).slice(1,-1));
    expect(html).toContain(CANONICAL);
    expect(html).not.toContain("Bundle Occupation");
    expect(html).toContain('data-career-dossier-plan="content_v3"');
  });

  it("keeps the English accountant route on the current renderer", async () => {
    mockCareerJobPageShell();
    vi.doMock("@/lib/career/api/fetchCareerJobBundle", () => ({
      fetchCareerJobBundle: vi.fn(async () => ({
        ...buildCareerJobBundlePayload(),
        career_page: englishPageFixture,
      })),
    }));
    const { default: CareerJobDetailPage } = await import("@/app/(localized)/[locale]/career/jobs/[slug]/page");
    const page = await CareerJobDetailPage({
      params: Promise.resolve({ locale: "en", slug: "accountants-and-auditors" }),
      searchParams: Promise.resolve({}),
    });
    const html = renderToStaticMarkup(page as ReactNode);
    expect(html).toContain(englishPageFixture.subject.name);
    expect(html).toContain('data-career-production-template="career-production-v1"');
  });

  it("keeps robots on backend SEO authority when career trust gates block structured data", async () => {
    vi.doMock("next/link", () => ({
      default: ({ href, children, ...props }: { href: string; children: ReactNode }) => (
        <a href={href} {...props}>
          {children}
        </a>
      ),
    }));
    vi.doMock("next/navigation", async () => {
      const actual = await vi.importActual<typeof import("next/navigation")>("next/navigation");
      return {
        ...actual,
        notFound: vi.fn(() => {
          throw new Error("not-found");
        }),
        permanentRedirect: vi.fn((href: string) => {
          throw new Error(`redirect:${href}`);
        }),
        usePathname: vi.fn(() => "/zh/career/jobs/accountants-and-auditors"),
      };
    });
    vi.doMock("@/hooks/useAnalytics", () => ({
      AnalyticsPageViewTracker: () => null,
    }));
    vi.doMock("@/lib/career/api/fetchCareerJobBundle", () => ({
      fetchCareerJobBundle: vi.fn(async () => buildTrustBlockedCareerJobBundlePayload()),
    }));
    vi.doMock("@/lib/career/api/fetchCareerJobExplainability", () => ({
      fetchCareerJobExplainability: vi.fn(async () => null),
    }));
    vi.doMock("@/lib/career/api/fetchCareerFirstWaveNextStepLinks", () => ({
      fetchCareerFirstWaveNextStepLinks: vi.fn(async () => null),
    }));
    vi.doMock("@/lib/career/api/fetchCareerRuntimeConfig", () => ({
      fetchCareerRuntimeConfig: vi.fn(async () => null),
    }));

    const { default: CareerJobDetailPage, generateMetadata } = await import(
      "@/app/(localized)/[locale]/career/jobs/[slug]/page"
    );
    const metadata = await generateMetadata({
      params: Promise.resolve({ locale: "zh", slug: "accountants-and-auditors" }),
    });
    const page = await CareerJobDetailPage({
      params: Promise.resolve({ locale: "zh", slug: "accountants-and-auditors" }),
      searchParams: Promise.resolve({}),
    });
    const html = renderToStaticMarkup(page as ReactNode);

    expect(metadata.robots).toMatchObject({ index: true, follow: true });
    expect(html).not.toContain('"@type":"Occupation"');
    expect(html).toContain('"@type":"BreadcrumbList"');
  });

  it("keeps Current bundle noindex despite independently cached index authority", async () => {
    vi.doMock("next/link", () => ({
      default: ({ href, children, ...props }: { href: string; children: ReactNode }) => (
        <a href={href} {...props}>
          {children}
        </a>
      ),
    }));
    vi.doMock("next/navigation", async () => {
      const actual = await vi.importActual<typeof import("next/navigation")>("next/navigation");
      return {
        ...actual,
        notFound: vi.fn(() => {
          throw new Error("not-found");
        }),
        permanentRedirect: vi.fn((href: string) => {
          throw new Error(`redirect:${href}`);
        }),
        usePathname: vi.fn(() => "/zh/career/jobs/accountants-and-auditors"),
      };
    });
    vi.doMock("@/hooks/useAnalytics", () => ({
      AnalyticsPageViewTracker: () => null,
    }));
    vi.doMock("@/lib/career/api/fetchCareerJobBundle", () => ({
      fetchCareerJobBundle: vi.fn(async () => buildSeoAuthorityPublishedWithStaleBundlePayload()),
    }));
    vi.doMock("@/lib/career/api/fetchCareerJobExplainability", () => ({
      fetchCareerJobExplainability: vi.fn(async () => null),
    }));
    vi.doMock("@/lib/career/api/fetchCareerFirstWaveNextStepLinks", () => ({
      fetchCareerFirstWaveNextStepLinks: vi.fn(async () => null),
    }));
    vi.doMock("@/lib/career/api/fetchCareerRuntimeConfig", () => ({
      fetchCareerRuntimeConfig: vi.fn(async () => null),
    }));

    const { generateMetadata } = await import("@/app/(localized)/[locale]/career/jobs/[slug]/page");
    const metadata = await generateMetadata({
      params: Promise.resolve({ locale: "zh", slug: "accountants-and-auditors" }),
    });

    expect(metadata.alternates?.canonical).toBe(CANONICAL);
    expect(metadata.robots).toMatchObject({ index: false, follow: true });
  });

  it("does not let robots-only SEO authority override stale bundle noindex state", async () => {
    vi.doMock("next/link", () => ({
      default: ({ href, children, ...props }: { href: string; children: ReactNode }) => (
        <a href={href} {...props}>
          {children}
        </a>
      ),
    }));
    vi.doMock("next/navigation", async () => {
      const actual = await vi.importActual<typeof import("next/navigation")>("next/navigation");
      return {
        ...actual,
        notFound: vi.fn(() => {
          throw new Error("not-found");
        }),
        permanentRedirect: vi.fn((href: string) => {
          throw new Error(`redirect:${href}`);
        }),
        usePathname: vi.fn(() => "/zh/career/jobs/accountants-and-auditors"),
      };
    });
    vi.doMock("@/hooks/useAnalytics", () => ({
      AnalyticsPageViewTracker: () => null,
    }));
    vi.doMock("@/lib/career/api/fetchCareerJobBundle", () => ({
      fetchCareerJobBundle: vi.fn(async () => buildPartialSeoAuthorityWithStaleBundlePayload()),
    }));
    vi.doMock("@/lib/career/api/fetchCareerJobExplainability", () => ({
      fetchCareerJobExplainability: vi.fn(async () => null),
    }));
    vi.doMock("@/lib/career/api/fetchCareerFirstWaveNextStepLinks", () => ({
      fetchCareerFirstWaveNextStepLinks: vi.fn(async () => null),
    }));
    vi.doMock("@/lib/career/api/fetchCareerRuntimeConfig", () => ({
      fetchCareerRuntimeConfig: vi.fn(async () => null),
    }));

    const { generateMetadata } = await import("@/app/(localized)/[locale]/career/jobs/[slug]/page");
    const metadata = await generateMetadata({
      params: Promise.resolve({ locale: "zh", slug: "accountants-and-auditors" }),
    });

    expect(metadata.alternates?.canonical).toBe(CANONICAL);
    expect(metadata.robots).toMatchObject({ index: false, follow: true });
  });

  it("ignores independently defaulted robots when the Current bundle is indexable", async () => {
    vi.doMock("next/link", () => ({
      default: ({ href, children, ...props }: { href: string; children: ReactNode }) => (
        <a href={href} {...props}>
          {children}
        </a>
      ),
    }));
    vi.doMock("next/navigation", async () => {
      const actual = await vi.importActual<typeof import("next/navigation")>("next/navigation");
      return {
        ...actual,
        notFound: vi.fn(() => {
          throw new Error("not-found");
        }),
        permanentRedirect: vi.fn((href: string) => {
          throw new Error(`redirect:${href}`);
        }),
        usePathname: vi.fn(() => "/zh/career/jobs/accountants-and-auditors"),
      };
    });
    vi.doMock("@/hooks/useAnalytics", () => ({
      AnalyticsPageViewTracker: () => null,
    }));
    vi.doMock("@/lib/career/api/fetchCareerJobBundle", () => ({
      fetchCareerJobBundle: vi.fn(async () => buildDefaultRobotsSeoAuthorityPayload()),
    }));
    vi.doMock("@/lib/career/api/fetchCareerJobExplainability", () => ({
      fetchCareerJobExplainability: vi.fn(async () => null),
    }));
    vi.doMock("@/lib/career/api/fetchCareerFirstWaveNextStepLinks", () => ({
      fetchCareerFirstWaveNextStepLinks: vi.fn(async () => null),
    }));
    vi.doMock("@/lib/career/api/fetchCareerRuntimeConfig", () => ({
      fetchCareerRuntimeConfig: vi.fn(async () => null),
    }));

    const { generateMetadata } = await import("@/app/(localized)/[locale]/career/jobs/[slug]/page");
    const metadata = await generateMetadata({
      params: Promise.resolve({ locale: "zh", slug: "accountants-and-auditors" }),
    });

    expect(metadata.alternates?.canonical).toBe(CANONICAL);
    expect(metadata.robots).toMatchObject({ index: true, follow: true });
  });

  it("keeps candidate zh job detail pages noindex when published SEO authority is absent", async () => {
    vi.doMock("next/link", () => ({
      default: ({ href, children, ...props }: { href: string; children: ReactNode }) => (
        <a href={href} {...props}>
          {children}
        </a>
      ),
    }));
    vi.doMock("next/navigation", async () => {
      const actual = await vi.importActual<typeof import("next/navigation")>("next/navigation");
      return {
        ...actual,
        notFound: vi.fn(() => {
          throw new Error("not-found");
        }),
        permanentRedirect: vi.fn((href: string) => {
          throw new Error(`redirect:${href}`);
        }),
        usePathname: vi.fn(() => "/zh/career/jobs/accountants-and-auditors"),
      };
    });
    vi.doMock("@/hooks/useAnalytics", () => ({
      AnalyticsPageViewTracker: () => null,
    }));
    vi.doMock("@/lib/career/api/fetchCareerJobBundle", () => ({
      fetchCareerJobBundle: vi.fn(async () => buildCandidateCareerJobBundlePayload()),
    }));
    vi.doMock("@/lib/career/api/fetchCareerJobExplainability", () => ({
      fetchCareerJobExplainability: vi.fn(async () => null),
    }));
    vi.doMock("@/lib/career/api/fetchCareerFirstWaveNextStepLinks", () => ({
      fetchCareerFirstWaveNextStepLinks: vi.fn(async () => null),
    }));
    vi.doMock("@/lib/career/api/fetchCareerRuntimeConfig", () => ({
      fetchCareerRuntimeConfig: vi.fn(async () => null),
    }));

    const { generateMetadata } = await import("@/app/(localized)/[locale]/career/jobs/[slug]/page");
    const metadata = await generateMetadata({
      params: Promise.resolve({ locale: "zh", slug: "accountants-and-auditors" }),
    });

    expect(metadata.robots).toMatchObject({ index: false, follow: true });
  });
});
