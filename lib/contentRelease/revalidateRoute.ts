import { isLang,slug as sinsSlug,article as sinsArticle } from "@/lib/sevenSinsLocal/registry";
import { registeredReleasePath, isProtectedReleasePath } from "@/lib/contentRelease/registeredReleasePaths";
import { careerDetailCacheTag } from "@/lib/career/api/fetchCareerJobBundle";
import { normalizeDisplayLocale, type DisplayLocale } from "@/lib/i18n/locales";
import { supportDetailPath } from "@/lib/support/publicPaths";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { articleDetailCacheTag, articleSeoCacheTag } from "@/lib/cms/articleCacheTags";
import {
  buildEnneagramPublicContentPath,
  ENNEAGRAM_PUBLIC_ROUTE_ENTRIES,
} from "@/lib/personality/enneagramPublicRoutes";
import { rebuildLlmsFullResponseCache, scheduleLlmsFullResponseCacheRebuild } from "@/lib/seo/llmsFullRoute";
import { invalidateLlmsFullResponseCache, synchronizeLlmsFullAuthority } from "@/lib/seo/llmsFullResponseCache";
import { authenticateContentReleaseRevalidation } from "@/lib/security/contentReleaseRevalidationAuth";
import { getSiteUrlOrThrow, isConfiguredStagingSiteUrl } from "@/lib/site";
import { IQ_PUBLIC_ENTRY_PATHS, IQ_PUBLIC_ENTRY_SLUG, invalidateIqEntryLkgGenerations, EQ_EXISTING_PUBLIC_PATHS, invalidateEqEntryLkgGenerations } from "@/lib/tests/iqEntryLastKnownGoodGeneration";

type ContentReleasePayload = {
  operation?: "refresh_llms_full";
  source_fingerprint?: string;
  content?: {
    type?: string;
    slug?: string;
    org_id?:number;
    translation_group_id?:string;
    source_article_id?:number;
    locale?: string;
    path_scope?: string;
    published_revision_id?: number;
    content_sha256?: string;
    publication_state?: string;
    indexable?: boolean;
  };
  cache_signal?: {
    paths?: string[];
    urls?: string[];
  };
};

type PathDecision = {
  path: string;
  reason?: string;
};

const DEFAULT_PUBLIC_FRONTEND_ORIGINS = ["https://fermatmind.com", "https://www.fermatmind.com"];
const ARTICLE_DETAIL_ONLY_SCOPE = "article_detail_only";
const PUBLIC_CONTENT_PAGE_SLUGS = new Set(["about", "brand", "charter", "foundation", "careers", "policies"]);
const PERSONALITY_CONTENT_TYPES = new Set([
  "personality_profile",
  "personality_profile_variant",
  "personality_profile_comparison",
  "mbti64_personality_profile",
  "mbti64_personality_profile_variant",
  "mbti64_personality_profile_comparison",
]);
const CAREER_JOB_CONTENT_TYPES = new Set(["job", "career_job", "career_job_detail"]);
const ENNEAGRAM_PUBLIC_REVALIDATION_PATHS = new Set(
  ENNEAGRAM_PUBLIC_ROUTE_ENTRIES.flatMap((entry) => [
    buildEnneagramPublicContentPath("en", entry),
    buildEnneagramPublicContentPath("zh", entry),
  ])
);

const RELEASE_LOCALES = {
  en: { segment: "en", tag: "en" },
  zh: { segment: "zh", tag: "zh-CN" },
  "zh-TW": { segment: "zh-TW", tag: "zh-TW" },
} as const;
const EXPLICIT_LOCALE_PREFIX = /^\/(en|zh|zh-TW)(?=\/|$)/;

function releaseLocale(locale: string | null | undefined) {
  const segment = normalizeDisplayLocale(locale)
    ?? (String(locale ?? "").toLowerCase().startsWith("zh") ? "zh" : "en");
  return RELEASE_LOCALES[segment];
}

function configuredPublicOrigins(requestOrigin: string): Set<string> {
  const origins = new Set([requestOrigin, ...DEFAULT_PUBLIC_FRONTEND_ORIGINS]);

  for (const candidate of [process.env.NEXT_PUBLIC_SITE_URL, process.env.PUBLIC_BASE_URL]) {
    const normalized = String(candidate ?? "").trim();
    if (!normalized) {
      continue;
    }

    try {
      origins.add(new URL(normalized).origin);
    } catch {
      // Ignore malformed deployment metadata; request-origin validation still applies.
    }
  }

  return origins;
}

function normalizePath(path: string, requestOrigin: string): string | null {
  const normalized = String(path ?? "").trim();
  if (!normalized) {
    return null;
  }

  if (/^https?:\/\//i.test(normalized)) {
    try {
      const rawPath = normalized.replace(/^https?:\/\/[^/?#]*/i, "").split(/[?#]/, 1)[0];
      if (rejectionReasonForEncoding(rawPath)) return null;
      const url = new URL(normalized);
      if (!configuredPublicOrigins(requestOrigin).has(url.origin)) {
        return null;
      }

      return url.pathname || null;
    } catch {
      return null;
    }
  }

  return normalized.startsWith("/") ? normalized : `/${normalized}`;
}

const TRADITIONAL_CMS_CACHE_PATHS = new Set(["/zh-TW/about", "/zh-TW/brand", "/zh-TW/charter", "/zh-TW/careers", "/zh-TW/privacy", "/zh-TW/terms", "/zh-TW/method-boundaries", "/zh-TW/science", "/zh-TW/support/contact", "/zh-TW/foundation", "/zh-TW/policies", "/zh-TW/support/faq", "/zh-TW/support/about", "/zh-TW/support/team", "/zh-TW/support/used-and-mentioned", "/zh-TW/support/for-business-and-research", "/zh-TW/common-misconceptions", "/zh-TW/data-privacy", "/zh-TW/support/data-deletion", "/zh-TW/support/payment-refund", "/zh-TW/support/privacy-data", "/zh-TW/support/result-recovery", "/zh-TW/support/unlock-failure", "/zh-TW/item-design-notes", "/zh-TW/reliability-validity", "/zh-TW/personality/big-five/methodology", "/zh-TW/personality/big-five/source-review-policy"]);

function localizedPath(sourcePath: string, locale: DisplayLocale): string {
  const path = supportDetailPath(sourcePath);
  if (path === "/") {
    return locale === "zh" ? "/" : `/${locale}`;
  }

  if (
    EXPLICIT_LOCALE_PREFIX.test(path) ||
    path === "/sitemap.xml" ||
    path === "/llms.txt" ||
    path === "/llms-full.txt" ||
    path.startsWith("/api/") ||
    path.startsWith("/ops/") ||
    path.startsWith("/result/") ||
    path.startsWith("/results/") ||
    path.startsWith("/orders/") ||
    path.startsWith("/payment/") ||
    path.startsWith("/pay/") ||
    path.startsWith("/share/")
  ) {
    return path;
  }

  return `/${locale}${path}`;
}

function normalizeSlug(slug: string | null | undefined): string | null {
  const normalized = String(slug ?? "").trim().toLowerCase();

  return /^[a-z0-9][a-z0-9-]*$/.test(normalized) ? normalized : null;
}

function isAllowedPublicPath(path: string): boolean {
  if (TRADITIONAL_CMS_CACHE_PATHS.has(path)) return true;
  if (path === "/" || EXPLICIT_LOCALE_PREFIX.exec(path)?.[0] === path) {
    return true;
  }

  if (path === "/sitemap.xml" || path === "/llms.txt" || path === "/llms-full.txt") {
    return true;
  }

  if (ENNEAGRAM_PUBLIC_REVALIDATION_PATHS.has(path)) {
    return true;
  }

  const publicPatterns = [
    /^\/articles(?:\/[a-z0-9][a-z0-9-]*)?$/,
    /^\/(?:zh|en|zh-TW)\/articles(?:\/[a-z0-9][a-z0-9-]*)?$/,
    /^\/(?:zh|en)\/topics\/[a-z0-9][a-z0-9-]*$/,
    /^\/(?:zh|en|zh-TW)\/career\/guides(?:\/[a-z0-9][a-z0-9-]*)?$/,
    /^\/(?:zh|en|zh-TW)\/career\/jobs\/[a-z0-9][a-z0-9-]*$/,
    /^\/(?:zh|en)\/tests\/[a-z0-9][a-z0-9-]*$/,
    /^\/(?:zh|en)\/personality(?:\/[a-z0-9][a-z0-9-]*)?$/,
    /^\/(?:zh|en)\/personality\/big-five\/[a-z0-9][a-z0-9-]*$/,
    /^\/(?:zh|en)\/(?:about|brand|charter|foundation|careers|policies)$/,
    /^\/(?:zh|en)\/(?:science|item-design-notes|common-misconceptions)$/,
    /^\/(?:zh|en)\/help\/[a-z0-9][a-z0-9-]*$/,
    /^\/(?:zh|en)\/support(?:\/[a-z0-9][a-z0-9-]*)?$/,
    /^\/support(?:\/[a-z0-9][a-z0-9-]*)?$/,
    /^\/zh-TW\/support$/,
  ];

  return publicPatterns.some((pattern) => pattern.test(path)) || registeredReleasePath(path) !== null;
}

function rejectionReasonForEncoding(path: string): string | null {
  try {
    const decoded = decodeURIComponent(path);
    return decoded.includes("..") || decoded.includes("\\") ? "path_traversal" : null;
  } catch {
    return "malformed_path";
  }
}

function rejectionReason(path: string | null): string | null {
  if (!path) {
    return "malformed_path";
  }

  if (!path.startsWith("/") || path.startsWith("//")) return "malformed_path";
  const encodingIssue = rejectionReasonForEncoding(path);
  if (encodingIssue) return encodingIssue;

  if (
    path.startsWith("/api/") ||
    path.startsWith("/ops/") ||
    path.startsWith("/result/") ||
    path.startsWith("/results/") ||
    path.startsWith("/orders/") ||
    path.startsWith("/payment/") ||
    path.startsWith("/pay/") ||
    path.startsWith("/share/") ||
    /^\/(?:(?:zh|en|zh-TW)\/)?(?:api|ops|result|results|orders|payment|pay|share)(?:\/|$)/.test(path) ||
    /^\/(?:(?:zh|en|zh-TW)\/)?tests\/(?:[^/]+\/){1,2}(?:take|results?)(?:\/|$)/.test(path)
  ) {
    return "private_or_api_path";
  }

  if (isProtectedReleasePath(path) || !isAllowedPublicPath(path)) {
    return "not_allowlisted";
  }

  return null;
}

export function collectPathDecisions(payload: ContentReleasePayload, requestOrigin = "https://fermatmind.com") {
  const c = payload.content;
  const paths = payload.cache_signal?.paths ?? [];
  const urls = payload.cache_signal?.urls ?? [];
  const raw = Array.isArray(paths) && Array.isArray(urls) ? [...paths,...urls] : null;
  const localPath = raw?.some(p => {
    const path = normalizePath(p, requestOrigin)?.toLowerCase();
    return path && isLang(path.split("/")[1]) && path.includes(sinsArticle);
  });
  const sinsSourceId = isConfiguredStagingSiteUrl() ? 293 : 298;
  const marked = normalizeSlug(c?.translation_group_id) === sinsSlug || Number(c?.source_article_id) === sinsSourceId;
  if (normalizeSlug(c?.slug) === sinsSlug || marked || localPath) {
    const invalid = {accepted: [] as string[], rejected: [{path: sinsArticle, reason: "sins_article_identity_invalid"}]};
    if (!raw || c?.type !== "article" || c.slug !== sinsSlug || payload.operation !== undefined ||
        raw.some(p => typeof p !== "string" || /[?#%\\]/.test(p) || p.trim() !== p || /\/\.{1,2}(?:\/|$)/.test(p))) return invalid;

    const normalized = [...new Set(raw.map(p => normalizePath(p, requestOrigin)))];
    if (marked || localPath || isLang(c.locale ?? "")) {
      const expected = "/" + c.locale + sinsArticle;
      if (!isLang(c.locale ?? "") || c.org_id !== 0 || c.source_article_id !== sinsSourceId || c.translation_group_id !== sinsSlug ||
          !Number.isSafeInteger(c.published_revision_id) || Number(c.published_revision_id) <= 0 ||
          !normalized.includes(expected) || normalized.some(p => p !== expected && p !== "/sitemap.xml")) return invalid;
      return {accepted: normalized.filter((p):p is string => p !== null), rejected: [] as PathDecision[]};
    }

    // Only the native unmarked legacy envelope can enter the original branch.
    const legacy = c.locale === "zh-CN" ? "zh" : c.locale;
    if (!legacy || !["en", "zh", "zh-TW"].includes(legacy) ||
        !normalized.includes("/" + legacy + sinsArticle) ||
        normalized.some(p => !p || (!EXPLICIT_LOCALE_PREFIX.test(p) &&
          !["/", "/llms.txt", "/llms-full.txt", "/sitemap.xml"].includes(p)))) return invalid;
  }
  const { segment: locale } = releaseLocale(payload.content?.locale);
  const directPaths = [...(payload.cache_signal?.paths ?? []), ...(payload.cache_signal?.urls ?? [])]
    .map((path) => normalizePath(path, requestOrigin));

  const localized = directPaths
    .filter((path): path is string => Boolean(path))
    .map((path) => localizedPath(path, locale));
  const type = String(payload.content?.type ?? "").trim();
  const slug = normalizeSlug(payload.content?.slug);
  const articleDetailOnly = type === "article" && payload.content?.path_scope === ARTICLE_DETAIL_ONLY_SCOPE;

  if (type === "article" && !articleDetailOnly) {
    // During the Web-first rollout the previous API still expects its
    // explicit Simplified path plan verbatim, but already expects TW tags.
    const legacyTaiwanPlan = locale === "zh-TW" && slug
      && localized.includes("/zh") && localized.includes("/zh/articles")
      && localized.includes(`/zh/articles/${slug}`)
      && !localized.includes(`/zh-TW/articles/${slug}`);
    const indexes = locale === "zh-TW" && !legacyTaiwanPlan
      ? ["/zh-TW/articles"]
      : ["/zh/articles", "/en/articles"];

    localized.push(...indexes);
    if (slug) localized.push(...indexes.map((index) => `${index}/${slug}`));
    localized.push("/llms.txt", "/llms-full.txt");
  } else if (type === "support_article" || type === "interpretation_guide") {
    localized.push(localizedPath("/support", locale));
  }

  if (type === "content_page") {
    let derivesPublicContentPagePath = false;

    if (slug && PUBLIC_CONTENT_PAGE_SLUGS.has(slug)) {
      localized.push(localizedPath(`/${slug}`, locale));
      derivesPublicContentPagePath = true;
    }

    if (String(payload.content?.slug ?? "").startsWith("help-")) {
      localized.push(localizedPath("/support", locale));
      derivesPublicContentPagePath = true;
    }

    if (derivesPublicContentPagePath) {
      localized.push("/llms.txt", "/llms-full.txt");
    }
  }

  if (PERSONALITY_CONTENT_TYPES.has(type)) {
    localized.push(localizedPath("/personality", locale));

    if (slug) {
      localized.push(localizedPath(`/personality/${slug}`, locale));
    }

    localized.push("/llms.txt", "/llms-full.txt");
  }

  if (CAREER_JOB_CONTENT_TYPES.has(type) && slug) {
    localized.push(localizedPath(`/career/jobs/${slug}`, locale));
  }

  const accepted: string[] = [];
  const rejected: PathDecision[] = [];
  const seen = new Set<string>();

  for (const rawPath of localized) {
    const reason = rejectionReason(rawPath);
    if (reason) {
      rejected.push({ path: rawPath, reason });
      continue;
    }

    const target = registeredReleasePath(rawPath) ?? rawPath;
    if (!seen.has(target)) {
      accepted.push(target);
      seen.add(target);
    }
  }

  for (const rawPath of directPaths) {
    if (rawPath !== null) {
      continue;
    }
    rejected.push({ path: "", reason: "malformed_or_external_url" });
  }

  return { accepted, rejected };
}

function validateArticleDetailOnlyScope(
  payload: ContentReleasePayload,
  decisions: ReturnType<typeof collectPathDecisions>,
  requestOrigin: string,
): string | null {
  if (payload.content?.path_scope !== ARTICLE_DETAIL_ONLY_SCOPE) {
    return null;
  }

  if (payload.content?.type !== "article") {
    return "article_detail_only_type_invalid";
  }

  const slug = normalizeSlug(payload.content.slug);
  const rawLocale = String(payload.content.locale ?? "").trim();
  if (!slug || !Object.values(RELEASE_LOCALES).some(({ tag }) => tag === rawLocale)) {
    return "article_detail_only_identity_invalid";
  }

  const publishedRevisionId = payload.content.published_revision_id;
  const contentSha256 = String(payload.content.content_sha256 ?? "").trim();
  if (!Number.isSafeInteger(publishedRevisionId) || Number(publishedRevisionId) <= 0 || !/^[a-f0-9]{64}$/.test(contentSha256)) {
    return "article_detail_only_state_lock_invalid";
  }

  const requestedPaths = [
    ...(payload.cache_signal?.paths ?? []),
    ...(payload.cache_signal?.urls ?? []),
  ];
  const expectedPath = `/${releaseLocale(rawLocale).segment}/articles/${slug}`;
  const normalizedRequestedPath = requestedPaths.length === 1
    ? normalizePath(requestedPaths[0], requestOrigin)
    : null;

  if (
    requestedPaths.length !== 1
    || requestedPaths[0] !== expectedPath
    || normalizedRequestedPath !== expectedPath
    || decisions.rejected.length !== 0
    || decisions.accepted.length !== 1
    || decisions.accepted[0] !== expectedPath
  ) {
    return "article_detail_only_path_mismatch";
  }

  return null;
}

export async function POST(request: NextRequest) {
  const rawBody = await request.text();
  const auth = await authenticateContentReleaseRevalidation(request, rawBody);
  if (!auth.ok) {
    console.warn("content_release_revalidation_rejected", { error_code: auth.errorCode });
    return NextResponse.json(
      {
        ok: false,
        error_code: auth.errorCode,
        message: auth.message,
      },
      { status: auth.status }
    );
  }

  const payload = (() => {
    try { return JSON.parse(rawBody) as ContentReleasePayload; } catch { return null; }
  })();
  if (payload?.operation === "refresh_llms_full" && payload.content && collectPathDecisions(payload,request.nextUrl.origin).rejected.some(p=>p.reason==="sins_article_identity_invalid")) {
    return NextResponse.json({ok:false,revalidated_paths:[],rejected_paths:[],invalidated_tags:[]},{status:400});
  }
  if (payload?.operation === "refresh_llms_full") {
    // A scheduled refresh validates a replacement before writing it. Unlike a
    // publication/withdrawal notification, it must not invalidate the valid copy.
    if (!/^[a-f0-9]{64}$/.test(payload.source_fingerprint ?? "")) {
      return NextResponse.json({ ok: false, error_code: "INVALID_SOURCE_FINGERPRINT" }, { status: 400 });
    }
    try {
      await synchronizeLlmsFullAuthority(getSiteUrlOrThrow(), payload.source_fingerprint!);
      const result = await rebuildLlmsFullResponseCache(getSiteUrlOrThrow());
      return NextResponse.json(
        { ok: result.status === "complete", operation: "refresh_llms_full", ...result },
        { status: result.status === "complete" ? 200 : 503, headers: { "Cache-Control": "no-store" } },
      );
    } catch {
      return NextResponse.json(
        { ok: false, operation: "refresh_llms_full", error_code: "REBUILD_FAILED" },
        { status: 503, headers: { "Cache-Control": "no-store" } },
      );
    }
  }
  const { accepted, rejected } = collectPathDecisions(payload ?? {}, request.nextUrl.origin);
  if(rejected.some(p=>p.reason==="sins_article_identity_invalid")){
    return NextResponse.json({ok:false,revalidated_paths:[],rejected_paths:rejected,invalidated_tags:[]},{status:400});
  }
  const articleDetailOnlyIssue = validateArticleDetailOnlyScope(
    payload ?? {},
    { accepted, rejected },
    request.nextUrl.origin,
  );
  if (articleDetailOnlyIssue) {
    return NextResponse.json(
      {
        ok: false,
        error_code: "ARTICLE_DETAIL_ONLY_SCOPE_INVALID",
        issue: articleDetailOnlyIssue,
        revalidated_paths: [],
        rejected_paths: rejected,
        invalidated_tags: [],
      },
      { status: 400 },
    );
  }

  if (payload?.content?.type === "scale" && payload.content.slug === IQ_PUBLIC_ENTRY_SLUG) {
    const paths = payload.cache_signal?.paths;
    if (JSON.stringify(paths) !== JSON.stringify(IQ_PUBLIC_ENTRY_PATHS)
      || (payload.cache_signal?.urls?.length ?? 0) !== 0
      || JSON.stringify(accepted) !== JSON.stringify(IQ_PUBLIC_ENTRY_PATHS)
      || rejected.length !== 0) {
      return NextResponse.json({ ok: false, error_code: "IQ_ENTRY_SCOPE_INVALID" }, { status: 400 });
    }
    // This shared generation also invalidates another worker's process Map.
    // A failed rotation cannot produce a successful cache receipt.
    await invalidateIqEntryLkgGenerations();
  }

  if (payload?.content?.type === "eq_existing_public_pages") {
    if (JSON.stringify(payload.cache_signal?.paths) !== JSON.stringify(EQ_EXISTING_PUBLIC_PATHS)
      || (payload.cache_signal?.urls?.length ?? 0) !== 0
      || JSON.stringify(accepted) !== JSON.stringify(EQ_EXISTING_PUBLIC_PATHS)
      || rejected.length !== 0) {
      return NextResponse.json({ ok: false, error_code: "EQ_ENTRY_SCOPE_INVALID" }, { status: 400 });
    }
    await invalidateEqEntryLkgGenerations();
  }

  for (const path of accepted) {
    revalidatePath(path);
  }

  const contentType = String(payload?.content?.type ?? "").trim();
  const contentSlug = normalizeSlug(payload?.content?.slug);
  const candidate=payload?.content?.locale??"";
  const contentLocale = contentType==="article" && contentSlug===sinsSlug && isLang(candidate)? candidate:releaseLocale(candidate).tag;
  const invalidatedTags: string[] = [];
  if (CAREER_JOB_CONTENT_TYPES.has(contentType) && contentSlug) {
    const tag = careerDetailCacheTag(contentLocale, contentSlug);
    revalidateTag(tag, { expire: 0 });
    invalidatedTags.push(tag);
  }
  if (contentType === "article" && contentSlug) {
    const tags = [
      articleDetailCacheTag(contentLocale, contentSlug),
      articleSeoCacheTag(contentLocale, contentSlug),
    ];
    for (const tag of tags) {
      revalidateTag(tag, { expire: 0 });
      invalidatedTags.push(tag);
    }
  }

  if (accepted.includes("/llms-full.txt")) {
    const llmsFullSiteUrl = getSiteUrlOrThrow();
    await invalidateLlmsFullResponseCache(llmsFullSiteUrl);
    scheduleLlmsFullResponseCacheRebuild(llmsFullSiteUrl);
  }

  console.info("content_release_revalidation_completed", {
    nonce_hash: auth.nonceHash,
    accepted_count: accepted.length,
    rejected_count: rejected.length,
    invalidated_tag_count: invalidatedTags.length,
  });

  return NextResponse.json({
    ok: true,
    revalidated_paths: accepted,
    rejected_paths: rejected,
    invalidated_tags: invalidatedTags,
  });
}
