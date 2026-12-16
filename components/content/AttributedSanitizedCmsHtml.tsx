"use client";

import { cleanEditorialLink, withoutSeoContext } from "@/lib/tracking/seoEntry";
import { cleanCareer94AnchorsInSanitizedHtml } from "@/lib/career/entryAttribution";
import { useMemo } from "react";
import { prepareArticleHtml, sanitizeCmsHtml, type CmsHtmlSanitizeOptions } from "@/lib/cms/sanitizeCmsRichText";
import { AttributedCmsLinkHydrator } from "@/components/content/AttributedCmsLinkHydrator";
import type { Locale } from "@/lib/i18n/locales";
import type { SeoCtaSourceRouteFamily } from "@/lib/tracking/seoCtaAttribution";

type AttributedSanitizedCmsHtmlProps = {
  className?: string;
  html: string;
  locale: Locale;
  sourceRouteFamily: SeoCtaSourceRouteFamily;
  sourceSlug: string;
  sourcePath: string;
  contentId?: string | number | null;
  internalLinkLabels?: CmsHtmlSanitizeOptions["internalLinkLabels"];
  editorialHeadingAnchors?: boolean;
  minimumHeadingLevel?: CmsHtmlSanitizeOptions["minimumHeadingLevel"];
};

export function AttributedSanitizedCmsHtml({
  className,
  html,
  locale,
  sourceRouteFamily,
  sourceSlug,
  sourcePath,
  contentId,
  internalLinkLabels,
  minimumHeadingLevel,
  editorialHeadingAnchors,
}: AttributedSanitizedCmsHtmlProps) {
  const sanitizedHtml = useMemo(
    () => {
      const sanitized = editorialHeadingAnchors
        ? prepareArticleHtml(html, locale).html
        : sanitizeCmsHtml(html, { internalLinkLabels, locale, minimumHeadingLevel });
      const markup = sourceRouteFamily === "article_detail" ? cleanCareer94AnchorsInSanitizedHtml(sanitized, locale) : sanitized;
      // Work only on already-sanitized attributes. Keep functional queries and anchors.
      return markup.replace(/<a(?=\s|>)(?:[^"'<>]|"[^"]*"|'[^']*')*>/giu, tag =>
        tag.replace(/(\s[\w:.-]+)="([^"]*)"/gu, (attribute, name: string, value: string) => {
          if (name !== " href" || !value.includes("entry_surface=")) return attribute;
          const href = value.replaceAll("&amp;", "&");
          if (!cleanEditorialLink(sourcePath, href)) return attribute;
          return name + '="' + withoutSeoContext(href).replaceAll("&", "&amp;").replaceAll('"', "&quot;") + '"';
        }),
      );
    },
    [html, internalLinkLabels, locale, minimumHeadingLevel, editorialHeadingAnchors, sourceRouteFamily, sourcePath]
  );

  return (
    <AttributedCmsLinkHydrator
      className={className}
      locale={locale}
      sourceRouteFamily={sourceRouteFamily}
      sourceSlug={sourceSlug}
      sourcePath={sourcePath}
      contentId={contentId}
    >
      <div dangerouslySetInnerHTML={{ __html: sanitizedHtml }} />
    </AttributedCmsLinkHydrator>
  );
}
