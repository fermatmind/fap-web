import { resolveCanonicalSlug } from "@/lib/assessmentSlugMap";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { supportDetailPath } from "@/lib/support/publicPaths";

// Only these public destinations have a verified equivalent reader.
// Exact matches leave queries, fragments, private flows and external sources alone.
const traditional = new Set([
  "/brand", "/career", "/career/jobs/actors", "/career/jobs/film-and-video-editors",
  "/career/jobs/technical-writers", "/charter", "/foundation", "/method-boundaries",
  "/policies", "/pricing", "/privacy", "/reliability-validity", "/science",
  "/support", "/support/contact", "/support/faq", "/support/payment-refund", "/terms",
  "/tests", "/tests/big-five-personality-test-ocean-model", "/tests/eq-test-emotional-intelligence-assessment",
  "/tests/holland-career-interest-test-riasec", "/tests/iq-test-intelligence-quotient-assessment",
  "/tests/mbti-personality-test-16-personality-types",
]);

export function traditionalReaderHref(href: string, label = "") {
  if (!href.startsWith("/zh/") || /簡體|简体|簡中|简中|Simplified Chinese/i.test(label)) return href;
  if (href === "/zh/holland-test/pdf-download") return "/zh-TW/career/interest-worksheet";
  const path = supportDetailPath(href.slice(3));
  return traditional.has(path) ? `/zh-TW${path}` : href;
}

export function scienceReaderHref(href: string, locale: DisplayLocale) {
  const match = /^\/tests\/(mbti-personality-test-16-personality-types|big-five-personality-test|holland-career-interest-test-riasec)$/.exec(href);
  return match ? `/${locale}/tests/${resolveCanonicalSlug(match[1])}` : href;
}
