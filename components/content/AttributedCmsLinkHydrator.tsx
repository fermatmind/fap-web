"use client";

import { cleanEditorialLink, publicContentId, rememberSeoClick, withoutSeoContext } from "@/lib/tracking/seoEntry";
import type { ReactNode } from "react";
import { useEffect, useRef } from "react";
import { trackEvent } from "@/lib/analytics";
import type { DisplayLocale, Locale } from "@/lib/i18n/locales";
import { CAREER94_TEST_SLUG, career94PublicEntryHref, trackCareer94Entry } from "@/lib/career/entryAttribution";
import {
  appendAttributionParamsToHref,
  buildTrackingAttributionPayload,
  extractAttributionParamsFromRecord,
  extractAttributionParamsFromSearchParams,
  readStoredTrackingAttributionPayload,
} from "@/lib/tracking/attribution";
import {
  buildSeoCtaNavigationHref,
  buildSeoCtaTrackingPayload,
  extractTargetTestSlugFromHref,
  publicRiasecLandingPath,
  extractPublicReadingPathFromHref,
  type SeoCtaSourceRouteFamily,
} from "@/lib/tracking/seoCtaAttribution";

type SharedProps = {
  children: ReactNode;
  className?: string;
  sourceRouteFamily: SeoCtaSourceRouteFamily;
  sourceSlug: string;
  sourcePath: string;
  contentId?: string | number | null;
};

type AttributedCmsLinkHydratorProps = SharedProps & (
  | { locale: Locale; career94Only?: false }
  | { locale: DisplayLocale; career94Only: true }
);

const FERMATMIND_ORIGIN = "https://fermatmind.com";
const FERMATMIND_ALLOWED_HOSTS = new Set(["fermatmind.com", "www.fermatmind.com"]);

type SafeCmsHref = {
  href: string;
  pathname: string;
};

function normalizeSafeCmsHref(href: string | null | undefined): SafeCmsHref | null {
  const candidate = String(href ?? "").trim();
  if (!candidate) {
    return null;
  }

  try {
    const parsed = new URL(candidate, FERMATMIND_ORIGIN);
    if (parsed.protocol !== "https:" || !FERMATMIND_ALLOWED_HOSTS.has(parsed.hostname.toLowerCase())
      || parsed.port || parsed.username || parsed.password) {
      return null;
    }

    return {
      href: candidate,
      pathname: parsed.pathname,
    };
  } catch {
    return null;
  }
}

function resolveTrackableCmsHref(anchor: HTMLAnchorElement, locale: Locale): SafeCmsHref | null {
  const originalHref = normalizeSafeCmsHref(anchor.dataset.seoOriginalHref);
  const safeHref = originalHref ?? normalizeSafeCmsHref(anchor.getAttribute("href"));
  if (!safeHref) {
    return null;
  }

  const segments = safeHref.pathname.split("/").filter(Boolean);
  const testsIndex = segments.indexOf("tests");
  const testSlug = extractTargetTestSlugFromHref(safeHref.pathname);
  const publicTest = testSlug && segments[0] === locale && testsIndex === 1 && segments.length === 3;
  if (!publicTest && !extractPublicReadingPathFromHref(safeHref.href, locale)) {
    return null;
  }

  return safeHref;
}

export function AttributedCmsLinkHydrator({
  children,
  className,
  locale,
  sourceRouteFamily,
  sourceSlug,
  sourcePath,
  contentId,
  career94Only,
}: AttributedCmsLinkHydratorProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof window === "undefined") {
      return;
    }

    const currentPath = `${window.location.pathname}${window.location.search}`;
    let genericAttribution: ReturnType<typeof extractAttributionParamsFromSearchParams> | undefined;
    const readGenericAttribution = () => {
      genericAttribution ??= {
        ...extractAttributionParamsFromRecord(readStoredTrackingAttributionPayload(currentPath)),
        ...extractAttributionParamsFromSearchParams(new URLSearchParams(window.location.search)),
      };
      return genericAttribution;
    };

    const hydrate = () => {
      for (const anchor of Array.from(root.querySelectorAll<HTMLAnchorElement>("a[href]"))) {
        const href = anchor.getAttribute("href") ?? "";
        const career94Href = career94PublicEntryHref(href, locale);
        if (career94Href) {
          if (href !== career94Href) anchor.setAttribute("href", career94Href);
          continue;
        }
        if (career94Only) continue;
        const originalHref = resolveTrackableCmsHref(anchor, locale);
        if (!originalHref) {
          continue;
        }

        const targetTestSlug = extractTargetTestSlugFromHref(originalHref.pathname);
        anchor.dataset.seoOriginalHref = originalHref.href;
        anchor.dataset.seoCtaAttributed = "true";
        if (cleanEditorialLink(sourcePath, originalHref.href)) {
          const clean = publicRiasecLandingPath(originalHref.href, locale) ?? withoutSeoContext(originalHref.href);
          if (href !== clean) anchor.setAttribute("href", clean);
          continue;
        }
        anchor.setAttribute(
          "href",
          publicRiasecLandingPath(originalHref.href, locale) ?? buildSeoCtaNavigationHref({
            locale,
            sourceRouteFamily,
            sourceSlug,
            sourcePath,
            contentId,
            href: originalHref.href,
            ctaId: `cms_content_${targetTestSlug ?? "reading_link"}`,
            ...(!targetTestSlug ? { targetAction: "read_related_content" } : {}),
            targetTestSlug,
            attributionParams: readGenericAttribution(),
          })
        );
      }
    };
    hydrate();
    // Curated edges can arrive after Suspense streams the article shell.
    const observer = new MutationObserver(hydrate);
    observer.observe(root, { childList: true, subtree: true });
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const anchor = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor || !root.contains(anchor)) return;
      const href = anchor.getAttribute("href") ?? "";
      if (career94PublicEntryHref(href, locale)) {
        if (sourceRouteFamily !== "article_detail") return;
        if (!anchor.hasAttribute("data-career94-entry-link")) {
          trackCareer94Entry(event, anchor, {
            locale, sourceRouteFamily, sourceSlug, sourcePath, contentId, href, ctaId: `cms_content_${CAREER94_TEST_SLUG}`,
          });
        }
        return;
      }
      if (career94Only) return;
      const safeHref = resolveTrackableCmsHref(anchor, locale);
      const targetTestSlug = safeHref ? extractTargetTestSlugFromHref(safeHref.pathname) : null;
      if (!safeHref) return;
      if (!targetTestSlug) {
        if (!event.defaultPrevented && cleanEditorialLink(sourcePath, safeHref.href)) {
          trackEvent("continue_exploration", {
            locale, source_slug: sourceSlug, source_page_type: sourceRouteFamily, content_id: contentId,
            entry_surface: sourceRouteFamily + "_seo_cta",
            action_category: "read_related_content", cta_id: "cms_content_reading_link",
            landing_path: sourcePath.split("?")[0], target_path: safeHref.pathname,
          });
        }
        return;
      }
      const attributionParams = readGenericAttribution();
      if (cleanEditorialLink(sourcePath, safeHref.href)) {
        rememberSeoClick(event, anchor, buildSeoCtaNavigationHref({
          locale, sourceRouteFamily, sourceSlug, sourcePath, contentId, href: safeHref.href,
          targetTestSlug, ctaId: `cms_content_${targetTestSlug}`, attributionParams,
        }));
      }
      if (sourceRouteFamily !== "article_detail") return;
      trackEvent("article_to_test_click", {
        ...publicContentId(sourcePath, safeHref.href, contentId),
        ...buildSeoCtaTrackingPayload({
          locale, sourceRouteFamily, sourceSlug, sourcePath: appendAttributionParamsToHref(sourcePath, attributionParams), contentId,
          href: safeHref.pathname, targetTestSlug, ctaId: `cms_content_${targetTestSlug}`,
          attributionPayload: buildTrackingAttributionPayload(attributionParams, { landingPath: sourcePath, currentPath }),
        }),
      });
    };
    root.addEventListener("click", onClick);
    return () => {
      observer.disconnect();
      root.removeEventListener("click", onClick);
    };
  }, [career94Only, contentId, locale, sourcePath, sourceRouteFamily, sourceSlug]);

  return (
    <div ref={rootRef} className={className}>
      {children}
    </div>
  );
}
