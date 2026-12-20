import { JUNG_TEST_PATH, JUNG_TEST_SLUG, jungAssessmentForSlug, jungLandingCopy } from "@/lib/tests/freeAssessmentLanding";
import { buildApiUrl } from "@/lib/api-base";
import { PUBLIC_API_CACHE_OPTIONS } from "@/lib/publicApiCache";
import { shouldIncludeInSitemap } from "@/lib/seo/indexingPolicy";
import {
  getIqSeoRampAuthorityForLocale,
  isIqSeoRampDiscoverable,
} from "@/lib/seo/iqSeoRampAuthority";
import { isRetiredJungAssessment, filterVisiblePublicTestEntries } from "@/lib/tests/publicTestEntryVisibility";
import { IQ_LAUNCH_CANONICAL_SLUG } from "@/lib/seo/testDetailAuthority";
import type { DisplayLocale, Locale } from "@/lib/i18n/locales";

type BackendScaleCatalogItem = {
  slug?: unknown;
  title?: unknown;
  title_i18n?: unknown;
  description?: unknown;
  scale_code?: unknown;
  highlight_excerpt_i18n?: unknown;
  is_public?: unknown;
  is_active?: unknown;
  is_indexable?: unknown;
};

export type BackendDiscoverabilityTestEntry = {
  locale: DisplayLocale;
  slug: string;
  path: string;
  title: string;
  description: string;
  scaleCode: string;
  highlightExcerptI18n: Record<string, string>;
  sitemapEligible?: boolean;
  llmsEligible?: boolean;
  llmsFullEligible?: boolean;
  jsonLdEligible?: boolean;
};

const TEST_CATALOG_LOCALES: Array<{ locale: Locale; apiLocale: string }> = [
  { locale: "en", apiLocale: "en" },
  { locale: "zh", apiLocale: "zh-CN" },
];

function cleanString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function cleanStringRecord(value: unknown): Record<string, string> {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return {};
  }

  return Object.fromEntries(
    Object.entries(value)
      .map(([key, recordValue]) => [key, cleanString(recordValue)] as const)
      .filter(([, recordValue]) => recordValue.length > 0)
  );
}

function isPublicIndexableCatalogItem(item: BackendScaleCatalogItem): boolean {
  return item.is_public !== false && item.is_active !== false && item.is_indexable !== false;
}

function localizedTitle(item: BackendScaleCatalogItem, locale: Locale): string {
  const titleI18n = cleanStringRecord(item.title_i18n);
  const fallbackTitle = cleanString(item.title);

  if (locale === "zh") {
    return titleI18n.zh || titleI18n["zh-CN"] || titleI18n.en || fallbackTitle;
  }

  return titleI18n.en || titleI18n.zh || titleI18n["zh-CN"] || fallbackTitle;
}

function normalizeCatalogItem(
  item: BackendScaleCatalogItem,
  locale: Locale,
  iqSeoRampAuthority: Awaited<ReturnType<typeof getIqSeoRampAuthorityForLocale>>
): BackendDiscoverabilityTestEntry | null {
  const raw = cleanString(item.slug).toLowerCase();
  const slug = raw === "jung-cognitive-functions" && item.scale_code === "JUNG_COGNITIVE_FUNCTIONS" ? "jung-cognitive-functions-test" : raw;
  if (!slug || isRetiredJungAssessment(slug) || !isPublicIndexableCatalogItem(item)) {
    return null;
  }

  const jung = jungAssessmentForSlug(slug) ? jungLandingCopy(locale) : null;
  const path = `/${locale}${jung ? JUNG_TEST_PATH : `/tests/${slug}`}`;
  if (!shouldIncludeInSitemap(path)) {
    return null;
  }

  const scaleCode = cleanString(item.scale_code);
  const iq = slug === IQ_LAUNCH_CANONICAL_SLUG && iqSeoRampAuthority?.formCode === "IQ_MIXED_52"
    ? iqSeoRampAuthority : null;
  const title = iq?.metaTitle ?? jung?.searchTitle ?? localizedTitle(item, locale);
  const description = iq?.metaDescription ?? jung?.intro ?? cleanString(item.description);
  if (!isIqSeoRampDiscoverable({
    slug,
    scaleCode,
    title,
    description,
    authority: iqSeoRampAuthority,
    surface: "llms",
  })) {
    return null;
  }

  return {
    locale,
    slug: jung ? JUNG_TEST_SLUG : slug,
    path,
    title,
    description,
    scaleCode,
    highlightExcerptI18n: cleanStringRecord(item.highlight_excerpt_i18n),
    sitemapEligible: iqSeoRampAuthority?.testSlug === slug ? iqSeoRampAuthority.sitemapEligible === true : undefined,
    llmsEligible: iqSeoRampAuthority?.testSlug === slug ? iqSeoRampAuthority.llmsEligible === true : undefined,
    llmsFullEligible: slug === IQ_LAUNCH_CANONICAL_SLUG ? isIqSeoRampDiscoverable({
      slug, scaleCode, title, description, authority: iqSeoRampAuthority, surface: "llms-full",
    }) : undefined,
    jsonLdEligible: iqSeoRampAuthority?.testSlug === slug ? iqSeoRampAuthority.jsonLdEligible === true : undefined,
  };
}

async function fetchBackendCatalogItems(
  apiLocale: string,
  options: { signal?: AbortSignal } = {}
): Promise<BackendScaleCatalogItem[]> {
  const response = await fetch(buildApiUrl(`/v0.3/scales/catalog?locale=${encodeURIComponent(apiLocale)}`), {
    headers: {
      Accept: "application/json",
      "X-FAP-Locale": apiLocale,
    },
    signal: options.signal,
    ...PUBLIC_API_CACHE_OPTIONS,
  });

  if (!response.ok) {
    return [];
  }

  const payload = (await response.json().catch(() => null)) as { items?: unknown } | null;
  const items = Array.isArray(payload?.items) ? payload.items : [];

  return items.filter((item): item is BackendScaleCatalogItem => Boolean(item && typeof item === "object"));
}

export async function listBackendDiscoverabilityTestEntries(
  options: { signal?: AbortSignal } = {}
): Promise<BackendDiscoverabilityTestEntry[]> {
  const entries = await Promise.all(
    TEST_CATALOG_LOCALES.map(async ({ locale, apiLocale }) => {
      const [items, iqSeoRampAuthority] = await Promise.all([
        fetchBackendCatalogItems(apiLocale, options).catch(() => []),
        getIqSeoRampAuthorityForLocale(locale).catch(() => null),
      ]);

      return {
        hasPublicIq: items.some(item => item.slug === IQ_LAUNCH_CANONICAL_SLUG && isPublicIndexableCatalogItem(item)),
        tests: filterVisiblePublicTestEntries(
          items
            .map((item) => normalizeCatalogItem(item, locale, iqSeoRampAuthority))
            .filter((item): item is BackendDiscoverabilityTestEntry => item !== null)
        ),
      };
    })
  );

  const dedupedByPath = new Map<string, BackendDiscoverabilityTestEntry>();
  for (const entry of entries.flatMap(group => group.tests)) {
    dedupedByPath.set(entry.path, entry);
  }

  // The scale catalog only supports en/zh-CN. Taiwan owns its copy and both flags.
  if (entries.some(group => group.hasPublicIq) && !options.signal?.aborted) {
    const authority = await getIqSeoRampAuthorityForLocale("zh-TW");
    const slug = IQ_LAUNCH_CANONICAL_SLUG;
    const title = authority?.metaTitle ?? "";
    const description = authority?.metaDescription ?? "";
    const candidate = { slug, title, description, authority };
    if (authority?.formCode === "IQ_MIXED_52" && shouldIncludeInSitemap(authority.canonicalPath)
      && isIqSeoRampDiscoverable({ ...candidate, surface: "llms" })) {
      dedupedByPath.set(authority.canonicalPath, {
        locale: "zh-TW", path: authority.canonicalPath, title, description, slug,
        scaleCode: authority.scaleCode, highlightExcerptI18n: {},
        llmsEligible: true, llmsFullEligible: isIqSeoRampDiscoverable({ ...candidate, surface: "llms-full" }),
      });
    }
  }

  return [...dedupedByPath.values()].sort((left, right) => left.path.localeCompare(right.path));
}
