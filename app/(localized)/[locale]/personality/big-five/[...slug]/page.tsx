import { withTraditionalPersonalityLanguageAlternates } from "@/lib/seo/personalityLanguageAlternates";
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { SevenSinsContextLink } from "@/components/questionnaires/SevenSinsExploreLink";
import { Breadcrumb } from "@/components/breadcrumb/Breadcrumb";
import { PublicContentAssetRenderer } from "@/components/personality/PublicContentAssetRenderer";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  type PersonalityPublicContentAsset,
  withBigFiveVisibleAuthorityJsonLd,
} from "@/lib/cms/personality-public-content-assets";
import { getBigFivePublicContentAsset } from "@/lib/cms/personalityPublicAssetLoader";
import { resolveLocale } from "@/lib/i18n/getDict";
import type { Locale } from "@/lib/i18n/locales";
import {
  buildBigFivePublicContentPath,
  resolveBigFiveLegacyRedirectPath,
  resolveBigFivePublicRouteEntry,
} from "@/lib/personality/bigFivePublicRoutes";
import { buildBreadcrumbJsonLd, buildCollectionPageJsonLd, buildFAQPageJsonLd, buildWebPageJsonLd } from "@/lib/seo/generateSchema";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";

const sevenSinsFacetLinks: Record<string, { sectionId: string; label: string }> = {
  modesty: { sectionId: "section-06-b59adce3ff", label: "explore pride and humility in the seven sins and virtues quiz" },
  anger: { sectionId: "section-06-a0249b5461", label: "try the quiz on everyday reactions and virtues" },
  "self-discipline": { sectionId: "section-06-84c31a726f", label: "explore starting and follow-through in the sins and virtues quiz" },
};

type DimensionPageParams = {
  locale: string;
  slug: string[];
};

function localizedBigFiveLabel(locale: Locale): string {
  return locale === "zh" ? "大五人格" : "Big Five";
}

function robotsAllowsFollow(robots: string): boolean {
  return !robots.toLowerCase().split(",").map((part) => part.trim()).includes("nofollow");
}

function robotsAllowsIndex(asset: PersonalityPublicContentAsset): boolean {
  const robots = asset.robots.toLowerCase().split(",").map((part) => part.trim());

  return asset.indexEligible === true && !robots.includes("noindex");
}

function alternatePath(assetPath: string | null | undefined, fallback: string): string {
  return assetPath && assetPath.startsWith("/") ? assetPath : fallback;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<DimensionPageParams>;
}): Promise<Metadata> {
  const { locale: localeParam, slug } = await params;
  const locale = resolveLocale(localeParam);
  const legacyRedirectPath = resolveBigFiveLegacyRedirectPath(locale, slug);
  if (legacyRedirectPath) {
    permanentRedirect(legacyRedirectPath);
  }

  const entry = resolveBigFivePublicRouteEntry(slug);
  if (!entry) {
    notFound();
  }

  const asset = await getBigFivePublicContentAsset(locale, entry);
  if (!asset) {
    notFound();
  }

  const pathname = buildBigFivePublicContentPath(locale, entry);
  const shouldIndex = robotsAllowsIndex(asset);
  const metadata = withTraditionalPersonalityLanguageAlternates(buildPageMetadata({
    locale,
    pathname,
    canonicalCandidate: asset.canonicalPath,
    title: asset.seo.title,
    description: asset.seo.description,
    noindex: !shouldIndex,
    noindexFollow: robotsAllowsFollow(asset.robots),
    explicitIndexGate: {
      indexEligible: asset.indexEligible,
      indexState: shouldIndex ? "indexed" : "noindex",
    },
    alternatesByLocale: {
      en: alternatePath(asset.hreflang.en, buildBigFivePublicContentPath("en", entry)),
      zh: alternatePath(asset.hreflang["zh-CN"], buildBigFivePublicContentPath("zh", entry)),
      xDefault: alternatePath(asset.hreflang.en, buildBigFivePublicContentPath("en", entry)),
    },
  }), asset.traditionalLanguageAlternates);
  return { ...metadata, twitter: { ...metadata.twitter, card: "summary" } };
}

export default async function BigFiveDimensionPage({
  params,
}: {
  params: Promise<DimensionPageParams>;
}) {
  const { locale: localeParam, slug } = await params;
  const locale = resolveLocale(localeParam);
  const legacyRedirectPath = resolveBigFiveLegacyRedirectPath(locale, slug);
  if (legacyRedirectPath) {
    permanentRedirect(legacyRedirectPath);
  }

  const entry = resolveBigFivePublicRouteEntry(slug);
  if (!entry) {
    notFound();
  }

  const asset = await getBigFivePublicContentAsset(locale, entry);
  if (!asset) {
    notFound();
  }

  const pathname = buildBigFivePublicContentPath(locale, entry);
  const contextLink = locale === "en" && entry.entityType === "facet_detail" ? sevenSinsFacetLinks[entry.code] : undefined;
  const personalityHref = `/${locale}/personality`;
  const hubHref = buildBigFivePublicContentPath(locale, { entityType: "hub", code: "big-five", routeSlug: "", pathSuffix: "" });
  const breadcrumbItems = [
    { name: locale === "zh" ? "人格" : "Personality", path: personalityHref },
    { name: localizedBigFiveLabel(locale), path: hubHref },
    { name: asset.title, path: pathname },
  ];
  const visibleFaq = asset.faq.filter((item) => item.question && item.answer);
  const pageJsonLd = asset.schemaRuntimeEligible
    ? withBigFiveVisibleAuthorityJsonLd(
        asset.entityType === "hub" || asset.entityType === "facet_hub"
          ? buildCollectionPageJsonLd({
              path: pathname,
              title: asset.title,
              description: asset.seo.description || asset.summary,
              locale,
            })
          : buildWebPageJsonLd({
              path: pathname,
              title: asset.title,
              description: asset.seo.description || asset.summary,
              locale,
            }),
        asset
      )
    : null;

  return (
    <>
      {pageJsonLd ? <JsonLd id="big-five-dimension-page-jsonld" data={pageJsonLd} /> : null}
      {asset.schemaRuntimeEligible ? (
        <JsonLd id="big-five-dimension-breadcrumb-jsonld" data={buildBreadcrumbJsonLd(breadcrumbItems)} />
      ) : null}
      {asset.schemaRuntimeEligible && visibleFaq.length > 0 ? (
        <JsonLd id="big-five-dimension-faq-jsonld" data={buildFAQPageJsonLd(visibleFaq)} />
      ) : null}
      <div className="border-b border-[var(--fm-border)] bg-[var(--fm-surface)] px-5 py-4 md:px-8">
        <div className="mx-auto max-w-6xl">
          <Breadcrumb
            items={[
              { label: locale === "zh" ? "人格" : "Personality", href: personalityHref },
              { label: localizedBigFiveLabel(locale), href: hubHref },
              { label: asset.title },
            ]}
          />
        </div>
      </div>
      <PublicContentAssetRenderer asset={asset} locale={locale} sectionSupplement={contextLink && {
        sectionId: contextLink.sectionId,
        content: <p className="mt-4"><SevenSinsContextLink label={contextLink.label} />.</p>,
      }} />
    </>
  );
}
