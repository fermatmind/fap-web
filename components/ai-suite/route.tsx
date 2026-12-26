import type { Metadata } from "next";

import { CANONICAL_SITE_URL, isConfiguredStagingSiteUrl } from "@/lib/site";
import {
  buildProductionSeoMetadata,
  ALL_AI_SUITE_SLUGS,
  buildToolPath,
  isVisionToolSlug,
} from "@/lib/ai-suite/registry/tools";
import type {
  AiSuiteSlug,
  ProductionLocale,
} from "@/lib/ai-suite/schemas/types";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildWebPageJsonLd } from "@/lib/seo/generateSchema";
import { ToolLandingPage } from "./ToolLandingPage";
import type { ToolPageProps } from "./types";
import directory from "@/content/ai-suite/job-index.json";
import { packs } from "./packs";
function read(locale: ProductionLocale, slug: AiSuiteSlug): ToolPageProps {
  const source = packs[locale];
  const page = source.guide.pages[slug];
  const shared =
    page && "methodHeading" in page
      ? { ...source.guide.shared, method: page.methodHeading }
      : source.guide.shared;
  return {
    locale,
    toolPack: source[slug] as unknown as ToolPageProps["toolPack"],
    sharedPack: source.shared,
    directory: slug === "will-ai-replace-my-job" ? directory : undefined,
    guide: page
      ? ({ page, shared } as ToolPageProps["guide"])
      : undefined,
    allToolTitles: Object.fromEntries(
      ALL_AI_SUITE_SLUGS.map((s) => [s, source[s].hero.h1]),
    ),
  };
}
export function aiRoute(locale: ProductionLocale, slug: AiSuiteSlug) {
  return {
    generateMetadata(): Metadata {
      const { title, description } = packs[locale][slug].seo;
      const m = buildProductionSeoMetadata(locale, slug, title, description);
      const image =
        CANONICAL_SITE_URL + "/ai-suite/og/" + locale + "-" + slug + ".jpg";
      const index = !isConfiguredStagingSiteUrl();
      return {
        title,
        description,
        robots: { index, follow: index },
        alternates: { canonical: m.canonical, languages: m.alternates },
        openGraph: {
          title,
          description,
          url: m.canonical,
          type: "website",
          images: [{ url: image, width: 1200, height: 630, alt: title }],
        },
        twitter: {
          card: "summary_large_image",
          title,
          description,
          images: [image],
        },
      };
    },
    Page() {
      const landing = <ToolLandingPage {...read(locale, slug)} />;
      if (!isVisionToolSlug(slug)) return landing;
      const { seo, hero } = packs[locale][slug];
      const page = buildWebPageJsonLd({
        path: buildToolPath(locale, slug),
        locale,
        title: seo.title,
        description: seo.description,
      });
      return (
        <>
          <JsonLd id="vision-webpage" data={{
            ...page,
            mainEntity: {
              "@type": "WebApplication",
              "@id": page.url + "#application",
              name: hero.h1,
              url: page.url,
              inLanguage: page.inLanguage,
            },
          }} />
          {landing}
        </>
      );
    },
  };
}
