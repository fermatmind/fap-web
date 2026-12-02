"use client";
import { useQuestionnaireDisplayCopy } from "./TraditionalQuestionnaireCopy";
import { ResultSection, ResultScoreRow } from "./QuestionnaireResultPresentation";
import { QuestionnaireLegacyControl } from "./QuestionnaireTakeContext";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Locale } from "@/lib/i18n/locales";
import type { QuestionnaireAnswers, QuestionnaireProfile } from "@/lib/questionnaires/types";
import { CATQ25_GUIDES, isCatQ25ConfigurationValid, scoreCatQ25, type CatQ25Questionnaire, type CatQ25Result } from "@/lib/questionnaires/catq25";
import { questionnaireGuidePath } from "@/lib/questionnaires/paths";
import { useEntertainmentMetrics, useEntertainmentResultView } from "@/components/entertainment/useEntertainmentMetrics";
import { QuestionnaireResultReading } from "./QuestionnaireResultReading";

const button = "min-h-12 rounded-lg border border-slate-300 px-4 py-3 font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-700 disabled:opacity-50";
const subscribeReady = () => () => {};

export function CatQ25Client({ quiz, locale, readingProfiles }: { quiz: unknown; locale: Locale; readingProfiles?: readonly QuestionnaireProfile[] }) {
  const { displayText } = useQuestionnaireDisplayCopy();
  if (!isCatQ25ConfigurationValid(quiz)) return <p role="status">{locale === "zh" ? displayText("问卷内容暂不可用。") : "The questionnaire content is unavailable."}</p>;
  return <ValidCatQ25Client key={`${locale}:${quiz.version}`} quiz={quiz} locale={locale} readingProfiles={readingProfiles} />;
}
function ValidCatQ25Client({ quiz, locale, readingProfiles }: { quiz: CatQ25Questionnaire; locale: Locale; readingProfiles?: readonly QuestionnaireProfile[] }) {
  const { displayText, traditional } = useQuestionnaireDisplayCopy();
  const zh = locale === "zh", ready = useSyncExternalStore(subscribeReady, () => true, () => false);
  const { start: recordStart, complete: recordComplete, view: recordView, share: recordShare, consent: activityConsent } = useEntertainmentMetrics(quiz.slug, quiz.version, locale, true, displayText);
  const [answers, setAnswers] = useState<QuestionnaireAnswers>({}), [stage, setStage] = useState<"welcome" | "answer" | "result">("welcome");
  const [position, setPosition] = useState(0), [result, setResult] = useState<CatQ25Result | null>(null);
  const [message, setMessage] = useState(""), [manual, setManual] = useState("");
  const heading = useRef<HTMLHeadingElement>(null), revision = useRef(0), submitted = useRef(false);
  const clear = useCallback(() => {
    revision.current++; submitted.current = false;
    setAnswers({}); setStage("welcome"); setPosition(0); setResult(null); setMessage(""); setManual("");
  }, []);
  useEffect(() => {
    const revisionClock = revision;
    const leave = () => clear(), restore = (e: PageTransitionEvent) => { if (e.persisted) clear(); };
    window.addEventListener("pagehide", leave); window.addEventListener("pageshow", restore);
    return () => { revisionClock.current++; window.removeEventListener("pagehide", leave); window.removeEventListener("pageshow", restore); };
  }, [clear]);
  useEffect(() => { if (stage !== "welcome") { heading.current?.focus(); heading.current?.scrollIntoView({ block: "start" }); } }, [position, stage]);
  useEntertainmentResultView(recordView, stage === "result");
  function next() {
    if (submitted.current) return;
    const checked = scoreCatQ25(quiz, answers);
    if (checked.status === "invalid" || checked.status === "unavailable") { setMessage(zh ? displayText("当前回答无法读取，请清除后重新开始。") : "These responses cannot be read. Clear and start again."); return; }
    if (!Object.prototype.hasOwnProperty.call(answers, quiz.questions[position].id)) { setMessage(zh ? displayText("请选择一个数字，或明确选择跳过此项。") : "Choose a number, or explicitly skip this statement."); return; }
    setMessage("");
    if (position < 24) setPosition(position + 1);
    else if (checked.status === "complete") { submitted.current = true; revision.current++; setResult(checked.result); setStage("result"); recordComplete(); }
    else setMessage(zh ? displayText("仍有未选择的题项；空白与跳过不同，请返回检查。") : "Some statements have no choice. Blank and skipped are different; go back to check.");
  }
  async function copyPublicLinks() {
    const text = quiz.profiles.map(p => `${p.title[locale]}\nhttps://fermatmind.com${questionnaireGuidePath(traditional ? "zh-TW" : locale, quiz.slug, p.id)}`).join("\n\n");
    const copiedRevision = revision.current;
    try { await navigator.clipboard.writeText(text); if (revision.current !== copiedRevision) return; recordShare(); setManual(""); setMessage(zh ? displayText("已复制公开解释链接，不含答案或个人分数。") : "Copied public explanation links, without answers or personal scores."); }
    catch { if (revision.current !== copiedRevision) return; setManual(text); setMessage(zh ? displayText("无法自动复制，可从下方手动复制公开链接。") : "Automatic copying is unavailable. Copy the public links below manually."); }
  }
  const question = quiz.questions[position];
  return <section id="take-test" data-stage={stage} data-catq25-client aria-busy={!ready} className="my-8 scroll-mt-24 rounded-xl border border-violet-200 bg-white p-5 sm:p-7">
    {stage === "welcome" && <button data-explore-start type="button" disabled={!ready} className={`${button} catq25-primary`} onClick={() => { revision.current++; setStage("answer"); setPosition(0); setMessage(""); recordStart(); }}>{zh ? displayText("开始测试") : "Start test"}</button>}
    <p className="mb-4 text-sm leading-7 text-slate-600">{quiz.catq25.privacy[locale]}</p>
    <fieldset disabled={!ready} className="min-w-0 space-y-5 p-0"><legend className="sr-only">{quiz.title[locale]}</legend>
      {stage === "welcome" && <>
        <h2 className="text-2xl font-semibold">{quiz.catq25.subtitle[locale]}</h2>
        <p className="leading-8">{quiz.instructions?.[locale]}</p>
        <p className="leading-8">{zh ? displayText("面向18岁及以上成年人的自我反思。每项可明确跳过；不设过去一周或一个月的时间窗，也没有目标分数。") : "For self-reflection by adults aged 18 and over. Each statement can be explicitly skipped. There is no past-week or past-month window and no target score."}</p>
      </>}
      {stage === "answer" && <>
        <p data-catq25-progress className="text-sm text-slate-600">{zh ? displayText(`第 ${position + 1} / 25 条`) : `Statement ${position + 1} of 25`}</p>
        <h2 id="catq25-question" ref={heading} tabIndex={-1} className="scroll-mt-24 text-2xl font-semibold leading-relaxed">{question.prompt[locale]}</h2>
        <div role="radiogroup" aria-labelledby="catq25-question" className="space-y-3">{question.options.map(o => <label key={o.id} className="flex min-h-12 cursor-pointer items-start gap-3 rounded-lg border border-slate-300 p-3">
          <input type="radio" name={question.id} value={o.id} checked={answers[question.id] === o.id} className="mt-1 size-5 shrink-0 accent-violet-700" onChange={() => { revision.current++; setAnswers({ ...answers, [question.id]: o.id }); setMessage(""); setManual(""); }} />
          <span className="leading-7">{o.id !== "na" ? `${o.id} — ` : ""}{o.label[locale]}</span>
        </label>)}</div>
        <div className="flex flex-wrap gap-3"><button type="button" className={button} disabled={position === 0} onClick={() => { setPosition(position - 1); setMessage(""); }}>{zh ? displayText("上一题") : "Back"}</button><button data-questionnaire-next type="button" className={button} onClick={next}>{position === 24 ? (zh ? displayText("查看分数与完整读法") : "See scores and full guides") : (zh ? displayText("下一题") : "Next")}</button></div>
      </>}
      {stage === "result" && result && <>
        <h2 ref={heading} tabIndex={-1} className="scroll-mt-24 text-2xl font-semibold">{quiz.resultHeading?.[locale]}</h2>
        <p className="leading-8">{zh ? displayText("25项均已作明确选择，包括跳过项。以下是原始合计与均分，不划等级、不选主导类型，也不作诊断。") : "All 25 statements have an explicit choice, including skips. These are raw sums and means, without bands, a dominant type or a diagnosis."}</p>
        <ResultSection tone="framed" title={zh ? displayText("先看 CAT-Q 总体与三种策略") : "CAT-Q overall and three strategies"} description={zh ? displayText("分开读补偿、掩饰与同化的回答。任一相关题跳过时，所属读数仍显示覆盖范围。选一项看计分和生活情境。") : "Read compensation, masking and assimilation separately. If a relevant item was skipped, the reading still shows how many were rated. Select one for its calculation and everyday examples."} className="rounded-xl border border-indigo-200 bg-indigo-50/70">
          <div className="grid gap-x-8 sm:grid-cols-2">{CATQ25_GUIDES.map(id => {
            const score = id === "overall" ? result.total : result.parts[id];
            return <ResultScoreRow key={id} className={id === "overall" ? "sm:col-span-2" : undefined} label={<a className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 text-indigo-950 decoration-indigo-400" href={`#catq25-${id}`}>{quiz.profiles.find(profile => profile.id === id)!.title[locale]}</a>} value={score.mean === null ? (zh ? displayText("未计分") : "Unscored") : `${score.mean.toFixed(2)} / 7`} score={score.mean} min={1} max={7} description={<span className="block text-sm">{zh ? displayText(`原始均分范围1–7；${score.numericCount}/${score.requiredCount}条数字答案`) : `Raw mean range 1–7; ${score.numericCount}/${score.requiredCount} numeric responses`}</span>} />;
          })}</div>
        </ResultSection>
        <div data-catq25-result className="space-y-6">{CATQ25_GUIDES.map(id => {
          const score = id === "overall" ? result.total : result.parts[id], profile = quiz.profiles.find(p => p.id === id)!;
          const readingProfile = readingProfiles?.find(item => item.id === profile.id && item.directionIds.length === profile.directionIds.length && item.directionIds.every((value, index) => value === profile.directionIds[index]) && item.resultReading?.quizSlug === quiz.slug && item.resultReading.profileId === profile.id) ?? profile;
          return <section key={id} data-catq25-part={id} aria-labelledby={`catq25-${id}`} className="rounded-lg border border-slate-200 p-4 sm:p-6">
            <h3 id={`catq25-${id}`} className="scroll-mt-24 text-xl font-semibold">{profile.title[locale]}</h3>
            <p data-catq25-count className="my-3 leading-7">{zh ? displayText(`数字答案 ${score.numericCount}/${score.requiredCount}；跳过 ${score.skippedCount} 条。`) : `Numeric responses ${score.numericCount}/${score.requiredCount}; ${score.skippedCount} skipped.`}</p>
            {score.sum === null || score.mean === null ? <p data-catq25-unscored className="my-4 rounded-lg bg-slate-50 p-4 leading-8">{zh ? displayText("未计分：存在跳过项，不补填，也不按剩余项计算均分。") : "Unscored: a statement was skipped. No value is filled in and no mean is calculated from the remaining items."}</p> : <div className="my-4 space-y-3 rounded-lg bg-slate-50 p-4 leading-8">
              <p data-catq25-sum className="text-xl font-semibold">{zh ? displayText(`原始合计：${score.sum}（范围 ${score.requiredCount}—${score.requiredCount * 7}）`) : `Raw sum: ${score.sum} (range ${score.requiredCount}–${score.requiredCount * 7})`}</p>
              <p data-catq25-mean>{zh ? displayText(`均分：${score.mean.toFixed(2)}（范围1—7）；合计除以${score.requiredCount}，不是百分位。`) : `Mean: ${score.mean.toFixed(2)} (range 1–7); sum divided by ${score.requiredCount}, not a percentile.`}</p>
            </div>}
            <QuestionnaireResultReading quizSlug={quiz.slug} profile={readingProfile} locale={locale} traditional={traditional} headingLevel={4} idPrefix={`catq25-${id}`} mode="result" previewSectionIds={id === "overall" ? ["meaning", "reflection"] : ["example", "reflection"]} />
            <Link prefetch={false} className="inline-block min-h-11 py-2 underline" href={questionnaireGuidePath(traditional ? "zh-TW" : locale, quiz.slug, id)}>{zh ? displayText("阅读完整公开指南") : "Read the complete public guide"}</Link>
          </section>;
        })}</div>
        <button type="button" className={button} onClick={copyPublicLinks}>{zh ? displayText("复制公开解释链接") : "Copy public explanation links"}</button>
        {manual && <label className="block leading-7">{zh ? displayText("手动复制公开链接") : "Public links for manual copying"}<textarea readOnly value={manual} className="mt-2 min-h-40 w-full rounded-lg border border-slate-300 p-3" /></label>}
        <button type="button" className={button} onClick={clear}>{zh ? displayText("清空并重新测试") : "Clear and retake"}</button>
      </>}
      {stage !== "welcome" && <QuestionnaireLegacyControl><button type="button" className={button} onClick={clear}>{zh ? displayText("退出并清除本次回答") : "Exit and clear these responses"}</button></QuestionnaireLegacyControl>}
    </fieldset>
    {activityConsent}
    <p role="status" aria-live="polite" className="my-4 text-sm leading-7">{ready ? message : (zh ? displayText("正在准备问卷，请稍候。") : "Preparing the questionnaire. Please wait.")}</p>
    <noscript><p>{zh ? displayText("作答需启用JavaScript；全部公开指南仍可直接阅读。") : "Answering requires JavaScript; all public guides remain readable."}</p></noscript>
  </section>;
}
