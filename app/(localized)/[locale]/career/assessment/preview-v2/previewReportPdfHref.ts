import type { Career94ReportLocale } from "@/content/career94/report-copy";

export function previewReportPdfHref(locale: Career94ReportLocale, preset?: string, archetype?: string) {
  const params = new URLSearchParams();
  if (preset) params.set("preset", preset);
  if (archetype) params.set("archetype", archetype);
  return `/${locale}/career/assessment/preview-v2/report.pdf${params.size ? `?${params}` : ""}`;
}
