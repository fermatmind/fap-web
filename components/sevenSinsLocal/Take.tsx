"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  sevenSinsCardPeaks,
  sevenSinsCardRows,
} from "@/lib/questionnaires/sevenSinsCard";
import source from "@/lib/questionnaires/data/seven-sins-virtues-test.json";
import { scoreMiniVirtuesQuestionnaire } from "@/lib/questionnaires/miniVirtues";
import type { PageProps } from "@/lib/sevenSinsLocal/content";
import { Result } from "./Result";
import s from "./local.module.css";
const subscribeHydration = () => () => {};
export function Take(
  props: PageProps & { articleAvailable: Promise<boolean> },
) {
  const { u, copy } = props;
  const [position, set] = useState(0),
    [answers, save] = useState<Record<string, string>>({});
  const extended = ["ja", "ko", "th", "vi", "ru", "ar"].includes(props.lang);
  const ready = useSyncExternalStore(subscribeHydration, () => true, () => !extended);
  useEffect(() => {
    if (!extended) return;
    function clear(e: PageTransitionEvent) {
      if (e.persisted) {
        save({});
        set(0);
      }
    }
    window.addEventListener("pagehide", clear);
    window.addEventListener("pageshow", clear);
    return () => {
      window.removeEventListener("pagehide", clear);
      window.removeEventListener("pageshow", clear);
    };
  }, [extended]);
  function move(n: number) {
    set(n);
    window.scrollTo(0, 0);
  }
  if (position === 28) {
    const result = scoreMiniVirtuesQuestionnaire(source, answers);
    if (result.status === "complete" && result.model === "dual") {
      const cardRows = sevenSinsCardRows(result);
      if (cardRows)
        return (
          <Result
            pattern={sevenSinsCardPeaks(cardRows).pattern}
            {...props}
            rows={result.miniVirtues}
            reset={() => {
              save({});
              move(0);
            }}
          />
        );
    }
    return <button onClick={() => move(0)}>{u[36]}</button>;
  }
  const id = source.questions[position].id;
  return (
    <main className={s.read}>
      <p>{u[30]}</p>
      <progress value={position + 1} max={28} />{" "}
      {props.lang === "ar" ? (
        <bdi dir="ltr">{position + 1} / 28</bdi>
      ) : (
        <>{position + 1} / 28</>
      )}
      <h1 aria-live="polite" className={s.question}>
        {copy.questions[position]}
      </h1>
      <div className={s.options}>
        {copy.options.map((option, i) => (
          <button
            key={i}
            disabled={!ready}
            aria-pressed={answers[id] === String(i + 1)}
            onClick={() => save({ ...answers, [id]: String(i + 1) })}
          >
            {i + 1}
            {extended ? " " : "　"}
            {option}
          </button>
        ))}
      </div>
      <button disabled={!position} onClick={() => move(position - 1)}>
        {props.lang === "ar" ? "→" : "←"} {u[31]}
      </button>
      <button
        disabled={!answers[id]}
        className={s.start}
        onClick={() => move(position + 1)}
      >
        {position === 27 ? u[33] : u[32]} {props.lang === "ar" ? "←" : "→"}
      </button>
    </main>
  );
}
