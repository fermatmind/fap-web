"use client";
import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { getOrCreateAnonId } from "@/lib/anon";
import { createQuizStore } from "@/lib/quiz/store";
import { mbtiFirst, mbtiSlug, stageMbtiAnswer } from "@/lib/quiz/mbtiFirst";
import { QuizTakeProgress } from "@/components/quiz/QuizTakeHeaderV2";
import { V2LikertScale } from "@/components/quiz/immersive/V2LikertScale";
import { TrackedEntryCtaLink } from "@/components/analytics/TrackedEntryCtaLink";
import { trackEvent } from "@/lib/analytics";
import takeStyles from "@/components/quiz/AssessmentTake.module.css";
import styles from "../holland-flagship.module.css";

function hasProgress(formCode = "mbti_144") {
  const { state } = createQuizStore({
    slug: mbtiSlug,
    anonId: getOrCreateAnonId(),
    formCode,
  }).getState();
  return Boolean(
    state.attemptId || state.currentIndex || Object.keys(state.answers).length,
  );
}

export function FirstQuestion({
  href,
  events,
  quick,
  lang,
  t,
  answerTip,
}: {
  lang: import("./copy").Language;
  t: import("./copy").Copy["first"];
  answerTip: string;
  href: string;
  events: Record<string, string>;
  quick?: { href: string; eventProperties?: Record<string, string> };
}) {
  const question = mbtiFirst[lang];
  const [short, selectShort] = useState(false);
  const isQuick = short && !!quick;
  const form = isQuick ? "mbti_36" : "mbti_144";
  const destination = isQuick ? quick.href : href;
  const properties = isQuick ? (quick.eventProperties ?? {}) : events;
  const [resume, setResume] = useState(false);
  const [quickDraft, setQuickDraft] = useState(false);
  const [legacyDraft, setLegacyDraft] = useState(false);
  const [answer, pick] = useState<string>();
  const [pending, start] = useTransition();
  const router = useRouter();
  useEffect(() => {
    const update = () => {
      setResume(hasProgress());
      setLegacyDraft(hasProgress("mbti_93"));
      setQuickDraft(Boolean(quick) && hasProgress("mbti_36"));
    };
    update();
    window.addEventListener("storage", update);
    window.addEventListener("pageshow", update);
    window.addEventListener("focus", update);
    return () => {
      window.removeEventListener("storage", update);
      window.removeEventListener("pageshow", update);
      window.removeEventListener("focus", update);
    };
  }, [quick]);
  const hasDraft = isQuick ? quickDraft : resume;
  return (
    <div
      className={styles.practice}
      data-simplified-inline={hasDraft || undefined}
    >
      {legacyDraft && (
        <a href={'/'+lang+'/tests/'+mbtiSlug+'/take?form=mbti_93'}>
          {lang === "en" ? "Continue your 93-question test" : lang === "zh-TW" ? "繼續原本的 93 題測驗" : "继续原来的 93 题测试"}
        </a>
      )}
      {quick && (
        <div role="group" aria-label={t.version} className="fm-mbti-main-forms">
          <button
            type="button"
            disabled={pending}
            aria-pressed={!isQuick}
            onClick={() => selectShort(false)}
          >
            {t.full}
            <small>
              {t.fullTime}
              {resume ? t.resume : ""}
            </small>
          </button>
          <button
            type="button"
            disabled={pending}
            aria-pressed={isQuick}
            onClick={() => selectShort(true)}
          >
            {t.quick}
            <small>
              {t.quickTime}
              {quickDraft ? t.resume : ""}
            </small>
          </button>
        </div>
      )}
      {hasDraft ? (
        <div data-holland-resume>
          <TrackedEntryCtaLink href={destination} eventProperties={properties}>
            {t.continueLabel} {isQuick ? t.quick : t.full} →
          </TrackedEntryCtaLink>
        </div>
      ) : (
        <div className={takeStyles.question}>
          <header data-holland-inline-progress>
            <QuizTakeProgress
              progressText={isQuick ? t.progressQuick : t.progressFull}
              percent={0}
            />
          </header>
          <h3 className="mb-5 text-xl font-semibold" id="mbti-first">
            {question.text}
          </h3>
          <V2LikertScale
            appearance="cards"
            value={pending ? answer : undefined}
            positiveEnd="first"
            labelledBy="mbti-first"
            questionId={question.id}
            options={question.options}
            disabled={pending}
            onChange={(code) => {
              if (pending) return;
              pick(code);
              if (!hasProgress(form))
                stageMbtiAnswer(getOrCreateAnonId(), code, form, lang);
              trackEvent("start_click", properties);
              start(() => router.push(destination));
            }}
          />
          <div className={takeStyles.feedback}>
            <p
              className="m-0 text-sm text-[var(--fm-text-muted)]"
              role="status"
              aria-live="polite"
            >
              {pending ? t.pending : answerTip}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
