import { isAddedLocale } from "@/lib/i18n/assessmentPaths";
import { editions,resultBindings } from "@/lib/i18n/editions";
import { LocalizedResult } from "@/components/result/LocalizedResult";
import { notFound } from "next/navigation";
import { isSavedCareerAssessmentId } from "@/lib/career/privateAssessmentResultPath";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { NOINDEX_ROBOTS } from "@/lib/seo/noindex";
import { getDictSync, resolveLocale } from "@/lib/i18n/getDict";
import { createScaleRolloutEnvSnapshot } from "@/lib/rollout/scaleRollout";
import ResultClient from "./ResultClient";

export const metadata: Metadata = {
  robots: NOINDEX_ROBOTS,
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function ResultPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; id: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale: localeParam, id } = await params;
  if (isAddedLocale(localeParam)) {
    const labels=editions.resultLabels?.[localeParam];
    const bindings=resultBindings(localeParam,false);
    if(!labels || !bindings.length || !isSavedCareerAssessmentId(id))notFound();
    return <main><LocalizedResult key={localeParam+id} locale={localeParam} id={id} career={false} bindings={bindings} labels={labels}/></main>;
  }
  const query = (await searchParams) ?? {};
  const locale = resolveLocale(localeParam);
  const traditional = localeParam === "zh-TW";
  const dict = getDictSync(traditional ? "zh-TW" : locale);
  const rolloutEnv = createScaleRolloutEnvSnapshot();
  void query;

  return (
    <Container
      as="main"
      className="has-[[data-testid=jung-report-shell]]:max-w-[1360px] has-[[data-testid=jung-report-shell]]:px-0 has-[[data-testid=jung-report-shell]]:py-0 [&:has([data-testid=jung-report-shell])>h1]:hidden has-[[data-testid=unlock-report-experience]]:max-w-none has-[[data-testid=unlock-report-experience]]:px-0 has-[[data-testid=unlock-report-experience]]:py-0 [&:has([data-testid=unlock-report-experience])>h1]:hidden has-[[data-testid=mainstream-paid-result]]:max-w-none has-[[data-testid=mainstream-paid-result]]:px-0 has-[[data-testid=mainstream-paid-result]]:py-0 [&:has([data-testid=mainstream-paid-result])>h1]:hidden w-full py-[var(--fm-space-10)] has-[[data-testid=mbti-result-shell]]:max-w-[1320px] has-[[data-testid=mbti-result-shell]]:px-6 md:has-[[data-testid=mbti-result-shell]]:px-10 xl:has-[[data-testid=mbti-result-shell]]:px-12 [&:has([data-testid=mbti-result-shell])>h1]:sr-only has-[[data-testid=riasec-reading-report]]:max-w-[1320px] has-[[data-testid=riasec-reading-report]]:px-6 md:has-[[data-testid=riasec-reading-report]]:px-10 xl:has-[[data-testid=riasec-reading-report]]:px-12 [&:has([data-testid=riasec-reading-report])>h1]:hidden [&:has([data-testid=enneagram-result-shell])>h1]:hidden"
    >
      <h1 className="mb-[var(--fm-space-4)] mt-0 text-3xl font-bold text-slate-900">{dict.result.title}</h1>
      <ResultClient key={id} attemptId={id} rolloutEnv={rolloutEnv} />
    </Container>
  );
}
