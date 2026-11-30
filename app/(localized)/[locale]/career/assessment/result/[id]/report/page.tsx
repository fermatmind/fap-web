import { isSavedCareerAssessmentId } from "@/lib/career/privateAssessmentResultPath";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Career94SavedResult } from "../../../Career94SavedResult";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Career interest report | FermatMind", robots: { index: false, follow: false } };

export default async function Career94SavedReadingPage({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale, id } = await params;
  if ((locale !== "zh" && locale !== "en") || !isSavedCareerAssessmentId(id)) notFound();
  return <main><Career94SavedResult key={id} locale={locale} attemptId={id} reading /></main>;
}
