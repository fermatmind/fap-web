"use client";
import { useState, useEffect, useRef } from "react";
import { V2LikertScale } from "@/components/quiz/immersive/V2LikertScale";
import { QuestionnaireTakeSession } from "../QuestionnaireTakeSession";
import styles from "../QuestionnaireTake.module.css";
import base from "@/components/quiz/AssessmentTake.module.css";
import { axes, compute, contributions, copy, entry, questions, signed, type FormText } from "./model";
import { Report } from "./Report";

export function Quiz({
  text,
  inline = false,
  children,
}: {
  text: FormText;
  inline?: boolean;
  children?: React.ReactNode;
}) {
  const { lang, prompts, labels } = text,
    t = copy(lang),
    landing = entry(lang),
    key = "fm:8values:v1:" + lang;
  const [page, setPage] = useState(0),
    [picks, setPicks] = useState<string[]>([]),
    [ready, setReady] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const count = picks.length,
    complete = count === questions.length;
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (!inline) {
        try {
          const raw = sessionStorage.getItem(key);
          sessionStorage.removeItem(key);
          if (raw) {
            const { id, time } = JSON.parse(raw),
              age = Date.now() - time;
            if (age >= 0 && age < 60000 && questions[0].options.some((o) => o.id === id)) {
              setPicks([id]);
              setPage(1);
            }
          }
        } catch {
          /* Storage may be unavailable. */
        }
      }
      setReady(true);
    });
    const cancel = () => window.clearTimeout(timer.current);
    window.addEventListener("pagehide", cancel);
    document.addEventListener("visibilitychange", cancel);
    return () => {
      cancelAnimationFrame(frame);
      cancel();
      window.removeEventListener("pagehide", cancel);
      document.removeEventListener("visibilitychange", cancel);
    };
  }, [inline, key]);
  useEffect(() => {
    if (ready && !inline) {
      window.scrollTo(0, 0);
      document.getElementById("vQuestion")?.focus({ preventScroll: true });
    }
  }, [page, inline, ready]);
  function go(n: number) {
    window.clearTimeout(timer.current);
    setPage(n);
  }
  const result = page === 70 && complete ? compute(picks) : null;
  if (result)
    return (
      <Report
        text={text}
        guides={children}
        scores={result}
        picks={picks}
        edit={go}
        restart={() => {
          setPicks([]);
          go(0);
        }}
      />
    );
  function advance(id: string) {
    if (inline) {
      try {
        sessionStorage.setItem(key, JSON.stringify({ id, time: Date.now() }));
      } catch {
        /* Start from Q1 when storage is blocked. */
      }
      // Full document navigation isolates the private questionnaire.
      window.location.href = landing + "/take";
      return;
    }
    go(complete ? 70 : page + 1);
  }
  const question = (
    <section data-stage="answer" data-questionnaire-slug="8-values-political" className="vStep" inert={!ready}>
      <div className={styles.progress}>
        <div className={base.progressMeta}>
          <p>
            {t(
              "第 " + (page + 1) + " 题，共 70 题",
              "第 " + (page + 1) + " 題，共 70 題",
              "Question " + (page + 1) + " of 70",
            )}
          </p>
          <span className={base.percent}>{Math.round((count / 70) * 100)}%</span>
        </div>
        <progress max={70} value={count} aria-label={t("进度", "進度", "Progress")} />
      </div>
      <h2 id="vQuestion" tabIndex={-1}>
        {prompts[page]}
      </h2>
      <div className="vLive">
        <V2LikertScale
          key={page}
          appearance="cards"
          positiveEnd="last"
          questionId={"v" + page}
          labelledBy="vQuestion"
          options={questions[page].options.map((o, j) => ({ code: o.id, text: labels[j] }))}
          value={picks[page]}
          onChange={(id) => {
            window.clearTimeout(timer.current);
            const next = picks.slice();
            next[page] = id;
            setPicks(next);
            timer.current = window.setTimeout(() => {
              if (!document.hidden) advance(id);
            }, 210);
          }}
        />
      </div>
      {inline ? (
        <p className="vHint vLive">
          {t(
            "请选择你对这句话的认同程度。选好后自动进入第 2 题。",
            "請選擇你對這句話的認同程度。選好後自動進入第 2 題。",
            "Choose how much you agree to continue to question 2.",
          )}
        </p>
      ) : (
        <div className={styles.actions + " vLive"}>
          <button disabled={!page} onClick={() => go(page - 1)}>
            {t("上一题", "上一題", "Back")}
          </button>
          <button disabled={!picks[page]} onClick={() => advance(picks[page])}>
            {complete ? t("查看结果", "查看結果", "See results") : t("下一题", "下一題", "Next")}
          </button>
        </div>
      )}
      <small className="vHint">
        {t(
          "题目是供你判断的观点，不代表费马立场。",
          "題目是供你判斷的觀點，不代表費馬立場。",
          "Rate the statement in your own view. FermatMind does not endorse it.",
        )}
      </small>
      {inline && (
        <noscript>
          {t("请启用 JavaScript 后答题。", "請啟用 JavaScript 後作答。", "Enable JavaScript to answer.")}
        </noscript>
      )}
    </section>
  );
  if (inline)
    return (
      <div id="vFirst" className={base.layout + " " + styles.engine}>
        {question}
      </div>
    );
  return (
    <QuestionnaireTakeSession
      autoAdvance={false}
      autoStart={false}
      title={t("8values 政治价值观测试", "8values 政治價值觀測驗", "8values Political Test")}
      locale={lang === "en" ? "en" : "zh"}
      minutes={0}
      landing={landing}
    >
      {question}
      <a
        className="vExit"
        href={landing}
        onClick={() => {
          setPicks([]);
          go(0);
        }}
      >
        {t("退出并清空答卷", "離開並清除作答紀錄", "Exit and clear responses")}
      </a>
    </QuestionnaireTakeSession>
  );
}

export function Example({ text }: { text: FormText }) {
  const [id, choose] = useState("5");
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);
  const [item, setItem] = useState(5);
  const points = contributions(item, id),
    scores = compute(questions.map((_, j) => (j === item ? id : "3")))!;
  return (
    <div className="vPanel">
      <div className="vOptions">
        {[1, 5, 17].map((i) => (
          <button key={i} disabled={!ready} aria-pressed={i === item} onClick={() => setItem(i)}>
            {copy(text.lang)("第 " + (i + 1) + " 题", "第 " + (i + 1) + " 題", "Question " + (i + 1))}
          </button>
        ))}
      </div>
      <h3>{text.prompts[item]}</h3>
      <div className="vOptions">
        {text.labels.map((label, j) => (
          <button key={j} disabled={!ready} aria-pressed={id === String(j + 1)} onClick={() => choose(String(j + 1))}>
            {label}
          </button>
        ))}
      </div>
      <div className="vPair" aria-live="polite">
        {points
          .map((p, k) => (p.weight ? k : -1))
          .filter((k) => k >= 0)
          .map((k) => (
            <div key={k}>
              <b>
                {text.titles[k]} · {text.poles[k][0]}
              </b>
              <strong>{scores[axes[k].axis].percentage.toFixed(1)}%</strong>
              <p>
                {points[k].multiplier} × ({signed(points[k].weight)}) = {signed(points[k].points)}
              </p>
            </div>
          ))}
      </div>
    </div>
  );
}
