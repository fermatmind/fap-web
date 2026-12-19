import { FixedComparisonPreviewEntry } from "@/components/career/FixedComparisonPreviewEntry";
import { fetchCareerLinkTargets } from "@/lib/career/api/fetchCareerLinkTargets";
import type { Metadata } from 'next';
import { cache } from "react";
import { resolveCareerGuideMetadataTitle } from '@/lib/seo/careerGuideMetadataTitle';
import { CAREER_DETAIL_REQUEST_HEADER, CAREER_RENDERER_RELEASE } from "@/lib/career/detailRuntime";
import { notFound, permanentRedirect } from 'next/navigation';
import { CareerDisplaySurface } from '@/components/career/display/CareerDisplaySurface';
import { careerDisplayIdentity, buildCareerPageDisplaySurface } from '@/lib/career/pageDisplay';
import { CareerPageTemplate } from '@/components/career/display/CareerPageTemplate';
import { CareerRiasecExploreLink } from '@/components/career/CareerRiasecExploreLink';
import { JsonLd } from '@/components/seo/JsonLd';
import { AnalyticsPageViewTracker } from '@/hooks/useAnalytics';
import { adaptCareerJobBundle } from '@/lib/career/adapters/adaptCareerJobBundle';
import type { CareerJobBundleAdapter } from '@/lib/career/adapters/types';
import { fetchCareerJobBundle } from '@/lib/career/api/fetchCareerJobBundle';
import { getCareerRequestRead } from '@/lib/career/requestHandoff';
import { headers } from "next/headers";
import { careerDetailGovernance, normalizeCareerPage, careerPageFaq, careerPageHasPublicBody, validateCareerPageAuthority, isCareerPageContractVersion } from '@/lib/career/careerPage';
import { hasVerifiedReciprocalLocale } from '@/lib/career/publicGovernance';
import { CAREER_TRACKING_EVENTS, buildCareerAttributionPayload } from '@/lib/career/attribution';
import { buildCareerDisplayCtaHref } from '@/lib/career/displaySurface';
import { buildCareerJobFrontendUrl, normalizeCareerBundleCanonicalPath } from '@/lib/career/urls';
import { normalizeCareerJobSlug } from '@/lib/career/slugSafety';
import { resolveLocale } from '@/lib/i18n/getDict';
import type { Locale } from '@/lib/i18n/locales';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildFAQPageJsonLd } from '@/lib/seo/generateSchema';
import { extractAttributionParamsFromRecord } from '@/lib/tracking/attribution';

export const dynamic = "force-dynamic";
type Params = { locale: string; slug: string };
const loadCareerJobBundle = cache(async (locale: Locale, slug: string) => {
  const pageRequestId = (await Promise.resolve().then(headers).catch(() => null))?.get(CAREER_DETAIL_REQUEST_HEADER);
  const prepared = pageRequestId ? getCareerRequestRead(pageRequestId, locale, slug) : undefined;
  if (prepared && "error" in prepared) throw prepared.error;
  if (prepared && process.env.FERMAT_CAREER_READ_TIMING === "1") {
    console.info(JSON.stringify({ event: "career_detail_web_handoff", at: Date.now() }));
  }
  const payload = prepared?.payload ?? await fetchCareerJobBundle({
    locale, slug, includeSeoAuthority: true, ...(pageRequestId ? { pageRequestId } : {}),
  });
  const job = adaptCareerJobBundle({locale, requestedSlug: slug, payload});
  if (!payload) return null;
  if (!job) throw new Error('CAREER_PAGE_CONTRACT_INVALID');
  const envelope = payload as unknown as Record<string, unknown>;
  const raw = envelope.data && typeof envelope.data === 'object' ? envelope.data as Record<string, unknown> : envelope;
  const filePageResponse = isCareerPageContractVersion(raw.bundle_version) || Object.prototype.hasOwnProperty.call(raw, 'career_page');
  // Historical identity-only aliases redirect before requiring a destination page;
  // Current descriptors must pass the full request/response identity check.
  if (!filePageResponse && job.slug !== slug && normalizeCareerJobSlug(job.slug) === job.slug) {
    permanentRedirect(buildCareerJobFrontendUrl(locale, job.slug));
  }
  const page = normalizeCareerPage(raw.career_page, locale, job.slug);
  if (!page) throw new Error('CAREER_PAGE_CONTRACT_INVALID');
  const currentAuthority = locale === 'zh' || isCareerPageContractVersion(raw.bundle_version);
  if (currentAuthority) validateCareerPageAuthority(raw, page, locale, normalizeCareerJobSlug(slug) ?? slug);
  if (job.slug !== slug) permanentRedirect(buildCareerJobFrontendUrl(locale, job.slug));
  // Ignore any transported independent SEO projection for Current Chinese pages.
  if (locale === 'zh') job.seoSurface = null;
  else if (currentAuthority && job.seoSurface && (job.seoSurface.metadataFingerprint !== page.content.sourceContentSha256 ||
      ![buildCareerJobFrontendUrl(locale, job.slug), `https://fermatmind.com${buildCareerJobFrontendUrl(locale, job.slug)}`].includes(job.seoSurface.canonicalUrl ?? ''))) {
    throw new Error('CAREER_PAGE_SEO_PAIR_INVALID');
  }
  const governance = careerDetailGovernance(raw, page);
  const alternateIndex = currentAuthority && typeof raw.alternate_index_v1 === 'boolean'
    ? raw.alternate_index_v1 : null;
  return {job, page, alternateIndex, governance, restoredIdentity:page.display !== undefined ? careerDisplayIdentity(job.slug, raw.ontology) : null};
});
function isIndexableState(indexState: string | null | undefined): boolean {
  const normalized = String(indexState ?? "").trim().toLowerCase();
  return normalized === "index" || normalized === "indexable" || normalized === "indexed";
}

function robotsAllowIndex(robotsPolicy: string | null | undefined): boolean | null {
  const normalized = String(robotsPolicy ?? "")
    .toLowerCase()
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);

  if (normalized.includes("noindex")) {
    return false;
  }

  return normalized.includes("index") ? true : null;
}

function hasPublishedIndexAuthority(job: CareerJobBundleAdapter): boolean {
  if (job.seoSurface) {
    return (
      job.seoSurface.robotsPolicyExplicit === true &&
      robotsAllowIndex(job.seoSurface.robotsPolicy) === true &&
      job.seoSurface.indexEligible === true &&
      isIndexableState(job.seoSurface.indexState)
    );
  }

  return job.seoContract.indexEligible === true && isIndexableState(job.seoContract.indexState);
}

function hasLocalCareerIndexTrust(job: CareerJobBundleAdapter): boolean {
  const trustReviewed =
    job.trustManifest?.legacyReview.reviewed === true ||
    job.trustManifest?.legacyReview.reviewerStatus === "reviewed" ||
    job.trustManifest?.legacyReview.reviewerStatus === "approved";

  return (
    job.renderState.canRenderAnswerSurface ||
    job.renderState.canRenderOutlookSurface ||
    job.renderState.canRenderFitSurface ||
    (trustReviewed && job.claimPermissions.allow_strong_claim === true)
  );
}

function hasRuntimeProjectionIndexAuthority(job: CareerJobBundleAdapter): boolean {
  const reasonCodes = new Set(job.seoContract.reasonCodes.map((item) => item.trim().toLowerCase()));
  const hasRuntimePublicationAuthority =
    reasonCodes.has("validated_display_asset_backed_release") ||
    reasonCodes.has("release_gate_pass") ||
    reasonCodes.has("runtime_published_navigation_shell");

  return (
    hasPublishedIndexAuthority(job) &&
    reasonCodes.has("runtime_publish_projection") &&
    hasRuntimePublicationAuthority
  );
}

function hasTrustedPublishedIndexAuthority(job: CareerJobBundleAdapter): boolean {
  return (
    hasPublishedIndexAuthority(job) &&
    (job.renderState.canIndexPage || hasLocalCareerIndexTrust(job) || hasRuntimeProjectionIndexAuthority(job))
  );
}


export async function generateMetadata({params}: {params: Promise<Params>}): Promise<Metadata> {
  const {locale: input, slug} = await params;
  const locale = resolveLocale(input);
  const result = await loadCareerJobBundle(locale, slug);
  if (!result) return {title: 'Not Found', robots: {index: false, follow: false}};
  const {job, page} = result;
  const title = page.seo.title ?? page.content.subject.name;
  const description = page.seo.description ?? '';
  // Keep backend URL/index authority, replace every editorial field from the file.
  const seoSurface = job.seoSurface ? {...job.seoSurface, title, description,
    og: {...job.seoSurface.og, title, description},
    twitter: {...job.seoSurface.twitter, title, description}} : null;
  const hasBody = careerPageHasPublicBody(page);
  const publishedIndexAuthority = hasTrustedPublishedIndexAuthority(job);
  const allowsIndex = publishedIndexAuthority && hasBody;
  const bodyPendingFollow = locale === 'zh'
    ? (job.seoContract.robotsPolicy ?? '').split(',').includes('follow')
    : !hasBody && (publishedIndexAuthority ||
      (job.seoSurface?.robotsPolicy ?? '').split(',').map(value => value.trim().toLowerCase()).includes('follow'));
  // Prefer explicit alternate_index_v1 or verified_locales from the single response;
  // only older APIs lacking both require a paired read to verify the translated page.
  const pairedLocale: Locale = locale === 'zh' ? 'en' : 'zh';
  const verifiedAlternate = result.alternateIndex ?? hasVerifiedReciprocalLocale(result.governance, locale, pairedLocale, allowsIndex);
  const alternate = allowsIndex && verifiedAlternate === null
    ? await loadCareerJobBundle(pairedLocale, job.slug).catch(() => null)
    : null;
  const hasEquivalentAlternate = allowsIndex && (verifiedAlternate ??
    (alternate !== null && careerPageHasPublicBody(alternate.page) && hasTrustedPublishedIndexAuthority(alternate.job)));
  const metadata = buildPageMetadata({
    locale,
    pathname: seoSurface?.canonicalPath ?? normalizeCareerBundleCanonicalPath(locale, job.seoContract.canonicalPath, buildCareerJobFrontendUrl(locale, job.slug)),
    title, description, seoSurface,
    explicitIndexGate: {indexEligible: (seoSurface?.indexEligible ?? job.seoContract.indexEligible) === true && allowsIndex, indexState: seoSurface?.indexState || job.seoContract.indexState},
    noindex: !allowsIndex,
    noindexFollow: bodyPendingFollow,
    omitLanguageAlternates: !hasEquivalentAlternate,
    alternatesByLocale: {en: buildCareerJobFrontendUrl('en', job.slug), zh: buildCareerJobFrontendUrl('zh', job.slug), xDefault: buildCareerJobFrontendUrl('en', job.slug)},
  });
  return locale === 'zh' ? {...metadata, title: resolveCareerGuideMetadataTitle(title)} : metadata;
}

export default async function CareerJobDetailPage({params, searchParams}: {params: Promise<Params>; searchParams?: Promise<Record<string,string|string[]|undefined>>}) {
  const {locale: input, slug} = await params;
  const locale = resolveLocale(input);
  const result = await loadCareerJobBundle(locale, slug);
  if (!result) return notFound();
  const {job, page} = result;
  const landingPath = buildCareerJobFrontendUrl(locale, job.slug);
  const attributionParams = extractAttributionParamsFromRecord(await searchParams ?? {});
  const ctaHref = buildCareerDisplayCtaHref({locale, subjectSlug: job.slug, landingPath, attributionParams});
  const restoredSurface = result.restoredIdentity
    ? buildCareerPageDisplaySurface(page, result.restoredIdentity, ctaHref, result.governance.aiLinkEligible)
    : null;
  if (restoredSurface) restoredSurface.careerLinkPaths = await fetchCareerLinkTargets();
  const faq = restoredSurface?.faqItems ?? careerPageFaq(page);
  return <main data-evidence-page-family="career_job_detail" className="min-h-screen bg-slate-50">
    <AnalyticsPageViewTracker eventName={CAREER_TRACKING_EVENTS.jobDetailView} properties={buildCareerAttributionPayload({locale, entrySurface: 'career_job_detail', sourcePageType: 'career_job_detail', targetAction: 'view_surface', landingPath, routeFamily: 'job_detail', subjectKind: 'job_slug', subjectKey: job.slug})} />
    <JsonLd id={`career-job-breadcrumb-${job.slug}`} data={{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:locale === 'zh' ? '职业' : 'Career',item:`https://fermatmind.com/${locale}/career`},{'@type':'ListItem',position:2,name:page.content.subject.name,item:`https://fermatmind.com${landingPath}`}]}} />
    {job.renderState.canRenderStructuredData && job.seoSurface?.structuredDataKeys.includes('Occupation') ? <JsonLd id={`career-job-occupation-${job.slug}`} data={{'@context': 'https://schema.org', '@type': 'Occupation', name: page.content.subject.name, ...(page.content.subject.summary ? {description: page.content.subject.summary} : {}), url: job.seoSurface.canonicalUrl}} /> : null}
    {faq.length ? <JsonLd id={`career-job-display-faq-${job.slug}`} data={buildFAQPageJsonLd(faq)} /> : null}
    {restoredSurface ? <CareerDisplaySurface surface={restoredSurface} rendererRelease={CAREER_RENDERER_RELEASE} ctaAttributionParams={attributionParams} ctaLandingPath={landingPath} breadcrumbItems={[{label:locale === 'zh' ? '首页' : 'Home',href:`/${locale}`},{label:locale === 'zh' ? '职业' : 'Career',href:`/${locale}/career`},{label:page.content.subject.name}]} /> : <CareerPageTemplate page={page} ctaHref={ctaHref} rendererRelease={CAREER_RENDERER_RELEASE} />}
    {careerPageHasPublicBody(page) ? <FixedComparisonPreviewEntry locale={locale} slug={job.slug} /> : null}
    {careerPageHasPublicBody(page) ? <CareerRiasecExploreLink interestAlreadyShown={restoredSurface?.dossierRenderPlan?.source === "content_v3" && restoredSurface.componentOrder.includes("primary_cta")} locale={locale} careerName={page.content.subject.name} href={ctaHref} subjectSlug={job.slug} /> : null}
  </main>;
}
