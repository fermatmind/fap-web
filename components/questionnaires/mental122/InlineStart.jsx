"use client";

import { useInteractive } from "@/components/entertainment/landing/useInteractive";
import React, { useState } from "react";
import { QuizTakeProgress } from "@/components/quiz/QuizTakeHeaderV2";
import { V2LikertScale } from "@/components/quiz/immersive/V2LikertScale";
import { useAutoAdvanceFlow } from "@/components/quiz/immersive/useAutoAdvanceFlow";
import catalog from "./catalog.json";

export function scaleOptions(l) {
  const labels = l === 2
    ? ["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"]
    : ["非常不同意", "不同意", "中立", "同意", "非常同意"];
  return labels.map((text, i) => ({ code: String(i), text }));
}

const key = "fm.mental122.inline.v1";
let pendingInline = "";
export function rememberInline(path, answers) {
  pendingInline = JSON.stringify({ path, time: Date.now(), answers });
}
// The ad-enabled landing and the private quiz may load in separate documents.
// Consume once in this tab. Never put answers in URLs or analytics.
export function consumeInlineAnswers() {
  const resume = location.hash === "#continue";
  if (resume) history.replaceState(history.state, "", location.pathname + location.search);
  try {
    const memory = pendingInline;
    pendingInline = "";
    const raw = memory || sessionStorage.getItem(key);
    if (!raw) return [];
    if (!memory) sessionStorage.removeItem(key);
    if (!resume) return [];
    const { path, time, answers } = JSON.parse(raw);
    const elapsed = Date.now() - time;
    if (path !== location.pathname || !(elapsed >= 0 && elapsed < 60000)) return [];
    if (Array.isArray(answers) && answers.length >= 1 && answers.length <= 3 &&
        answers.every(v => typeof v === "string" && /^[0-4]$/.test(v))) return answers;
  } catch {
    // Direct starts also work with storage disabled.
  }
  return [];
}

export function continueInline(start, answers) {
  try {
    sessionStorage.setItem(key, JSON.stringify({ path: start, time: Date.now(), answers }));
  } catch {
    return false;
  }
  location.replace(start + "#continue");
  return true;
}

export function InlineStart({ l, t, start, answers, setAnswers, resume = continueInline }) {
  const ready = useInteractive();
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState(false);
  const { isTransitioning, selectAndAdvance, goPrevious } = useAutoAdvanceFlow({
    currentIndex: index,
    total: 3,
    onMove: setIndex,
    lockDuringTransition: true,
    onLast: () => {
      if (!resume(start, answers)) setFailed(true);
    },
  });
  const count = catalog.qs.length;
  return (
    <section className="taste" aria-labelledby="mental-inline-title">
      <header>
        <QuizTakeProgress
          progressText={t(`第 ${index + 1} 题 / 共 ${count} 题|第 ${index + 1} 題 / 共 ${count} 題|Question ${index + 1} of ${count}`)}
          percent={Math.round(answers.length * 100 / count)}
        />
      </header>
      <h2 id="mental-inline-title" aria-live="polite">{catalog.qs[index][l]}</h2>
      <div className="choices">
        <V2LikertScale
          appearance="cards"
          positiveEnd="last"
          labelledBy="mental-inline-title"
          questionId={"MAC_0" + (index + 1)}
          options={scaleOptions(l)}
          value={answers[index]}
          disabled={!ready || isTransitioning}
          onChange={code => selectAndAdvance(() => {
            const next = answers.slice(0, index);
            next[index] = code;
            setAnswers(next);
          })}
        />
      </div>
      {failed ? <p role="alert">
        {t("浏览器未能保留前三题。|瀏覽器無法保留前三題。|Your browser couldn't carry over your answers. ")}
        <a href={start}>{t("从第 1 题开始|從第 1 題開始|Start from question 1")}</a>
      </p> : <p>{t("按第一反应选择，选完自动进入下一题。本页答案会带入后续测试，30 题都计分。|憑直覺選，選完自動進入下一題。這裡的答案會帶到下一頁，30 題都計分。|Go with your first instinct. Each choice moves you forward. Your answers carry over and all 30 count.")}</p>}
      {index > 0 && <button type="button" disabled={!ready || isTransitioning} onClick={goPrevious}>
        {t("上一题|上一題|Previous question")}
      </button>}
    </section>
  );
}
