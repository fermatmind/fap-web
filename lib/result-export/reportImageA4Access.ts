import { canDownloadReportPdf, type AttemptReportAccessView } from "@/lib/access/unifiedAccess";

export function canExportCurrentReportImage(current: AttemptReportAccessView, fresh: AttemptReportAccessView | null) {
  const sameModules = (before: string[], after: string[]) =>
    before.length === after.length && after.every(module => before.includes(module));

  return fresh !== null
    && fresh.attemptId === current.attemptId
    && fresh.reportState === "ready"
    && fresh.accessState === current.accessState
    && fresh.variant === current.variant
    && fresh.unlockStage === current.unlockStage
    && fresh.completePdfAvailable === current.completePdfAvailable
    && fresh.traditionalPdfAvailable === current.traditionalPdfAvailable
    && sameModules(current.modulesAllowed, fresh.modulesAllowed)
    && sameModules(current.modulesPreview, fresh.modulesPreview)
    && canDownloadReportPdf(fresh);
}
