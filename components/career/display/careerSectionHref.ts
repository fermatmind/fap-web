import type { CareerContentV3 } from "@/lib/career/contentV3";

const sections = new Set([
  "career-content-path",
  "career-content-sources",
  "career-content-ai-impact",
  "career-visual-group-path",
  "career-visual-group-risk",
]);

// A citation may reference the source edition of this same dossier.
// Keep other documents, external citations and functional queries intact.
export function careerSectionHref(href: string, content?: Pick<CareerContentV3, "subject" | "locale" | "displayLocale"> | null) {
  const locale = content?.displayLocale ?? content?.locale;
  if (!content || (locale !== "en" && locale !== "zh-TW")) return href;
  const path = `/career/jobs/${content.subject.canonicalSlug}`;
  const hash = href.indexOf("#");
  if (hash < 0 || !sections.has(href.slice(hash + 1))) return href;
  const page = href.slice(0, hash);
  if (page !== `/zh${path}` && page !== `https://fermatmind.com/zh${path}`) return href;
  return `/${locale}${path}${href.slice(hash)}`;
}
