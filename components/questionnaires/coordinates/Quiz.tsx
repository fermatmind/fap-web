"use client";
import { useState, useEffect, useRef, useLayoutEffect } from "react";
import { QuestionnaireTakeSession } from "../QuestionnaireTakeSession";
import { V2LikertScale } from "@/components/quiz/immersive/V2LikertScale";
import styles from "../QuestionnaireTake.module.css";
import base from "@/components/quiz/AssessmentTake.module.css";
import bank from "@/lib/questionnaires/data/political-coordinates.json";
import type { Questionnaire } from "@/lib/questionnaires/types";
import { scorePoliticalCoordinatesQuestionnaire } from "@/lib/questionnaires/politicalCoordinates";
import { QuestionnairePoliticalCoordinatesReport } from "../QuestionnairePoliticalCoordinatesReport";
import { coordinateGraphics } from "./graphics.js";
type Language = keyof typeof bank.title;
export function Illustrations({ locale }: { locale: Language }) {
  const el = useRef<HTMLSpanElement>(null);
  useEffect(() => coordinateGraphics(locale).enhance(el.current!.parentElement), [locale]);
  return <span hidden ref={el} />;
}
type StepProps = {
  p: number;
  locale: Language;
  inline: boolean;
  count: number;
  current?: number;
  all: boolean;
  onPick: (n: number) => void;
  forward: () => void;
  back: () => void;
};
function Step({ p, locale, inline, count, current, all, onPick, forward, back }: StepProps) {
  const item = bank.questions[p],
    prompt = item.prompt[locale],
    a = item.plans[0][locale],
    b = item.plans[1][locale],
    labels = item.options.map((o) => o.label[locale]);
  const [value, set] = useState(current == null ? undefined : String(current));
  const [number, done, prev, next, result] =
    locale === "en"
      ? [`Question ${p + 1} of 36`, "Questions answered", "Back", "Next", "See full result"]
      : locale === "zh-TW"
        ? [`第 ${p + 1} 題 / 共 36 題`, "已作答題數", "上一題", "下一題", "查看完整結果"]
        : [`第 ${p + 1} 题 / 共 36 题`, "已作答题数", "上一题", "下一题", "查看完整结果"];
  // V2 cards emit button changes. The questionnaire auto-advance hook listens to native inputs only.
  const timer = useRef<number | undefined>(undefined);
  const stop = () => window.clearTimeout(timer.current);
  useLayoutEffect(() => {
    document.addEventListener("visibilitychange", stop);
    window.addEventListener("pagehide", stop);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", stop);
      window.removeEventListener("pagehide", stop);
    };
  }, []);
  const choose = (v: string) => {
    stop();
    set(v);
    onPick(Number(v));
    timer.current = window.setTimeout(() => {
      if (!document.hidden) forward();
    }, 200);
  };
  const n = inline ? Number(value !== undefined) : count;
  return (
    <section className="pcStep" data-stage="answer" data-questionnaire-slug="political-coordinates">
      <div className={styles.progress}>
        <div className={base.progressMeta}>
          <p>{number}</p>
          <span className={base.percent}>{Math.round((n / 36) * 100)}%</span>
        </div>
        <progress max={36} value={n} aria-label={done} />
      </div>
      <h2 id={"pc-title-" + p} tabIndex={-1}>
        {prompt}
      </h2>
      <div className="plans16">
        <div>
          <b>A</b>
          {a}
        </div>
        <div>
          <b>B</b>
          {b}
        </div>
      </div>
      <V2LikertScale
        appearance="cards"
        positiveEnd="last"
        questionId={"pc" + p}
        labelledBy={"pc-title-" + p}
        options={labels.map((text, i) => ({ code: String(i), text }))}
        value={value}
        onChange={choose}
      />
      {inline ? (
        <p className="hint19">
          {locale === "en"
            ? "Choose an option to continue."
            : locale === "zh-TW"
              ? "選擇最接近你想法的一項，自動進入下一題。"
              : "选择最接近你想法的一项，自动进入下一题。"}
        </p>
      ) : (
        <div className={styles.actions}>
          <button disabled={!p} onClick={back}>
            {prev}
          </button>
          <button data-questionnaire-next disabled={value === undefined} onClick={forward}>
            {all || p === 35 ? result : next}
          </button>
        </div>
      )}
    </section>
  );
}
export function CoordinatesQuiz({ locale, inline = false }: { locale: Language; inline?: boolean }) {
  const landing = "/" + locale + "/tests/explore/political-coordinates";
  const [p, go] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [ready, enable] = useState(false);
  const picked = useRef<number | undefined>(undefined);
  const key = "fm:coordinates:2:" + locale;
  useLayoutEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (!inline && !ready) {
        try {
          const raw = sessionStorage.getItem(key);
          sessionStorage.removeItem(key);
          if (raw) {
            const { at, index } = JSON.parse(raw);
            if (
              Date.now() - at >= 0 &&
              Date.now() - at < 60000 &&
              Number.isInteger(index) &&
              index >= 0 &&
              index < 5
            ) {
              const first = bank.questions[0];
              setAnswers({ [first.id]: first.options[index].id });
              go(1);
            }
          }
        } catch {
          /* Storage blocked: begin on question one. */
        }
      }
      enable(true);
    });
    return () => cancelAnimationFrame(frame);
  }, [inline, key, ready]);
  useEffect(() => {
    if (!inline && ready) {
      window.scrollTo(0, 0);
      document.getElementById("pc-title-" + p)?.focus({ preventScroll: true });
    }
  }, [inline, p, ready]);
  const score = scorePoliticalCoordinatesQuestionnaire(bank as Questionnaire, answers);
  const item = bank.questions[p];
  if (!inline && p === 36 && score.status === "complete")
    return (
      <QuestionnairePoliticalCoordinatesReport
        quiz={bank as Questionnaire}
        locale={locale}
        result={score}
        edit={go}
      />
    );
  const current = item.options.findIndex((o) => o.id === answers[item.id]);
  const step = (
    <Step
      key={p}
      p={p}
      locale={locale}
      inline={inline}
      count={score.answered}
      current={current < 0 ? undefined : current}
      all={score.status === "complete"}
      back={() => go(p - 1)}
      onPick={(v) => {
        picked.current = v;
        if (!inline) setAnswers((prev) => ({ ...prev, [item.id]: item.options[v].id }));
      }}
      forward={() => {
        if (inline) {
          try {
            sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), index: picked.current }));
          } catch {
            /* Continue without persisting the choice. */
          }
          // A fresh document unloads any scripts inherited from earlier public routes.
          // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- privacy boundary
          window.location.href = landing + "/take";
        } else go(score.status === "complete" || p === 35 ? 36 : p + 1);
      }}
    />
  );
  const fallback = (
    <div>
      <h2>{item.prompt[locale]}</h2>
      <p>A · {item.plans[0][locale]}</p>
      <p>B · {item.plans[1][locale]}</p>
      <p>
        {locale === "en"
          ? "Enable JavaScript to answer."
          : locale === "zh"
            ? "启用 JavaScript 后即可答题。"
            : "啟用 JavaScript 後即可作答。"}
      </p>
    </div>
  );
  if (inline)
    return (
      <div id="pcInline" className={base.layout + " " + styles.engine}>
        <div className="pcLive" inert={!ready}>
          {step}
        </div>
        <noscript>{fallback}</noscript>
      </div>
    );
  return (
    <QuestionnaireTakeSession
      autoAdvance={false}
      autoStart={false}
      title={bank.title[locale]}
      minutes={0}
      locale={locale === "en" ? "en" : "zh"}
      landing={landing}
    >
      {ready ? step : fallback}
    </QuestionnaireTakeSession>
  );
}
