import { addedAlternates, editionSitemap } from "@/lib/i18n/editions";
import { cognitiveIds, cognitivePath } from "@/lib/tests/cognitiveRoutes";
import { isExcludedResult } from "@/lib/seo/resultSearchPolicy";
import { active,article as sinsArticle,test as sinsTest,match as sinsMatch,objects as sinsObjects,origin as sinsOrigin } from "@/lib/sevenSinsLocal/registry";
import { peers } from "@/lib/sevenSinsLocal/alternates";
import { encyclopediaSitemapEntries, enneagramEncyclopediaSitemapAlternates, learnSitemapEntries } from "@/lib/encyclopedia/sitemap";
import { traditionalCombinationCodes } from "@/lib/career/interestDirectoryRoutes";
import { supportDetailPath } from "@/lib/support/publicPaths";
import { DISC_LANDING_PATH } from "@/lib/questionnaires/discRoutes";
import { CAREER_ASSESSMENT_LANDING_PATH } from "@/lib/career/assessmentEntry";
import { hasTraditionalCareerEntrySearchPath, hasTraditionalCareerInterestSearchPath, hasTraditionalPublicResourceSearchPath } from "@/lib/seo/traditionalSearchMetadata";
import { hasTraditionalAssessmentSearchPath } from "@/lib/i18n/traditionalRoutes";

import { appendFriendshipSitemapEntries } from "@/lib/friendship/sitemap";
import { appendFunSitemapEntries, appendTraditionalEntertainmentSitemapEntries } from "@/lib/entertainment/sitemap";
import { buildApiUrl } from "@/lib/api-base";
import { indexableCareerInterestPilots, isCareerPilotOnIndexHold } from "@/lib/career/explorationPilot";
import { isFixedComparisonPreviewEnabled } from "@/lib/career/fixedComparisonPreview";
import { listModularComparisonIndexEntries } from "@/lib/career/modularComparisons/discoverability";
import { shouldIncludeInSitemap } from "@/lib/seo/indexingPolicy";
import { CANONICAL_SITE_URL } from "@/lib/site";

export type BackendPublicSitemapItem = {
  loc?: unknown;
  lastmod?: unknown;
};

export type BackendPublicSitemapPayload = {
  ok?: unknown;
  source?: unknown;
  count?: unknown;
  items?: BackendPublicSitemapItem[];
};

export type PublicSitemapEntry = {
  loc: string;
  lastmod?: string;
  alternates?: Record<string, string>;
};

export const PUBLIC_SITEMAP_FAMILIES = ["tests", "articles", "career", "personality", "learn", "other"] as const;
export type PublicSitemapFamily = (typeof PUBLIC_SITEMAP_FAMILIES)[number];

const BACKEND_SITEMAP_SOURCE_TIMEOUT_MS = 20_000;
const OWNED_SITEMAP_HOSTS = new Set(["fermatmind.com", "www.fermatmind.com"]);
const SUCCESS_CACHE_CONTROL = "public, max-age=300, s-maxage=600, stale-while-revalidate=86400";
const FAILURE_CACHE_CONTROL = "public, max-age=60, s-maxage=60";

export function buildPublicSitemapXmlResponse(
  xml: string,
  cacheHeaders: Record<string, string>,
  request?: Request,
): Response {
  const qualities = new Map<string, number>();
  for (const item of (request?.headers.get("accept-encoding") ?? "").split(",")) {
    const match = item.trim().match(/^(gzip|identity|\*)(?:\s*;\s*q=(0(?:\.\d{0,3})?|1(?:\.0{0,3})?))?$/i);
    if (match) qualities.set(match[1].toLowerCase(), Number(match[2] ?? 1));
  }
  const gzipQuality = qualities.get("gzip") ?? qualities.get("*") ?? 0;
  const identityQuality = qualities.get("identity") ?? (qualities.get("*") === 0 ? 0 : 1);
  const headers = new Headers({
    "Content-Type": "application/xml; charset=utf-8",
    ...cacheHeaders,
    Vary: "Accept-Encoding",
  });
  if (gzipQuality === 0 && identityQuality === 0) {
    headers.set("Content-Type", "text/plain; charset=utf-8");
    return new Response("No acceptable sitemap content encoding.\n", { status: 406, headers });
  }
  // Next compresses the XML at the HTTP layer. Route Handlers strip Content-Encoding
  // from returned responses, so their bodies must not be precompressed.
  return new Response(xml, { headers });
}
const FAMILY_PATH_PATTERNS: ReadonlyArray<{
  family: Exclude<PublicSitemapFamily, "other">;
  pattern: RegExp;
}> = [
  { family: "tests", pattern: /^\/(?:en|zh|zh-TW)\/tests(?:\/|$)/i },
  { family: "articles", pattern: /^\/(?:en|zh|zh-TW)\/articles(?:\/|$)/i },
  { family: "career", pattern: /^\/(?:en|zh)\/career(?:\/|$)/i },
  { family: "career", pattern: /^\/zh-TW\/career\/jobs\/[^/]+$/u },
  { family: "career", pattern: /^\/(?:en|zh|zh-TW)\/career-compare\//u },
  { family: "learn", pattern: /^\/(?:en|zh|zh-TW)\/learn(?:\/|$)/i },
  { family: "personality", pattern: /^\/(?:en|zh|zh-TW)\/personality(?:\/|$)/i },
];

function normalizeSiteUrl(siteUrl: string): string {
  return String(siteUrl || CANONICAL_SITE_URL).trim().replace(/\/+$/, "") || CANONICAL_SITE_URL;
}

function normalizePath(pathname: string): string {
  const value = String(pathname || "").trim() || "/";
  if (value === "/") return "/";
  return (value.startsWith("/") ? value : `/${value}`).replace(/\/+$/, "");
}

function normalizeLastmod(value: unknown): string | undefined {
  const raw = String(value ?? "").trim();
  if (!raw) {
    return undefined;
  }

  const timestamp = Date.parse(raw);
  if (!Number.isFinite(timestamp)) {
    return undefined;
  }

  return new Date(timestamp).toISOString();
}

function xmlEscape(value: string): string {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toOwnedPublicPath(value: unknown): string {
  const raw = String(value ?? "").trim();
  if (!raw) {
    return "";
  }

  try {
    const url = raw.startsWith("/") ? new URL(raw, CANONICAL_SITE_URL) : new URL(raw);
    const hostname = url.hostname.toLowerCase().replace(/\.$/, "");
    if (url.protocol !== "https:" || !OWNED_SITEMAP_HOSTS.has(hostname) || url.search || url.hash) {
      return "";
    }

    return normalizePath(url.pathname);
  } catch {
    return "";
  }
}

function buildCanonicalLoc(pathname: string, siteUrl: string): string {
  const base = normalizeSiteUrl(siteUrl);
  const path = normalizePath(pathname);
  return path === "/" ? base : `${base}${path}`;
}

export function buildPublicSitemapEntries(
  payload: BackendPublicSitemapPayload,
  siteUrl: string = CANONICAL_SITE_URL
): PublicSitemapEntry[] {
  const items = Array.isArray(payload.items) ? payload.items : [];
  const entriesByLoc = new Map<string, PublicSitemapEntry>();

  for (const item of items) {
    // Project the existing backend-approved Career94 entry to its public landing URL.
    const path = supportDetailPath(toOwnedPublicPath(item?.loc))
      .replace(/^\/(en|zh|zh-TW)\/tests\/play(?=\/|$)/u, "/$1/tests/explore")
      .replace(/^\/(en|zh|zh-TW)\/holland-test\/pdf-download$/u, "/$1/career/interest-worksheet")
      .replace(/^\/(en|zh|zh-TW)\/tests\/explore\/career-match$/u, "/$1/career/match")
      .replace(
      /^\/(en|zh|zh-TW)\/career\/assessment$/u,
      `/$1${CAREER_ASSESSMENT_LANDING_PATH}`,
    ).replace(/^\/(en|zh|zh-TW)\/tests\/explore\/disc$/u, `/$1${DISC_LANDING_PATH}`);
    if (
      !path ||
      isExcludedResult(path) ||
      /^\/(?:[^/]+\/)?career-compare(?:\/|$)/i.test(path) ||
      isCareerPilotOnIndexHold(path) ||
      !shouldIncludeInSitemap(path, { indexEligible: true, indexState: "indexed" })
    ) {
      continue;
    }

    // The backend owns article membership only. The local registry supplies
    // public quiz objects, never /take, unknown IDs or internal rewrite URLs.
    const prefix = path.split("/")[1];
    const suffix = path.slice(prefix.length + 1).toLowerCase();
    if (prefix.toLowerCase() === "sins-local") continue;
    if (!["zh", "zh-TW", "en"].includes(prefix)) {
      const normalizedTest = suffix.replace(/^\/tests\/play\//u, "/tests/explore/");
      if (normalizedTest === sinsTest || normalizedTest.startsWith(sinsTest + "/")) continue;
      if ((suffix === sinsArticle || suffix.startsWith(sinsArticle + "/")) && sinsMatch(path)?.suffix !== sinsArticle) continue;
    }
    const loc = buildCanonicalLoc(path, siteUrl);
    const lastmod = normalizeLastmod(item?.lastmod);
    const existing = entriesByLoc.get(loc);
    if (!existing || lastmod) {
      entriesByLoc.set(loc, lastmod ? { loc, lastmod } : existing || { loc });
    }
  }

  return [...entriesByLoc.values()].sort((left, right) => left.loc.localeCompare(right.loc));
}

export function appendCareerInterestPilotSitemapEntries(entries: PublicSitemapEntry[]): PublicSitemapEntry[] {
  const byLoc = new Map(entries.map((entry) => [entry.loc, entry]));
  for (const { path } of indexableCareerInterestPilots()) {
    const loc = buildCanonicalLoc(path, CANONICAL_SITE_URL);
    if (!byLoc.has(loc)) byLoc.set(loc, { loc });
    const suffix = path.replace(/^\/(?:en|zh)\//u, "/");
    if (hasTraditionalCareerInterestSearchPath(suffix)) {
      const traditional = buildCanonicalLoc(`/zh-TW${suffix}`, CANONICAL_SITE_URL);
      if (!byLoc.has(traditional)) byLoc.set(traditional, { loc: traditional });
    }
  }
  return [...byLoc.values()].sort((left, right) => left.loc.localeCompare(right.loc));
}

export function buildPublicSitemapXml(entries: PublicSitemapEntry[]): string {
  const urls = entries
    .map((entry) => {
      const parts = ["  <url>", `    <loc>${xmlEscape(entry.loc)}</loc>`];
      if (entry.lastmod) {
        parts.push(`    <lastmod>${xmlEscape(entry.lastmod)}</lastmod>`);
      }
      for (const [lang, href] of Object.entries(entry.alternates ?? {})) {
        parts.push(`    <xhtml:link rel="alternate" hreflang="${xmlEscape(lang)}" href="${xmlEscape(href)}" />`);
      }
      parts.push("  </url>");
      return parts.join("\n");
    })
    .join("\n");

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    entries.some(entry => entry.alternates)
      ? '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'
      : '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    "</urlset>",
    "",
  ].join("\n");
}

export function classifyPublicSitemapEntry(entry: PublicSitemapEntry): PublicSitemapFamily {
  const pathname = new URL(entry.loc).pathname;

  const local = sinsMatch(pathname);
  if (local) return local.suffix===sinsArticle?"articles":"tests";
  for (const { family, pattern } of FAMILY_PATH_PATTERNS) {
    if (pattern.test(pathname)) {
      return family;
    }
  }

  return "other";
}

export function buildPublicSitemapFamilyMap(
  entries: PublicSitemapEntry[]
): Record<PublicSitemapFamily, PublicSitemapEntry[]> {
  const families: Record<PublicSitemapFamily, PublicSitemapEntry[]> = {
    tests: [],
    articles: [],
    career: [],
    personality: [],
    learn: [],
    other: [],
  };
  const seen = new Set<string>();

  for (const entry of [...entries].sort((left, right) => left.loc.localeCompare(right.loc))) {
    if (seen.has(entry.loc)) {
      continue;
    }

    seen.add(entry.loc);
    families[classifyPublicSitemapEntry(entry)].push(entry);
  }

  return families;
}

export function resolvePublicSitemapFamilySegment(value: string): PublicSitemapFamily | null {
  const normalized = String(value || "").trim().toLowerCase();

  for (const family of PUBLIC_SITEMAP_FAMILIES) {
    if (normalized === `${family}.xml`) {
      return family;
    }
  }

  return null;
}

function createTimeoutSignal(parentSignal: AbortSignal | undefined): { signal: AbortSignal; cleanup: () => void } {
  const controller = new AbortController();
  const abortFromParent = () => controller.abort();

  if (parentSignal?.aborted) {
    controller.abort();
  } else {
    parentSignal?.addEventListener("abort", abortFromParent, { once: true });
  }

  const timer = setTimeout(() => controller.abort(), BACKEND_SITEMAP_SOURCE_TIMEOUT_MS);

  return {
    signal: controller.signal,
    cleanup: () => {
      clearTimeout(timer);
      parentSignal?.removeEventListener("abort", abortFromParent);
    },
  };
}

export async function fetchBackendPublicSitemapSource(signal?: AbortSignal): Promise<BackendPublicSitemapPayload> {
  const timeoutSignal = createTimeoutSignal(signal);

  try {
    const response = await fetch(buildApiUrl("/v0.5/seo/sitemap-source"), {
      headers: { Accept: "application/json" },
      signal: timeoutSignal.signal,
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch backend sitemap source: ${response.status}`);
    }

    const payload = (await response.json()) as BackendPublicSitemapPayload;
    // Validate the raw envelope before locale filtering or local additions can mask a degraded source.
    if (
      response.headers.get("X-Fermat-Cache") === "fallback" ||
      (payload.source !== undefined && payload.source !== "backend_sitemap_generator") ||
      (payload.ok !== undefined && payload.ok !== true) ||
      !Array.isArray(payload.items) ||
      payload.items.length === 0 ||
      (payload.count !== undefined && payload.count !== payload.items.length)
    ) {
      throw new Error("Invalid backend sitemap authority.");
    }
    if (!active().length) return payload;
    const { liveArticles } = await import("@/lib/sevenSinsLocal/article");
    const live = await liveArticles();
    return { ...payload, items: payload.items.filter(item => {
      const path = toOwnedPublicPath(item?.loc);
      const local = sinsMatch(path);
      return local?.suffix !== sinsArticle || live.includes(local.lang);
    }) };
  } finally {
    timeoutSignal.cleanup();
  }
}

export function appendTraditionalProductSitemapEntries(entries: PublicSitemapEntry[]): PublicSitemapEntry[] {
  const byLocation = new Map(entries.map(entry => [entry.loc, entry]));
  for (const entry of entries) {
    const path = new URL(entry.loc).pathname;
    if (!path.startsWith("/zh/")) continue;
    const suffix = path.slice(3);
    if (!hasTraditionalAssessmentSearchPath(suffix) && !hasTraditionalCareerEntrySearchPath(suffix) && !hasTraditionalPublicResourceSearchPath(suffix)) continue;
    if (!byLocation.has(`${CANONICAL_SITE_URL}/en${path.slice(3)}`)) continue;
    const loc = `${CANONICAL_SITE_URL}/zh-TW${path.slice(3)}`;
    if (!hasTraditionalAssessmentSearchPath(suffix) || !byLocation.has(loc)) byLocation.set(loc, { ...entry, loc });
  }
  return [...byLocation.values()].sort((a, b) => a.loc.localeCompare(b.loc));
}

// Editorial releases, independent of build time. Only update existing canonical entries.
const landingRevisions = new Map<string, string>([
  [CAREER_ASSESSMENT_LANDING_PATH, "2026-12-17"],
  ["/tests/disc-behavioral-style-test", "2026-12-17"],
  ["/tests/jung-cognitive-functions-test", "2026-12-17"],
  ["/tests/jung-test", "2026-12-17"],
  ["/tests/will-ai-replace-my-job", "2026-12-17"],
  ["/tests/explore/ai-attractiveness-test", "2026-12-22"],
  ["/tests/explore/ai-face-shape-detector", "2026-12-22"],
  ["/tests/explore/ai-age-guesser", "2026-12-22"],
  ["/tests/explore/ai-color-analysis", "2026-12-22"],
]);

export function buildCompletePublicSitemapEntries(entries: PublicSitemapEntry[]): PublicSitemapEntry[] {
  const upstreamDates = new Map(entries.map(entry => [entry.loc, entry.lastmod]));
  const current = appendCareerInterestPilotSitemapEntries(
    appendTraditionalEntertainmentSitemapEntries(
      appendFriendshipSitemapEntries(appendFunSitemapEntries(appendTraditionalProductSitemapEntries(entries))),
    ),
  );
  const byLocation = new Map(current.map(entry => [entry.loc, entry]));
  const cognitive = (locale: string) => CANONICAL_SITE_URL + "/" + locale + "/tests/jung-cognitive-functions-test";
  const alternates = {"zh-CN": cognitive("zh"), "zh-TW": cognitive("zh-TW"), en: cognitive("en"), "x-default": cognitive("en")};
  if (Object.values(alternates).every(loc => byLocation.has(loc))) {
    for (const loc of Object.values(alternates)) byLocation.set(loc, {...byLocation.get(loc), loc, alternates});
    for (const id of cognitiveIds) {
      const url = (locale: string) => CANONICAL_SITE_URL + cognitivePath(locale, id);
      const links = { "zh-CN": url("zh"), "zh-TW": url("zh-TW"), en: url("en"), "x-default": url("en") };
      for (const loc of new Set(Object.values(links))) byLocation.set(loc, { loc, alternates: links });
    }
  }
  const trilingualCareerPaths = ["/career/guides", ...traditionalCombinationCodes.map(code => "/career/interests/" + code)];
  for (const suffix of trilingualCareerPaths) {
    const link = (locale: string) => CANONICAL_SITE_URL + "/" + locale + suffix;
    const alternates = { "zh-CN": link("zh"), "zh-TW": link("zh-TW"), en: link("en"), "x-default": link("en") };
    for (const loc of [alternates["zh-CN"], alternates["zh-TW"], alternates.en]) {
      byLocation.set(loc, { ...byLocation.get(loc), loc, alternates });
    }
  }
  // CMS continues to own membership for existing Enneagram routes.
  for (const alternates of enneagramEncyclopediaSitemapAlternates()) {
    const locations = [...new Set(Object.values(alternates))];
    if (!locations.every(loc => byLocation.has(loc))) continue;
    for (const loc of locations) byLocation.set(loc, { ...byLocation.get(loc), loc, alternates });
  }
  for (const entry of encyclopediaSitemapEntries(upstreamDates)) byLocation.set(entry.loc, { ...byLocation.get(entry.loc), ...entry });
  for (const suffix of sinsObjects) {
    const languages = active().filter(l=>byLocation.has(sinsOrigin+"/"+l+sinsArticle));
    const alternates=peers(suffix,languages);
    if(!alternates) continue;
    for(const loc of new Set(Object.values(alternates))){
      if(byLocation.has(loc)||sinsMatch(new URL(loc).pathname))byLocation.set(loc,{...byLocation.get(loc),loc,alternates});
    }
  }
  for (const [path, revision] of landingRevisions) {
    for (const locale of ["zh", "zh-TW", "en"]) {
      const loc = CANONICAL_SITE_URL + "/" + locale + path;
      const entry = byLocation.get(loc);
      if (!entry) continue;
      const upstream = upstreamDates.get(loc);
      const lastmod = [entry.lastmod, upstream].reduce<string>((latest, value) =>
        value && Date.parse(value) > Date.parse(latest) ? value : latest, revision);
      byLocation.set(loc, { ...entry, lastmod });
    }
  }
  const completed = [...byLocation.values()].sort((left, right) => left.loc.localeCompare(right.loc));
  if (!isFixedComparisonPreviewEnabled()) return completed;

  // The modular registry owns comparison sitemap membership and lastmod.
  const comparisons = listModularComparisonIndexEntries().map(({ locale, pairId, dateModified }) => ({
    loc: buildCanonicalLoc(`/${locale}/career-compare/${pairId}`, CANONICAL_SITE_URL),
    lastmod: normalizeLastmod(dateModified),
  }));
  return [...completed, ...comparisons].sort((left, right) => left.loc.localeCompare(right.loc));
}

export async function buildPublicSitemapResponse(family?: PublicSitemapFamily, request?: Request): Promise<Response> {
  if (family === "learn") return buildPublicSitemapXmlResponse(buildPublicSitemapXml(learnSitemapEntries()), {
    "Cache-Control": SUCCESS_CACHE_CONTROL,
  }, request);
  try {
    const payload = await fetchBackendPublicSitemapSource();
    const rootEntries = buildPublicSitemapEntries(payload);

    if (rootEntries.length === 0) {
      throw new Error("empty_backend_sitemap_source");
    }

    const extensions=editionSitemap();
    const original=buildCompletePublicSitemapEntries(rootEntries);
    const allEntries=extensions.length ? [...original.map(row=>{
      const extra=addedAlternates(row.loc);
      return Object.keys(extra).length?{...row,alternates:{...row.alternates,...extra}}:row;
    }),...extensions] : original;
    const entries = family ? buildPublicSitemapFamilyMap(allEntries)[family] : allEntries;

    return buildPublicSitemapXmlResponse(buildPublicSitemapXml(entries), {
      "Cache-Control": SUCCESS_CACHE_CONTROL,
    }, request);
  } catch {
    return new Response("Public sitemap source unavailable.\n", {
      status: 503,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": FAILURE_CACHE_CONTROL,
      },
    });
  }
}
