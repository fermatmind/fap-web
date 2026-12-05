import { describe, expect, it } from "vitest";
import { normalizeAttemptReportAccess } from "@/lib/access/unifiedAccess";
import { canExportCurrentReportImage } from "@/lib/result-export/reportImageA4Access";

describe("A4 report image access", () => {
  const view = normalizeAttemptReportAccess({
    ok: true,
    attempt_id: "synthetic-result",
    access_state: "ready",
    report_state: "ready",
    pdf_state: "ready",
    variant: "full",
    unlock_stage: "full",
    complete_pdf: true,
    modules_allowed: ["overview", "details"],
    actions: { pdf_href: "/api/v0.3/attempts/synthetic-result/report.pdf" },
  }, "zh")!;

  it("keeps the same ready report and grants across a download", () => {
    expect(canExportCurrentReportImage(view, { ...view, modulesAllowed: [...view.modulesAllowed].reverse() })).toBe(true);
  });

  it("rejects missing, stale and downgraded permissions", () => {
    expect(canExportCurrentReportImage(view, null)).toBe(false);
    expect(canExportCurrentReportImage(view, { ...view, attemptId: "other-report" })).toBe(false);
    expect(canExportCurrentReportImage(view, { ...view, reportState: "deleted" })).toBe(false);
    expect(canExportCurrentReportImage(view, { ...view, pdfState: "locked" })).toBe(false);
    expect(canExportCurrentReportImage(view, { ...view, unlockStage: "partial" })).toBe(false);
    expect(canExportCurrentReportImage(view, { ...view, modulesAllowed: ["overview"] })).toBe(false);
    expect(canExportCurrentReportImage(view, { ...view, completePdfAvailable: undefined })).toBe(false);
  });
});
