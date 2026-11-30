"use client";
import { QuestionnaireTakeOptions } from "@/components/questionnaires/QuestionnaireTakeOptions";
import takeStyles from "@/components/questionnaires/QuestionnaireTake.module.css";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { scoreMiniVirtuesQuestionnaire } from "@/lib/questionnaires/miniVirtues";
import type { QuestionnaireAnswers } from "@/lib/questionnaires/types";
import { traditionalSevenSins as quiz } from "@/lib/i18n/zh-TW/sevenSins";
import { QuestionnaireSevenSinsOverview, SevenSinsBigFiveCta, SevenSinsNextAssessments, SevenSinsScoreDetails } from "@/components/questionnaires/QuestionnaireSevenSinsOverview";
import { SevenSinsPersonalCard } from "@/components/questionnaires/SevenSinsPersonalCard";
import { recordEntertainmentActivity, type ActivityAction } from "@/lib/entertainment/activity";
import { SevenSinsReading } from "./SevenSinsReading";

const entry = "/zh-TW/tests/explore/seven-sins-virtues-test";
const button = "min-h-11 rounded-full bg-slate-900 px-6 py-3 font-semibold text-white disabled:opacity-40";
function record(action: ActivityAction) {
  recordEntertainmentActivity(quiz.slug, quiz.version, "zh-TW", action);
}

export function SevenSinsTake() {
  const [answers, setAnswers] = useState<QuestionnaireAnswers>({});
  const [position, setPosition] = useState(0), [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState("");
  const heading = useRef<HTMLHeadingElement>(null), resultHeading = useRef<HTMLHeadingElement>(null);
  const score = scoreMiniVirtuesQuestionnaire(quiz, answers), question = quiz.questions[position];
  useEffect(() => { if (submitted) resultHeading.current?.focus(); else heading.current?.focus(); }, [position, submitted]);
  const entered = useRef(false);
  const finished = useRef(false);
  const viewed = useRef(false);
  useEffect(() => {
    if (entered.current) return;
    entered.current = true;
    record("start");
  }, []);
  useEffect(() => {
    if (!submitted || viewed.current) return;
    viewed.current = true;
    record("result_view");
  }, [submitted]);
  function next() {
    if (finished.current) return;
    if (!answers[question.id]) { setMessage("請選擇一個選項再繼續。"); return; }
    if (position === 27) {
      if (score.status !== "complete" || score.model !== "dual") { setMessage("請完成全部28題後再查看結果。"); return; }
      finished.current = true;
      record("complete");
      setSubmitted(true);
    } else setPosition(position + 1);
    setMessage("");
  }
  function retake() {
    finished.current = false;
    viewed.current = false;
    setAnswers({});
    setPosition(0);
    setSubmitted(false);
    setMessage("");
    record("start");
  }
  if (score.status === "unavailable" || score.status === "invalid") return <p role="alert">本次結果暫不可用，請重新開始。</p>;
  return <Container as="main" className={submitted ? "max-w-3xl space-y-3 py-3" : `max-w-3xl space-y-6 py-10 ${takeStyles.traditionalSevenSinsAnswer}`} data-stage={submitted ? "result" : "answer"}>
    {submitted && score.status === "complete" && score.model === "dual" ? <>
      <QuestionnaireSevenSinsOverview result={score} locale="zh-TW" headingRef={resultHeading} />
      <SevenSinsPersonalCard result={score} locale="zh-TW" formCode={quiz.source.formCode} onRetake={retake} />
      <SevenSinsBigFiveCta locale="zh-TW" />
      <SevenSinsScoreDetails result={score} locale="zh-TW" />
      <section id="seven-sins-readings" className="space-y-8"><h2 className="text-2xl font-bold">七組完整解讀</h2>{quiz.profiles.map(profile => <section key={profile.id} className="space-y-4"><SevenSinsReading profile={profile} /><Link href={`${entry}/results/${profile.id}`} target="_blank" rel="noopener" className="inline-block min-h-11 py-2 underline">開啟完整公開指南（新分頁）</Link></section>)}</section>
      <SevenSinsNextAssessments locale="zh-TW" />
    </> : <>
      <h1 ref={heading} tabIndex={-1} className="text-3xl font-bold">{quiz.title["zh-TW"]}</h1>
      <p className="whitespace-pre-line leading-8">{quiz.instructions!["zh-TW"]}</p><p aria-live="polite">第 {position + 1} / 28 題</p>
      <h2 className="mb-5 text-xl font-semibold leading-8">{question.prompt["zh-TW"]}</h2>
      <div className={takeStyles.engine}>
        <QuestionnaireTakeOptions questionId={question.id} prompt={question.prompt["zh-TW"]}
          options={question.options.map(option => ({ id: option.id, label: option.label["zh-TW"] }))}
          value={answers[question.id]} scale positiveLast onChange={id => {
            setAnswers(current => ({ ...current, [question.id]: id }));
            setMessage("");
          }} />
      </div>
      <div className="flex flex-wrap gap-4"><button className={button} disabled={position === 0} onClick={() => { setPosition(position - 1); setMessage(""); }}>上一題</button><button className={button} data-questionnaire-next onClick={next}>{position === 27 ? "查看結果" : "下一題"}</button></div>
    </>}
    <p role="status" className="leading-7">{message}</p><p className="text-sm leading-7 text-slate-600">作答與計分只留在此頁面記憶體；重新整理、離開或切換語言會開始新一輪。只有在你同意分析 Cookie 後，才會記錄匿名測驗活動次數，且不包含答案或分數。</p>
  </Container>;
}
