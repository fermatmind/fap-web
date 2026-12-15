"use client";

import { wording } from "@/content/tests/flagship/enneagram-personality-test-nine-types/wording";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { useEffect, useState, useTransition, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { QuizTakeProgress } from "@/components/quiz/QuizTakeHeaderV2";
import { V2LikertScale } from "@/components/quiz/immersive/V2LikertScale";
import { getOrCreateAnonId } from "@/lib/anon";
import { createQuizStore } from "@/lib/quiz/store";
import { cognitiveForm, stageCognitiveAnswer } from "@/lib/quiz/cognitiveFirst";
import { trackEvent } from "@/lib/analytics";
import type { FlagshipPrimaryCta } from "@/content/tests/flagship/schema";

function draft() {
  return createQuizStore({
    slug: "jung-cognitive-functions-test",
    anonId: getOrCreateAnonId(),
    formCode: cognitiveForm,
  }).getState();
}
function hasProgress({ state }: ReturnType<typeof draft>) {
  return Boolean(
    state.attemptId || state.currentIndex || Object.keys(state.answers).length,
  );
}
export function CognitiveFirst({
  locale,
  question,
  cta,
  resumeLink,
  className,
}: {
  locale: DisplayLocale;
  question: {
    question_id: string;
    text: string;
    options: { text: string; code: string }[];
  };
  cta: FlagshipPrimaryCta;
  resumeLink: ReactNode;
  className: string;
}) {
  const t = wording(locale);
  const [resume, setResume] = useState<boolean | null>(null);
  const [pending, start] = useTransition();
  const router = useRouter();
  useEffect(() => {
    const sync = () => setResume(hasProgress(draft()));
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
      id="cognitive-entry"
      data-simplified-inline
      aria-label={t("首题直答", "直接回答第一題", "Answer the first item")}
    >
      {resume ? (
        <div data-holland-resume>{resumeLink}</div>
      ) : (
        <div data-holland-inline-question="1">
          <header data-holland-inline-progress>
            <QuizTakeProgress
              progressText={t(
                "第 1 题 / 共 64 题",
                "第 1 題 / 共 64 題",
                "Question 1 / 64",
              )}
              percent={0}
            />
          </header>
          <h3 className="my-3 text-xl" id="cognitive-first">
            {question.text}
          </h3>
          <V2LikertScale
            appearance="cards"
            positiveEnd="last"
            labelledBy="cognitive-first"
            questionId={question.question_id}
            options={question.options}
            disabled={resume === null || pending}
            onChange={(code) => {
              const href = cta.href;
              if (!href || pending) return;
              const store = draft();
              if (!hasProgress(store)) {
                stageCognitiveAnswer(getOrCreateAnonId(), code, locale);
              }
              trackEvent("start_click", cta.eventProperties);
              start(() => router.push(href));
            }}
          />
          <p data-holland-inline-instruction aria-live="polite">
            {pending
              ? t("正在打开答题页…", "正在開啟作答頁…", "Opening the test…")
              : t(
                  "回想过去三个月，按实际发生频率选择。选好后继续第 2 题。",
                  "回想過去三個月，選出平常發生的頻率。選好後會接著回答第 2 題。",
                  "Think about the past three months. Choose how often this happens. You’ll continue to question 2.",
                )}
          </p>
        </div>
      )}
    </section>
  );
}
