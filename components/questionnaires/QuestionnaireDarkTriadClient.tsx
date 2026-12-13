"use client";
import { useQuestionnaireDisplayCopy } from "./TraditionalQuestionnaireCopy";
import { QuestionnaireLegacyControl, useQuestionnaireTake } from "./QuestionnaireTakeContext";
import { useEntertainmentMetrics, useEntertainmentResultView } from "@/components/entertainment/useEntertainmentMetrics";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Questionnaire, QuestionnaireAnswers } from "@/lib/questionnaires/types";
import { scoreLikertQuestionnaire } from "@/lib/questionnaires/basicScoring";
import type { Locale } from "@/lib/i18n/locales";
import { ArchiveQuestionnaireNextStep } from "./ArchiveQuestionnaireExperience";
import { QuestionnaireDarkTriadReport } from "./QuestionnaireDarkTriadReport";

const subscribeReady = () => () => {};
const button = "min-h-12 rounded-lg border border-slate-300 px-5 py-3 font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-700 disabled:opacity-50";

export function QuestionnaireDarkTriadClient({ quiz, locale }: { quiz: Questionnaire; locale: Locale }) {
  const standalone = useQuestionnaireTake();
  const { displayText, traditional } = useQuestionnaireDisplayCopy();
  const { start: recordStart, complete: recordComplete, view: recordView, consent: activityConsent } = useEntertainmentMetrics(quiz.slug, quiz.version, locale, true, displayText);
  const displayLocale = traditional ? "zh-TW" : locale;
  const ready = useSyncExternalStore(subscribeReady, () => true, () => false), zh = locale === "zh";
  const [answers, setAnswers] = useState<QuestionnaireAnswers>({}), [position, setPosition] = useState(0);
  const [stage, setStage] = useState<"welcome" | "answer" | "result">("welcome"), [message, setMessage] = useState("");
  const heading = useRef<HTMLHeadingElement>(null), result = scoreLikertQuestionnaire(quiz, answers), question = quiz.questions[position];
  const entered = useRef(false);
  useEffect(() => {
    if (stage === "welcome") return;
    // Auto-start must not scroll past the introductory hint and opt-in.
    const firstEntry = standalone && !entered.current && stage === "answer" && position === 0;
    heading.current?.focus({ preventScroll: firstEntry });
    entered.current = true;
  }, [stage, position, standalone]);
  function reset(next: "welcome" | "answer") { setAnswers({}); setPosition(0); setMessage(""); setStage(next); if (next === "answer") recordStart(); }
  function advance() {
    if (!question || !answers[question.id]) { setMessage(zh ? displayText("请选择一个选项再继续。") : "Choose an option before continuing."); return; }
    if (position < quiz.questions.length - 1) { setPosition(position + 1); setMessage(""); return; }
    if (result.status !== "complete") { setMessage(zh ? displayText("本次结果暂不可用，请检查完整作答。") : "The result is unavailable. Check that all items have a response."); return; }
    setStage("result"); recordComplete(); setMessage("");
  }
  useEntertainmentResultView(recordView, stage === "result");
  return <section id="take-test" data-stage={stage} className="my-8 rounded-xl border border-violet-200 bg-white p-5 sm:p-8" aria-label={zh ? displayText("作答与完整结果") : "Questionnaire and full results"}>
    {activityConsent}
    <p data-dtt-privacy className="mb-5 rounded-lg bg-slate-50 p-4 text-sm leading-7">{zh ? displayText("仅本人作答。答案只留当前页面内存，不保存进度、默认不发送测试流程统计、不分享个人结果；刷新、换语言或离开后不能恢复。") : "Answer only for yourself. Answers remain in this page’s memory without saved drafts or personal-result sharing; quiz-flow statistics are off by default. Refreshing, changing language or leaving loses the attempt."}</p>
    {stage === "welcome" && <>
      <h2 className="text-2xl font-semibold">{zh ? displayText(`开始${quiz.questions.length}题的主题自我观察`) : `Start your ${quiz.questions.length}-item thematic reflection`}</h2>
      <p className="my-4 leading-8">{quiz.instructions?.[locale]}</p>
      {!ready && <p role="status">{zh ? displayText("正在准备测试…") : "Preparing the test…"}</p>}
      <button data-explore-start disabled={!ready} className={`${button} bg-violet-700 text-white`} onClick={() => reset("answer")}>{zh ? displayText("开始测试") : "Start test"}</button>
    </>}
    {stage === "answer" && question && <>
      <p className="mb-3 text-sm">{zh ? displayText(`第${position + 1}题，共${quiz.questions.length}题`) : `Question ${position + 1} of ${quiz.questions.length}`}</p>
      <progress aria-label={zh ? displayText("已作答题数") : "Questions answered"} max={quiz.questions.length} value={Object.keys(answers).length} className="mb-5 w-full accent-violet-700" />
      <h2 ref={heading} tabIndex={-1} className="text-xl font-semibold leading-8 outline-none">{question.prompt[locale]}</h2>
      <fieldset className="mt-5 space-y-3"><legend className="sr-only">{question.prompt[locale]}</legend>{question.options.map(option => <label key={option.id} className="flex min-h-12 cursor-pointer items-start gap-3 rounded-lg border border-slate-300 p-4 has-[:checked]:border-violet-700 has-[:checked]:bg-violet-50">
        <input type="radio" className="mt-1 size-5 shrink-0 accent-violet-700" name={question.id} value={option.id} checked={answers[question.id] === option.id} onChange={() => { setAnswers({ ...answers, [question.id]: option.id }); setMessage(""); }} /><span className="min-w-0 leading-7 [overflow-wrap:anywhere]">{option.label[locale]}</span>
      </label>)}</fieldset>
      <div className="mt-6 flex flex-wrap gap-3"><button className={button} disabled={position === 0} onClick={() => { setPosition(position - 1); setMessage(""); }}>{zh ? displayText("上一题") : "Back"}</button><button data-questionnaire-next className={`${button} bg-violet-700 text-white`} onClick={advance}>{position === quiz.questions.length - 1 ? (zh ? displayText("查看完整结果") : "See full result") : (zh ? displayText("下一题") : "Next")}</button></div>
      <QuestionnaireLegacyControl><button className="mt-4 min-h-11 text-sm underline" onClick={() => reset("welcome")}>{zh ? displayText("退出并清除本次进度") : "Exit and clear this attempt"}</button></QuestionnaireLegacyControl>
    </>}
    {stage === "result" && result.status === "complete" && <>
      <h2 ref={heading} tabIndex={-1} className="text-3xl font-semibold leading-tight outline-none [overflow-wrap:anywhere]">{quiz.resultHeading![locale]}</h2>
      <QuestionnaireDarkTriadReport quiz={quiz} result={result} locale={locale} displayLocale={displayLocale} copy={displayText} />
      <button className={button} onClick={() => reset("answer")}>{zh ? displayText("重新测试") : "Retake test"}</button>
      {!standalone && <ArchiveQuestionnaireNextStep slug={quiz.slug} locale={displayLocale} />}
      <Link prefetch={false} className="inline-block min-h-11 py-2 underline" href={`/${displayLocale}/tests#more-tests`}>{zh ? displayText("返回全部测试") : "Back to all tests"}</Link>
    </>}
    {message && <p role="status" className="mt-5 rounded-lg bg-amber-50 p-3 text-sm leading-7">{message}</p>}
  </section>;
}
