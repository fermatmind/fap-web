import { canonicalUrl } from "@/lib/site";
import { IQ_PUBLIC_SLUG } from "@/lib/iq/constants";
import { assessmentLandingKind, getLocalizedLanding } from "@/lib/tests/localized-landings";
import { DeferredCookieBanner } from "@/components/legal/DeferredCookieBanner";
import { MBTI_ENTRY_TEST_SLUG } from "@/lib/mbti/entryTracking";
import { traditionalSearchMetadata } from "@/lib/seo/traditionalSearchMetadata";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TestLandingPage, { generateMetadata as sourceMetadata } from "@/app/(localized)/[locale]/tests/[slug]/page";
import { resolveCanonicalSlug } from "@/lib/assessmentSlugMap";
import { NOINDEX_ROBOTS } from "@/lib/seo/noindex";
import { getAssessmentLandingUi } from "@/lib/tests/assessmentLandingUi";
import { isCoreAssessmentSlug } from "@/lib/tests/coreAssessmentSlugs";
import { JUNG_TEST_SLUG, jungAssessmentForSlug } from "@/lib/tests/freeAssessmentLanding";
import { loadTraditionalAssessmentText } from "@/lib/tests/traditionalAssessmentDisplay";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (slug !== JUNG_TEST_SLUG && !isCoreAssessmentSlug(slug)) return { robots: NOINDEX_ROBOTS };
  if (slug === JUNG_TEST_SLUG || jungAssessmentForSlug(resolveCanonicalSlug(slug))) {
    return sourceMetadata({ params: Promise.resolve({ locale: "zh-TW", slug }) });
  }
  if (resolveCanonicalSlug(slug) === IQ_PUBLIC_SLUG) {
    return sourceMetadata({ params: Promise.resolve({ locale: "zh-TW", slug }), searchParams });
  }
  const source = await sourceMetadata({ params: Promise.resolve({ locale: "zh", slug }) });
  const translate = await loadTraditionalAssessmentText();
  const title = typeof source.title === "string" ? source.title : source.title && "absolute" in source.title ? source.title.absolute : undefined;
  const canonicalSlug = resolveCanonicalSlug(slug);
  const canonicalPath = `/zh-TW/tests/${canonicalSlug}`;
  const localizedKind = assessmentLandingKind(canonicalSlug);
  const profile = localizedKind ? getLocalizedLanding("zh-TW", localizedKind) : null;
  const searchCopy = getAssessmentLandingUi(canonicalSlug, "zh")?.traditionalSearchCopy;
  const localizedTitle = profile?.seoTitle ?? searchCopy?.title ?? (title ? translate(title) : undefined);
  const localizedDescription = profile?.seoDescription ?? searchCopy?.description
    ?? (typeof source.description === "string" ? translate(source.description) : undefined);
  return traditionalSearchMetadata(canonicalPath, {
    title: localizedTitle,
    description: localizedDescription,
    alternates: { canonical: canonicalPath },
    robots: NOINDEX_ROBOTS,
    openGraph: {...source.openGraph, title: localizedTitle, description: localizedDescription,
      url: canonicalUrl(canonicalPath), locale: "zh_TW"},
    twitter: {...source.twitter, title: localizedTitle, description: localizedDescription},
  });
}

export default async function TraditionalAssessmentLandingPage({ params, searchParams }: Props) {
  const { slug } = await params;
  if (slug !== JUNG_TEST_SLUG && !isCoreAssessmentSlug(slug)) return notFound();
  const landing = await TestLandingPage({ params: Promise.resolve({ locale: "zh-TW", slug }), searchParams });
  return slug === MBTI_ENTRY_TEST_SLUG ? <>{landing}<DeferredCookieBanner locale="zh" traditional /></> : landing;
}
