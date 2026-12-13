"use client";

import { useState } from "react";
import type { gapGuide } from "@/content/tests/flagship/disc/gapGuide";
import s from "./disc-gaps.module.css";

type Copy = (typeof gapGuide)[keyof typeof gapGuide];
type Props = Pick<Copy, "options" | "columns" | "status" | "readings"> & { label: string };
const rawI = [63, 60, 59] as const;
const format = (n: number) => Number(n.toFixed(2));

export function DiscGapDemo({ options, columns, status, readings, label }: Props) {
  const [choice, select] = useState(1);
  const totals = { D: 63, I: rawI[choice], S: 45, C: 57 };
  return <div className={s.demo}>
    <div className={s.options} role="group" aria-label={label}>
      {options.map((option, i) => <button type="button" key={option} aria-pressed={choice === i}
        onClick={() => select(i)}>{option}</button>)}
    </div>
    <table aria-label={label}>
      <thead><tr>{columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
      <tbody>{Object.entries(totals).map(([axis, raw]) => {
        const gap = (totals.D - raw) * 100 / 60;
        const score = (raw - 15) * 100 / 60;
        const reading = gap === 0 ? (totals.I === totals.D ? status[0] : status[1]) : gap <= 6.25 ? status[2] : status[3];
        return <tr key={axis} data-close={gap <= 6.25}>
          <th scope="row">{axis}</th>
          <td><div className={s.score}>
            <svg viewBox="0 0 110 12" aria-hidden="true">
              <path d="M5 6H105" stroke="#cedbd3" strokeWidth="2"/>
              <rect x={5+80-6.25} width="6.25" height="12" fill="#f6d5a1"/>
              <circle cx={5+score} cy="6" r="4" fill="currentColor"/>
            </svg>
            {format(score)}
          </div></td>
          <td>{format(gap)}</td><td>{reading}</td>
        </tr>;
      })}</tbody>
    </table>
    <div className={s.reading} aria-live="polite" aria-atomic="true">{readings[choice]}</div>
  </div>;
}
