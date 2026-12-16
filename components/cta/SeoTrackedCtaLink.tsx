"use client";

import { cleanEditorialLink, publicContentId, rememberSeoClick, withoutSeoContext } from "@/lib/tracking/seoEntry";
import type { ComponentProps } from "react";
import { useMemo, type MouseEventHandler } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { career94PublicEntryHref, trackCareer94Entry } from "@/lib/career/entryAttribution";
import { TrackedEntryCtaLink } from "@/components/analytics/TrackedEntryCtaLink";
import {
  appendAttributionParamsToHref,
  buildTrackingAttributionPayload,
  extractAttributionParamsFromRecord,
  captureAttributionFromLocation,
  extractAttributionParamsFromSearchParams,
  readStoredTrackingAttributionPayload,
  type TrackingAttributionPayload,
} from "@/lib/tracking/attribution";
import {
  buildSeoCtaNavigationHref,
  publicRiasecLandingPath,
  buildSeoCtaTrackingPayload,
  type SeoCtaAttributionInput,
} from "@/lib/tracking/seoCtaAttribution";

type SeoTrackedCtaLinkProps = Omit<ComponentProps<typeof Link>, "href"> &
  SeoCtaAttributionInput & {
    href: string;
  };

type Career94EntryLinkProps = Omit<SeoTrackedCtaLinkProps, "locale"> & { locale: DisplayLocale };

export function Career94EntryLink({
  href, locale, sourceRouteFamily, sourceSlug, sourcePath, contentId, topicId, translationGroupId, ctaId,
  ctaPriority, targetAction, targetTestSlug, formCode, scaleCode, attributionPayload, onClick, ...props
}: Career94EntryLinkProps) {
  const destination = career94PublicEntryHref(href, locale);
  return (
    <Link {...props} href={destination ?? href} data-career94-entry-link="" prefetch={props.prefetch ?? false}
      onClick={event => {
        onClick?.(event);
        if (destination && !event.defaultPrevented) {
          trackCareer94Entry(event.nativeEvent, event.currentTarget, {
            href, locale, sourceRouteFamily, sourceSlug, sourcePath, contentId, topicId, translationGroupId, ctaId,
            ctaPriority, targetAction, targetTestSlug, formCode, scaleCode, attributionPayload,
          });
        }
      }}
    />
  );
}

export function SeoTrackedCtaLink(props: SeoTrackedCtaLinkProps) {
  return career94PublicEntryHref(props.href, props.locale)
    ? <Career94EntryLink {...props} />
    : <GenericSeoTrackedCtaLink {...props} />;
}

function GenericSeoTrackedCtaLink({
  locale,
  sourceRouteFamily,
  sourceSlug,
  contentId,
  topicId,
  translationGroupId,
  sourcePath,
  href,
  ctaId,
  ctaPriority,
  targetAction,
  targetTestSlug,
  formCode,
  scaleCode,
  attributionPayload,
  onClick,
  ...props
}: SeoTrackedCtaLinkProps) {
  const pathname = usePathname() ?? sourcePath;
  const searchParams = useSearchParams();
  const routerSearch = searchParams.toString();
  const browserSearch = typeof window === "undefined" ? "" : window.location.search.replace(/^\?/, "");
  const search = routerSearch || browserSearch;

  const searchAttributionParams = useMemo(
    () => extractAttributionParamsFromSearchParams(new URLSearchParams(search)),
    [search]
  );
  const storedAttributionPayload = useMemo<TrackingAttributionPayload>(
    () => readStoredTrackingAttributionPayload(`${pathname}${search ? `?${search}` : ""}`),
    [pathname, search]
  );
  const storedAttributionParams = useMemo(
    () => extractAttributionParamsFromRecord(storedAttributionPayload),
    [storedAttributionPayload]
  );
  const attributionParams = useMemo(
    () => ({
      ...storedAttributionParams,
      ...searchAttributionParams,
    }),
    [searchAttributionParams, storedAttributionParams]
  );
  const sourcePathWithAttribution = useMemo(
    () => appendAttributionParamsToHref(sourcePath, attributionParams),
    [attributionParams, sourcePath]
  );
  const currentPathWithAttribution = useMemo(
    () => appendAttributionParamsToHref(pathname, attributionParams),
    [attributionParams, pathname]
  );
  const riasecPath = publicRiasecLandingPath(href, locale);
  const resolvedHref = useMemo(
    () => buildSeoCtaNavigationHref({
      locale,
      sourceRouteFamily,
      sourceSlug,
      contentId,
      topicId,
      translationGroupId,
      sourcePath: sourcePathWithAttribution,
      href,
      ctaId,
      ctaPriority,
      targetAction,
      targetTestSlug,
      attributionParams,
    }),
    [
      attributionParams,
      contentId,
      ctaPriority,
      ctaId,
      href,
      locale,
      sourcePathWithAttribution,
      sourceRouteFamily,
      sourceSlug,
      targetAction,
      targetTestSlug,
      translationGroupId,
      topicId,
    ]
  );
  const liveAttributionPayload = useMemo(
    () => ({
      ...attributionPayload,
      ...buildTrackingAttributionPayload(attributionParams, {
        landingPath: sourcePathWithAttribution,
        currentPath: currentPathWithAttribution,
      }),
    }),
    [attributionParams, attributionPayload, currentPathWithAttribution, sourcePathWithAttribution]
  );
  const eventProperties = buildSeoCtaTrackingPayload({
    locale,
    sourceRouteFamily,
    sourceSlug,
    contentId,
    topicId,
    translationGroupId,
    sourcePath: sourcePathWithAttribution,
    href,
    ctaId,
    ctaPriority,
    targetAction,
    targetTestSlug,
    formCode,
    scaleCode,
    attributionPayload: liveAttributionPayload,
  });
  const clean = cleanEditorialLink(sourcePath, href);
  const handleClick: MouseEventHandler<HTMLAnchorElement> = (event) => {
    const safeSearchParams = new URLSearchParams();
    for (const [key, value] of Object.entries(attributionParams)) {
      if (value) {
        safeSearchParams.set(key, value);
      }
    }
    const safeSearch = safeSearchParams.toString();
    captureAttributionFromLocation({
      pathname,
      search: safeSearch ? `?${safeSearch}` : "",
      referrer: typeof document !== "undefined" ? document.referrer : undefined,
    });
    onClick?.(event);
    if (clean) rememberSeoClick(event.nativeEvent, event.currentTarget, resolvedHref);
  };

  return (
    <TrackedEntryCtaLink
      {...props}
      href={riasecPath ?? (clean ? withoutSeoContext(href) : resolvedHref)}
      eventName={sourceRouteFamily === "article_detail" ? "article_to_test_click" : riasecPath ? "continue_exploration" : "start_attempt"}
      eventProperties={{ ...eventProperties, ...publicContentId(sourcePath, href, contentId) }}
      onClick={handleClick}
    />
  );
}
