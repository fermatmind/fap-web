import { resolveCanonicalSlug, SCALE_CANONICAL_SLUG_MAP } from "@/lib/assessmentSlugMap";
import { hasAnalyticsConsent } from "@/lib/consent/store";
import { SEO_CTA_CONTEXT_QUERY_KEYS } from "./seoCtaAttribution";

const origin = "https://fermatmind.com";
const key = "fm_seo_entry_v1";
const ttl = 15 * 60_000;
const sourcePattern = /^\/(en|zh|zh-TW)\/(articles|topics)\/([a-z0-9-]+)$/;
const testPattern = /^\/(en|zh|zh-TW)\/tests\/([a-z0-9-]+)(?:\/take)?$/;

function internal(href: string) {
  try {
    const url = new URL(href, origin);
    return [origin, "https://www.fermatmind.com"].includes(url.origin) && !url.username && !url.password ? url : null;
  } catch { return null; }
}

export function protectedTest(path: string) {
  const slug = resolveCanonicalSlug(path.match(/\/tests\/([^/?#]+)/)?.[1] ?? "");
  return slug === SCALE_CANONICAL_SLUG_MAP.MBTI || slug === "jung-test" ||
    slug === SCALE_CANONICAL_SLUG_MAP.JUNG_ARCHETYPES || /\/mbti(?:[-/]|$)/i.test(path);
}

// Opt in only public editorial sources. Career comparisons and historical profiles never enter.
export function cleanEditorialLink(source: string, href: string) {
  const target = internal(href);
  return !!target && sourcePattern.test(internal(source)?.pathname ?? "") && !protectedTest(target.pathname);
}

export function withoutSeoContext(href: string) {
  const url = internal(href);
  if (!url || protectedTest(url.pathname) ||
      !(url.searchParams.has("entry_surface") || url.searchParams.get("entrypoint") === "seo_cta")) return href;
  for (const field of SEO_CTA_CONTEXT_QUERY_KEYS) {
    if (field !== "entrypoint" || url.searchParams.get(field) === "seo_cta") url.searchParams.delete(field);
  }
  return href.split(/[?#]/)[0] + url.search + url.hash;
}

function canonical(path: string) {
  return path.replace(/\/take$/, "");
}

// Persist only validated public identifiers. Never serialize the query, referrer or an answer.
function context(target: string, params: URLSearchParams) {
  const test = target.match(testPattern);
  const source = (params.get("landing_path") ?? "").split(/[?#]/)[0];
  // Historical job CTAs carried subject_key rather than source_slug. Only the
  // public path is needed to preserve their original start attribution.
  if (test?.[2] === SCALE_CANONICAL_SLUG_MAP.RIASEC &&
      params.get("entry_surface") === "career_job_detail" &&
      params.get("source_page_type") === "career_job_detail" &&
      params.get("target_action") === "start_riasec_test" &&
      params.get("test_slug") === test[2]) {
    const job = source.match(/^\/(en|zh|zh-TW)\/career\/jobs\/([a-z0-9]+(?:-[a-z0-9]+)*)$/);
    if (!job || job[1] !== test[1] || job[2].length > 128 ||
        (params.has("subject_key") && params.get("subject_key") !== job[2])) return null;
    return new URLSearchParams({
      landing_path: source, source_page_type: "career_job_detail", entry_surface: "career_job_detail",
      target_action: "start_riasec_test", test_slug: test[2],
    });
  }
  const match = source.match(sourcePattern);
  if (!test || protectedTest(target) || !match || match[1] !== test[1] ||
      match[3] !== params.get("source_slug") || match[3].length > 128 ||
      ["test_slug", "target_test_slug"].some(k => params.has(k) && params.get(k) !== test[2])) return null;
  const family = match[2] === "articles" ? "article_detail" : "topic_detail";
  if (params.get("source_page_type") !== family || params.get("entry_surface") !== family + "_seo_cta") return null;
  const result = new URLSearchParams({
    landing_path: source, source_slug: match[3], source_page_type: family,
    entry_surface: family + "_seo_cta", entrypoint: "seo_cta", test_slug: test[2], target_test_slug: test[2],
  });
  for (const k of ["target_action", "cta_id", "content_id", "topic_id"]) {
    const value = params.get(k);
    if (value && (k === "content_id" || k === "topic_id" ? /^[1-9]\d{0,14}$/ : /^[a-z0-9_-]{1,128}$/i).test(value)) result.set(k, value);
  }
  return result;
}

function save(path: string, params: URLSearchParams) {
  const data = context(path, params);
  try {
    sessionStorage.removeItem(key);
    if (data && hasAnalyticsConsent()) sessionStorage.setItem(key, JSON.stringify({
      target: canonical(path), fields: Object.fromEntries(data), time: Date.now(), documentStart: performance.timeOrigin,
    }));
  } catch { /* Analytics must never prevent navigation. */ }
}

export function rememberSeoClick(event: MouseEvent, anchor: HTMLAnchorElement, attributedHref: string) {
  if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey ||
      event.altKey || (anchor.target && anchor.target !== "_self") || anchor.hasAttribute("download")) return;
  const url = internal(attributedHref);
  if (url && url.searchParams.get("landing_path")?.split(/[?#]/)[0] === location.pathname) save(url.pathname, url.searchParams);
}

function explicit(params: URLSearchParams) {
  return ["entry_surface", "entrypoint", "source_page_type", "source_slug", "landing_path"].some(k => params.has(k));
}

// Keep back/forward visits bound to their own history entry without modifying Next's history state.
function navigationEntry() {
  const navigation = (window as Window & {
    navigation?: { currentEntry?: { key: string; index: number }; entries(): { key: string }[] };
  }).navigation;
  const entry = navigation?.currentEntry;
  return entry && navigation ? { current: entry.key, previous: navigation.entries()[entry.index - 1]?.key } : null;
}

function saved(path: string) {
  try {
    if (!hasAnalyticsConsent()) return null;
    const item = JSON.parse(sessionStorage.getItem(key) ?? "null");
    if (!item || item.target !== canonical(path) || !(Date.now() - item.time >= 0 && Date.now() - item.time < ttl)) return null;
    const data = context(path, new URLSearchParams(item.fields));
    if (!data) return null;
    const entry = navigationEntry();
    if (entry && item.visit) {
      const visit = path.endsWith("/take") ? entry.previous : entry.current;
      if (item.visit !== visit) return null;
    } else if (item.documentStart !== performance.timeOrigin) {
      const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
      const ref = document.referrer && new URL(document.referrer);
      if (nav?.type !== "reload" && (!ref || ref.origin !== location.origin ||
        (ref.pathname !== data.get("landing_path") && ref.pathname !== item.target))) return null;
    }
    return data;
  } catch { return null; }
}

export function seoEntryParams(path: string, params: URLSearchParams) {
  if (typeof window === "undefined" || !testPattern.test(path) || protectedTest(path) || explicit(params)) return params;
  const restored = saved(path);
  if (!restored) return params;
  params.forEach((value, k) => restored.set(k, value));
  return restored;
}

export function bindSeoLanding() {
  const path = location.pathname;
  if (!testPattern.test(path) || protectedTest(path)) return;
  const params = new URLSearchParams(location.search);
  if (explicit(params)) save(path, params);
  if (!saved(path)) {
    try { sessionStorage.removeItem(key); } catch { /* Optional storage. */ }
    return;
  }
  const entry = navigationEntry();
  if (entry) {
    try {
      const item = JSON.parse(sessionStorage.getItem(key) ?? "null");
      if (item && !item.visit) sessionStorage.setItem(key, JSON.stringify({ ...item, visit: entry.current }));
    } catch { /* Optional storage. */ }
    return;
  }
  // Older browsers without history entry IDs discard abandoned context conservatively.
  return () => {
    if (canonical(location.pathname) !== canonical(path)) finishSeoEntry(path);
  };
}

export function finishSeoEntry(path: string) {
  try {
    if (JSON.parse(sessionStorage.getItem(key) ?? "null")?.target === canonical(path)) sessionStorage.removeItem(key);
  } catch { /* Storage can be disabled. */ }
}

export function publicContentId(source: string, href: string, id?: string | number | null) {
  return cleanEditorialLink(source, href) && /^[1-9]\d{0,14}$/.test(String(id)) ? { content_id: String(id) } : {};
}

export function seoStartMeta(path: string, params: URLSearchParams) {
  const data = context(path, params);
  if (!data) return {};
  data.delete("cta_id");
  data.delete("target_test_slug");
  data.delete("topic_id");
  return Object.fromEntries(data);
}
