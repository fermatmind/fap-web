"use client";

import { type ReactNode, useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { getOrCreateAnonId } from "@/lib/anon";
import { createQuizStore } from "@/lib/quiz/store";
import { SCALE_CANONICAL_SLUG_MAP } from "@/lib/assessmentSlugMap";
import { DEFAULT_ENNEAGRAM_FORM_CODE } from "@/lib/enneagram/forms";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { firstQuestions, handoffFirstAnswer } from "@/lib/enneagram/firstAnswer";
import { trackEvent } from "@/lib/analytics";
import type { FlagshipPrimaryCta } from "@/content/tests/flagship/schema";
import { QuizTakeProgress } from "@/components/quiz/QuizTakeHeaderV2";
import { V2LikertScale } from "@/components/quiz/immersive/V2LikertScale";

function hasDraft(anonId: string) {
  const { state } = createQuizStore({
    slug: SCALE_CANONICAL_SLUG_MAP.ENNEAGRAM,
    anonId,
    formCode: DEFAULT_ENNEAGRAM_FORM_CODE,
  }).getState();
  return !!state.attemptId || state.currentIndex > 0 || Object.keys(state.answers).length > 0;
}
export function EnneagramFirstAnswer({
  cta,
  locale,
  className,
  resumeLink,
}: {
  cta: FlagshipPrimaryCta;
  locale: DisplayLocale;
  className: string;
  resumeLink: ReactNode;
}) {
  const firstQuestion = firstQuestions[locale];
  const en = locale === "en";
  const tw = locale === "zh-TW";
  const [resume, setResume] = useState(false);
  const [starting, startNavigation] = useTransition();
  const router = useRouter();
  useEffect(() => {
    const sync = () => setResume(hasDraft(getOrCreateAnonId()));
    sync();
    window.addEventListener("pageshow", sync);
    window.addEventListener("focus", sync);
    return () => {
      window.removeEventListener("pageshow", sync);
      window.removeEventListener("focus", sync);
    };
  }, []);
  return (
    <section
      className={className}
      aria-label={en ? "Answer the first question" : tw ? "直接回答第一題" : "首题直答"}
      data-simplified-inline
    >
      {resume ? (
        <div data-holland-resume>{resumeLink}</div>
      ) : (
        <div data-holland-inline-question="1">
          <header data-holland-inline-progress>
            <QuizTakeProgress
              progressText={en ? "Question 1 of 105" : tw ? "第 1 題 / 共 105 題" : "第 1 题 / 共 105 题"}
              percent={0}
            />
          </header>
          <h3 className="my-3 text-xl" id="enneagram-first">
            {firstQuestion.text}
          </h3>
          <V2LikertScale
            appearance="cards"
            positiveEnd="last"
            labelledBy="enneagram-first"
            disabled={starting}
            questionId={firstQuestion.question_id}
            options={firstQuestion.options}
            onChange={(code) => {
              const href = cta.href;
              if (!href || starting) return;
              const anonId = getOrCreateAnonId();
              if (!hasDraft(anonId)) handoffFirstAnswer(code, anonId, locale);
              trackEvent("start_click", cta.eventProperties);
              startNavigation(() => router.push(href));
            }}
          />
          <p data-holland-inline-instruction aria-live="polite">
            {starting
              ? en
                ? "Opening your test…"
                : tw
                  ? "正在開啟測驗…"
                  : "正在打开答题页…"
              : en
                ? "Think about a typical day over the past 6–12 months. Choose an answer to continue to question 2."
                : tw
                  ? "回想過去半年到一年，多數時候你會怎麼做？請依平常的反應作答，選好後會自動進入第 2 題。"
                  : "回想近半年到一年，按平时的反应选，别只看一时情绪。答案无好坏，选定后自动进入第 2 题。"}
          </p>
          <noscript>
            {en
              ? "Enable JavaScript to answer. You can read the report, scoring guide and FAQ below."
              : tw
                ? "請啟用 JavaScript 後作答。下方的報告範例、計分說明及常見問題可直接閱讀。"
                : "请启用 JavaScript 后作答。下方的报告样张、计分说明和常见问题可直接阅读。"}
          </noscript>
        </div>
      )}
    </section>
  );
}

export function ProfileHighlights({
  cases,
  locale,
  className,
}: {
  cases: { title: string; source: string; panel: ReactNode }[];
  locale: DisplayLocale;
  className: string;
}) {
  const heading = locale === "en" ? "Report preview" : locale === "zh-TW" ? "報告預覽" : "九型动机剖面样张";
  const [index, select] = useState(0);
  const item = cases[index];
  return (
    <aside className={className} aria-label={heading}>
      <div data-active={index}>
        {cases.map((c, i) => (
          <button type="button" key={c.title} aria-pressed={i === index} onClick={() => select(i)}>
            {c.title}
          </button>
        ))}
      </div>
      <section aria-live="polite">{item.panel}</section>
    </aside>
  );
}
