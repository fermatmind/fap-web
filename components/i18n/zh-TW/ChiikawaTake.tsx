"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { scoreArchetypeQuestionnaire } from "@/lib/questionnaires/basicScoring";
import type { QuestionnaireAnswers } from "@/lib/questionnaires/types";
import { traditionalQuiz as quiz, traditionalUi as ui } from "@/lib/i18n/zh-TW/chiikawa";
import { TRADITIONAL_QUIZ_PATH } from "@/lib/i18n/traditionalRoutes";
import { Wave2aHonorCard } from "@/components/questionnaires/Wave2aHonorCard";
import { ResultCoreBridge } from "@/components/questionnaires/ResultCoreBridge";
import { archetypeRunnerUp } from "@/lib/questionnaires/archetypeResultCard";
import { recordEntertainmentActivity, type ActivityAction } from "@/lib/entertainment/activity";
import { ChiikawaReading } from "./ChiikawaReading";

const entry = `/zh-TW${TRADITIONAL_QUIZ_PATH}`;
const button = "min-h-11 rounded-full bg-slate-900 px-6 py-3 font-semibold text-white disabled:opacity-40";
function record(action: ActivityAction) {
  recordEntertainmentActivity(quiz.slug, quiz.version, "zh-TW", action);
}

export function ChiikawaTake() {
  const [answers, setAnswers] = useState<QuestionnaireAnswers>({});
  const [position, setPosition] = useState(0), [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const score = scoreArchetypeQuestionnaire(quiz, answers);
  const question = quiz.questions[position];
  useEffect(() => { heading.current?.focus(); }, [position, submitted]);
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
    if (!answers[question.id]) { setMessage(ui.choose["zh-TW"]); return; }
    setMessage("");
    if (position === quiz.questions.length - 1) {
      if (score.status !== "complete") return;
      finished.current = true;
      record("complete");
      setSubmitted(true);
    } else setPosition(position + 1);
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
  const matched = score.status === "complete" ? quiz.profiles.filter(profile => score.profileIds.includes(profile.id)) : [];
  const method = quiz.profiles[0].sections.find(section => section.id === "scoring");
  const runner = score.status === "complete" ? archetypeRunnerUp(quiz, score) : undefined;
  if (score.status === "unavailable" || score.status === "invalid") return <p role="alert">{ui.unavailable["zh-TW"]}</p>;
  return <Container as="main" className="max-w-3xl space-y-6 py-10" data-stage={submitted ? "result" : "answer"}>
    {!submitted && <Link href={entry} className="inline-block min-h-11 py-2 underline">{ui.return["zh-TW"]}</Link>}
    {submitted && score.status === "complete" ? <>
      <h1 ref={heading} tabIndex={-1} className="sr-only">{quiz.resultHeading!["zh-TW"]}</h1>
      <Wave2aHonorCard slug="chiikawa" locale="zh-TW" onRetake={retake}
        onShare={method => recordEntertainmentActivity(quiz.slug, quiz.version, "zh-TW", "share", "single", method)}
        matches={matched.map(profile => ({ id: profile.id, name: profile.title["zh-TW"].split("：")[0] }))}
        runnerUp={quiz.profiles.find(profile => profile.id === runner?.id)?.title["zh-TW"].split("：")[0]} />
      <p className="leading-8">{ui.resultNote["zh-TW"]}</p>
      <a className="inline-block min-h-11 py-2 underline" href="#chiikawa-choice-counts">跳到本次選擇次數</a>
      {matched.map(profile => <div key={profile.id} className="space-y-3"><ChiikawaReading profile={profile} /><Link className="inline-block min-h-11 py-2 underline" href={`${entry}/results/${profile.id}`} target="_blank" rel="noopener">{ui.guide["zh-TW"]}：{profile.title["zh-TW"]}（新分頁）</Link></div>)}
      {method && <section data-chiikawa-score-method className="space-y-3">
        <h2 className="text-xl font-semibold">{method.title["zh-TW"]}</h2>
        {method.paragraphs.map((paragraph, index) => <p key={index} className="leading-8">{paragraph["zh-TW"]}</p>)}
      </section>}
      <section id="chiikawa-choice-counts" tabIndex={-1} className="scroll-mt-24" aria-label={ui.counts["zh-TW"]}><h2 className="text-xl font-semibold">{ui.counts["zh-TW"]}</h2><dl className="mt-4 grid gap-4 sm:grid-cols-2">{quiz.directions.map(direction => <div key={direction.id} data-count={direction.id} className="rounded-xl border border-slate-200 p-4"><dt>{direction.title["zh-TW"]}</dt><dd>{score.counts[direction.id]} / {direction.comparisons}</dd></div>)}</dl></section>
      <ResultCoreBridge locale="zh-TW" target="MBTI" />
    </> : <>
      <h1 ref={heading} tabIndex={-1} className="text-3xl font-bold">{quiz.title["zh-TW"]}</h1>
      <p className="whitespace-pre-line leading-8">{quiz.instructions!["zh-TW"]}</p>
      <p aria-live="polite">第 {position + 1} / {quiz.questions.length} 題</p>
      <fieldset key={question.id} className="space-y-4"><legend className="mb-5 text-xl font-semibold leading-8">{question.prompt["zh-TW"]}</legend>{question.options.map(option => <label key={option.id} className="flex min-h-14 cursor-pointer items-start gap-4 rounded-xl border border-slate-300 bg-white p-4 leading-7"><input type="radio" name={question.id} checked={answers[question.id] === option.id} onChange={() => { setAnswers(current => ({ ...current, [question.id]: option.id })); setMessage(""); }} className="mt-1 size-5 shrink-0" />{option.label["zh-TW"]}</label>)}</fieldset>
      <div className="flex flex-wrap gap-4"><button type="button" className={button} disabled={position === 0} onClick={() => { setPosition(position - 1); setMessage(""); }}>{ui.back["zh-TW"]}</button><button type="button" className={button} onClick={next}>{position === quiz.questions.length - 1 ? ui.submit["zh-TW"] : ui.next["zh-TW"]}</button></div>
    </>}
    <p role="status" className="leading-7">{message}</p><p className="text-sm leading-7 text-slate-600">{ui.privacy["zh-TW"]}</p>
  </Container>;
}
