"use client";

import { useSyncExternalStore } from "react";
import { localizedPath, toggleLocalePath, type Locale } from "@/lib/i18n/locales";
import { emailTokenSwitchHref } from "@/lib/i18n/emailDisplayRoutes";
import { normalizeTraditionalPersonalityLanguageAlternates } from "@/lib/personality/traditionalLanguageAlternates";
import { CANONICAL_SITE_URL } from "@/lib/site";
import { hasTraditionalAssessmentSearchPath, traditionalPath } from "@/lib/i18n/traditionalRoutes";

function articleReaderHref(pathname: string, language: "zh-CN" | "en" | "zh-TW", document?: ParentNode): string | undefined {
  if (!/^\/(?:zh|en|zh-TW)\/articles\/[^/]+$/u.test(pathname)) return;
  const href = document?.querySelector<HTMLAnchorElement>(`[data-article-reader-languages] a[lang="${language}"]`)?.getAttribute("href");
  const prefix = language === "zh-CN" ? "zh" : language;
  if (href && new RegExp(`^/${prefix}/articles/[A-Za-z0-9][A-Za-z0-9_-]{0,127}$`, "u").test(href)) return href;
}

function mbtiTakeTarget(pathname: string, target: string, search: string): string | null {
  if (!/^\/(?:zh|zh-TW|en)\/tests\/mbti-personality-test-16-personality-types\/take\/?$/u.test(pathname)) return null;
  const params = new URLSearchParams(search);
  const raw = [...params.getAll("form"), ...params.getAll("form_code")].find(value => value.trim());
  if (!raw) return target;
  const form = /^(?:mbti_|standard_)?(36|93|144)$/u.exec(raw.trim().toLowerCase());
  return form ? target + "?form=mbti_" + form[1] : target.replace(/\/take\/?$/u, "");
}

export function resolveLocaleSwitchHref(pathname: string, targetLocale: Locale, head?: ParentNode, search = ""): string {
  const isCategory = /^\/(?:en|zh|zh-TW)\/articles\/category\/[^/]+\/?$/.test(pathname);
  if (!isCategory && !/^\/(?:en|zh|zh-TW)\/articles\/[^/]+\/?$/.test(pathname)) {
    const target = pathname === "/zh-TW" || pathname.startsWith("/zh-TW/")
      ? localizedPath(pathname.slice("/zh-TW".length) || "/", targetLocale)
      : toggleLocalePath(pathname, targetLocale);
    return mbtiTakeTarget(pathname, target, search) ?? emailTokenSwitchHref(pathname, target, search);
  }

  const language = targetLocale === "zh" ? "zh-CN" : "en";
  const readerHref = articleReaderHref(pathname, language, head);
  if (readerHref) return readerHref;
  const fallback = localizedPath("/articles", targetLocale);
  const canonical = head?.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href;
  const alternate = head?.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${language}"]`)?.href;
  if (!canonical || !alternate) return fallback;

  try {
    const current = new URL(canonical);
    const target = new URL(alternate);
    const targetPattern = isCategory ? new RegExp(`^/${targetLocale}/articles/category/[^/]+$`) : new RegExp(`^/${targetLocale}/articles/[^/]+$`);
    const safeQuery = isCategory && /^\?page=[1-9]\d*$/.test(target.search) && Number(target.searchParams.get("page")) <= 100;
    if (current.pathname !== pathname || current.origin !== target.origin
      || !/^https?:$/.test(target.protocol) || (target.search && !safeQuery) || target.hash
      || !targetPattern.test(target.pathname)) return fallback;
    return target.pathname + target.search;
  } catch {
    return fallback;
  }
}

function readerState(target: string) {
  if (target.replace(/^\/(zh|zh-TW|en)\//, "/") !== window.location.pathname.replace(/^\/(zh|zh-TW|en)\//, "/")) return target;
  const gallery = document.querySelector<HTMLElement>(".atlas-gallery");
  if (!gallery) return target;
  const hash = window.location.hash;
  if (!gallery.dataset.readerState && /^#[a-z][a-z0-9-]*$/.test(hash) && gallery.querySelector(hash)) return target + hash;
  const state = gallery.dataset.readerState;
  if (!state || !/^#(?:score-\d{2,3}|calculator\?mode=[012]&sd=(?:15|16|24)&value=\d+(?:\.\d+)?)$/.test(state)) return target;
  return target.split(/[?#]/)[0] + state;
}

function subscribeMetadata(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange);
  // Next.js can stream page metadata and reader navigation into the body after hydration.
  observer.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-reader-state", "href", "hreflang", "rel", "data-personality-traditional-href"] });
  window.addEventListener("hashchange", onChange);
  return () => {
    observer.disconnect();
    window.removeEventListener("hashchange", onChange);
  };
}

export function useLocaleSwitchHref(pathname: string, targetLocale: Locale): string {
  return useSyncExternalStore(
    subscribeMetadata,
    () => readerState(resolveLocaleSwitchHref(pathname, targetLocale, document, window.location.search)),
    () => resolveLocaleSwitchHref(pathname, targetLocale),
  );
}

export function resolveTraditionalSwitchHref(pathname: string, head?: ParentNode, search = ""): string {
  if (/^\/(?:zh|en)\/career-compare(?:\/[a-z0-9-]+)?$/.test(pathname)) {
    const href = head?.querySelector<HTMLAnchorElement>('[data-comparison-languages] a[lang="zh-TW"]')?.getAttribute("href");
    if (href === pathname.replace(/^\/(?:zh|en)/, "/zh-TW")) return href;
  }
  const readerHref = articleReaderHref(pathname, "zh-TW", head);
  if (readerHref) return readerHref;
  if (/^\/(?:zh|en)\/topics\/[a-z0-9-]+$/u.test(pathname)) {
    const topicHref = head?.querySelector<HTMLAnchorElement>('[data-topic-reader-language][lang="zh-TW"]')?.getAttribute("href");
    if (topicHref === `/zh-TW${pathname.slice(pathname.indexOf("/", 1))}`) return topicHref;
  }
  const assessmentPath = pathname.replace(/^\/(?:zh|en)(?=\/)/u, "");
  const takeTarget = mbtiTakeTarget(pathname, "/zh-TW" + assessmentPath, search);
  if (takeTarget) return takeTarget;
  if (assessmentPath !== pathname && hasTraditionalAssessmentSearchPath(assessmentPath)) return `/zh-TW${assessmentPath}`;
  const registered = traditionalPath(pathname);
  if (registered) return emailTokenSwitchHref(pathname, registered, search);
  if (/^\/(?:en|zh)\/articles\/[A-Za-z0-9][A-Za-z0-9_-]{0,127}$/u.test(pathname)
    && head?.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href === CANONICAL_SITE_URL + pathname) {
    const alternate = head.querySelector<HTMLLinkElement>('link[rel="alternate"][hreflang="zh-TW"]')?.href;
    const path = alternate?.startsWith(CANONICAL_SITE_URL + "/") ? alternate.slice(CANONICAL_SITE_URL.length) : "";
    if (/^\/zh-TW\/articles\/[A-Za-z0-9][A-Za-z0-9_-]{0,127}$/u.test(path)) return path;
  }
  const personalityPath = /^\/(?:en|zh)(\/personality(?:\/[a-z0-9-]+)*)$/u.exec(pathname)?.[1];
  if (!personalityPath) return "/zh-TW/tests";
  const traditionalHref = head?.querySelector("main[data-personality-traditional-href]")
    ?.getAttribute("data-personality-traditional-href");
  if (traditionalHref === `/zh-TW${personalityPath}`) return traditionalHref;

  if (head?.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href !== CANONICAL_SITE_URL + pathname) {
    return "/zh-TW/tests";
  }

  const paths = Object.fromEntries(["en", "zh-CN", "zh-TW"].map(locale => {
    const href = head.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${locale}"]`)?.href;
    return [locale, href?.startsWith(CANONICAL_SITE_URL + "/") ? href.slice(CANONICAL_SITE_URL.length) : null];
  }));
  return normalizeTraditionalPersonalityLanguageAlternates(paths, pathname)?.["zh-TW"] ?? "/zh-TW/tests";
}

export function useTraditionalSwitchHref(pathname: string): string {
  return useSyncExternalStore(
    subscribeMetadata,
    () => readerState(resolveTraditionalSwitchHref(pathname, document, window.location.search)),
    () => resolveTraditionalSwitchHref(pathname),
  );
}
