"use client";
import { ray } from "@/lib/sevenSinsLocal/plot";
import { useState } from "react";
import type { PageProps } from "@/lib/sevenSinsLocal/content";
import s from "./local.module.css";

export type Scores = { sin: number; virtue: number }[];
export const tracks = ["sin", "virtue"] as const;
export function Radar({
  rtl,
  copy,
  u,
  rows,
}: {
  rtl: boolean;
  copy: PageProps["copy"];
  u: string[];
  rows: Scores;
}) {
  const r = copy.report;
  const direction = rtl ? -1 : 1;
  return (
    <div className={s.chart} data-ent-chart>
      <div data-ent-chart-legend>
        <strong>
          {r.red} · {u[3]}
        </strong>
        <strong>
          {r.gold} · {u[4]}
        </strong>
      </div>
      <svg
        viewBox={rtl ? "-250 -142 500 284" : "-250 -120 500 240"}
        data-ent-chart-plot
        role="img"
        aria-label={[
          r.all,
          ...rows.map((row, i) =>
            [
              i + 1,
              copy.pairs[i].sin,
              Math.round(row.sin),
              copy.pairs[i].virtue,
              Math.round(row.virtue),
            ].join(" "),
          ),
        ].join(". ")}
      >
        {tracks.map((track, j) => {
          const color = j ? "#ffe19c" : "#ff8693";
          const path = (v?: number) =>
            "0,0 " +
            rows
              .map((row, i) =>
                ray(track, i, v ?? row[track])
                  .map((n, k) => (k ? n : direction * n))
                  .join(","),
              )
              .join(" ");
          return (
            <g key={track}>
              {[25, 50, 75, 100].map((v) => (
                <polygon
                  key={v}
                  points={path(v)}
                  fill="none"
                  stroke="#80656f"
                />
              ))}
              {rows.map((_, i) => {
                const [x, y] = ray(track, i, 100);
                const label = copy.pairs[i][j ? "shortVirtue" : "shortSin"];
                return (
                  <g key={i}>
                    <line
                      x1={0}
                      y1={0}
                      x2={direction * x}
                      y2={y}
                      stroke="#80656f"
                    />
                    <text
                      x={direction * (j ? 110 : -110)}
                      y={(i - 3) * (rtl ? 40 : 33)}
                      dominantBaseline="middle"
                      fontSize={Math.min(
                        17,
                        190 /
                          (/[ก-๛]/u.test(label)
                            ? [...new Intl.Segmenter("th").segment(label)]
                                .length
                            : label.length),
                      )}
                      fill={color}
                      textAnchor={j ? "start" : "end"}
                    >
                      {label}
                    </text>
                  </g>
                );
              })}
              <polygon
                fillOpacity=".22"
                strokeWidth="3"
                fill={color}
                stroke={color}
                points={path()}
              />
            </g>
          );
        })}
      </svg>
      <table>
        {rtl ? (
          <caption>
            {r.all} · <bdi dir="ltr">0–100</bdi>
          </caption>
        ) : (
          <caption>{r.all} · 0–100</caption>
        )}
        <thead>
          <tr>
            <th scope="col">{u[3]}</th>
            <th scope="col">{u[4]}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {tracks.map((track) => (
                <td key={track} data-ent-chart-label>
                  {track === "sin" &&
                    (rtl ? (
                      <b>
                        <bdi dir="ltr">{i + 1}</bdi>{" "}
                      </b>
                    ) : (
                      <b>{i + 1}. </b>
                    ))}
                  {copy.pairs[i][track]} <b>{Math.round(row[track])}</b>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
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
        <p>{[r.bothEx, r.lightEx, r.shadowEx][index]}</p>
      </div>
      <Radar rtl={rtl} rows={samples[index]} copy={copy} u={u} />
    </div>
  );
}
