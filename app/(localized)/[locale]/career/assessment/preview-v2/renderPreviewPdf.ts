import type { NextRequest } from "next/server";
import type { Career94ReportLocale } from "@/content/career94/report-copy";
import { downloadLocalReportA4 } from "@/lib/result-export/localReportA4";

export function renderPreviewPdf(request: NextRequest, locale: Career94ReportLocale) {
  return downloadLocalReportA4(request, locale, "career");
}
