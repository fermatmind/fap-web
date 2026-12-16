import React, { useRef, useState } from "react";
import type { ToolContentPack } from "@/lib/ai-suite/schemas/types";
import type { SharedContentPack } from "./types";
type Props = { tool: ToolContentPack; shared: SharedContentPack };
const kinds = {
  "ai-attractiveness-test": "balance",
  "ai-face-shape-detector": "shape",
  "ai-color-analysis": "color",
  "ai-age-guesser": "age",
  "will-ai-replace-my-job": "job",
};
const colors = ["#e9aa55", "#259887", "#234878"];
export function LandingHero({
  tool,
  shared,
  start,
}: Props & { start: () => void }) {
  const [all, setAll] = useState(false),
    dialog = useRef<HTMLDialogElement>(null);
  const u = shared.suite,
    k = kinds[tool.slug],
    j = k === "job",
    a = shared.jobUi;
  const [left, em, right] = u[k + "Q"].split("*");
  const src =
    "/ai-suite/cards/" +
    tool.locale +
    "-" +
    (["balance", "shape", "color", "age"].indexOf(k) + 1) +
    (all ? "-profile" : "") +
    ".jpg";
  return (
    <header className="ai-sky" data-testid="entry-hero">
      <div className="ai-intro">
        <div>
          <h1 data-testid="entry-h1">{tool.hero.h1}</h1>
          <div className="ai-prompt">
            {left}
            <em>{em}</em>
            {right}
          </div>
          <p>{tool.hero.subtitle}</p>
          <div className="ai-actions">
            <button className="ai-go" onClick={start}>
              {tool.hero.primaryCta}　→
            </button>
            <a href={j ? "#job-find" : "#interactive-tool"}>
              {tool.hero.secondaryCta} ↘
            </a>
          </div>
          <div className="ai-trust">
            {(j ? u.jt : u.trust).split(" / ").map((s: string) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </div>
        <div className="ai-deck">
          <div className="ai-paper">
            <i>✦</i>
            {j ? (
              <div className="ai-example">
                <small>{u.sample}</small>
                <strong>{u.jobTip}</strong>
                <div>
                  {[25, 50, 25].map((n, i) => (
                    <span
                      key={n}
                      style={{ width: n + "%", background: colors[i] }}
                    />
                  ))}
                </div>
                {[a.bucketDelegatable, a.bucketReview, a.bucketCore].map(
                  (s, i) => (
                    <label key={s}>
                      <b style={{ background: colors[i] }} />
                      {s}
                      <strong>{[25, 50, 25][i]}%</strong>
                    </label>
                  ),
                )}
                <small>{u.jobNote}</small>
              </div>
            ) : (
              <button onClick={() => dialog.current?.showModal()}>
                <picture>
                  <img
                    src={src}
                    alt={u.sample + " · " + (all ? u.all : tool.hero.h1)}
                  />
                </picture>
              </button>
            )}
          </div>
          {j ? (
            <a href="#try">{u.tryTitle} ↓</a>
          ) : (
            <>
              <div className="ai-switch">
                {u.sample}
                {[u.one, u.all].map((x, i) => (
                  <button
                    key={x}
                    aria-pressed={all === !!i}
                    onClick={() => setAll(!!i)}
                  >
                    {x}
                  </button>
                ))}
              </div>
              <button
                className="ai-big"
                onClick={() => dialog.current?.showModal()}
              >
                ⤢　{u.zoom}
              </button>
              <dialog
                ref={dialog}
                aria-label={u.sample}
                onClick={() => dialog.current?.close()}
              >
                <button aria-label={shared.shareCard.closeBtn}>×</button>
                <picture>
                  <img src={src} alt={tool.hero.h1} />
                </picture>
              </dialog>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
export function Demo({ tool, shared: s }: Props) {
  const k = kinds[tool.slug],
    u = s.suite,
    [i, set] = useState(0),
    j = s.jobUi;
  const shape = Object.values(s.faceShapeUi.shapes) as {
    name: string;
    glasses: string;
  }[];
  const labels: string[] =
    k === "balance"
      ? Object.values(s.proportionsUi.metricNames)
      : k === "shape"
        ? shape.map((a) => a.name)
        : k === "age"
          ? [i ? u.hide : u.reveal]
          : k === "job"
            ? [j.bucketDelegatable, j.bucketReview, j.bucketCore]
            : [
                "#FFAD98",
                "#F7D98C",
                "#8FD6C1",
                "#7CB8E8",
                "#BE82A5",
                "#35536E",
              ];
  return (
    <section className="fm-section ai-demo" id="try">
      <div>
        <small>{u.sample}</small>
        <h2>{k === "age" ? u.guess : u.tryTitle}</h2>
        <p>
          {k === "shape"
            ? shape[i].glasses
            : k === "job"
              ? u.jobDemo.split(" / ")[i]
              : k === "color"
                ? u.colorTip
                : tool.hero.inputRequirements[0]}
        </p>
        <div className="ai-chips">
          {labels.map((x, n) => (
            <button
              key={n}
              aria-label={x}
              aria-pressed={n === i}
              style={k === "color" ? { background: x, width: 42 } : undefined}
              onClick={() => set(k === "age" ? 1 - i : n)}
            >
              {k === "color" ? "" : x}
            </button>
          ))}
        </div>
      </div>
      {k === "job" ? (
        <strong style={{ color: colors[i] }}>
          {[25, 50, 25][i]}%<small>{labels[i]}</small>
        </strong>
      ) : (
        <div
          className="ai-demo-img"
          style={{ background: k === "color" ? labels[i] : "#e0ebfa" }}
        >
          <picture>
            <img
              alt={u.sample}
              src="/ai-suite/samples/sample-portrait-warm.webp"
            />
          </picture>
          {k === "balance" && (
            <svg viewBox="0 0 300 400">
              <path
                stroke="#fff"
                strokeWidth="2"
                fill="none"
                d={
                  [
                    "M150 61V230",
                    "M85 132H215M102 118V145M134 118V145M165 118V145M197 118V145",
                    "M107 64H193M88 117H212M94 171H206M134 228H166",
                    "M89 153H211M150 62V227",
                    "M88 150H212M105 194H195",
                  ][i]
                }
              />
            </svg>
          )}
          {k === "shape" && <span>{shape[i].name}</span>}
          {k === "age" && <span>{i ? "24–32" : "?"}</span>}
        </div>
      )}
    </section>
  );
}
