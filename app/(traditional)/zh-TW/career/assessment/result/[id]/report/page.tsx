import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Career94SavedResult } from "@/app/(localized)/[locale]/career/assessment/Career94SavedResult";
import { isSavedCareerAssessmentId } from "@/lib/career/privateAssessmentResultPath";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "職涯報告 · 費馬測試", robots: { index: false, follow: false } };

export default async function TaiwanSavedCareerReadingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!isSavedCareerAssessmentId(id)) notFound();
  return <main><Career94SavedResult key={id} locale="zh-TW" attemptId={id} reading /></main>;
}
