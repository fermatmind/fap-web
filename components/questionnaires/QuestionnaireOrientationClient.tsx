"use client";
import { useQuestionnaireDisplayCopy } from "./TraditionalQuestionnaireCopy";
import { QuestionnaireLegacyControl } from "./QuestionnaireTakeContext";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Locale } from "@/lib/i18n/locales";
import type { QuestionnaireAnswers, QuestionnaireProfile } from "@/lib/questionnaires/types";
import { isMiniOrientationConfigurationValid, recordMiniOrientationQuestionnaire, type MiniOrientationQuestionnaire, type OrientationRecord } from "@/lib/questionnaires/miniOrientation";
import { QuestionnaireOrientationReport } from "./QuestionnaireOrientationReport";

type Complete = OrientationRecord;
const button = "min-h-12 rounded-lg border border-slate-300 px-4 py-3 font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-700 disabled:opacity-50";
const subscribeReady = () => () => {};

export function QuestionnaireOrientationClient({ quiz, locale, readingProfiles }: { quiz: unknown; locale: Locale; readingProfiles?: readonly QuestionnaireProfile[] }) {
  const { traditional } = useQuestionnaireDisplayCopy();
  if (!isMiniOrientationConfigurationValid(quiz)) return <p role="status">{locale === "zh" ? (traditional ? "問卷內容暫不可用。" : "问卷内容暂不可用。") : "The questionnaire content is unavailable."}</p>;
  return <ValidOrientationClient key={`${locale}:${quiz.version}`} quiz={quiz} locale={locale} readingProfiles={readingProfiles} />;
}

function ValidOrientationClient({ quiz, locale, readingProfiles }: { quiz: MiniOrientationQuestionnaire; locale: Locale; readingProfiles?: readonly QuestionnaireProfile[] }) {
  const { traditional } = useQuestionnaireDisplayCopy();
  const ready = useSyncExternalStore(subscribeReady, () => true, () => false), zh = locale === "zh";
  const [answers, setAnswers] = useState<QuestionnaireAnswers>({}), [stage, setStage] = useState<"welcome" | "answer" | "result">("welcome");
  const [position, setPosition] = useState(0), [result, setResult] = useState<Complete | null>(null);
  const [message, setMessage] = useState("");
  const heading = useRef<HTMLHeadingElement>(null), progress = useRef<HTMLParagraphElement>(null);
  const clear = useCallback(() => {
    setAnswers({}); setStage("welcome"); setPosition(0); setResult(null); setMessage("");
  }, []);
  useEffect(() => {
    const leave = () => clear(), restore = (event: PageTransitionEvent) => { if (event.persisted) clear(); };
    window.addEventListener("pagehide", leave); window.addEventListener("pageshow", restore);
    return () => { window.removeEventListener("pagehide", leave); window.removeEventListener("pageshow", restore); };
  }, [clear]);
  useEffect(() => { if (stage !== "welcome") { heading.current?.focus({ preventScroll: true }); (stage === "answer" ? progress.current : heading.current)?.scrollIntoView({ block: "start" }); } }, [stage, position]);
  function next() {
    const checked = recordMiniOrientationQuestionnaire(quiz, answers);
    if (checked.status === "invalid" || checked.status === "unavailable") { setMessage(zh ? (traditional ? "當前回答無法讀取，請清除後重新開始。" : "当前回答无法读取，请清除后重新开始。") : "These responses cannot be read. Clear and start again."); return; }
    if (!Object.prototype.hasOwnProperty.call(answers, quiz.questions[position].id)) { setMessage(zh ? (traditional ? "請選擇一個數字，或明確選擇不想回答。" : "请选择一个数字，或明确选择不想回答。") : "Choose a number, or explicitly prefer not to answer."); return; }
    setMessage("");
    if (position < 19) setPosition(position + 1);
    else if (checked.status === "complete") { setResult(checked); setStage("result"); }
    else setMessage(zh ? (traditional ? "還有題目未作選擇；空白與明確跳過不同。請返回檢查。" : "还有题目未作选择；空白与明确跳过不同。请返回检查。") : "Some statements have no choice. Blank and an explicit skip are different; go back to check.");
  }
  return <section id="take-test" data-stage={stage} data-orientation-client aria-busy={!ready} className="my-8 scroll-mt-24 rounded-xl border border-violet-200 bg-white p-5 sm:p-7">
    <fieldset disabled={!ready} className="min-w-0 space-y-5 p-0">
      <legend className="sr-only">{quiz.title[locale]}</legend>
      {stage === "welcome" && <>
        <button data-explore-start type="button" className={`${button} bg-violet-700 text-white`} onClick={() => { setStage("answer"); setPosition(0); setMessage(""); }}>{zh ? (traditional ? "開始測試" : "开始测试") : "Start test"}</button>
        <h2 className="text-2xl font-semibold">{zh ? (traditional ? "按自己的節奏，每題可跳過" : "按自己的节奏，每题可跳过") : "Your pace, with room to skip"}</h2>
        <p className="leading-8">{quiz.instructions[locale]}</p>
        <p className="rounded-lg border border-slate-300 p-4 leading-8">{zh ? (traditional ? "只記錄自我觀察題的符合程度，不計算取向分數、身份或機率。3是對題目暫不確定，不代表身份不確定。無須標籤、關係經歷或公開；可以全部跳過。" : "只记录自我观察题的符合程度，不计算取向分数、身份或概率。3是对题目暂不确定，不代表身份不确定。无须标签、关系经历或公开；可以全部跳过。") : "This records fit with self-observation statements, without an orientation score, identity or probability. A 3 is uncertainty about the statement, not identity. No label, relationship experience or disclosure is required; you may skip everything."}</p>

      </>}
      {stage === "answer" && <>
        <p ref={progress} data-orientation-progress className="scroll-mt-24 text-sm text-slate-600">{zh ? (traditional ? `第 ${position + 1} / 20 條` : `第 ${position + 1} / 20 条`) : `Statement ${position + 1} of 20`}</p>
        <h2 ref={heading} tabIndex={-1} id="orientation-question" className="scroll-mt-24 text-2xl font-semibold leading-relaxed">{quiz.questions[position].prompt[locale]}</h2>
        <div role="radiogroup" aria-labelledby="orientation-question" className="space-y-3">{quiz.questions[position].options.map(option => <label key={option.id} className="flex min-h-12 cursor-pointer items-start gap-3 rounded-lg border border-slate-300 p-3">
          <input type="radio" name={quiz.questions[position].id} value={option.id} checked={answers[quiz.questions[position].id] === option.id} className="mt-1 size-5 shrink-0 accent-violet-700" onChange={() => { setAnswers({ ...answers, [quiz.questions[position].id]: option.id }); setMessage("");  setResult(null); }} />
          <span className="leading-7">{option.id === "na" ? "" : `${option.id} — `}{option.label[locale]}</span>
        </label>)}</div>
        <div className="flex flex-wrap gap-3"><button type="button" className={button} disabled={position === 0} onClick={() => { setPosition(position - 1); setMessage(""); }}>{zh ? (traditional ? "上一題" : "上一题") : "Back"}</button><button data-questionnaire-next type="button" className={button} onClick={next}>{position === 19 ? (zh ? (traditional ? "檢視本次記錄" : "查看本次记录") : "See this record") : (zh ? (traditional ? "下一題" : "下一题") : "Next")}</button></div>
      </>}
      {stage === "result" && result && <>
        <h2 ref={heading} tabIndex={-1} className="scroll-mt-24 text-2xl font-semibold">{quiz.resultHeading[locale]}</h2>
        <QuestionnaireOrientationReport quiz={quiz} result={result} locale={locale} readingProfiles={readingProfiles} />
        <button type="button" className={button} onClick={() => { clear(); setStage("answer"); }}>{zh ? (traditional ? "願意時重新作答（清除本次回答）" : "愿意时重新作答（清除本次回答）") : "Answer again if you want (empty answers)"}</button>
      </>}
      {stage !== "welcome" && <QuestionnaireLegacyControl><button type="button" className={button} onClick={clear}>{zh ? (traditional ? "退出並清除本次回答" : "退出并清除本次回答") : "Exit and clear these responses"}</button></QuestionnaireLegacyControl>}
    </fieldset>
    <p className="mb-4 text-sm leading-7 text-slate-600">{zh ? (traditional ? "只使用當前頁面記憶體；不儲存草稿或結果，不上傳逐題選擇，不使用分析追蹤，不提供個人結果分享。重新整理、換語或離開會清除。" : "只使用当前页面内存；不保存草稿或结果，不上传逐题选择，不接分析事件，不提供个人结果分享。刷新、换语或离开会清除。") : "Current-page memory only: no saved draft or result, choice uploads, analytics or personal-result sharing. Reloading, changing language or leaving clears answers."}</p>

    <p role="status" aria-live="polite" className="my-4 text-sm leading-7">{ready ? message : (zh ? (traditional ? "正在準備問卷，請稍候。" : "正在准备问卷，请稍候。") : "Preparing the questionnaire. Please wait.")}</p>
    <noscript><p>{zh ? (traditional ? "互動答題需要JavaScript；停用時本網站部分頁面可能停在載入畫面。" : "互动答题需要JavaScript；禁用时本网站部分页面可能停在加载画面。") : "Interactive answering requires JavaScript. Some pages on this website may remain at a loading screen when it is disabled."}</p></noscript>
  </section>;
}
