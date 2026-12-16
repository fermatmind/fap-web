import React from "react";
import type { SharedContentPack } from "./types";
import type {
  AgeEstimateResult,
  ColorAnalysisResult,
  FaceShapeResult,
  ProportionResult,
  VisionTabId,
} from "@/lib/ai-suite/schemas/types";
import { roundedParts } from "@/lib/ai-suite/algorithms/proportions";
const accents = [
  "#9bbaff",
  "#66ddca",
  "#ffcb90",
  "#efa6c2",
  "#c3adff",
  "#9bcde6",
];
const icons = ["↔", "◉", "≡", "⋮", "◇", "○"];
const outlines = {
  round: "M50 9C-5 9 -5 92 50 92C105 92 105 9 50 9Z",
  heart: "M50 10C7 0 4 43 27 70L50 95 73 70C96 43 93 0 50 10Z",
  oval: "M50 5C-3 5 10 94 50 94C90 94 103 5 50 5Z",
  square: "M50 9Q10 9 10 38L13 76Q50 106 87 76L90 38Q90 9 50 9Z",
  oblong: "M50 3Q20 3 20 32V70Q23 97 50 97Q77 97 80 70V32Q80 3 50 3Z",
  diamond: "M50 5Q26 5 18 28L7 46 36 86Q50 100 64 86L93 46 82 28Q74 5 50 5Z",
};
function Bars({ rows }: { rows: [string, number][] }) {
  return (
    <div className="pf-bars">
      {rows.map(([name, n], i) => (
        <div key={name} style={{ "--tone": accents[i] } as React.CSSProperties}>
          <i aria-hidden>{icons[i]}</i>
          <span>{name}</span>
          <b>
            <em style={{ width: n + "%" }} />
          </b>
          <strong>{n}</strong>
        </div>
      ))}
    </div>
  );
}
export function ProfileBoard({
  s,
  p,
  f,
  c,
  a,
  tab,
  full,
  children,
  summary,
  photo,
  open,
}: {
  s: SharedContentPack;
  p: ProportionResult | null;
  f: FaceShapeResult | null;
  c: ColorAnalysisResult | null;
  a: AgeEstimateResult | null;
  tab: VisionTabId;
  full: boolean;
  children: React.ReactNode;
  summary: string;
  photo: string;
  open: (tab: VisionTabId) => void;
}) {
  const u = s.suite,
    d = u.dashboard,
    k = full ? "proportions" : tab,
    face = s.faceShapeUi.shapes,
    shape = f && face[f.primaryShape],
    season = c && s.colorUi.seasons12[c.activeTwelveSeason];
  const wheel = c && [
    ...c.palette.primary,
    ...c.palette.accent,
    ...c.palette.neutral.slice(0, 2),
    ...c.palette.primary.slice(0, 3),
  ];
  const colors = c && wheel && (
    <>
      <div className="pf-top">
        <span>{s.tabs.color}</span>
        <b>{season}</b>
      </div>
      <div
        className="pf-ring"
        style={{
          background:
            "conic-gradient(from -15deg," +
            wheel
              .map(
                (col, i) =>
                  col +
                  " " +
                  i * 30 +
                  "deg " +
                  (i * 30 + 29.5) +
                  "deg, #eef3ff " +
                  (i * 30 + 29.5) +
                  "deg " +
                  (i * 30 + 30) +
                  "deg",
              )
              .join(",") +
            ")",
        }}
      >
        <span>{c.activeTwelveSeason.replace("-", " ")}</span>
      </div>
      <div className="pf-strip">
        {[...c.palette.primary, ...c.palette.neutral].map((x) => (
          <i key={x} title={x} style={{ background: x }} />
        ))}
      </div>
    </>
  );
  const faceCard = f && shape && (
    <>
      <svg className="pf-outline" viewBox="0 0 100 100" aria-hidden>
        <path
          d={outlines[f.primaryShape]}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
        <path
          d="M50 5V95M10 48H90M22 75H78"
          stroke="currentColor"
          strokeDasharray="3 4"
        />
      </svg>
      <span>{s.tabs["face-shape"]}</span>
      <b className="pf-shape">{shape.name}</b>
      <small>
        {d.secondary} · {face[f.secondaryShape].name}
      </small>
      <div className="pf-frames">
        <svg viewBox="0 0 100 36" width="68" aria-hidden>
          <path
            d="M2 8Q25 3 45 10L41 29Q25 35 9 28ZM45 10Q50 7 55 10L59 29Q75 35 91 28L98 8Q75 3 55 10"
            stroke="currentColor"
            strokeWidth="3"
            fill="none"
          />
        </svg>
        {shape.glasses}
      </div>
    </>
  );
  return (
    <div
      data-testid={full ? "style-profile" : "single-overview"}
      className={"pf-board" + (full ? " pf-full" : "")}
    >
      <div className="pf-brand">
        <b>FermatMind</b>
        <i />
        {d.my}
      </div>
      <div className="pf-head">
        <h2 tabIndex={-1} className="ai-result-heading">
          {full ? u.profile : s.tabs[tab]}
        </h2>
        {full && <small>STYLE PROFILE</small>}
      </div>
      <div className="pf-grid">
        <div className="pf-photo">
          {full ? (
            <picture>
              <img src={photo} alt="" />
            </picture>
          ) : (
            children
          )}
          <div className="ai-verdict">
            <strong>
              {k === "proportions" && p ? (
                <>
                  {p.harmonyIndex}
                  <small> / 100</small>
                </>
              ) : (
                summary
              )}
            </strong>
            {k === "proportions" ? s.proportionsUi.harmonyLabel : s.tabs[k]}
          </div>
        </div>
        <div className="pf-main">
          {k === "proportions" && p && (
            <>
              <h3>{d.five}</h3>
              <Bars
                rows={p.subScores.map((m) => [
                  s.proportionsUi.metricNames[m.id],
                  m.score,
                ])}
              />
              <div className="pf-ratio">
                {u.ratio}
                <div>
                  {roundedParts(p.thirdsRatios).map((n, i) => (
                    <span key={i} style={{ borderColor: accents[i] }}>
                      {d.thirds.split(" / ")[i]} {n}%
                    </span>
                  ))}
                </div>
              </div>
            </>
          )}
          {k === "face-shape" && f && (
            <>
              {faceCard}
              <Bars
                rows={f.ranking.map((m) => [face[m.shape].name, m.matchDegree])}
              />
            </>
          )}
          {k === "color" && colors}
          {k === "age" && a && (
            <>
              <h3>{s.ageUi.centerLabel}</h3>
              <b className="pf-age">
                {a.centerEstimate} {s.ageUi.yearsUnit}
              </b>
              <div className="pf-range">
                <b>{a.rangeMin}</b>
                <i />
                <b>{a.rangeMax}</b>
              </div>
              <p>{s.ageUi.disclaimer}</p>
            </>
          )}
        </div>
        {full && a && (
          <>
            <button
              className="pf-face"
              type="button"
              onClick={() => open("face-shape")}
            >
              {faceCard}
            </button>
            <button
              className="pf-color"
              type="button"
              onClick={() => open("color")}
            >
              {colors}
            </button>
            <button
              className="pf-time"
              type="button"
              onClick={() => open("age")}
            >
              <span>{s.tabs.age}</span>
              <b className="pf-age">
                {a.rangeMin}–{a.rangeMax} <small>{s.ageUi.yearsUnit}</small>
              </b>
            </button>
          </>
        )}
      </div>
    </div>
  );
}
