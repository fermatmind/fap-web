import type { DisplayLocale } from "@/lib/i18n/locales";

// Approved public routes only. A translated page does not imply a translated form.
export function career94Delivery(page: DisplayLocale) {
  const form = page === "en" ? "en" : "zh";
  const report = page === "en" ? "en" : "zh";
  return {
    page, form, report,
    formLocale: form === "en" ? "en" as const : "zh-CN" as const,
    start: `/${form}/career/assessment/take`,
    sample: `/${report}/reports/samples/career94`,
    notice: page === "zh-TW" ? "目前作答頁與完整興趣報告範例使用簡體中文。" : undefined,
  };
}

type LinkPurpose = { purpose: "editorial" | "careerStart" | "careerSample" }
  | { purpose: "officialStart"; approvedHref: string };

export function validFlagshipLink(page: DisplayLocale, href: string, link: LinkPurpose) {
  if (link.purpose === "careerStart") return href === career94Delivery(page).start;
  if (link.purpose === "careerSample") return href === career94Delivery(page).sample;
  if (href.startsWith("#")) return link.purpose === "editorial" && href.length > 1;
  if (!href.startsWith("/") || href.startsWith("//") || href.includes("\\")) return false;
  const url = new URL(href, "https://fermatmind.com");
  if (!url.pathname.startsWith(`/${page}/`) && url.pathname !== `/${page}`) return false;
  // The caller supplies the exact URL from the product entry, never from editorial data.
  if (link.purpose === "officialStart") return href === link.approvedHref && url.pathname.endsWith("/take");
  return !href.includes("?") && !url.pathname.endsWith("/take");
}
