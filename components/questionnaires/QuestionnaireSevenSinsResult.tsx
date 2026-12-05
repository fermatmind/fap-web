"use client";

import { useEffect, useState, type ReactNode, type RefObject } from "react";
import type { DisplayLocale } from "@/lib/i18n/locales";
import type { MiniVirtuesDualResult } from "@/lib/questionnaires/miniVirtues";
import type { Questionnaire } from "@/lib/questionnaires/types";
import { QuestionnaireMiniVirtuesNextSteps, QuestionnaireMiniVirtuesReport } from "./QuestionnaireMiniVirtuesReport";
import { QuestionnaireSevenSinsOverview, SevenSinsBigFiveCta, SevenSinsNextAssessments, SevenSinsScoreDetails } from "./QuestionnaireSevenSinsOverview";
import { SevenSinsPersonalCard } from "./SevenSinsPersonalCard";
import { UnifiedQuizResult, unifiedResultEnabled } from "./UnifiedQuizResult";
import { sinsCard } from "@/lib/questionnaires/unifiedCard/adapters";
import { DISPLAY_LOCALES, LANGUAGE_MENU_LABELS } from "@/lib/i18n/locales";
import { traditionalSevenSins } from "@/lib/i18n/zh-TW/sevenSins";
import { sevenSinsCardPeaks, sevenSinsCardRows } from "@/lib/questionnaires/sevenSinsCard";
import { sevenSinsShareCaption } from "@/lib/questionnaires/sevenSinsShareCopy";
import { cardEntryUrl } from "@/lib/questionnaires/unifiedCard/scene.mjs";
import { recordEntertainmentActivity } from "@/lib/entertainment/activity";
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
  const [language,setLanguage]=useState(locale);
  const useLanguage=unifiedResultEnabled ? language : locale;
  const card = unifiedResultEnabled ? sinsCard(result,useLanguage) : undefined;
  const shareRows = card ? sevenSinsCardRows(result) : null;
  const caption = card && shareRows ? sevenSinsShareCaption(sevenSinsCardPeaks(shareRows),useLanguage,cardEntryUrl(card)) : undefined;
  useEffect(() => {
    const heading = headingRef.current;
    heading?.focus({ preventScroll: standalone });
    if (standalone) window.scrollTo({ top: 0, behavior: "instant" });
    else heading?.scrollIntoView({ block: "start" });
  }, [headingRef, standalone]);

  return <section id="take-test" data-questionnaire-slug={quiz.slug} data-stage="result" data-result-kind="mini-virtues"
    className="my-8 rounded-xl border border-violet-200 bg-white p-5 sm:p-8 !my-2 !p-2 sm:!p-5"
    aria-label={{ zh: "作答与完整结果", "zh-TW": "作答與完整結果", en: "Questionnaire and full results" }[locale]}>
    {card ? <>
      <h2 ref={headingRef} tabIndex={-1} className="sr-only">{card.title}</h2>
      <label className="mb-3 flex items-center gap-2">
        {{ zh:"结果语言", "zh-TW":"結果語言", en:"Result language" }[useLanguage]}
        <select value={useLanguage} onChange={event => {
          const candidate=DISPLAY_LOCALES.find(item=>item===event.target.value);
          if (candidate) setLanguage(candidate);
        }}>
          {DISPLAY_LOCALES.map(item => <option key={item} value={item}>{LANGUAGE_MENU_LABELS[item]}</option>)}
        </select>
      </label>
      <UnifiedQuizResult card={card} onRetake={onRetake} caption={caption}
        onShare={method => recordEntertainmentActivity(quiz.slug,quiz.source.formCode,useLanguage,"share","single",method)} />
    </> : <>
      <QuestionnaireSevenSinsOverview result={result} locale={locale} headingRef={headingRef} />
      <SevenSinsPersonalCard result={result} locale={locale} formCode={quiz.source.formCode} onRetake={onRetake} />
    </>}
    <SevenSinsBigFiveCta locale={useLanguage} />
    {card && <details className="my-4"><summary>{{zh:"查看十四维雷达", "zh-TW":"查看十四維雷達", en:"View the 14-axis radar"}[useLanguage]}</summary>
      <QuestionnaireSevenSinsOverview result={result} locale={useLanguage} headingRef={null} />
    </details>}
    <SevenSinsScoreDetails result={result} locale={useLanguage} />
    <QuestionnaireMiniVirtuesReport quiz={useLanguage === "zh-TW" ? traditionalSevenSins : quiz} result={result} locale={useLanguage} />
    <QuestionnaireMiniVirtuesNextSteps locale={useLanguage} />
    <SevenSinsNextAssessments locale={useLanguage} />
    {children}
  </section>;
}
