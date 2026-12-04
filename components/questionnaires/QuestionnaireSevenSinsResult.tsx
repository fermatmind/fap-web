"use client";

import { useEffect, type ReactNode, type RefObject } from "react";
import type { DisplayLocale } from "@/lib/i18n/locales";
import type { MiniVirtuesDualResult } from "@/lib/questionnaires/miniVirtues";
import type { Questionnaire } from "@/lib/questionnaires/types";
import { QuestionnaireMiniVirtuesNextSteps, QuestionnaireMiniVirtuesReport } from "./QuestionnaireMiniVirtuesReport";
import { QuestionnaireSevenSinsOverview, SevenSinsBigFiveCta, SevenSinsNextAssessments, SevenSinsScoreDetails } from "./QuestionnaireSevenSinsOverview";
import { SevenSinsPersonalCard } from "./SevenSinsPersonalCard";
import { useQuestionnaireTake } from "./QuestionnaireTakeContext";

export type QuestionnaireSevenSinsResultProps = {
  quiz: Pick<Questionnaire, "slug" | "directions" | "profiles" | "guide"> & { source: Pick<Questionnaire["source"], "formCode"> };
  result: MiniVirtuesDualResult;
  locale: DisplayLocale;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onRetake: () => void;
  children?: ReactNode;
};

export function QuestionnaireSevenSinsResult({ quiz, result, locale, headingRef, onRetake, children }: QuestionnaireSevenSinsResultProps) {
  const standalone = useQuestionnaireTake();
  useEffect(() => {
    const heading = headingRef.current;
    heading?.focus({ preventScroll: standalone });
    if (standalone) window.scrollTo({ top: 0, behavior: "instant" });
    else heading?.scrollIntoView({ block: "start" });
  }, [headingRef, standalone]);

  return <section id="take-test" data-questionnaire-slug={quiz.slug} data-stage="result" data-result-kind="mini-virtues"
    className="my-8 rounded-xl border border-violet-200 bg-white p-5 sm:p-8 !my-2 !p-2 sm:!p-5"
    aria-label={{ zh: "作答与完整结果", "zh-TW": "作答與完整結果", en: "Questionnaire and full results" }[locale]}>
    <QuestionnaireSevenSinsOverview result={result} locale={locale} headingRef={headingRef} />
    <SevenSinsPersonalCard result={result} locale={locale} formCode={quiz.source.formCode} onRetake={onRetake} />
    <SevenSinsBigFiveCta locale={locale} />
    <SevenSinsScoreDetails result={result} locale={locale} />
    <QuestionnaireMiniVirtuesReport quiz={quiz} result={result} locale={locale} />
    <QuestionnaireMiniVirtuesNextSteps locale={locale} />
    <SevenSinsNextAssessments locale={locale} />
    {children}
  </section>;
}
