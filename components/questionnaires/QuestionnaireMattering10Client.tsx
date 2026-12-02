"use client";
import { useQuestionnaireDisplayCopy } from "./TraditionalQuestionnaireCopy";
import { QuestionnaireLegacyControl } from "./QuestionnaireTakeContext";
import { useEntertainmentMetrics, useEntertainmentResultView } from "@/components/entertainment/useEntertainmentMetrics";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Mattering10Result } from "@/lib/questionnaires/mattering10";
import type { Locale } from "@/lib/i18n/locales";
import type { QuestionnaireAnswers, QuestionnaireProfile } from "@/lib/questionnaires/types";
import { isMattering10ConfigurationValid, scoreMattering10, type Mattering10Questionnaire } from "@/lib/questionnaires/mattering10";
import { questionnaireGuidePath } from "@/lib/questionnaires/paths";
import { Mattering10Report } from "./Mattering10Report";

type Complete = Extract<Mattering10Result, { scales: unknown }>;
const button = "min-h-12 rounded-lg border border-slate-300 px-4 py-3 font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-700 disabled:opacity-50";
const subscribeReady = () => () => {};

export function QuestionnaireMattering10Client({ quiz, locale, readingProfiles }: { quiz: unknown; locale: Locale; readingProfiles?: readonly QuestionnaireProfile[] }) {
  const { displayText } = useQuestionnaireDisplayCopy();
  if (!isMattering10ConfigurationValid(quiz)) return <p role="status">{locale === "zh" ? displayText("问卷内容暂不可用。") : "The questionnaire content is unavailable."}</p>;
  return <ValidMattering10Client key={`${locale}:${quiz.version}`} quiz={quiz} locale={locale} readingProfiles={readingProfiles} />;
}

function ValidMattering10Client({ quiz, locale, readingProfiles }: { quiz: Mattering10Questionnaire; locale: Locale; readingProfiles?: readonly QuestionnaireProfile[] }) {
  const { displayText, traditional } = useQuestionnaireDisplayCopy();
  const { start: recordStart, complete: recordComplete, view: recordView, consent: activityConsent, share: recordShare } = useEntertainmentMetrics(quiz.slug, quiz.version, locale, true, displayText);
  const ready = useSyncExternalStore(subscribeReady, () => true, () => false), zh = locale === "zh";
  const [answers, setAnswers] = useState<QuestionnaireAnswers>({}), [stage, setStage] = useState<"welcome" | "answer" | "result">("welcome");
  const [position, setPosition] = useState(0), [result, setResult] = useState<Complete | null>(null);
  const [message, setMessage] = useState(""), [manual, setManual] = useState("");
  const heading = useRef<HTMLHeadingElement>(null), progress = useRef<HTMLParagraphElement>(null), revision = useRef(0);
  const clear = useCallback(() => {
    revision.current += 1; setAnswers({}); setStage("welcome"); setPosition(0); setResult(null); setMessage(""); setManual("");
  }, []);
  useEffect(() => {
    const leave = () => clear(), restore = (event: PageTransitionEvent) => { if (event.persisted) clear(); };
    window.addEventListener("pagehide", leave); window.addEventListener("pageshow", restore);
    return () => { revision.current += 1; window.removeEventListener("pagehide", leave); window.removeEventListener("pageshow", restore); };
  }, [clear]);
  useEffect(() => { if (stage !== "welcome") { heading.current?.focus({ preventScroll: true }); (stage === "answer" ? progress.current : heading.current)?.scrollIntoView({ block: "start" }); } }, [stage, position]);
  function next() {
    const checked = scoreMattering10(quiz, answers);
    if (checked.status === "invalid" || checked.status === "unavailable") { setMessage(zh ? displayText("当前回答无法读取，请清除后重新开始。") : "These responses cannot be read. Clear and start again."); return; }
    if (!Object.prototype.hasOwnProperty.call(answers, quiz.questions[position].id)) { setMessage(zh ? displayText("请选择符合你的程度；也可以退出，直接读指南。") : "Choose how much this applies, or exit and read the guides."); return; }
    setMessage("");
    if (position < 9) setPosition(position + 1);
    else if (checked.status === "complete") { revision.current += 1; setResult(checked); setStage("result"); recordComplete(); }
    else setMessage(zh ? displayText("还有题目未选择，可以返回检查，也可以退出无分阅读。") : "Some choices are missing. Go back to check, or leave without a result.");
  }
  async function copyPublicLinks() {
    const text = quiz.profiles.map(profile => `${profile.title[locale]}\nhttps://fermatmind.com${questionnaireGuidePath(traditional ? "zh-TW" : locale, quiz.slug, profile.id)}`).join("\n\n");
    const copiedRevision = revision.current;
    try { await navigator.clipboard.writeText(text); if (revision.current !== copiedRevision) return; recordShare(); setManual(""); setMessage(zh ? displayText("已复制公开解释链接，不含答案或个人数值。") : "Copied public explanation link, without answers or personal values."); }
    catch { if (revision.current !== copiedRevision) return; setManual(text); setMessage(zh ? displayText("无法自动复制，可从下方手动复制公开链接。") : "Automatic copying is unavailable. Copy the public links below manually."); }
  }
  useEntertainmentResultView(recordView, stage === "result");
  return <section id="take-test" data-stage={stage} data-mattering10-client aria-busy={!ready} className="my-8 scroll-mt-24 rounded-xl border border-violet-200 bg-white p-5 sm:p-7">
    {stage === "welcome" && <button data-explore-start type="button" disabled={!ready} className={`${button} mattering10-primary`} onClick={() => { revision.current += 1; setStage("answer"); setPosition(0); setMessage(""); recordStart(); }}>{zh ? displayText("开始测试") : "Start test"}</button>}
    <p className="mb-4 text-sm leading-7 text-slate-600">{zh ? displayText("只使用当前页面内存；不保存草稿或结果，不上传逐题选择。刷新、换语或离开会清除。") : "Current-page memory only: no draft or result is saved and choices are not uploaded. Reloading, changing language or leaving clears answers."}</p>
    <fieldset disabled={!ready} className="min-w-0 space-y-5 p-0">
      <legend className="sr-only">{quiz.title[locale]}</legend>
      {stage === "welcome" && <>
        <h2 className="text-2xl font-semibold">{zh ? displayText("回顾一般人际体验") : "Reflect on experiences with people in general"}</h2>
        <p className="leading-8">{quiz.instructions[locale]}</p>

      </>}
      {stage === "answer" && <>
        <p ref={progress} data-mattering10-progress className="scroll-mt-24 text-sm text-slate-600">{zh ? displayText(`第 ${position + 1} / 10 题`) : `Choice ${position + 1} of 10`}</p>
        <h2 ref={heading} tabIndex={-1} id="mattering10-question" className="scroll-mt-24 text-2xl font-semibold leading-relaxed">{quiz.questions[position].prompt[locale]}</h2>
        <div role="radiogroup" aria-labelledby="mattering10-question" className="space-y-3">{quiz.questions[position].options.map(option => <label key={option.id} className="flex min-h-12 cursor-pointer items-start gap-3 rounded-lg border border-slate-300 p-3">
          <input type="radio" name={quiz.questions[position].id} value={option.id} checked={answers[quiz.questions[position].id] === option.id} className="mt-1 size-5 shrink-0 accent-violet-700" onChange={() => { revision.current += 1; setAnswers({ ...answers, [quiz.questions[position].id]: option.id }); setMessage(""); setManual(""); setResult(null); }} />
          <span className="leading-7">{option.label[locale]}</span>
        </label>)}</div>
        <div className="flex flex-wrap gap-3"><button type="button" className={button} disabled={position === 0} onClick={() => { setPosition(position - 1); setMessage(""); }}>{zh ? displayText("上一题") : "Back"}</button><button data-questionnaire-next type="button" className={button} onClick={next}>{position === 9 ? (zh ? displayText("查看两项独立分数") : "See both separate scores") : (zh ? displayText("下一题") : "Next")}</button></div>
      </>}
      {stage === "result" && result && <>
        <h2 ref={heading} tabIndex={-1} className="scroll-mt-24 text-2xl font-semibold">{quiz.resultHeading[locale]}</h2>
        <Mattering10Report quiz={quiz} result={result} locale={locale} readingProfiles={readingProfiles} />
        <button type="button" className={button} onClick={() => { revision.current += 1; setResult(null); setManual(""); setMessage(""); setStage("answer"); setPosition(0); }}>{zh ? displayText("修改回答（清除当前结果）") : "Edit answers and clear this result"}</button>
        <button type="button" className={button} onClick={copyPublicLinks}>{zh ? displayText("复制公开解释链接") : "Copy public explanation link"}</button>
        {manual && <label className="block leading-7">{zh ? displayText("手动复制公开链接") : "Public link for manual copying"}<textarea readOnly value={manual} className="mt-2 min-h-40 w-full rounded-lg border border-slate-300 p-3" /></label>}
        <button type="button" className={button} onClick={() => { clear(); setStage("answer"); }}>{zh ? displayText("重新测试（清除本次回答）") : "Retake with empty answers"}</button>
      </>}
      {stage !== "welcome" && <QuestionnaireLegacyControl><button type="button" className={button} onClick={clear}>{zh ? displayText("退出并清除本次回答") : "Exit and clear these responses"}</button></QuestionnaireLegacyControl>}
    </fieldset>
    {activityConsent}
    <p role="status" aria-live="polite" className="my-4 text-sm leading-7">{ready ? message : (zh ? displayText("正在准备问卷，请稍候。") : "Preparing the questionnaire. Please wait.")}</p>
    <noscript><p>{zh ? displayText("互动答题需要JavaScript；禁用时本网站部分页面可能停在加载画面。") : "Interactive answering requires JavaScript. Some pages on this website may remain at a loading screen when it is disabled."}</p></noscript>
  </section>;
}
