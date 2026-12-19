import { FixedComparisonPreviewEntry } from "@/components/career/FixedComparisonPreviewEntry";
import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { CareerRiasecExploreLink } from "@/components/career/CareerRiasecExploreLink";
import { JsonLd } from "@/components/seo/JsonLd";
import { loadTraditionalAssessmentText } from "@/lib/tests/traditionalAssessmentDisplay";
import { CareerDisplaySurface } from "@/components/career/display/CareerDisplaySurface";
import { fetchCareerJobBundle } from "@/lib/career/api/fetchCareerJobBundle";
import { fetchCareerLinkTargets } from "@/lib/career/api/fetchCareerLinkTargets";
import { careerPageHasPublicBody, normalizeCareerPage, validateCareerPageAuthority } from "@/lib/career/careerPage";
import { normalizeCareerPublicGovernance } from "@/lib/career/publicGovernance";
import { CAREER_DETAIL_REQUEST_HEADER, CAREER_RENDERER_RELEASE } from "@/lib/career/detailRuntime";
import { buildCareerDisplayCtaHref } from "@/lib/career/displaySurface";
import { buildCareerPageDisplaySurface, careerDisplayIdentity } from "@/lib/career/pageDisplay";
import { isSafeCareerJobSlug } from "@/lib/career/slugSafety";
import { PublicReadError } from "@/lib/public-content/readError";
import { buildBreadcrumbJsonLd, buildFAQPageJsonLd } from "@/lib/seo/generateSchema";
import { canonicalUrl, isConfiguredStagingSiteUrl } from "@/lib/site";
import { extractAttributionParamsFromRecord } from "@/lib/tracking/attribution";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

const loadPage = cache(async (slug: string) => {
  if (!isSafeCareerJobSlug(slug)) notFound();
  const pageRequestId = (await Promise.resolve().then(headers).catch(() => null))?.get(CAREER_DETAIL_REQUEST_HEADER);
  const response = await fetchCareerJobBundle({ locale: "zh-TW", slug, ...(pageRequestId ? { pageRequestId } : {}) });
  if (!response) notFound();
  const raw = typeof response.data === "object" && response.data !== null
    ? response.data as typeof response
    : response;
  const page = normalizeCareerPage(raw.career_page, "zh-TW", slug);
  if (!page || !page.display) {
    throw new PublicReadError({ kind: "contract", errorCode: "CAREER_PAGE_TRADITIONAL_PROJECTION_INVALID" });
  }
  validateCareerPageAuthority(raw, page, "zh-TW", slug);
  const seoContract = raw.seo_contract as { index_eligible: boolean };
  const governance = normalizeCareerPublicGovernance(raw as Record<string, unknown>, {
    entityId: slug,
    locale: "zh-TW",
    contentFingerprint: page.content.sourceContentSha256,
  });
  return { page, identity: careerDisplayIdentity(slug, raw.ontology), indexEligible: seoContract.index_eligible, governance };
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { page, indexEligible } = await loadPage(slug);
  const canonical = canonicalUrl(`/zh-TW/career/jobs/${slug}`);
  const staging = isConfiguredStagingSiteUrl();
  const allowsIndex = indexEligible && careerPageHasPublicBody(page) && !staging;
  const title = page.seo.title ?? page.content.subject.name;
  const description = page.seo.description ?? undefined;
  return {
    title,
    description,
    alternates: {
      canonical,
      ...(allowsIndex ? { languages: {
        en: canonicalUrl(`/en/career/jobs/${slug}`),
        "zh-CN": canonicalUrl(`/zh/career/jobs/${slug}`),
        "zh-TW": canonical,
        "x-default": canonicalUrl(`/en/career/jobs/${slug}`),
      } } : {}),
    },
    robots: { index: allowsIndex, follow: !staging },
    openGraph: { title, description, url: canonical, locale: "zh_TW" },
  };
}

export default async function TraditionalCareerJobPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { page, identity } = await loadPage(slug);
  const path = `/career/jobs/${slug}`;
  const landingPath = `/zh-TW${path}`;
  const breadcrumbItems = [
    { label: "首頁", href: "/zh-TW" },
    { label: "職涯探索", href: "/zh-TW/career" },
    { label: page.content.subject.name },
  ];
  const ctaHref = buildCareerDisplayCtaHref({
    locale: "zh",
    subjectSlug: slug,
    landingPath,
    attributionParams: extractAttributionParamsFromRecord(await searchParams ?? {}),
  });
  const surface = buildCareerPageDisplaySurface(page, identity, ctaHref);
  surface.cta.href = ctaHref.replace(/^\/zh\//u, "/zh-TW/");
  const [careerLinks, traditionalCopy] = await Promise.all([fetchCareerLinkTargets(), loadTraditionalAssessmentText()]);
  surface.careerLinkPaths = careerLinks;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(
    breadcrumbItems.map(({ label, href }) => ({ name: label, path: href ?? landingPath })),
  );
  // The FAQ renderer uses this same projection. Entry decisions render separately.
  const faq = surface.componentOrder.includes("faq_block") ? surface.faqItems : [];
  return (
    <div className="relative left-1/2 w-[calc(100vw-2rem)] max-w-[1440px] -translate-x-1/2" data-evidence-page-family="career_job_detail">
      <JsonLd id={`career-job-breadcrumb-${slug}`} data={breadcrumbJsonLd} />
      {faq.length ? <JsonLd id={`career-job-display-faq-${slug}`} data={buildFAQPageJsonLd(faq)} /> : null}
      <nav aria-label="頁面語言" className="flex flex-wrap gap-5 px-5 text-sm">
        <Link href={`/zh${path}`} lang="zh-CN" className="min-h-11 py-2 underline">简体中文</Link>
        <Link href={`/en${path}`} lang="en" className="min-h-11 py-2 underline">English</Link>
      </nav>
      <FixedComparisonPreviewEntry locale="zh-TW" slug={slug} />
      <CareerDisplaySurface
        surface={surface}
        rendererRelease={CAREER_RENDERER_RELEASE}
        breadcrumbItems={breadcrumbItems}
      />
      {careerPageHasPublicBody(page) ? <CareerRiasecExploreLink locale="zh" traditionalCopy={traditionalCopy} careerName={page.content.subject.name} href={surface.cta.href} subjectSlug={slug} /> : null}
    </div>
  );
}
