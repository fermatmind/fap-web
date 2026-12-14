import type { DisplayLocale } from "@/lib/i18n/locales";

// Approved public routes only. A translated page does not imply a translated form.
export function career94Delivery(page: DisplayLocale) {
  const form = page;
  const report = page;
  return {
    page, form, report,
    formLocale: form === "zh" ? "zh-CN" as const : form,
    start: `/${form}/career/assessment/take`,
    sample: `/${report}/reports/samples/career94`,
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
