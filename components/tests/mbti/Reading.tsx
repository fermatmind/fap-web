"use client";
import { useEffect, useState } from "react";
import { Children, type ReactNode } from "react";

export function FreeAnswerTarget() {
  useEffect(() => {
    const reveal = () => {
      if (location.hash !== "#faq-free") return;
      const answer = document.getElementById("faq-free");
      if (answer instanceof HTMLDetailsElement) answer.open = true;
    };
    const onLink = (event: MouseEvent) => {
      if (
        event.target instanceof Element &&
        event.target.closest('a[href="#faq-free"]')
      ) {
        const answer = document.getElementById("faq-free");
        if (answer instanceof HTMLDetailsElement) answer.open = true;
      }
    };
    reveal();
    window.addEventListener("hashchange", reveal);
    document.addEventListener("click", onLink);
    return () => {
      window.removeEventListener("hashchange", reveal);
      document.removeEventListener("click", onLink);
    };
  }, []);
  return null;
}

function Choices({
  labels,
  value,
  onPick,
  name,
}: {
  labels: readonly string[];
  value: number;
  onPick: (index: number) => void;
  name: string;
}) {
  return (
    <div role="group" aria-label={name} className="fm-mbti-main-switches">
      {labels.map((label, i) => (
        <button
          type="button"
          key={label}
          aria-pressed={value === i}
          onClick={() => onPick(i)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export function Panels({
  label,
  labels,
  children,
}: {
  label: string;
  labels: string[];
  children: ReactNode;
}) {
  const [active, set] = useState(0);
  return (
    <div className="fm-mbti-main-panels">
      <Choices name={label} labels={labels} value={active} onPick={set} />
      {Children.map(children, (child, i) => (
        <div role="region" aria-label={labels[i]} data-off={i !== active}>
          <b>{labels[i]}</b>
          {child}
        </div>
      ))}
    </div>
  );
}
export function ScoreLab({ t }: { t: import("./copy").Copy["reading"] }) {
  const [j, set] = useState(51);
  const values = [51, 48, 70, 90, 50];
  return (
    <div className="fm-mbti-main-lab">
      <div>
        <div className="fm-mbti-main-axisLabels">
          <b>P {100 - j}%</b>
          <span>50%</span>
          <b>J {j}%</b>
        </div>
        <div className="fm-mbti-main-plot">
          <div className="fm-mbti-main-reference">
            <i />
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={j}
            aria-label={t.percent}
            aria-valuetext={`J ${j}% · P ${100 - j}%`}
            onChange={(e) => set(Number(e.target.value))}
          />
        </div>
        <div className="fm-mbti-main-legend">
          <span>{t.previous} · J 51%</span>
          <span>
            {t.now} · J {j}%
          </span>
        </div>
        <Choices
          name={t.examples}
          labels={values.map((n) => n + " / " + (100 - n))}
          value={values.indexOf(j)}
          onPick={(i) => set(values[i])}
        />
      </div>
      <div>
        <strong>
          {j === 50 ? t.equal : j > 50 ? "J" : "P"} · {t.clarity}
        </strong>
        <output>{Math.abs(2 * j - 100)}</output>
        <div>
          {" "}
          |{j} − {100 - j}| = {Math.abs(2 * j - 100)}
        </div>
        <small>
          {t.delta}　51% → {j}%
        </small>
      </div>
    </div>
  );
}
