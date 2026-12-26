import { assessmentPaths,isAddedLocale } from "@/lib/i18n/assessmentPaths";
import { publishedLanding,landingMetadata } from "@/lib/i18n/editions";
import { EditionLanding } from "@/components/tests/flagship/FlagshipLandingShell";
import { notFound } from "next/navigation";
import { FreeAssessmentLanding, freeAssessmentMetadata } from "@/components/tests/FreeAssessmentLanding";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const language=(await params).locale;
  if(isAddedLocale(language)){
    const edition=publishedLanding("/"+language+assessmentPaths.career94);
    if(!edition)notFound();
    return landingMetadata(edition);
  }
  const { locale } = await params;
  if (locale !== "zh" && locale !== "en") notFound();
  return freeAssessmentMetadata("career", locale);
}

export default async function CareerAssessmentPage({ params }: Props) {
  const language=(await params).locale;
  if(isAddedLocale(language)){
    const edition=publishedLanding("/"+language+assessmentPaths.career94);
    if(!edition)notFound();
    return <EditionLanding edition={edition}/>;
  }
  const { locale } = await params;
  if (locale !== "zh" && locale !== "en") notFound();
  return <FreeAssessmentLanding assessment="career" locale={locale} />;
}
