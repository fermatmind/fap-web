"use client";

import { ResultExportPanel } from "@/components/result-export/ResultExportPanel";
import type { Locale } from "@/lib/i18n/locales";
import type { ResultExportProjection } from "@/lib/result-export/contract";
import { downloadResultPdf } from "@/lib/result-export/download";

export function LocalRiasecExport({ projection, locale, pdfHref }: {
  projection: ResultExportProjection;
  locale: Locale;
  pdfHref?: string;
}) {
  async function download() {
    if (!pdfHref) throw new Error("PDF is unavailable");
    const response = await fetch(pdfHref);
    if (!response.ok) throw new Error("PDF is unavailable");
    await downloadResultPdf(await response.blob(), `FermatMind-Holland-${locale}-A4.pdf`);
  }

  return <ResultExportPanel projection={projection} locale={locale} onDownloadPdf={pdfHref ? download : undefined} />;
}
