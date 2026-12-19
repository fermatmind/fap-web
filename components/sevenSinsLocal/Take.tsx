"use client";
import {
  canResumeChoice,
  takeChoice,
  watchChoiceTraversal,
} from "@/components/entertainment/landing/firstChoice";
import { test } from "@/lib/sevenSinsLocal/registry";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import type { PageProps } from "@/lib/sevenSinsLocal/content";
import source from "@/lib/questionnaires/data/seven-sins-virtues-test.json";
import { scoreMiniVirtuesQuestionnaire } from "@/lib/questionnaires/miniVirtues";
import {
  sevenSinsCardRows,
  sevenSinsCardPeaks,
} from "@/lib/questionnaires/sevenSinsCard";
import { Result } from "./Result";
import s from "./local.module.css";
export function Sticky({
  path,
  label,
  title,
  rtl,
}: {
  path: string;
  label: string;
  title: string;
  rtl: boolean;
}) {
  const [show, set] = useState(false);
  useEffect(() => {
    const sync = () =>
      set(
        window.scrollY > 650 &&
          !document.querySelector("header [aria-expanded=true]") &&
          (document.querySelector("[data-site-footer]")?.getBoundingClientRect()
            .top ?? Infinity) > window.innerHeight,
      );
    sync();
    window.addEventListener("scroll", sync);
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);
  return show ? (
    <aside className={s.sticky}>
      <strong>{title}</strong>
      <a className={s.start} href={path + "/take"}>
        {label} {rtl ? "←" : "→"}
      </a>
    </aside>
  ) : null;
}
export function Take(
  props: PageProps & { articleAvailable: Promise<boolean> },
) {
  const { u, copy } = props;
  const [index, set] = useState(0),
    [answers, save] = useState<Record<string, string>>({});
  const lock = useRef(0),
    heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!canResumeChoice(source.slug, props.lang) || location.hash !== "#continue") return;
    let active = true;
    const off = watchChoiceTraversal(source.slug, true);
    queueMicrotask(() => {
      if (!active) return;
      const first = source.questions[0];
      const id = takeChoice(source.slug, source.version, first);
      if (id) {
        save({ [first.id]: id });
        set(1);
      }
    });
    return () => {
      active = false;
      off?.();
    };
  }, [props.lang]);
  function reset() {
    save({});
    set(0);
    lock.current = 0;
  }
  useEffect(() => {
    const clear = (e: PageTransitionEvent) => {
      if (e.persisted) reset();
    };
    window.addEventListener("pageshow", clear);
    window.addEventListener("pagehide", clear);
    return () => {
      window.removeEventListener("pageshow", clear);
      window.removeEventListener("pagehide", clear);
    };
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [index]);
  const question = source.questions[index];
  if (!question) {
    const result = scoreMiniVirtuesQuestionnaire(source, answers);
    if (result.status === "complete" && result.model === "dual") {
      const rows = sevenSinsCardRows(result);
      if (rows)
        return (
          <Result
            {...props}
            rows={result.miniVirtues}
            pattern={sevenSinsCardPeaks(rows).pattern}
            reset={reset}
          />
        );
    }
    return <button onClick={reset}>{u[36]}</button>;
  }
  const answered = Object.keys(answers).length;
  return (
    <main className={s.quiz}>
      <Link prefetch={false} href={"/" + props.lang + test}>
        {props.lang === "ar" ? "→" : "←"} {copy.feature.back}
      </Link>
      <p>
        {copy.h1} · {u[1]}
      </p>
      <div className={s.counter}>
        <strong>
          <bdi dir="ltr">{index + 1} / 28</bdi>
        </strong>
        <bdi dir="ltr">{Math.round((answered * 100) / 28)}%</bdi>
      </div>
      <progress aria-label={copy.feature.answered} value={answered} max={28} />
      <p>{u[30]}</p>
      <h1
        key={question.id}
        ref={heading}
        tabIndex={-1}
        aria-live="polite"
        id="question"
      >
        {copy.questions[index]}
      </h1>
      <div role="group" aria-labelledby="question">
        {copy.options.map((label, i) => (
          <button
            key={question.id + i}
            aria-pressed={answers[question.id] === String(i + 1)}
            onClick={(e) => {
              if (performance.now() < lock.current || e.detail > 1) return;
              lock.current = performance.now() + 270;
              save({ ...answers, [question.id]: String(i + 1) });
              set(index + 1);
            }}
          >
            <span>{i + 1}</span>
            {label}
          </button>
        ))}
      </div>
      <button
        disabled={!index}
        onClick={() => {
          lock.current = 0;
          set(index - 1);
        }}
      >
        {props.lang === "ar" ? "→" : "←"} {u[31]}
      </button>
    </main>
  );
}
