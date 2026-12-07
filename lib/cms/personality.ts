import { usesMbtiRichReader } from "@/lib/personality/mbtiReaderRelease";
import { normalizeTraditionalPersonalityLanguageAlternates, type TraditionalPersonalityLanguageAlternates } from "@/lib/personality/traditionalLanguageAlternates";
import { ApiError, apiClient } from "@/lib/api-client";
import type { AnswerSurfaceRaw, LandingSurfaceRaw, SeoSurfaceRaw } from "@/lib/api/v0_3";
import { normalizeAnswerSurface, type AnswerSurfaceViewModel } from "@/lib/answer/answerSurface";
import { cmsManagedMediaUrl } from "@/lib/cms/media";
import {
  PERSONALITY_PUBLIC_READ_TIMEOUT_MS,
} from "@/lib/cms/personalityReadStability";
import { localizedPath, normalizeLocale, toApiLocale, type Locale } from "@/lib/i18n/locales";
import { normalizeLandingSurface, type LandingSurfaceViewModel } from "@/lib/landing/landingSurface";
import {
  buildPersonalityComparisonFrontendUrl,
  normalizePersonalityComparisonSlug,
} from "@/lib/mbti/personalityComparison";
import { PUBLIC_API_CACHE_OPTIONS } from "@/lib/publicApiCache";
import { normalizeSeoSurface, type SeoSurfaceViewModel } from "@/lib/seo/seoSurface";
import { canonicalUrl } from "@/lib/site";
import { normalizeInternalHref } from "@/lib/url/safeContentUrls";
import { PublicReadError } from "@/lib/public-content/readError";

const DEFAULT_ORG_ID = "0";
const DEFAULT_SCALE_CODE = "MBTI";
const MBTI_BASE_SLUG_RE = /^[ie][ns][ft][jp]$/i;
const MBTI_RUNTIME_SLUG_RE = /^[ie][ns][ft][jp]-[at]$/i;

type CmsPersonalityApiSeoMeta = {
  seo_title?: string | null;
  seo_description?: string | null;
  canonical_url?: string | null;
  og_title?: string | null;
  og_description?: string | null;
  og_image_url?: string | null;
  twitter_title?: string | null;
  twitter_description?: string | null;
  twitter_image_url?: string | null;
  robots?: string | null;
  jsonld_overrides_json?: unknown;
} | null;

type CmsPersonalityApiProfile = {
  id?: number;
  variant_id?: number;
  profile_id?: number;
  org_id?: number;
  scale_code?: string;
  type_code?: string;
  base_type_code?: string | null;
  runtime_type_code?: string | null;
  variant_code?: string | null;
  display_type?: string | null;
  public_route_slug?: string | null;
  public_route_type?: string | null;
  slug?: string;
  base_slug?: string | null;
  locale?: string;
  title?: string;
  subtitle?: string | null;
  excerpt?: string | null;
  nickname?: string | null;
  hero_kicker?: string | null;
  hero_quote?: string | null;
  hero_image_url?: string | null;
  status?: string;
  is_public?: boolean;
  is_indexable?: boolean;
  published_at?: string | null;
  updated_at?: string | null;
  seo_meta?: CmsPersonalityApiSeoMeta;
};

type CmsPersonalityApiSection = {
  section_key?: string;
  title?: string | null;
  render_variant?: string;
  body_md?: string | null;
  body_html?: string | null;
  payload_json?: unknown;
  sort_order?: number;
  is_enabled?: boolean;
};

type CmsPersonalityListApiResponse = {
  traditional_language_alternates?: unknown;
  sections?: CmsPersonalityApiSection[];
  seo_meta?: CmsPersonalityApiSeoMeta;
  ok?: boolean;
  items?: CmsPersonalityApiProfile[];
  landing_surface_v1?: LandingSurfaceRaw | null;
  pagination?: {
    current_page?: number;
    per_page?: number;
    total?: number;
    last_page?: number;
  };
};

type CmsPersonalityDetailApiResponse = {
  traditional_language_alternates?: unknown;
  ok?: boolean;
  profile?: CmsPersonalityApiProfile | null;
  sections?: CmsPersonalityApiSection[];
  seo_meta?: CmsPersonalityApiSeoMeta;
  mbti_public_projection_v1?: CmsPersonalityApiProjectionV1 | null;
  landing_surface_v1?: LandingSurfaceRaw | null;
  answer_surface_v1?: AnswerSurfaceRaw | null;
  seo_surface_v1?: SeoSurfaceRaw | null;
};

type CmsPersonalitySeoApiResponse = {
  meta?: {
    title?: string;
    description?: string;
    canonical?: string | null;
    og?: {
      title?: string;
      description?: string;
      image?: string | null;
      type?: string;
    };
    twitter?: {
      card?: string;
      title?: string;
      description?: string;
      image?: string | null;
    };
    robots?: string;
    alternates?: Record<string, string>;
  };
  jsonld?: unknown;
  seo_surface_v1?: SeoSurfaceRaw | null;
};

type CmsPersonalityComparisonVariantApiRecord = {
  profile_id?: number | null;
  variant_id?: number | null;
  base_type_code?: string | null;
  runtime_type_code?: string | null;
  variant_code?: string | null;
  public_route_slug?: string | null;
  public_url?: string | null;
  display_type?: string | null;
  type_name?: string | null;
  nickname?: string | null;
  rarity?: string | null;
  keywords?: unknown;
  hero_summary?: string | null;
  summary_card?: CmsPersonalityApiProjectionSummaryCard | null;
  seo?: CmsPersonalityApiProjectionSeo | null;
};

type CmsPersonalityComparisonBlockApiRecord = {
  key?: string | null;
  title?: string | null;
  source?: string | null;
  variants?: {
    a?: string | null;
    t?: string | null;
  } | null;
  body_md?: string | null;
};

type CmsPersonalityCrossTypeSectionApiRecord = {
  id?: string | null;
  title?: string | null;
  body?: unknown;
  rows?: unknown;
  groups?: unknown;
  items?: unknown;
};

type CmsPersonalityCrossTypeFaqApiRecord = {
  question?: string | null;
  answer?: string | null;
};

type CmsPersonalityCrossTypeInternalLinkApiRecord = {
  label?: string | null;
  href?: string | null;
  reason?: string | null;
};

type CmsPersonalityComparisonProjectionApiRecord = {
  comparison_contract_version?: string | null;
  authority_contract_version?: string | null;
  readmodel_contract_version?: string | null;
  comparison_slug?: string | null;
  comparison_type?: string | null;
  base_type_code?: string | null;
  left_type?: string | null;
  right_type?: string | null;
  base_type_codes?: unknown;
  scale_code?: string | null;
  locale?: string | null;
  public_route_type?: string | null;
  title?: string | null;
  description?: string | null;
  seo_title?: string | null;
  seo_description?: string | null;
  summary?: string | null;
  canonical_url?: string | null;
  alternates?: Record<string, string | null | undefined> | null;
  variants?: {
    a?: CmsPersonalityComparisonVariantApiRecord | null;
    t?: CmsPersonalityComparisonVariantApiRecord | null;
  } | null;
  comparison_blocks?: CmsPersonalityComparisonBlockApiRecord[];
  sections?: CmsPersonalityCrossTypeSectionApiRecord[];
  faq?: CmsPersonalityCrossTypeFaqApiRecord[];
  internal_links?: CmsPersonalityCrossTypeInternalLinkApiRecord[];
  claim_boundary?: string | null;
  source_notes?: unknown;
  source_refs?: unknown;
  source_sha256?: string | null;
  is_public?: boolean | null;
  is_indexable?: boolean | null;
  review_status?: string | null;
  publish_status?: string | null;
  indexability_status?: string | null;
};

type CmsPersonalityComparisonApiResponse = {
  traditional_language_alternates?: unknown;
  ok?: boolean;
  comparison?: CmsPersonalityComparisonProjectionApiRecord | null;
  comparison_public_projection_v1?: CmsPersonalityComparisonProjectionApiRecord | null;
  sections?: CmsPersonalityApiSection[];
  seo_meta?: CmsPersonalityApiSeoMeta;
  jsonld?: unknown;
  seo_surface_v1?: SeoSurfaceRaw | null;
  landing_surface_v1?: LandingSurfaceRaw | null;
  answer_surface_v1?: AnswerSurfaceRaw | null;
};

type CmsPersonalityComparisonListItemApiRecord = {
  slug?: string | null;
  comparison_type?: string | null;
  base_type_code?: string | null;
  left_type?: string | null;
  right_type?: string | null;
  base_type_codes?: unknown;
  scale_code?: string | null;
  locale?: string | null;
  public_route_type?: string | null;
  title?: string | null;
  seo_title?: string | null;
  description?: string | null;
  summary?: string | null;
  public_url?: string | null;
  canonical_url?: string | null;
  is_public?: boolean | null;
  is_indexable?: boolean | null;
  status?: string | null;
};

type CmsPersonalityComparisonListGroupApiRecord = {
  key?: string | null;
  comparison_type?: string | null;
  title?: string | null;
  description?: string | null;
  items?: CmsPersonalityComparisonListItemApiRecord[];
};

type CmsPersonalityComparisonListProjectionApiRecord = {
  comparison_list_contract_version?: string | null;
  locale?: string | null;
  scale_code?: string | null;
  groups?: CmsPersonalityComparisonListGroupApiRecord[];
};

type CmsPersonalityComparisonListApiResponse = {
  ok?: boolean;
  comparison_list_public_projection_v1?: CmsPersonalityComparisonListProjectionApiRecord | null;
  at_comparisons?: CmsPersonalityComparisonListItemApiRecord[];
};

export type CmsPersonalityApiProjectionProfile = {
  type_name?: string | null;
  nickname?: string | null;
  rarity?: string | null;
  keywords?: unknown;
  hero_summary?: string | null;
};

export type CmsPersonalityApiProjectionSummaryCard = {
  title?: string | null;
  subtitle?: string | null;
  summary?: string | null;
  tagline?: string | null;
  public_tags?: unknown;
};

export type CmsPersonalityApiProjectionDimension = {
  id?: string | null;
  code?: string | null;
  name?: string | null;
  label?: string | null;
  axis_left?: string | null;
  axis_right?: string | null;
  summary?: string | null;
  description?: string | null;
  score_pct?: number | null;
  source?: string | null;
  side?: string | null;
  side_label?: string | null;
  pct?: number | null;
  state?: string | null;
};

export type CmsPersonalityApiProjectionSection = {
  key?: string | null;
  title?: string | null;
  render?: string | null;
  body_md?: string | null;
  payload?: unknown;
  is_enabled?: boolean;
  source?: string | null;
};

export type CmsPersonalityApiProjectionSeo = {
  title?: string | null;
  description?: string | null;
  og_title?: string | null;
  og_description?: string | null;
  og_image_url?: string | null;
  twitter_title?: string | null;
  twitter_description?: string | null;
  twitter_image_url?: string | null;
  canonical_url?: string | null;
  robots?: string | null;
  jsonld?: unknown;
};

export type CmsPersonalityApiProjectionMeta = {
  authority_source?: string | null;
  route_mode?: string | null;
  public_route_type?: string | null;
  schema_version?: string | null;
  authority_meta?: unknown;
};

export type CmsPersonalityApiProjectionV1 = {
  runtime_type_code?: string | null;
  canonical_type_code?: string | null;
  display_type?: string | null;
  variant_code?: string | null;
  profile?: CmsPersonalityApiProjectionProfile | null;
  summary_card?: CmsPersonalityApiProjectionSummaryCard | null;
  dimensions?: CmsPersonalityApiProjectionDimension[];
  sections?: CmsPersonalityApiProjectionSection[];
  seo?: CmsPersonalityApiProjectionSeo | null;
  offer_set?: unknown;
  _meta?: CmsPersonalityApiProjectionMeta | null;
};

export type CmsPersonalitySeoMeta = {
  seoTitle: string | null;
  seoDescription: string | null;
  canonicalUrl: string | null;
  ogTitle: string | null;
  ogDescription: string | null;
  ogImageUrl: string | null;
  twitterTitle: string | null;
  twitterDescription: string | null;
  twitterImageUrl: string | null;
  robots: string | null;
  jsonldOverrides: unknown;
};

export type CmsPersonalitySection = {
  sectionKey: string;
  title: string;
  renderVariant: string;
  bodyMd: string;
  bodyHtml: string;
  payloadJson: unknown;
  sortOrder: number;
  isEnabled: boolean;
};

export type CmsPersonalityProfileSummary = {
  nickname?: string | null;
  id: number | null;
  variantId: number | null;
  profileId: number | null;
  orgId: number;
  scaleCode: string;
  typeCode: string;
  baseTypeCode: string;
  runtimeTypeCode: string | null;
  variantCode: string | null;
  displayType: string;
  publicRouteSlug: string | null;
  publicRouteType: string | null;
  slug: string;
  baseSlug: string | null;
  locale: string;
  title: string;
  subtitle: string;
  excerpt: string;
  heroImageUrl: string | null;
  status: string;
  isPublic: boolean;
  isIndexable: boolean;
  publishedAt: string | null;
  updatedAt: string | null;
  seoMeta: CmsPersonalitySeoMeta | null;
};

export type CmsPersonalityProfile = CmsPersonalityProfileSummary & {
  heroKicker: string;
  heroQuote: string;
  heroImageUrl: string | null;
  sections: CmsPersonalitySection[];
};

export type CmsPersonalitySeoPayload = {
  meta: {
    title: string;
    description: string;
    canonical: string | null;
    alternates: {
      en: string | null;
      "zh-CN": string | null;
    };
    og: {
      title: string;
      description: string;
      image: string | null;
      type: string;
    };
    twitter: {
      card: string;
      title: string;
      description: string;
      image: string | null;
    };
    robots: string;
  };
  jsonld: unknown;
  surface: SeoSurfaceViewModel | null;
};

export type PersonalityProjectionProfile = {
  typeName: string | null;
  nickname: string | null;
  rarity: string | null;
  keywords: string[];
  heroSummary: string | null;
};

export type PersonalityProjectionSummaryCard = {
  title: string | null;
  subtitle: string | null;
  summary: string | null;
  tagline: string | null;
  publicTags: string[];
};

export type PersonalityProjectionDimension = {
  id: string;
  code: string | null;
  name: string | null;
  label: string | null;
  axisLeft: string | null;
  axisRight: string | null;
  summary: string | null;
  description: string | null;
  scorePct: number | null;
  source: string | null;
  side: string | null;
  sideLabel: string | null;
  pct: number | null;
  state: string | null;
};

export type PersonalityProjectionSection = {
  key: string;
  title: string;
  render: string;
  bodyMd: string;
  payload: Record<string, unknown> | null;
  isEnabled: boolean;
  source: string | null;
};

export type PersonalityProjectionSeo = {
  title: string | null;
  description: string | null;
  ogTitle: string | null;
  ogDescription: string | null;
  ogImageUrl: string | null;
  twitterTitle: string | null;
  twitterDescription: string | null;
  twitterImageUrl: string | null;
  canonicalUrl: string | null;
  robots: string | null;
  jsonld: unknown;
};

export type PersonalityProjectionMeta = {
  authoritySource: string | null;
  routeMode: string | null;
  publicRouteType: string | null;
  schemaVersion: string | null;
  authorityMeta: unknown;
};

export type PersonalityProjection = {
  runtimeTypeCode: string | null;
  canonicalTypeCode: string;
  displayType: string;
  variantCode: string | null;
  profile: PersonalityProjectionProfile;
  summaryCard: PersonalityProjectionSummaryCard;
  dimensions: PersonalityProjectionDimension[];
  sections: PersonalityProjectionSection[];
  seo: PersonalityProjectionSeo;
  offerSet: unknown;
  meta: PersonalityProjectionMeta;
};

const MBTI64_PROMOTED_DETAIL_SECTION_KEYS = new Set([
  "quick_answer",
  "meaning",
  "a_t_difference",
  "core_traits",
  "strengths_blind_spots",
  "careers_work_style",
  "relationships_communication",
  "common_misreads",
  "similar_types",
  "mbti64_promotion_metadata",
]);

function isMbti64PromotedDetailSection(section: CmsPersonalitySection): boolean {
  return section.isEnabled && (MBTI64_PROMOTED_DETAIL_SECTION_KEYS.has(section.sectionKey) || section.sectionKey.startsWith("v8_5_"));
}

export type PersonalityProjectionViewModel = {
  traditionalLanguageAlternates?: TraditionalPersonalityLanguageAlternates;
  id: number | null;
  slug: string;
  routeSlug: string;
  locale: string;
  isIndexable: boolean;
  heroKicker: string | null;
  heroQuote: string | null;
  heroImageUrl: string | null;
  canonicalTypeCode: string;
  displayType: string;
  typeName: string | null;
  nickname: string | null;
  rarity: string | null;
  keywords: string[];
  heroSummary: string | null;
  title: string;
  subtitle: string | null;
  summary: string | null;
  projection: PersonalityProjection;
  faqSections: CmsPersonalitySection[];
  supplementalSections: CmsPersonalitySection[];
  seoMeta: CmsPersonalitySeoMeta | null;
  landingSurface: LandingSurfaceViewModel | null;
  answerSurface: AnswerSurfaceViewModel | null;
  seoSurface: SeoSurfaceViewModel | null;
};

export type PersonalityComparisonVariantViewModel = {
  profileId: number | null;
  variantId: number | null;
  baseTypeCode: string;
  runtimeTypeCode: string;
  variantCode: "A" | "T";
  publicRouteSlug: string;
  publicUrl: string | null;
  displayType: string;
  typeName: string | null;
  nickname: string | null;
  rarity: string | null;
  keywords: string[];
  heroSummary: string | null;
  summaryCard: PersonalityProjectionSummaryCard;
  seo: PersonalityProjectionSeo;
};

export type PersonalityComparisonBlockViewModel = {
  key: string;
  title: string;
  source: string | null;
  variants: {
    a: string;
    t: string;
  };
  bodyMd: string;
};

export type PersonalityCrossTypeSectionViewModel = {
  id: string;
  title: string;
  body: string[];
  rows: Array<Record<string, string>>;
  groups: Array<{
    title: string;
    items: string[];
  }>;
  items: string[];
};

export type PersonalityCrossTypeFaqViewModel = {
  question: string;
  answer: string;
};

export type PersonalityCrossTypeInternalLinkViewModel = {
  label: string;
  href: string;
  reason: string | null;
};

export type PersonalityComparisonViewModel = {
  traditionalLanguageAlternates?: TraditionalPersonalityLanguageAlternates;
  comparisonContractVersion: string;
  authorityContractVersion: string | null;
  readmodelContractVersion: string | null;
  comparisonSlug: string;
  comparisonType: string;
  baseTypeCode: string;
  leftType: string | null;
  rightType: string | null;
  baseTypeCodes: string[];
  scaleCode: string;
  locale: string;
  publicRouteType: string;
  title: string;
  description: string;
  summary: string;
  canonicalUrl: string | null;
  alternates: {
    en: string | null;
    "zh-CN": string | null;
  };
  variants: {
    a: PersonalityComparisonVariantViewModel;
    t: PersonalityComparisonVariantViewModel;
  } | null;
  comparisonBlocks: PersonalityComparisonBlockViewModel[];
  crossTypeSections: PersonalityCrossTypeSectionViewModel[];
  crossTypeFaq: PersonalityCrossTypeFaqViewModel[];
  crossTypeInternalLinks: PersonalityCrossTypeInternalLinkViewModel[];
  claimBoundary: string | null;
  sourceNotes: string[];
  sourceSha256: string | null;
  sourceRefs: string[];
  sections: CmsPersonalitySection[];
  seoMeta: CmsPersonalitySeoMeta | null;
  jsonld: unknown;
  seoSurface: SeoSurfaceViewModel | null;
  landingSurface: LandingSurfaceViewModel | null;
  answerSurface: AnswerSurfaceViewModel | null;
  isIndexable: boolean;
};

export function normalizePersonalityComparisonJsonLd(
  jsonld: unknown,
  canonical: string | null | undefined
): Record<string, unknown> | null {
  if (!jsonld || Array.isArray(jsonld) || typeof jsonld !== "object") {
    return null;
  }

  const expectedCanonical = normalizeIsoValue(canonical);
  const rawPayloadCanonical = (jsonld as Record<string, unknown>).url;
  const payloadCanonical = normalizeIsoValue(typeof rawPayloadCanonical === "string" ? rawPayloadCanonical : null);
  if (!expectedCanonical || payloadCanonical !== expectedCanonical) {
    return null;
  }

  return jsonld as Record<string, unknown>;
}

export type PersonalityComparisonListItemViewModel = {
  slug: string;
  comparisonType: string;
  baseTypeCode: string;
  leftType: string | null;
  rightType: string | null;
  baseTypeCodes: string[];
  scaleCode: string;
  locale: string;
  publicRouteType: string;
  title: string;
  description: string;
  summary: string;
  publicUrl: string | null;
  canonicalUrl: string | null;
  href: string;
  isPublic: boolean;
  isIndexable: boolean;
  status: string;
};

export type PersonalityComparisonListGroupViewModel = {
  key: string;
  comparisonType: string;
  title: string;
  description: string;
  items: PersonalityComparisonListItemViewModel[];
};

export type PersonalityComparisonListViewModel = {
  comparisonListContractVersion: string;
  locale: string;
  scaleCode: string;
  groups: PersonalityComparisonListGroupViewModel[];
  atComparisons: PersonalityComparisonListItemViewModel[];
  crossTypeComparisons: PersonalityComparisonListItemViewModel[];
};

export type PersonalitySeoCompatibilityInput = {
  slug: string;
  locale: string;
  title: string;
  subtitle: string;
  excerpt: string;
  isIndexable: boolean;
  seoMeta: CmsPersonalitySeoMeta | null;
};

export type CmsPersonalityPagination = {
  currentPage: number;
  perPage: number;
  total: number;
  lastPage: number;
};

export type GetCmsPersonalityProfilesParams = {
  locale: Locale | string;
  page?: number;
  perPage?: number;
  includeVariants?: boolean;
};

export type GetCmsPersonalityProfilesResult = {
  traditionalLanguageAlternates?: TraditionalPersonalityLanguageAlternates;
  sections?: CmsPersonalitySection[];
  seoMeta?: CmsPersonalitySeoMeta | null;
  items: CmsPersonalityProfileSummary[];
  pagination: CmsPersonalityPagination;
  landingSurface: LandingSurfaceViewModel | null;
};

function buildQuery(params: Record<string, string | number | undefined>): string {
  const query = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === "") {
      continue;
    }

    query.set(key, String(value));
  }

  const serialized = query.toString();
  return serialized ? `?${serialized}` : "";
}

function fallbackText(...candidates: Array<string | null | undefined>): string {
  for (const candidate of candidates) {
    const normalized = String(candidate ?? "").replace(/\s+/g, " ").trim();
    if (normalized) {
      return normalized;
    }
  }

  return "";
}

function normalizeIsoValue(value: string | null | undefined): string | null {
  const normalized = String(value ?? "").trim();
  return normalized || null;
}

function emptyPagination(page = 1, perPage = 20): CmsPersonalityPagination {
  return {
    currentPage: page,
    perPage,
    total: 0,
    lastPage: 1,
  };
}

function matchesRequestedLocale(profileLocale: string, locale: Locale | string): boolean {
  if (locale === "zh-TW" || profileLocale === "zh-TW") return profileLocale === locale;
  return toApiLocale(profileLocale) === mapFrontendLocaleToPersonalityApiLocale(locale);
}

function normalizeSeoMeta(seoMeta: CmsPersonalityApiSeoMeta): CmsPersonalitySeoMeta | null {
  if (!seoMeta || typeof seoMeta !== "object") {
    return null;
  }

  return {
    seoTitle: fallbackText(seoMeta.seo_title) || null,
    seoDescription: fallbackText(seoMeta.seo_description) || null,
    canonicalUrl: normalizeIsoValue(seoMeta.canonical_url),
    ogTitle: fallbackText(seoMeta.og_title) || null,
    ogDescription: fallbackText(seoMeta.og_description) || null,
    ogImageUrl: normalizeIsoValue(seoMeta.og_image_url),
    twitterTitle: fallbackText(seoMeta.twitter_title) || null,
    twitterDescription: fallbackText(seoMeta.twitter_description) || null,
    twitterImageUrl: normalizeIsoValue(seoMeta.twitter_image_url),
    robots: fallbackText(seoMeta.robots) || null,
    jsonldOverrides: seoMeta.jsonld_overrides_json ?? null,
  };
}

function normalizeProfileSummary(profile: CmsPersonalityApiProfile): CmsPersonalityProfileSummary {
  const typeCode = fallbackText(profile.type_code).toUpperCase();
  const runtimeTypeCode = fallbackText(profile.runtime_type_code, MBTI_RUNTIME_SLUG_RE.test(typeCode.toLowerCase()) ? typeCode : null).toUpperCase() || null;
  const baseTypeCode =
    fallbackText(
      profile.base_type_code,
      runtimeTypeCode?.replace(/-[AT]$/i, ""),
      MBTI_RUNTIME_SLUG_RE.test(typeCode.toLowerCase()) ? typeCode.replace(/-[AT]$/i, "") : typeCode
    ).toUpperCase() || typeCode;
  const normalizedSlug = normalizePersonalitySlug(String(profile.slug ?? typeCode ?? ""));
  const publicRouteSlug = normalizePersonalitySlug(String(profile.public_route_slug ?? normalizedSlug));

  return {
    id: typeof profile.id === "number" ? profile.id : null,
    variantId: typeof profile.variant_id === "number" ? profile.variant_id : null,
    profileId: typeof profile.profile_id === "number" ? profile.profile_id : null,
    orgId: typeof profile.org_id === "number" ? profile.org_id : 0,
    scaleCode: fallbackText(profile.scale_code) || DEFAULT_SCALE_CODE,
    typeCode,
    baseTypeCode,
    runtimeTypeCode,
    variantCode: fallbackText(profile.variant_code).toUpperCase() || null,
    displayType: fallbackText(profile.display_type, runtimeTypeCode, typeCode).toUpperCase(),
    publicRouteSlug: publicRouteSlug || null,
    publicRouteType: fallbackText(profile.public_route_type) || null,
    slug: normalizedSlug,
    baseSlug: normalizePersonalitySlug(String(profile.base_slug ?? baseTypeCode)) || null,
    locale: fallbackText(profile.locale) || "en",
    nickname: fallbackText(profile.nickname) || null,
    title: fallbackText(profile.title, profile.type_code),
    subtitle: fallbackText(profile.subtitle),
    excerpt: fallbackText(profile.excerpt, profile.subtitle),
    heroImageUrl: cmsManagedMediaUrl(profile.hero_image_url),
    status: fallbackText(profile.status),
    isPublic: Boolean(profile.is_public),
    isIndexable: Boolean(profile.is_indexable),
    publishedAt: normalizeIsoValue(profile.published_at),
    updatedAt: normalizeIsoValue(profile.updated_at),
    seoMeta: normalizeSeoMeta(profile.seo_meta ?? null),
  };
}

function normalizeSection(section: CmsPersonalityApiSection): CmsPersonalitySection | null {
  const sectionKey = fallbackText(section.section_key).toLowerCase();
  if (!sectionKey) {
    return null;
  }

  return {
    sectionKey,
    title: fallbackText(section.title, section.section_key),
    renderVariant: fallbackText(section.render_variant, "rich_text"),
    bodyMd: String(section.body_md ?? ""),
    bodyHtml: String(section.body_html ?? ""),
    payloadJson: section.payload_json ?? null,
    sortOrder: typeof section.sort_order === "number" ? section.sort_order : 0,
    isEnabled: section.is_enabled !== false,
  };
}

function normalizeProfileDetail(
  profile: CmsPersonalityApiProfile,
  sections: CmsPersonalityApiSection[] | undefined,
  seoMeta: CmsPersonalityApiSeoMeta
): CmsPersonalityProfile {
  const summary = normalizeProfileSummary({
    ...profile,
    seo_meta: seoMeta ?? profile.seo_meta ?? null,
  });

  return {
    ...summary,
    heroKicker: fallbackText(profile.hero_kicker, summary.typeCode),
    heroQuote: fallbackText(profile.hero_quote),
    heroImageUrl: summary.heroImageUrl,
    sections: Array.isArray(sections)
      ? sections
          .map(normalizeSection)
          .filter((section): section is CmsPersonalitySection => section !== null)
          .filter((section) => section.isEnabled)
          .sort((left, right) => left.sortOrder - right.sortOrder)
      : [],
  };
}

function normalizeStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const items = value
    .map((item) => fallbackText(typeof item === "string" ? item : String(item ?? "")))
    .filter(Boolean);

  return Array.from(new Set(items));
}

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return null;
  }

  return value as Record<string, unknown>;
}

function normalizeProjectionProfile(
  profile: CmsPersonalityApiProjectionProfile | null | undefined
): PersonalityProjectionProfile {
  return {
    typeName: fallbackText(profile?.type_name) || null,
    nickname: fallbackText(profile?.nickname) || null,
    rarity: fallbackText(profile?.rarity) || null,
    keywords: normalizeStringArray(profile?.keywords),
    heroSummary: fallbackText(profile?.hero_summary) || null,
  };
}

function normalizeProjectionSummaryCard(
  summaryCard: CmsPersonalityApiProjectionSummaryCard | null | undefined
): PersonalityProjectionSummaryCard {
  return {
    title: fallbackText(summaryCard?.title) || null,
    subtitle: fallbackText(summaryCard?.subtitle) || null,
    summary: fallbackText(summaryCard?.summary) || null,
    tagline: fallbackText(summaryCard?.tagline) || null,
    publicTags: normalizeStringArray(summaryCard?.public_tags),
  };
}

function normalizeComparisonAlternates(
  alternates: Record<string, string | null | undefined> | null | undefined
): PersonalityComparisonViewModel["alternates"] {
  return {
    en: normalizeIsoValue(alternates?.en),
    "zh-CN": normalizeIsoValue(alternates?.["zh-CN"]),
  };
}

function normalizeComparisonVariant(
  variant: CmsPersonalityComparisonVariantApiRecord | null | undefined,
  expectedVariantCode: "A" | "T"
): PersonalityComparisonVariantViewModel | null {
  if (!variant || typeof variant !== "object") {
    return null;
  }

  const runtimeTypeCode = fallbackText(variant.runtime_type_code).toUpperCase();
  const publicRouteSlug = normalizePersonalitySlug(String(variant.public_route_slug ?? ""));
  const baseTypeCode = fallbackText(variant.base_type_code).toUpperCase();
  const variantCode = fallbackText(variant.variant_code).toUpperCase();
  if (!runtimeTypeCode || !publicRouteSlug || variantCode !== expectedVariantCode) {
    return null;
  }

  return {
    profileId: typeof variant.profile_id === "number" ? variant.profile_id : null,
    variantId: typeof variant.variant_id === "number" ? variant.variant_id : null,
    baseTypeCode,
    runtimeTypeCode,
    variantCode: expectedVariantCode,
    publicRouteSlug,
    publicUrl: normalizeIsoValue(variant.public_url),
    displayType: fallbackText(variant.display_type, runtimeTypeCode),
    typeName: fallbackText(variant.type_name) || null,
    nickname: fallbackText(variant.nickname) || null,
    rarity: fallbackText(variant.rarity) || null,
    keywords: normalizeStringArray(variant.keywords),
    heroSummary: fallbackText(variant.hero_summary) || null,
    summaryCard: normalizeProjectionSummaryCard(variant.summary_card),
    seo: normalizeProjectionSeo(variant.seo),
  };
}

function normalizeComparisonBlock(
  block: CmsPersonalityComparisonBlockApiRecord
): PersonalityComparisonBlockViewModel | null {
  const key = fallbackText(block.key).toLowerCase();
  const title = fallbackText(block.title, block.key);
  const assertive = fallbackText(block.variants?.a);
  const turbulent = fallbackText(block.variants?.t);
  const bodyMd = String(block.body_md ?? "").trim();

  if (!key || (!assertive && !turbulent && !bodyMd)) {
    return null;
  }

  return {
    key,
    title,
    source: fallbackText(block.source) || null,
    variants: {
      a: assertive,
      t: turbulent,
    },
    bodyMd,
  };
}

function normalizeComparisonSourceRefs(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return Array.from(new Set(value.map((item) => fallbackText(typeof item === "string" ? item : String(item ?? ""))).filter(Boolean)));
}

function normalizeComparisonBaseTypeArray(value: unknown): string[] {
  return normalizeStringArray(value)
    .map((item) => item.toUpperCase())
    .filter((item) => MBTI_BASE_SLUG_RE.test(item.toLowerCase()));
}

function normalizeCrossTypeSection(section: CmsPersonalityCrossTypeSectionApiRecord): PersonalityCrossTypeSectionViewModel | null {
  const id = fallbackText(section.id).toLowerCase();
  const title = fallbackText(section.title, section.id);
  const body = normalizeStringArray(section.body);
  const rows = Array.isArray(section.rows)
    ? section.rows
        .map((row) => {
          if (!row || typeof row !== "object" || Array.isArray(row)) {
            return null;
          }

          const normalized = Object.fromEntries(
            Object.entries(row)
              .map(([key, value]) => [key, fallbackText(typeof value === "string" ? value : "")])
              .filter(([, value]) => value)
          );

          return Object.keys(normalized).length > 0 ? normalized : null;
        })
        .filter((row): row is Record<string, string> => row !== null)
    : [];
  const groups = Array.isArray(section.groups)
    ? section.groups
        .map((group) => {
          const record = asRecord(group);
          if (!record) {
            return null;
          }

          const groupTitle = fallbackText(typeof record.title === "string" ? record.title : "");
          const groupItems = normalizeStringArray(record.items);

          return groupTitle && groupItems.length > 0 ? { title: groupTitle, items: groupItems } : null;
        })
        .filter((group): group is { title: string; items: string[] } => group !== null)
    : [];
  const items = normalizeStringArray(section.items);

  if (!id || !title || (body.length === 0 && rows.length === 0 && groups.length === 0 && items.length === 0)) {
    return null;
  }

  return { id, title, body, rows, groups, items };
}

function normalizeCrossTypeFaq(item: CmsPersonalityCrossTypeFaqApiRecord): PersonalityCrossTypeFaqViewModel | null {
  const question = fallbackText(item.question);
  const answer = fallbackText(item.answer);

  return question && answer ? { question, answer } : null;
}

function normalizeCrossTypeInternalLink(
  item: CmsPersonalityCrossTypeInternalLinkApiRecord
): PersonalityCrossTypeInternalLinkViewModel | null {
  const label = fallbackText(item.label);
  const href = fallbackText(item.href);
  const reason = fallbackText(item.reason) || null;

  if (!label || !href || !href.startsWith("/") || href.includes("?") || href.includes("#")) {
    return null;
  }

  return { label, href, reason };
}

function normalizePersonalityComparisonPayload(
  response: CmsPersonalityComparisonApiResponse,
  locale: Locale | string
): PersonalityComparisonViewModel | null {
  const projection = response.comparison_public_projection_v1 ?? response.comparison ?? null;
  if (!projection || typeof projection !== "object") {
    return null;
  }

  const comparisonSlug = normalizePersonalityComparisonSlug(projection.comparison_slug);
  const comparisonType = fallbackText(
    projection.comparison_type,
    projection.public_route_type === "cross-type-comparison" ? "mbti_cross_type" : "mbti_at_comparison"
  );
  const publicRouteType = fallbackText(
    projection.public_route_type,
    comparisonType === "mbti_cross_type" ? "cross-type-comparison" : "at-comparison"
  );
  const leftType = fallbackText(projection.left_type).toUpperCase() || null;
  const rightType = fallbackText(projection.right_type).toUpperCase() || null;
  const baseTypeCodes = normalizeComparisonBaseTypeArray(projection.base_type_codes);
  const baseTypeCode = fallbackText(projection.base_type_code, leftType ?? undefined, baseTypeCodes[0]).toUpperCase();
  const isCrossType = comparisonType === "mbti_cross_type" && publicRouteType === "cross-type-comparison";
  const assertive = isCrossType ? null : normalizeComparisonVariant(projection.variants?.a, "A");
  const turbulent = isCrossType ? null : normalizeComparisonVariant(projection.variants?.t, "T");
  if (!comparisonSlug || !baseTypeCode) {
    return null;
  }
  if (isCrossType && (!leftType || !rightType || leftType === rightType)) {
    return null;
  }
  if (!isCrossType && (!assertive || !turbulent)) {
    return null;
  }

  const seoMeta = normalizeSeoMeta(response.seo_meta ?? null);
  const title = fallbackText(projection.title, projection.seo_title, seoMeta?.seoTitle);
  const description = fallbackText(projection.description, projection.seo_description, projection.summary, seoMeta?.seoDescription);
  const summary = fallbackText(projection.summary, description);
  const robots = fallbackText(seoMeta?.robots, "index,follow");
  const projectionIndexable = projection.is_indexable === false ? false : null;
  const canonical =
    normalizeIsoValue(projection.canonical_url ?? seoMeta?.canonicalUrl) ??
    canonicalUrl(buildPersonalityComparisonFrontendUrl(locale, comparisonSlug));

  return {
    comparisonContractVersion: fallbackText(
      projection.comparison_contract_version,
      isCrossType ? "mbti.cross_type_comparison.public.v1" : "mbti.at_comparison.v1"
    ),
    authorityContractVersion: fallbackText(projection.authority_contract_version) || null,
    readmodelContractVersion: fallbackText(projection.readmodel_contract_version) || null,
    comparisonSlug,
    comparisonType,
    baseTypeCode,
    leftType: isCrossType ? leftType : null,
    rightType: isCrossType ? rightType : null,
    baseTypeCodes: isCrossType ? (baseTypeCodes.length ? baseTypeCodes : [leftType, rightType].filter(Boolean) as string[]) : [baseTypeCode],
    scaleCode: fallbackText(projection.scale_code, DEFAULT_SCALE_CODE),
    locale: fallbackText(projection.locale, mapFrontendLocaleToPersonalityApiLocale(locale)),
    publicRouteType,
    title,
    description,
    summary,
    canonicalUrl: canonical,
    ...(response.traditional_language_alternates ? {
      traditionalLanguageAlternates: normalizeTraditionalPersonalityLanguageAlternates(response.traditional_language_alternates, canonical),
    } : {}),
    alternates: normalizeComparisonAlternates(projection.alternates),
    variants: assertive && turbulent ? { a: assertive, t: turbulent } : null,
    comparisonBlocks: Array.isArray(projection.comparison_blocks)
      ? projection.comparison_blocks
          .map(normalizeComparisonBlock)
          .filter((block): block is PersonalityComparisonBlockViewModel => block !== null)
      : [],
    crossTypeSections: Array.isArray(projection.sections)
      ? projection.sections
          .map(normalizeCrossTypeSection)
          .filter((section): section is PersonalityCrossTypeSectionViewModel => section !== null)
      : [],
    crossTypeFaq: Array.isArray(projection.faq)
      ? projection.faq
          .map(normalizeCrossTypeFaq)
          .filter((item): item is PersonalityCrossTypeFaqViewModel => item !== null)
      : [],
    crossTypeInternalLinks: Array.isArray(projection.internal_links)
      ? projection.internal_links
          .map(normalizeCrossTypeInternalLink)
          .filter((item): item is PersonalityCrossTypeInternalLinkViewModel => item !== null)
      : [],
    claimBoundary: fallbackText(projection.claim_boundary) || null,
    sourceNotes: normalizeStringArray(projection.source_notes),
    sourceSha256: normalizeIsoValue(projection.source_sha256),
    sourceRefs: normalizeComparisonSourceRefs(projection.source_refs),
    sections: Array.isArray(response.sections)
      ? response.sections
          .map(normalizeSection)
          .filter((section): section is CmsPersonalitySection => section !== null)
          .filter((section) => section.isEnabled)
          .sort((left, right) => left.sortOrder - right.sortOrder)
      : [],
    seoMeta,
    jsonld: normalizePersonalityComparisonJsonLd(response.jsonld, canonical),
    seoSurface: normalizeSeoSurface(response.seo_surface_v1 ?? null),
    landingSurface: normalizeLandingSurface(response.landing_surface_v1 ?? null),
    answerSurface: normalizeAnswerSurface(response.answer_surface_v1 ?? null),
    isIndexable: projectionIndexable ?? !robots
      .toLowerCase()
      .split(",")
      .map((part) => part.trim())
      .includes("noindex"),
  };
}

function normalizeComparisonListItem(
  item: CmsPersonalityComparisonListItemApiRecord,
  locale: Locale | string
): PersonalityComparisonListItemViewModel | null {
  const slug = normalizePersonalityComparisonSlug(item.slug);
  const comparisonType = fallbackText(item.comparison_type);
  const publicRouteType = fallbackText(item.public_route_type);
  const title = fallbackText(item.title);
  const description = fallbackText(item.description, item.summary);
  const leftType = fallbackText(item.left_type).toUpperCase() || null;
  const rightType = fallbackText(item.right_type).toUpperCase() || null;
  const baseTypeCodes = normalizeComparisonBaseTypeArray(item.base_type_codes);
  const isAtComparison = comparisonType === "mbti_at_comparison" && publicRouteType === "at-comparison";
  const isCrossTypeComparison = comparisonType === "mbti_cross_type" && publicRouteType === "cross-type-comparison";
  const isPublic = item.is_public === true;

  if (!slug || !title || !description || !isPublic || (!isAtComparison && !isCrossTypeComparison)) {
    return null;
  }
  if (isCrossTypeComparison && (!leftType || !rightType || leftType === rightType)) {
    return null;
  }

  return {
    slug,
    comparisonType,
    baseTypeCode: fallbackText(item.base_type_code, leftType ?? undefined, baseTypeCodes[0]).toUpperCase(),
    leftType: isCrossTypeComparison ? leftType : null,
    rightType: isCrossTypeComparison ? rightType : null,
    baseTypeCodes: isCrossTypeComparison ? (baseTypeCodes.length ? baseTypeCodes : ([leftType, rightType].filter(Boolean) as string[])) : [],
    scaleCode: fallbackText(item.scale_code, DEFAULT_SCALE_CODE),
    locale: fallbackText(item.locale, mapFrontendLocaleToPersonalityApiLocale(locale)),
    publicRouteType,
    title,
    description,
    summary: fallbackText(item.summary, item.description),
    publicUrl: normalizeIsoValue(item.public_url),
    canonicalUrl: normalizeIsoValue(item.canonical_url),
    href: buildPersonalityComparisonFrontendUrl(locale, slug),
    isPublic,
    isIndexable: item.is_indexable === true,
    status: fallbackText(item.status),
  };
}

function normalizeComparisonListGroup(
  group: CmsPersonalityComparisonListGroupApiRecord,
  locale: Locale | string
): PersonalityComparisonListGroupViewModel | null {
  const key = fallbackText(group.key);
  const comparisonType = fallbackText(group.comparison_type);
  const title = fallbackText(group.title);
  const description = fallbackText(group.description);
  const isSupportedGroup =
    (key === "at_comparisons" && comparisonType === "mbti_at_comparison") ||
    (key === "cross_type_comparisons" && comparisonType === "mbti_cross_type");

  if (!isSupportedGroup || !title || !description) {
    return null;
  }

  const items = Array.isArray(group.items)
    ? group.items
        .map((item) => normalizeComparisonListItem(item, locale))
        .filter((item): item is PersonalityComparisonListItemViewModel => item !== null)
    : [];

  if (items.length === 0) {
    return null;
  }

  return {
    key,
    comparisonType,
    title,
    description,
    items,
  };
}

function normalizePersonalityComparisonListPayload(
  response: CmsPersonalityComparisonListApiResponse,
  locale: Locale | string
): PersonalityComparisonListViewModel {
  const projection = response.comparison_list_public_projection_v1 ?? null;
  const groups = Array.isArray(projection?.groups)
    ? projection.groups
        .map((group) => normalizeComparisonListGroup(group, locale))
        .filter((group): group is PersonalityComparisonListGroupViewModel => group !== null)
    : [];

  return {
    comparisonListContractVersion: fallbackText(projection?.comparison_list_contract_version, "mbti.comparison_list.v1"),
    locale: fallbackText(projection?.locale, mapFrontendLocaleToPersonalityApiLocale(locale)),
    scaleCode: fallbackText(projection?.scale_code, DEFAULT_SCALE_CODE),
    groups,
    atComparisons: groups.find((group) => group.key === "at_comparisons")?.items ?? [],
    crossTypeComparisons: groups.find((group) => group.key === "cross_type_comparisons")?.items ?? [],
  };
}

function normalizeProjectionDimension(
  dimension: CmsPersonalityApiProjectionDimension
): PersonalityProjectionDimension | null {
  const id = fallbackText(dimension.id, dimension.code).toUpperCase();
  if (!id) {
    return null;
  }

  return {
    id,
    code: fallbackText(dimension.code) || null,
    name: fallbackText(dimension.name) || null,
    label: fallbackText(dimension.label) || null,
    axisLeft: fallbackText(dimension.axis_left) || null,
    axisRight: fallbackText(dimension.axis_right) || null,
    summary: fallbackText(dimension.summary) || null,
    description: fallbackText(dimension.description) || null,
    scorePct: typeof dimension.score_pct === "number" ? dimension.score_pct : null,
    source: fallbackText(dimension.source) || null,
    side: fallbackText(dimension.side) || null,
    sideLabel: fallbackText(dimension.side_label) || null,
    pct: typeof dimension.pct === "number" ? dimension.pct : null,
    state: fallbackText(dimension.state) || null,
  };
}

function normalizeProjectionSection(
  section: CmsPersonalityApiProjectionSection,
  richProfileFaq: boolean
): PersonalityProjectionSection | null {
  const key = fallbackText(section.key).toLowerCase();
  if (!key) {
    return null;
  }

  return {
    key,
    title: fallbackText(section.title, section.key),
    render: fallbackText(section.render, "rich_text"),
    bodyMd: String(section.body_md ?? ""),
    payload: richProfileFaq && key === "faq" && section.render === "faq" && Array.isArray(section.payload)
      ? { items: section.payload }
      : asRecord(section.payload),
    isEnabled: section.is_enabled !== false,
    source: fallbackText(section.source) || null,
  };
}

function normalizeProjectionSeo(seo: CmsPersonalityApiProjectionSeo | null | undefined): PersonalityProjectionSeo {
  return {
    title: fallbackText(seo?.title) || null,
    description: fallbackText(seo?.description) || null,
    ogTitle: fallbackText(seo?.og_title) || null,
    ogDescription: fallbackText(seo?.og_description) || null,
    ogImageUrl: normalizeIsoValue(seo?.og_image_url),
    twitterTitle: fallbackText(seo?.twitter_title) || null,
    twitterDescription: fallbackText(seo?.twitter_description) || null,
    twitterImageUrl: normalizeIsoValue(seo?.twitter_image_url),
    canonicalUrl: normalizeIsoValue(seo?.canonical_url),
    robots: fallbackText(seo?.robots) || null,
    jsonld: seo?.jsonld ?? null,
  };
}

function normalizeProjectionMeta(
  meta: CmsPersonalityApiProjectionMeta | null | undefined
): PersonalityProjectionMeta {
  return {
    authoritySource: fallbackText(meta?.authority_source) || null,
    routeMode: fallbackText(meta?.route_mode) || null,
    publicRouteType: fallbackText(meta?.public_route_type) || null,
    schemaVersion: fallbackText(meta?.schema_version) || null,
    authorityMeta: meta?.authority_meta ?? null,
  };
}

function normalizeProjection(
  projection: CmsPersonalityApiProjectionV1 | null | undefined,
  richProfileFaq: boolean
): PersonalityProjection | null {
  if (!projection || typeof projection !== "object") {
    return null;
  }

  const canonicalTypeCode = fallbackText(projection.canonical_type_code).toUpperCase();
  if (!canonicalTypeCode) {
    return null;
  }

  const normalizedProfile = normalizeProjectionProfile(projection.profile);
  const normalizedSummaryCard = normalizeProjectionSummaryCard(projection.summary_card);

  return {
    runtimeTypeCode: fallbackText(projection.runtime_type_code).toUpperCase() || null,
    canonicalTypeCode,
    displayType: fallbackText(projection.display_type, canonicalTypeCode),
    variantCode: fallbackText(projection.variant_code).toUpperCase() || null,
    profile: normalizedProfile,
    summaryCard: normalizedSummaryCard,
    dimensions: Array.isArray(projection.dimensions)
      ? projection.dimensions
          .map(normalizeProjectionDimension)
          .filter((dimension): dimension is PersonalityProjectionDimension => dimension !== null)
      : [],
    sections: Array.isArray(projection.sections)
      ? projection.sections
          .map((section) => normalizeProjectionSection(section, richProfileFaq))
          .filter((section): section is PersonalityProjectionSection => section !== null)
          .filter((section) => section.isEnabled)
      : [],
    seo: normalizeProjectionSeo(projection.seo),
    offerSet: projection.offer_set ?? null,
    meta: normalizeProjectionMeta(projection._meta),
  };
}

function buildProjectionViewModel(
  detailProfile: CmsPersonalityProfile,
  projection: PersonalityProjection
): PersonalityProjectionViewModel {
  const faqSections = detailProfile.sections.filter((section) => section.sectionKey === "faq");
  const supplementalSections = detailProfile.sections.filter(
    (section) => section.sectionKey === "related_content" || isMbti64PromotedDetailSection(section)
  );
  const title = fallbackText(projection.summaryCard.title, projection.displayType, projection.canonicalTypeCode);

  return {
    id: detailProfile.id,
    slug: detailProfile.slug,
    routeSlug: runtimeTypeCodeToSlug(projection.runtimeTypeCode) ?? detailProfile.slug,
    locale: detailProfile.locale,
    isIndexable: detailProfile.isIndexable,
    heroKicker: fallbackText(detailProfile.heroKicker) || null,
    heroQuote: fallbackText(detailProfile.heroQuote) || null,
    heroImageUrl: detailProfile.heroImageUrl,
    canonicalTypeCode: projection.canonicalTypeCode,
    displayType: projection.displayType,
    typeName: projection.profile.typeName,
    nickname: projection.profile.nickname,
    rarity: projection.profile.rarity,
    keywords: projection.profile.keywords,
    heroSummary: projection.profile.heroSummary,
    title,
    subtitle: projection.summaryCard.subtitle,
    summary: projection.summaryCard.summary,
    projection,
    faqSections,
    supplementalSections,
    seoMeta: detailProfile.seoMeta,
    landingSurface: null,
    answerSurface: null,
    seoSurface: null,
  };
}

function toSeoCompatibilityInputFromDetail(
  detail: PersonalityProjectionViewModel | CmsPersonalityProfile
): PersonalitySeoCompatibilityInput {
  if ("projection" in detail) {
    return {
      slug: detail.routeSlug,
      locale: detail.locale,
      title: detail.title,
      subtitle: detail.subtitle ?? "",
      excerpt: detail.summary ?? "",
      isIndexable: detail.isIndexable,
      seoMeta: detail.seoMeta,
    };
  }

  return {
    slug: detail.slug,
    locale: detail.locale,
    title: detail.title,
    subtitle: detail.subtitle,
    excerpt: detail.excerpt,
    isIndexable: detail.isIndexable,
    seoMeta: detail.seoMeta,
  };
}

function buildFallbackJsonLd(profile: CmsPersonalityProfile, canonicalPath: string): Record<string, unknown> {
  const description = fallbackText(profile.seoMeta?.seoDescription, profile.excerpt, profile.subtitle);

  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: fallbackText(profile.seoMeta?.seoTitle, profile.title),
    description,
    about: {
      "@type": "DefinedTerm",
      name: profile.typeCode,
      inDefinedTermSet: profile.scaleCode,
    },
    mainEntityOfPage: canonicalUrl(canonicalPath),
  };
}

function replaceCanonicalValue(
  value: string,
  sourceCanonical: string | null | undefined,
  localizedCanonicalPath: string
): string {
  const normalizedCanonical = canonicalUrl(localizedCanonicalPath);
  const normalizedSourceCanonical = String(sourceCanonical ?? "").trim();

  if (normalizedSourceCanonical) {
    if (value === normalizedSourceCanonical) {
      return normalizedCanonical;
    }

    if (value.startsWith(`${normalizedSourceCanonical}#`)) {
      return `${normalizedCanonical}${value.slice(normalizedSourceCanonical.length)}`;
    }
  }

  return value;
}

function inferPersonalityJsonLdCanonical(jsonld: unknown): string | null {
  const routeIdentityKeys = new Set(["@id", "url", "mainEntityOfPage"]);

  const walk = (value: unknown, routeIdentity = false): string | null => {
    if (Array.isArray(value)) {
      for (const item of value) {
        const candidate = walk(item, routeIdentity);
        if (candidate) {
          return candidate;
        }
      }

      return null;
    }

    if (value && typeof value === "object") {
      for (const [key, nested] of Object.entries(value)) {
        const candidate = walk(nested, routeIdentity || routeIdentityKeys.has(key));
        if (candidate) {
          return candidate;
        }
      }

      return null;
    }

    if (!routeIdentity || typeof value !== "string" || !extractPersonalitySlugFromPublicUrl(value)) {
      return null;
    }

    const normalized = value.trim();

    try {
      if (/^https?:\/\//i.test(normalized)) {
        const url = new URL(normalized);
        return `${url.origin}${url.pathname}`;
      }

      const url = new URL(normalized, "http://localhost");
      return url.pathname;
    } catch {
      return null;
    }
  };

  return walk(jsonld);
}

export function normalizePersonalityJsonLd(
  jsonld: unknown,
  sourceCanonical: string | null | undefined,
  localizedCanonicalPath: string,
  profile: CmsPersonalityProfile
): unknown {
  const effectiveSourceCanonical =
    normalizeIsoValue(sourceCanonical) ?? inferPersonalityJsonLdCanonical(jsonld);
  const walk = (value: unknown): unknown => {
    if (Array.isArray(value)) {
      return value.map(walk);
    }

    if (value && typeof value === "object") {
      return Object.fromEntries(Object.entries(value).map(([key, nested]) => [key, walk(nested)]));
    }

    if (typeof value === "string") {
      return replaceCanonicalValue(value, effectiveSourceCanonical, localizedCanonicalPath);
    }

    return value;
  };

  if (!jsonld) {
    return buildFallbackJsonLd(profile, localizedCanonicalPath);
  }

  const normalized = walk(jsonld);

  if (!normalized || Array.isArray(normalized) || typeof normalized !== "object") {
    return buildFallbackJsonLd(profile, localizedCanonicalPath);
  }

  return {
    "@context": "https://schema.org",
    ...normalized,
    "@type": "AboutPage",
    mainEntityOfPage: canonicalUrl(localizedCanonicalPath),
  };
}

export function mapFrontendLocaleToPersonalityApiLocale(locale: Locale | string): "en" | "zh-CN" | "zh-TW" {
  return locale === "zh-TW" ? locale : toApiLocale(locale);
}

function personalityReadOptions(locale: string) {
  return {
    locale,
    skipAuth: true,
    ...(locale === "zh-TW"
      ? { cache: "no-store" as const, headers: { "X-FAP-Locale": locale } }
      : PUBLIC_API_CACHE_OPTIONS),
  };
}

function isMissingPersonalityRead(error: unknown, locale: string) {
  if (!(error instanceof ApiError)) return false;
  if (error.status === 404) return true;

  // A rollback to a reader without zh-TW rejects this fixed request at locale validation.
  return locale === "zh-TW" && error.status === 422
    && error.errorCode === "INVALID_ARGUMENT" && error.message === "validation.in";
}

function assertTraditionalPersonalityCanonical(value: unknown, suffix = "") {
  if (normalizeInternalHref(value) !== "/zh-TW/personality" + suffix) {
    throw new PublicReadError({ kind: "contract" });
  }
}

export function normalizePersonalitySlug(value: string): string {
  return String(value ?? "").trim().toLowerCase();
}

export function isCanonicalPersonalityBaseSlug(value: string): boolean {
  return MBTI_BASE_SLUG_RE.test(normalizePersonalitySlug(value));
}

export function buildDefaultPublicPersonalitySlug(value: string): string {
  const normalized = normalizePersonalitySlug(value);
  if (!normalized) {
    return "";
  }

  if (MBTI_RUNTIME_SLUG_RE.test(normalized)) {
    return normalized;
  }

  return MBTI_BASE_SLUG_RE.test(normalized) ? `${normalized}-a` : normalized;
}

export function buildPersonalityFrontendUrl(locale: Locale | string, slug: string): string {
  const path = `/personality/${normalizePersonalitySlug(slug)}`;
  return locale === "zh-TW" ? "/zh-TW" + path : localizedPath(path, normalizeLocale(locale));
}

export function normalizePersonalitySeoPayload(
  seo: CmsPersonalitySeoPayload | null,
  profile: PersonalityProjectionViewModel | CmsPersonalityProfile,
  locale: Locale | string
): CmsPersonalitySeoPayload {
  const compatibility = toSeoCompatibilityInputFromDetail(profile);
  const projectionRouteSlug =
    "projection" in profile
      ? runtimeTypeCodeToSlug(profile.projection.runtimeTypeCode) ?? profile.routeSlug
      : null;
  const projectionSeo = "projection" in profile ? profile.projection.seo : null;
  const isBaseTypeProjection =
    "projection" in profile && profile.projection.meta.publicRouteType === "16-type";
  const seoHasProjectionRouteMismatch =
    projectionRouteSlug !== null &&
    hasPersonalityProjectionRouteMismatch(projectionRouteSlug, [
      seo?.meta.canonical,
      seo?.meta.alternates?.en,
      seo?.meta.alternates?.["zh-CN"],
      seo?.surface?.canonicalUrl,
      seo?.surface?.canonicalPath,
      seo?.surface?.alternates.en,
      seo?.surface?.alternates["zh-CN"],
    ]);
  const detailSurface = "projection" in profile ? profile.seoSurface : null;
  const detailSurfaceHasProjectionRouteMismatch =
    projectionRouteSlug !== null &&
    hasPersonalityProjectionRouteMismatch(projectionRouteSlug, [
      detailSurface?.canonicalUrl,
      detailSurface?.canonicalPath,
      detailSurface?.alternates.en,
      detailSurface?.alternates["zh-CN"],
    ]);
  const routeMismatchNoindexRobots = firstNoindexRobotsDirective(
    seoHasProjectionRouteMismatch ? seo?.meta.robots : null,
    seoHasProjectionRouteMismatch ? seo?.surface?.robotsPolicy : null,
    detailSurfaceHasProjectionRouteMismatch ? detailSurface?.robotsPolicy : null
  );
  const acceptedSeo = seoHasProjectionRouteMismatch ? null : seo;
  const acceptedSeoJsonLd =
    acceptedSeo &&
    (!projectionRouteSlug ||
      !hasPersonalityProjectionJsonLdRouteMismatch(projectionRouteSlug, acceptedSeo.jsonld))
      ? acceptedSeo.jsonld
      : null;
  const projectionJsonLd =
    projectionSeo &&
    (!projectionRouteSlug ||
      !hasPersonalityProjectionJsonLdRouteMismatch(projectionRouteSlug, projectionSeo.jsonld))
      ? projectionSeo.jsonld
      : null;
  const canonicalRouteSlug =
    projectionRouteSlug ??
    extractPersonalitySlugFromPublicUrl(acceptedSeo?.meta.canonical) ??
    buildDefaultPublicPersonalitySlug(compatibility.slug);
  const canonicalPath = buildPersonalityFrontendUrl(locale, canonicalRouteSlug);
  const normalizedCanonical = canonicalUrl(canonicalPath);
  const alternateEnSlug =
    projectionRouteSlug ??
    extractPersonalitySlugFromPublicUrl(acceptedSeo?.meta.alternates?.en) ??
    canonicalRouteSlug;
  const alternateZhSlug =
    projectionRouteSlug ??
    extractPersonalitySlugFromPublicUrl(acceptedSeo?.meta.alternates?.["zh-CN"]) ??
    canonicalRouteSlug;
  const title = isBaseTypeProjection
    ? fallbackText(
        projectionSeo?.title,
        acceptedSeo?.meta.title,
        compatibility.seoMeta?.seoTitle,
        compatibility.title
      )
    : fallbackText(
        acceptedSeo?.meta.title,
        compatibility.seoMeta?.seoTitle,
        projectionSeo?.title,
        compatibility.title
      );
  const description = isBaseTypeProjection
    ? fallbackText(
        projectionSeo?.description,
        acceptedSeo?.meta.description,
        compatibility.seoMeta?.seoDescription,
        compatibility.excerpt,
        compatibility.subtitle
      )
    : fallbackText(
        acceptedSeo?.meta.description,
        compatibility.seoMeta?.seoDescription,
        projectionSeo?.description,
        compatibility.excerpt,
        compatibility.subtitle
      );
  const authoritativeNoindexRobots = firstNoindexRobotsDirective(
    routeMismatchNoindexRobots,
    acceptedSeo?.meta.robots,
    acceptedSeo?.surface?.robotsPolicy,
    detailSurface?.robotsPolicy,
    projectionSeo?.robots,
    compatibility.seoMeta?.robots,
    compatibility.isIndexable ? null : "noindex,follow"
  );
  const robots = fallbackText(
    authoritativeNoindexRobots,
    acceptedSeo?.meta.robots,
    projectionSeo?.robots,
    compatibility.seoMeta?.robots,
    compatibility.isIndexable ? "index,follow" : "noindex,follow"
  );
  const ogTitle = isBaseTypeProjection
    ? fallbackText(
        projectionSeo?.ogTitle,
        projectionSeo?.title,
        acceptedSeo?.meta.og.title,
        acceptedSeo?.meta.title,
        compatibility.seoMeta?.ogTitle,
        title
      )
    : fallbackText(
        acceptedSeo?.meta.og.title,
        compatibility.seoMeta?.ogTitle,
        projectionSeo?.ogTitle,
        title
      );
  const ogDescription = isBaseTypeProjection
    ? fallbackText(
        projectionSeo?.ogDescription,
        projectionSeo?.description,
        acceptedSeo?.meta.og.description,
        acceptedSeo?.meta.description,
        compatibility.seoMeta?.ogDescription,
        description
      )
    : fallbackText(
        acceptedSeo?.meta.og.description,
        compatibility.seoMeta?.ogDescription,
        projectionSeo?.ogDescription,
        description
      );
  const ogImage = normalizeIsoValue(
    isBaseTypeProjection
      ? projectionSeo?.ogImageUrl ??
          acceptedSeo?.meta.og.image ??
          compatibility.seoMeta?.ogImageUrl
      : acceptedSeo?.meta.og.image ??
          compatibility.seoMeta?.ogImageUrl ??
          projectionSeo?.ogImageUrl
  );
  const twitterTitle = isBaseTypeProjection
    ? fallbackText(
        projectionSeo?.twitterTitle,
        projectionSeo?.title,
        acceptedSeo?.meta.twitter.title,
        acceptedSeo?.meta.title,
        compatibility.seoMeta?.twitterTitle,
        title
      )
    : fallbackText(
        acceptedSeo?.meta.twitter.title,
        compatibility.seoMeta?.twitterTitle,
        projectionSeo?.twitterTitle,
        title
      );
  const twitterDescription = isBaseTypeProjection
    ? fallbackText(
        projectionSeo?.twitterDescription,
        projectionSeo?.description,
        acceptedSeo?.meta.twitter.description,
        acceptedSeo?.meta.description,
        compatibility.seoMeta?.twitterDescription,
        description
      )
    : fallbackText(
        acceptedSeo?.meta.twitter.description,
        compatibility.seoMeta?.twitterDescription,
        projectionSeo?.twitterDescription,
        description
      );
  const twitterImage = normalizeIsoValue(
    isBaseTypeProjection
      ? projectionSeo?.twitterImageUrl ??
          projectionSeo?.ogImageUrl ??
          acceptedSeo?.meta.twitter.image ??
          acceptedSeo?.meta.og.image ??
          compatibility.seoMeta?.twitterImageUrl ??
          compatibility.seoMeta?.ogImageUrl
      : acceptedSeo?.meta.twitter.image ??
          compatibility.seoMeta?.twitterImageUrl ??
          compatibility.seoMeta?.ogImageUrl ??
          projectionSeo?.twitterImageUrl
  );
  const sourceSurface =
    acceptedSeo?.surface ??
    (detailSurfaceHasProjectionRouteMismatch ? null : detailSurface);
  const routeBoundSurface =
    projectionRouteSlug && sourceSurface
      ? {
          ...sourceSurface,
          robotsPolicy: authoritativeNoindexRobots ?? sourceSurface.robotsPolicy,
          robotsPolicyExplicit: authoritativeNoindexRobots
            ? true
            : sourceSurface.robotsPolicyExplicit,
          indexabilityState: authoritativeNoindexRobots
            ? "noindex"
            : sourceSurface.indexabilityState,
          indexEligible: authoritativeNoindexRobots
            ? false
            : sourceSurface.indexEligible,
          indexState: authoritativeNoindexRobots
            ? "noindex"
            : sourceSurface.indexState,
          title: isBaseTypeProjection ? title : sourceSurface.title,
          description: isBaseTypeProjection ? description : sourceSurface.description,
          canonicalUrl: normalizedCanonical,
          canonicalPath,
          alternates: {
            ...sourceSurface.alternates,
            en: canonicalUrl(buildPersonalityFrontendUrl("en", projectionRouteSlug)),
            "zh-CN": canonicalUrl(buildPersonalityFrontendUrl("zh", projectionRouteSlug)),
          },
          og: {
            ...sourceSurface.og,
            title: isBaseTypeProjection ? ogTitle : sourceSurface.og.title,
            description: isBaseTypeProjection
              ? ogDescription
              : sourceSurface.og.description,
            image: isBaseTypeProjection ? ogImage : sourceSurface.og.image,
            url: normalizedCanonical,
          },
          twitter: {
            ...sourceSurface.twitter,
            title: isBaseTypeProjection
              ? twitterTitle
              : sourceSurface.twitter.title,
            description: isBaseTypeProjection
              ? twitterDescription
              : sourceSurface.twitter.description,
            image: isBaseTypeProjection
              ? twitterImage
              : sourceSurface.twitter.image,
          },
        }
      : sourceSurface;
  const jsonLdFallbackSeoMeta: CmsPersonalitySeoMeta = {
    seoTitle: title,
    seoDescription: description,
    canonicalUrl: normalizedCanonical,
    ogTitle: compatibility.seoMeta?.ogTitle ?? null,
    ogDescription: compatibility.seoMeta?.ogDescription ?? null,
    ogImageUrl: compatibility.seoMeta?.ogImageUrl ?? null,
    twitterTitle: compatibility.seoMeta?.twitterTitle ?? null,
    twitterDescription: compatibility.seoMeta?.twitterDescription ?? null,
    twitterImageUrl: compatibility.seoMeta?.twitterImageUrl ?? null,
    robots: compatibility.seoMeta?.robots ?? null,
    jsonldOverrides: compatibility.seoMeta?.jsonldOverrides ?? null,
  };
  const jsonLdFallbackProfile: CmsPersonalityProfile =
    "projection" in profile
      ? {
          id: null,
          variantId: null,
          profileId: null,
          orgId: 0,
          scaleCode: DEFAULT_SCALE_CODE,
          typeCode: profile.canonicalTypeCode,
          baseTypeCode: profile.canonicalTypeCode,
          runtimeTypeCode: profile.projection.runtimeTypeCode,
          variantCode: profile.projection.variantCode,
          displayType: profile.displayType,
          publicRouteSlug: profile.routeSlug,
          publicRouteType: profile.projection.meta.publicRouteType,
          slug: profile.slug,
          baseSlug: profile.slug,
          locale: profile.locale,
          title: compatibility.title,
          subtitle: compatibility.subtitle,
          excerpt: compatibility.excerpt,
          status: "published",
          isPublic: true,
          isIndexable: compatibility.isIndexable,
          publishedAt: null,
          updatedAt: null,
          seoMeta: jsonLdFallbackSeoMeta,
          heroKicker: profile.heroKicker ?? profile.canonicalTypeCode,
          heroQuote: profile.heroQuote ?? "",
          heroImageUrl: profile.heroImageUrl,
          sections: [],
        }
      : {
          ...profile,
          seoMeta: jsonLdFallbackSeoMeta,
        };
  const selectedJsonLd = isBaseTypeProjection
    ? projectionJsonLd ?? acceptedSeoJsonLd
    : acceptedSeoJsonLd ?? projectionJsonLd;
  const selectedJsonLdCanonical = isBaseTypeProjection
    ? projectionJsonLd
      ? projectionSeo?.canonicalUrl
      : acceptedSeoJsonLd
        ? acceptedSeo?.meta.canonical
        : null
    : acceptedSeoJsonLd
      ? acceptedSeo?.meta.canonical
      : projectionJsonLd
        ? projectionSeo?.canonicalUrl
        : null;

  return {
    meta: {
      title,
      description,
      canonical: normalizedCanonical,
      alternates: {
        en: canonicalUrl(buildPersonalityFrontendUrl("en", alternateEnSlug)),
        "zh-CN": canonicalUrl(buildPersonalityFrontendUrl("zh", alternateZhSlug)),
      },
      og: {
        title: ogTitle,
        description: ogDescription,
        image: ogImage,
        type: fallbackText(acceptedSeo?.meta.og.type, "article"),
      },
      twitter: {
        card: fallbackText(acceptedSeo?.meta.twitter.card, "summary_large_image"),
        title: twitterTitle,
        description: twitterDescription,
        image: twitterImage,
      },
      robots,
    },
    jsonld: normalizePersonalityJsonLd(
      selectedJsonLd,
      selectedJsonLdCanonical,
      canonicalPath,
      jsonLdFallbackProfile
    ),
    surface: routeBoundSurface,
  };
}

function runtimeTypeCodeToSlug(value: string | null | undefined): string | null {
  const normalized = normalizePersonalitySlug(String(value ?? ""));

  return MBTI_RUNTIME_SLUG_RE.test(normalized) ? normalized : null;
}

function extractPersonalitySlugFromPublicUrl(value: string | null | undefined): string | null {
  const normalized = String(value ?? "").trim();
  if (!normalized) {
    return null;
  }

  try {
    const url = /^https?:\/\//i.test(normalized) ? new URL(normalized) : new URL(normalized, "http://localhost");
    const match = url.pathname.match(/^\/(?:en|zh)\/personality\/([a-z]{4}(?:-[at])?)\/?$/i);

    return match?.[1] ? normalizePersonalitySlug(match[1]) : null;
  } catch {
    return null;
  }
}

function hasPersonalityProjectionRouteMismatch(
  expectedSlug: string,
  candidates: Array<string | null | undefined>
): boolean {
  return candidates.some((candidate) => {
    const candidateSlug = extractPersonalitySlugFromPublicUrl(candidate);

    return candidateSlug !== null && candidateSlug !== expectedSlug;
  });
}

function hasPersonalityProjectionJsonLdRouteMismatch(
  expectedSlug: string,
  jsonld: unknown
): boolean {
  const routeIdentityKeys = new Set(["@id", "url", "mainEntityOfPage"]);

  const walk = (value: unknown, routeIdentity = false): boolean => {
    if (Array.isArray(value)) {
      return value.some((item) => walk(item, routeIdentity));
    }

    if (value && typeof value === "object") {
      return Object.entries(value).some(([key, nested]) =>
        walk(nested, routeIdentity || routeIdentityKeys.has(key))
      );
    }

    if (!routeIdentity || typeof value !== "string") {
      return false;
    }

    const candidateSlug = extractPersonalitySlugFromPublicUrl(value);

    return candidateSlug !== null && candidateSlug !== expectedSlug;
  };

  return walk(jsonld);
}

function firstNoindexRobotsDirective(
  ...values: Array<string | null | undefined>
): string | null {
  for (const value of values) {
    const normalized = fallbackText(value);
    if (/\bnoindex\b/i.test(normalized)) {
      return normalized;
    }
  }

  return null;
}

export async function listPersonalityProfiles(
  params: GetCmsPersonalityProfilesParams
): Promise<GetCmsPersonalityProfilesResult> {
  const requestedPage = typeof params.page === "number" && params.page > 0 ? params.page : 1;
  const requestedPerPage =
    typeof params.perPage === "number" && params.perPage > 0 ? Math.min(params.perPage, 100) : 20;
  const query = buildQuery({
    locale: mapFrontendLocaleToPersonalityApiLocale(params.locale),
    org_id: DEFAULT_ORG_ID,
    scale_code: DEFAULT_SCALE_CODE,
    page: requestedPage,
    per_page: requestedPerPage,
    include_variants: params.includeVariants ? 1 : undefined,
  });

  try {
    const response = await apiClient.get<CmsPersonalityListApiResponse>(`/v0.5/personality${query}`, {
      ...personalityReadOptions(params.locale),
    });

    if (params.locale === "zh-TW") {
      assertTraditionalPersonalityCanonical(response?.seo_meta?.canonical_url);
      if (!Array.isArray(response.items) || response.items.some(item => item.locale !== "zh-TW")) {
        throw new PublicReadError({ kind: "contract" });
      }
    }

    const items = Array.isArray(response.items)
      ? response.items
          .map(normalizeProfileSummary)
          .filter((item) => item.slug && item.typeCode && item.title)
          .filter((item) => matchesRequestedLocale(item.locale, params.locale))
      : [];

    return {
      items,
      sections: (response.sections ?? []).map(normalizeSection).filter((section): section is CmsPersonalitySection => section !== null),
      ...(response.traditional_language_alternates ? {
        traditionalLanguageAlternates: normalizeTraditionalPersonalityLanguageAlternates(response.traditional_language_alternates, response.seo_meta?.canonical_url),
      } : {}),
      seoMeta: normalizeSeoMeta(response.seo_meta ?? null),
      landingSurface: normalizeLandingSurface(response.landing_surface_v1 ?? null),
      pagination: {
        currentPage:
          typeof response.pagination?.current_page === "number"
            ? response.pagination.current_page
            : requestedPage,
        perPage:
          typeof response.pagination?.per_page === "number"
            ? response.pagination.per_page
            : requestedPerPage,
        total: typeof response.pagination?.total === "number" ? response.pagination.total : items.length,
        lastPage: typeof response.pagination?.last_page === "number" ? response.pagination.last_page : 1,
      },
    };
  } catch (error) {
    if (isMissingPersonalityRead(error, params.locale)) {
      return {
        items: [],
        landingSurface: null,
        pagination: emptyPagination(requestedPage, requestedPerPage),
      };
    }

    throw error;
  }
}

async function getPersonalityDetailResponseBySlugOrType(
  slugOrType: string,
  locale: Locale | string
): Promise<CmsPersonalityDetailApiResponse | null> {
  const normalizedSlug = normalizePersonalitySlug(slugOrType);
  if (!normalizedSlug) {
    return null;
  }

  const query = buildQuery({
    locale: mapFrontendLocaleToPersonalityApiLocale(locale),
    org_id: DEFAULT_ORG_ID,
    scale_code: DEFAULT_SCALE_CODE,
  });

  try {
    const response = await apiClient.get<CmsPersonalityDetailApiResponse>(
      `/v0.5/personality/${encodeURIComponent(normalizedSlug)}${query}`,
      {
        ...personalityReadOptions(locale),
        timeoutMs: PERSONALITY_PUBLIC_READ_TIMEOUT_MS,
      }
    );
    if (locale === "zh-TW") {
      assertTraditionalPersonalityCanonical(response?.seo_meta?.canonical_url, "/" + normalizedSlug);
      if (response.profile?.locale !== locale) throw new PublicReadError({ kind: "contract" });
    }
    return response;
  } catch (error) {
    if (isMissingPersonalityRead(error, locale)) {
      return null;
    }

    throw error;
  }
}

export async function getPersonalityProfileBySlugOrType(
  slugOrType: string,
  locale: Locale | string
): Promise<CmsPersonalityProfile | null> {
  const response = await getPersonalityDetailResponseBySlugOrType(slugOrType, locale);
  if (!response?.profile) {
    return null;
  }

  const profile = normalizeProfileDetail(response.profile, response.sections, response.seo_meta ?? null);
  return profile.slug && profile.title ? profile : null;
}

export async function getPersonalityProjectionDetailBySlugOrType(
  slugOrType: string,
  locale: Locale | string,
  readerPath?: string
): Promise<PersonalityProjectionViewModel | null> {
  const richProfileFaq = readerPath === `/${locale}/personality/${slugOrType}` &&
    usesMbtiRichReader(readerPath, "profile");
  const response = await getPersonalityDetailResponseBySlugOrType(slugOrType, locale);
  if (!response?.profile) {
    return null;
  }

  const detailProfile = normalizeProfileDetail(response.profile, response.sections, response.seo_meta ?? null);
  if (!detailProfile.slug || !detailProfile.title) {
    return null;
  }

  const projection = normalizeProjection(response.mbti_public_projection_v1, richProfileFaq);
  if (!projection) {
    return null;
  }

  return {
    ...(response.traditional_language_alternates ? {
      traditionalLanguageAlternates: normalizeTraditionalPersonalityLanguageAlternates(response.traditional_language_alternates, response.seo_meta?.canonical_url),
    } : {}),
    ...buildProjectionViewModel(detailProfile, projection),
    landingSurface: normalizeLandingSurface(response.landing_surface_v1 ?? null),
    answerSurface: normalizeAnswerSurface(response.answer_surface_v1 ?? null),
    seoSurface: normalizeSeoSurface(response.seo_surface_v1 ?? null),
  };
}

export async function getPersonalitySeoBySlugOrType(
  slugOrType: string,
  locale: Locale | string
): Promise<CmsPersonalitySeoPayload | null> {
  const normalizedSlug = normalizePersonalitySlug(slugOrType);
  if (!normalizedSlug) {
    return null;
  }

  const query = buildQuery({
    locale: mapFrontendLocaleToPersonalityApiLocale(locale),
    org_id: DEFAULT_ORG_ID,
    scale_code: DEFAULT_SCALE_CODE,
  });

  try {
    const response = await apiClient.get<CmsPersonalitySeoApiResponse>(
      `/v0.5/personality/${encodeURIComponent(normalizedSlug)}/seo${query}`,
      {
        ...personalityReadOptions(locale),
        timeoutMs: PERSONALITY_PUBLIC_READ_TIMEOUT_MS,
      }
    );

    if (locale === "zh-TW") assertTraditionalPersonalityCanonical(response?.meta?.canonical, "/" + normalizedSlug);

    return {
      meta: {
        title: fallbackText(response.meta?.title),
        description: fallbackText(response.meta?.description),
        canonical: normalizeIsoValue(response.meta?.canonical),
        alternates: {
          en: normalizeIsoValue(response.meta?.alternates?.en),
          "zh-CN": normalizeIsoValue(response.meta?.alternates?.["zh-CN"]),
        },
        og: {
          title: fallbackText(response.meta?.og?.title, response.meta?.title),
          description: fallbackText(response.meta?.og?.description, response.meta?.description),
          image: normalizeIsoValue(response.meta?.og?.image),
          type: fallbackText(response.meta?.og?.type, "article"),
        },
        twitter: {
          card: fallbackText(response.meta?.twitter?.card, "summary_large_image"),
          title: fallbackText(response.meta?.twitter?.title, response.meta?.title),
          description: fallbackText(response.meta?.twitter?.description, response.meta?.description),
          image: normalizeIsoValue(response.meta?.twitter?.image ?? response.meta?.og?.image),
        },
        robots: fallbackText(response.meta?.robots, "index,follow"),
      },
      jsonld: response.jsonld ?? null,
      surface: normalizeSeoSurface(response.seo_surface_v1 ?? null),
    };
  } catch (error) {
    if (isMissingPersonalityRead(error, locale)) {
      return null;
    }

    throw error;
  }
}

export async function getPersonalityComparisonBySlug(
  comparisonSlug: string,
  locale: Locale | string
): Promise<PersonalityComparisonViewModel | null> {
  const normalizedSlug = normalizePersonalityComparisonSlug(comparisonSlug);
  if (!normalizedSlug) {
    return null;
  }

  const query = buildQuery({
    locale: mapFrontendLocaleToPersonalityApiLocale(locale),
    org_id: DEFAULT_ORG_ID,
    scale_code: DEFAULT_SCALE_CODE,
  });

  try {
    const response = await apiClient.get<CmsPersonalityComparisonApiResponse>(
      `/v0.5/personality/comparisons/${encodeURIComponent(normalizedSlug)}${query}`,
      {
        ...personalityReadOptions(locale),
      }
    );

    if (locale === "zh-TW") {
      const projection = response?.comparison_public_projection_v1;
      assertTraditionalPersonalityCanonical(projection?.canonical_url, "/" + normalizedSlug);
      if (projection?.locale !== locale || projection.comparison_slug !== normalizedSlug) {
        throw new PublicReadError({ kind: "contract" });
      }
    }
    return normalizePersonalityComparisonPayload(response, locale);
  } catch (error) {
    if (isMissingPersonalityRead(error, locale)) {
      return null;
    }

    throw error;
  }
}

export async function listPersonalityComparisons(
  locale: Locale | string
): Promise<PersonalityComparisonListViewModel> {
  const query = buildQuery({
    locale: mapFrontendLocaleToPersonalityApiLocale(locale),
    org_id: DEFAULT_ORG_ID,
    scale_code: DEFAULT_SCALE_CODE,
  });

  try {
    const response = await apiClient.get<CmsPersonalityComparisonListApiResponse>(
      `/v0.5/personality/comparisons${query}`,
      {
        ...personalityReadOptions(locale),
      }
    );

    if (locale === "zh-TW") {
      const projection = response?.comparison_list_public_projection_v1;
      if (projection?.locale !== locale || !Array.isArray(projection.groups)) {
        throw new PublicReadError({ kind: "contract" });
      }
      for (const group of projection.groups) {
        if (!Array.isArray(group.items)) throw new PublicReadError({ kind: "contract" });
        for (const item of group.items) {
          const slug = normalizePersonalityComparisonSlug(item.slug);
          if (!slug || item.locale !== locale) throw new PublicReadError({ kind: "contract" });
          assertTraditionalPersonalityCanonical(item.canonical_url, "/" + slug);
        }
      }
    }
    return normalizePersonalityComparisonListPayload(response, locale);
  } catch (error) {
    if (isMissingPersonalityRead(error, locale)) {
      return normalizePersonalityComparisonListPayload({}, locale);
    }

    throw error;
  }
}
