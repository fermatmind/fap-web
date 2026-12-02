"use client";
import { useQuestionnaireDisplayCopy } from "./TraditionalQuestionnaireCopy";
import { ResultSection, ResultScoreRow } from "./QuestionnaireResultPresentation";
import { QuestionnaireLegacyControl } from "./QuestionnaireTakeContext";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Locale } from "@/lib/i18n/locales";
import type { Questionnaire, QuestionnaireAnswers, QuestionnaireProfile } from "@/lib/questionnaires/types";
import { IMPOSTER20_TOPICS, isImposter20ConfigurationValid, scoreImposter20, type Imposter20Questionnaire, type Imposter20Result } from "@/lib/questionnaires/imposter20";
import { questionnaireGuidePath } from "@/lib/questionnaires/paths";
import { useEntertainmentMetrics, useEntertainmentResultView } from "@/components/entertainment/useEntertainmentMetrics";
import { QuestionnaireResultReading } from "./QuestionnaireResultReading";

const button = "min-h-12 rounded-lg border border-slate-300 px-4 py-3 font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-700 disabled:opacity-50";
const subscribeReady = () => () => {};

export function Imposter20Client({ quiz, locale, readingProfiles, displayQuestions }: { quiz: unknown; locale: Locale; readingProfiles?: readonly QuestionnaireProfile[]; displayQuestions?: Questionnaire["questions"] }) {
  const { displayText } = useQuestionnaireDisplayCopy();
  if (!isImposter20ConfigurationValid(quiz)) return <p role="status">{locale === "zh" ? displayText("问卷内容暂不可用。") : "The questionnaire content is unavailable."}</p>;
  return <ValidImposter20Client key={`${locale}:${quiz.version}`} quiz={quiz} locale={locale} readingProfiles={readingProfiles} displayQuestions={displayQuestions} />;
}
function ValidImposter20Client({ quiz, locale, readingProfiles, displayQuestions }: { quiz: Imposter20Questionnaire; locale: Locale; readingProfiles?: readonly QuestionnaireProfile[]; displayQuestions?: Questionnaire["questions"] }) {
  const { displayText, traditional } = useQuestionnaireDisplayCopy();
  const zh = locale === "zh", ready = useSyncExternalStore(subscribeReady, () => true, () => false);
  const { start: recordStart, complete: recordComplete, view: recordView, share: recordShare, consent: activityConsent } = useEntertainmentMetrics(quiz.slug, quiz.version, locale, true, displayText);
  const [answers, setAnswers] = useState<QuestionnaireAnswers>({}), [stage, setStage] = useState<"welcome" | "answer" | "result">("welcome");
  const [position, setPosition] = useState(0), [result, setResult] = useState<Imposter20Result | null>(null);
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
    const checked = scoreImposter20(quiz, answers);
    if (checked.status === "invalid" || checked.status === "unavailable") { setMessage(zh ? displayText("当前回答无法读取，请清除后重新开始。") : "These responses cannot be read. Clear and start again."); return; }
    if (!Object.prototype.hasOwnProperty.call(answers, quiz.questions[position].id)) { setMessage(zh ? displayText("请选择一个数字，或明确选择跳过此项。") : "Choose a number, or explicitly skip this statement."); return; }
    setMessage("");
    if (position < 19) setPosition(position + 1);
    else if (checked.status === "complete") { submitted.current = true; revision.current++; setResult(checked.result); setStage("result"); recordComplete(); }
    else setMessage(zh ? displayText("仍有未选择的题项；空白与跳过不同，请返回检查。") : "Some statements have no choice. Blank and skipped are different; go back to check.");
  }
  async function copyPublicLinks() {
    const text = quiz.profiles.map(p => `${p.title[locale]}\nhttps://fermatmind.com${questionnaireGuidePath(traditional ? "zh-TW" : locale, quiz.slug, p.id)}`).join("\n\n");
    const copiedRevision = revision.current;
    try { await navigator.clipboard.writeText(text); if (revision.current !== copiedRevision) return; recordShare(); setManual(""); setMessage(zh ? displayText("已复制公开解释链接，不含答案或个人分数。") : "Copied public explanation links, without answers or personal scores."); }
    catch { if (revision.current !== copiedRevision) return; setManual(text); setMessage(zh ? displayText("无法自动复制，可从下方手动复制公开链接。") : "Automatic copying is unavailable. Copy the public links below manually."); }
  }
  const question = displayQuestions?.[position] ?? quiz.questions[position];
  return <section id="take-test" data-stage={stage} data-imposter20-client aria-busy={!ready} className="my-8 scroll-mt-24 rounded-xl border border-violet-200 bg-white p-5 sm:p-7">
    {stage === "welcome" && <button data-explore-start type="button" disabled={!ready} className={`${button} imposter20-primary`} onClick={() => { revision.current++; setStage("answer"); setPosition(0); setMessage(""); recordStart(); }}>{zh ? displayText("开始测试") : "Start test"}</button>}
    <p className="mb-4 text-sm leading-7 text-slate-600">{quiz.imposter20.privacy[locale]}</p>
    <fieldset disabled={!ready} className="min-w-0 space-y-5 p-0"><legend className="sr-only">{quiz.title[locale]}</legend>
      {stage === "welcome" && <>
        <h2 className="text-2xl font-semibold">{quiz.imposter20.subtitle[locale]}</h2>
        <p className="leading-8">{quiz.instructions?.[locale]}</p>
        <p className="leading-8">{zh ? displayText("面向18岁及以上成年人；回顾近四周的同一情境。每项可明确跳过，没有目标分数。") : "For adults aged 18 and over, reflecting on one context over the past four weeks. Each statement can be explicitly skipped; there is no target score."}</p>
      </>}
      {stage === "answer" && <>
        <p data-imposter20-progress className="text-sm text-slate-600">{zh ? displayText(`第 ${position + 1} / 20 条`) : `Statement ${position + 1} of 20`}</p>
        <h2 id="imposter20-question" ref={heading} tabIndex={-1} className="scroll-mt-24 text-2xl font-semibold leading-relaxed">{question.prompt[locale]}</h2>
        <div role="radiogroup" aria-labelledby="imposter20-question" className="space-y-3">{question.options.map(o => <label key={o.id} className="flex min-h-12 cursor-pointer items-start gap-3 rounded-lg border border-slate-300 p-3">
          <input type="radio" name={question.id} value={o.id} checked={answers[question.id] === o.id} className="mt-1 size-5 shrink-0 accent-violet-700" onChange={() => { revision.current++; setAnswers({ ...answers, [question.id]: o.id }); setMessage(""); setManual(""); }} />
          <span className="leading-7">{o.id !== "na" ? `${o.id} — ` : ""}{o.label[locale]}</span>
        </label>)}</div>
        <div className="flex flex-wrap gap-3"><button type="button" className={button} disabled={position === 0} onClick={() => { setPosition(position - 1); setMessage(""); }}>{zh ? displayText("上一题") : "Back"}</button><button data-questionnaire-next type="button" className={button} onClick={next}>{position === 19 ? (zh ? displayText("查看五组读数与完整读法") : "See five readings and full guides") : (zh ? displayText("下一题") : "Next")}</button></div>
      </>}
      {stage === "result" && result && <>
        <h2 ref={heading} tabIndex={-1} className="scroll-mt-24 text-2xl font-semibold">{quiz.resultHeading?.[locale]}</h2>
        <p className="leading-8">{zh ? displayText("20项均已作明确选择，包括跳过项。五组分开显示，不合成总分，不选主导类型，也不作诊断。均分只描述本次答案的频率，不能证明实际能力或比较各组严重程度。") : "All 20 statements have an explicit choice, including skips. The five topics are shown separately, without a total, dominant type or diagnosis. Means describe these responses, not actual ability or comparable severity across topics."}</p>
        <ResultSection tone="framed" title={zh ? displayText("从一次反馈或准备经历读起") : "Start with an occasion involving feedback or preparation"} description={zh ? displayText("每组均分来自本次选择的频率。可以从最容易想起的场景开始，再读相关例子。") : "Each mean describes the frequencies you selected. Start with a situation you can remember and follow it to the example."} className="rounded-xl border border-amber-200 bg-amber-50/65">
          <div className="grid gap-x-8 sm:grid-cols-2">{IMPOSTER20_TOPICS.map(id => {
            const score = result[id];
            return <ResultScoreRow key={id} label={<a className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 text-amber-950 decoration-amber-400" href={`#imposter20-${id}`}>{quiz.profiles.find(profile => profile.id === id)!.title[locale]}</a>} value={score.mean === null ? (zh ? displayText("未计分") : "Unscored") : `${score.mean.toFixed(2)} / 4`} score={score.mean} min={0} max={4} description={<span className="block text-sm">{zh ? displayText(`原始均分范围0–4；${score.numericCount}/${score.requiredCount}条数字答案`) : `Raw mean range 0–4; ${score.numericCount}/${score.requiredCount} numeric responses`}</span>} />;
          })}</div>
        </ResultSection>
        <div data-imposter20-result className="space-y-6">{IMPOSTER20_TOPICS.map(id => {
          const score = result[id], profile = quiz.profiles.find(p => p.id === id)!;
          const readingProfile = readingProfiles?.find(item => item.id === profile.id && item.directionIds.length === 1 && item.directionIds[0] === id && item.resultReading?.quizSlug === quiz.slug && item.resultReading.profileId === profile.id) ?? profile;
          return <section key={id} data-imposter20-part={id} aria-labelledby={`imposter20-${id}`} className="rounded-lg border border-slate-200 p-4 sm:p-6">
            <h3 id={`imposter20-${id}`} className="scroll-mt-24 text-xl font-semibold">{profile.title[locale]}</h3>
            <p data-imposter20-count className="my-3 leading-7">{zh ? displayText(`数字答案 ${score.numericCount}/${score.requiredCount}；跳过 ${score.skippedCount} 条。`) : `Numeric responses ${score.numericCount}/${score.requiredCount}; ${score.skippedCount} skipped.`}</p>
            {score.sum === null || score.mean === null ? <p data-imposter20-unscored className="my-4 rounded-lg bg-slate-50 p-4 leading-8">{zh ? displayText("未计分：四条中不足三条数字答案；跳过不算零，也不补填。") : "Unscored: fewer than three of four numeric responses. Skips never count as zero and no values are filled in."}</p> : <div className="my-4 space-y-3 rounded-lg bg-slate-50 p-4 leading-8">
              <p data-imposter20-sum className="text-xl font-semibold">{zh ? displayText(`已答数字合计：${score.sum}（范围 0—${score.numericCount * 4}）`) : `Rated sum: ${score.sum} (range 0–${score.numericCount * 4})`}</p>
              <p data-imposter20-mean>{zh ? displayText(`均分：${score.mean.toFixed(2)}（范围0—4）；合计除以${score.numericCount}，不是百分比或百分位。`) : `Mean: ${score.mean.toFixed(2)} (range 0–4); sum divided by ${score.numericCount}, not a percentage or percentile.`}</p>
            </div>}
            <QuestionnaireResultReading quizSlug={quiz.slug} profile={readingProfile} locale={locale} traditional={traditional} headingLevel={4} idPrefix={`imposter20-${id}`} mode="result" previewSectionIds={["s3", "s6"]} />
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
