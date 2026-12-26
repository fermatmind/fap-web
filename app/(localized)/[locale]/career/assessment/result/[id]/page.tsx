import { isAddedLocale } from "@/lib/i18n/assessmentPaths";
import { editions,resultBindings } from "@/lib/i18n/editions";
import { LocalizedResult } from "@/components/result/LocalizedResult";
import { isSavedCareerAssessmentId } from "@/lib/career/privateAssessmentResultPath";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Career94SavedResult } from "../../Career94SavedResult";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function Career94SavedResultPage({ params }: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  if (isAddedLocale(locale)) {
    const labels=editions.resultLabels?.[locale];
    const bindings=resultBindings(locale,true);
    if(!labels || !bindings.length || !isSavedCareerAssessmentId(id))notFound();
    return <main><LocalizedResult key={locale+id} locale={locale} id={id} career={true} bindings={bindings} labels={labels}/></main>;
  }
  if ((locale !== "zh" && locale !== "en") || !isSavedCareerAssessmentId(id)) notFound();

  return <main><Career94SavedResult key={id} locale={locale} attemptId={id} /></main>;
}
