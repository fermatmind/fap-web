"use client";
import { Round } from "./Round";

import { useState } from "react";
import type { PageProps } from "@/lib/sevenSinsLocal/content";
import s from "./local.module.css";

export type Scores = { sin: number; virtue: number }[];
export const tracks = ["sin", "virtue"] as const;
export function Samples({
  rtl,
  copy,
  u,
  samples,
}: {
  rtl: boolean;
  copy: PageProps["copy"];
  u: string[];
  samples: Scores[];
}) {
  const [index, set] = useState(0);
  const r = copy.report,
    group = [0, 5, 6][index],
    pair = copy.pairs[group],
    row = samples[index][group];
  return (
    <div
      className={s.samples}
      data-ent-sample-id={["recognition", "anger", "starting-rest"][index]}
    >
      <strong className={s.example} data-sample-label>
        {r.example}
      </strong>
      <div>
        {samples.map((_, i) => (
          <button
            data-ent-sample-choice
            key={i}
            aria-pressed={index === i}
            onClick={() => set(i)}
          >
            {[r.both, r.lightLabel, r.shadowLabel][i]}
          </button>
        ))}
      </div>
      <div aria-live="polite" className={s.sampleNote}>
        <b>
          {pair.sin} {Math.round(row.sin)} · {pair.virtue}{" "}
          {Math.round(row.virtue)}
        </b>
      </div>
      {
        <>
          <Round rtl={rtl} sample rows={samples[index]} copy={copy} u={u} />
          <p className={s.explain}>
            {[r.bothEx, r.lightEx, r.shadowEx][index]}
          </p>
        </>
      }
    </div>
  );
}
