import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { canRenderCareerConversation } from "@/components/career/result-v2/ReadingActions";
import { hasLocalizedInsightProfile } from "@/content/career94/insightCopy";
import { hasChoiceProfile } from "@/content/career94/choiceCopy";
import { hasEnvironmentProfile } from "@/content/career94/environmentCopy";
import { hasLocalizedInterestReadings } from "@/content/career94/localizedInterestReadings";
import { previewReportPdfHref } from "@/app/(localized)/[locale]/career/assessment/preview-v2/previewReportPdfHref";
import { loadArchetypePreview } from "@/app/(localized)/[locale]/career/assessment/preview-v2/previewData";
import { CareerChapterPreview, CareerResultPreview } from "@/components/career/result-v2/CareerResultPreview";
import { ProtectedPreview } from "@/components/career/result-v2/ProtectedPreview";

export const metadata: Metadata = {
  title: "職涯測驗 94 題結果 · 本機預覽",
  robots: { index: false, follow: false },
};

export default async function TraditionalCareer94Preview({ searchParams }: {
  searchParams: Promise<{ archetype?: string; chapter?: string }>;
}) {
  const { archetype, chapter } = await searchParams;
  const isChapterPreview = chapter === "portrait" || chapter === "interests" || chapter === "roles" || chapter === "environment" || chapter === "choice" || chapter === "history" || chapter === "insights" || chapter === "action" || chapter === "ai";
  if (process.env.NODE_ENV !== "development" || !archetype) notFound();
  const report = await loadArchetypePreview(archetype);
  if (!report || report.kind === "free") notFound();
  if (report.kind === "protected") return <ProtectedPreview report={report} locale="zh-TW" />;
  if (!isChapterPreview) return <CareerResultPreview key={report.id} preset={report} locale="zh-TW" pdfHref={previewReportPdfHref("zh-TW", undefined, archetype)} />;
  if (chapter === "interests" && !hasLocalizedInterestReadings("zh-TW", report.archetype.id)) notFound();
  if ((chapter === "ai" || chapter === "action") && !canRenderCareerConversation(report, "zh-TW")) notFound();
  if (chapter === "environment" && !hasEnvironmentProfile("zh-TW", report.archetype.id)) notFound();
  if (chapter === "choice" && !hasChoiceProfile("zh-TW", report.archetype.id)) notFound();
  if (chapter === "insights" && !hasLocalizedInsightProfile("zh-TW", report.archetype.id)) notFound();
  return <CareerChapterPreview preset={report} locale="zh-TW" chapter={chapter} />;
}
