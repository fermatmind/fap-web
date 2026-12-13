"use client";
import { useState } from "react";
import type { PageProps } from "@/lib/sevenSinsLocal/content";
import s from "./local.module.css";

export type Scores = { sin: number; virtue: number }[];
export const tracks = ["sin", "virtue"] as const;
export function Radar({
  copy,
  u,
  rows,
}: {
  copy: PageProps["copy"];
  u: string[];
  rows: Scores;
}) {
  const points = (values: number[]) =>
    values
      .map((v, i) => {
        const angle = (i / 7 - 0.25) * Math.PI * 2;
        return [
          150 + v * 1.22 * Math.cos(angle),
          150 + v * 1.22 * Math.sin(angle),
        ]
          .map((n) => n.toFixed(2))
          .join(",");
      })
      .join(" ");
  return (
    <div className={s.chart} data-ent-chart>
      <div data-ent-chart-legend>
        <strong>{u[3]}</strong>
        <strong>{u[4]}</strong>
      </div>
      <svg viewBox="0 0 300 300" data-ent-chart-plot aria-hidden="true">
        {[25, 50, 75, 100].map((n) => (
          <polygon
            key={n}
            points={points(rows.map(() => n))}
            fill="none"
            stroke="#65535b"
          />
        ))}
        {rows.map((_, i) => (
          <line
            key={i}
            x1="150"
            y1="150"
            x2={
              points(rows.map(() => 100))
                .split(" ")
                [i].split(",")[0]
            }
            y2={
              points(rows.map(() => 100))
                .split(" ")
                [i].split(",")[1]
            }
            stroke="#65535b"
          />
        ))}
        {tracks.map((track, i) => (
          <polygon
            key={track}
            fillOpacity=".18"
            strokeWidth="3"
            fill={i ? "#ffe19c" : "#ff8693"}
            stroke={i ? "#ffe19c" : "#ff8693"}
            points={points(rows.map((r) => r[track]))}
          />
        ))}
        {rows.map((_, i) => {
          const [x, y] = points(rows.map(() => 114))
            .split(" ")
            [i].split(",");
          return (
            <text
              key={i}
              x={x}
              y={y}
              fontSize="13"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="white"
            >
              {i + 1}
            </text>
          );
        })}
      </svg>
      {rows.map((row, i) => (
        <div key={i}>
          {tracks.map((track, j) => (
            <span key={track} data-ent-chart-label>
              {!j && <b>{i + 1}. </b>}
              {copy.pairs[i][track]} <b>{Math.round(row[track])}</b>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
export function Samples({
  copy,
  u,
  samples,
}: {
  copy: PageProps["copy"];
  u: string[];
  samples: Scores[];
}) {
  const [index, set] = useState(0);
  return (
    <div
      className={s.samples}
      data-ent-sample-id={["recognition", "anger", "starting-rest"][index]}
    >
      <div>
        {samples.map((_, i) => (
          <button
            data-ent-sample-choice
            key={i}
            aria-pressed={index === i}
            onClick={() => set(i)}
          >
            {u[2]} {i + 1}
          </button>
        ))}
      </div>
      <Radar rows={samples[index]} copy={copy} u={u} />
    </div>
  );
}
