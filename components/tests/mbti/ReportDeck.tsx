"use client";

import { landingPortraits } from "@/content/tests/iq-master/entries/media";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkle } from "lucide-react";
import { mbtiFunctionStacks } from "@/lib/mbti/landingTypeDynamics";
import {
  mbtiLandingAxes,
  type MbtiLandingPublicSample,
} from "@/lib/mbti/landingReportPreview";
import type { Copy, Language } from "./copy";

const types = ["ISFJ", "INTP", "ENFJ"] as const;
export function ReportDeck({
  sample,
  t,
  lang,
}: {
  lang: Language;
  t: Copy["deck"];
  sample: MbtiLandingPublicSample & { atScore?: number };
}) {
  const portraits = [
    ["ISFJ", t.isfjName, t.isfjStory],
    ["INTP", t.intpName, t.intpStory],
    ["ENFJ", t.enfjName, t.enfjStory],
  ];
  const mbtiLandingChapters = [t.traits, t.career, t.growth, t.relationships];
  const labels = [t.energy, t.information, t.decision, t.structure, t.identity];
  const axes = [...mbtiLandingAxes, ["AT", "A", "T", t.identity] as const];
  const stories = [t.isfjScore, t.intpScore, t.enfjScore];

  const [active, setActive] = useState(0);
  const [chapter, setChapter] = useState(0);
  const [axis, setAxis] = useState<number | null>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const scores = [
    [...sample.scores, sample.atScore],
    [30, 34, 68, 48, 46],
    [86, 36, 28, 68, 59],
  ];
  const select = (i: number) => {
    setActive((i + types.length) % types.length);
    setChapter(0);
    setAxis(null);
  };
  return (
    <aside
      lang={lang}
      id="result-examples"
      aria-label={t.preview}
      aria-roledescription={t.carousel}
      className="fm-mbti-deck-deck"
      onKeyDown={(event) => {
        if ((event.target as HTMLElement).closest("article")) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          select(active + (event.key === "ArrowLeft" ? -1 : 1));
        }
      }}
    >
      <h2 className="fm-mbti-deck-sr">{t.heading}</h2>
      <div
        className="fm-mbti-deck-stage"
        onTouchStart={(e) => {
          const t = e.touches[0];
          start.current =
            e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
        }}
        onTouchCancel={() => {
          start.current = null;
        }}
        onTouchEnd={(e) => {
          const from = start.current;
          start.current = null;
          if (!from) return;
          const dx = e.changedTouches[0].clientX - from.x;
          if (
            Math.abs(dx) > 42 &&
            Math.abs(dx) > 1.6 * Math.abs(e.changedTouches[0].clientY - from.y)
          )
            select(active + (dx < 0 ? 1 : -1));
        }}
      >
        {types.map((type, i) => {
          const position = (i - active + 3) % 3;
          const [, name, line] = portraits.find(([code]) => code === type)!;
          const rows = axes.map(([key, a, b], n) => {
            const value = scores[i][n];
            if (typeof value !== "number") return null;
            return (
              <button
                type="button"
                onClick={() => setAxis(axis === n ? null : n)}
                aria-pressed={axis === n}
                data-axis={key}
                key={key}
                className="fm-mbti-deck-row"
                title={t.clarity + Math.abs(2 * value - 100)}
              >
                <span>{labels[n]}</span>
                <b data-win={value > 50}>
                  {a} {value}%
                </b>
                <span className="fm-mbti-deck-meter" aria-hidden="true">
                  <i style={{ width: value + "%" }} />
                </span>
                <b data-win={value < 50}>
                  {100 - value}% {b}
                </b>
                <span className="fm-mbti-deck-sr">
                  {t.clarity} {Math.abs(2 * value - 100)}
                </span>
              </button>
            );
          });
          const code = i === 0 ? sample.code : type;
          return (
            <article
              key={type}
              data-type-card={type}
              className="fm-mbti-deck-card"
              data-place={position}
              aria-hidden={position !== 0}
              inert={position !== 0}
            >
              <div className="fm-mbti-deck-brand">
                <Sparkle size={16} fill="currentColor" /> FermatMind <i />{" "}
                <span>{i ? t.example : t.sample}</span> 0{i + 1}
              </div>
              <div className="fm-mbti-deck-identity">
                <div>
                  <strong>{code}</strong>
                  <h3>{name}</h3>
                  <p>{line}</p>
                </div>
                <div className="fm-mbti-deck-art">
                  <Sparkle className="fm-mbti-deck-star" size={26} fill="currentColor" />
                  <Image
                    src={landingPortraits.mbti.src(type)} alt={landingPortraits.mbti.alt}
                    width={360}
                    height={520}
                    sizes="(max-width: 550px) 145px, 210px"
                    loading={i === 0 ? "eager" : "lazy"}
                    draggable={false}
                  />
                </div>
              </div>
              <div className="fm-mbti-deck-graph">
                <ul aria-label={t.preferenceScores}>
                  {rows.slice(0, 4).map((row, n) => (
                    <li key={axes[n][0]}>{row}</li>
                  ))}
                </ul>
                {rows[4]}
                <div className="fm-mbti-deck-stack" aria-live="polite">
                  {axis === null ? (
                    <>
                      {t.stack}{" "}
                      <strong>{mbtiFunctionStacks[type].join(" · ")}</strong>
                    </>
                  ) : (
                    <>
                      {axes[axis][0] === "AT" ? t.additional : labels[axis]}{" "}
                      <strong>
                        {axes[axis][1]} / {axes[axis][2]} {t.clarityLabel}{" "}
                        {Math.abs(2 * (scores[i][axis] ?? 50) - 100)}
                      </strong>
                    </>
                  )}
                </div>
              </div>
              {i === 0 ? (
                <>
                  <div className="fm-mbti-deck-tabs" role="group" aria-label={t.chapters}>
                    {mbtiLandingChapters.map((label, j) => (
                      <button
                        key={label}
                        type="button"
                        aria-pressed={j === chapter}
                        aria-controls="mbti-sample-chapter"
                        onClick={() => setChapter(j)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <div
                    id="mbti-sample-chapter"
                    className="fm-mbti-deck-excerpt"
                    aria-live="polite"
                  >
                    {sample.chapters.map((text, j) => (
                      <p hidden={j !== chapter} key={j}>
                        {text}
                      </p>
                    ))}
                  </div>
                </>
              ) : (
                <div className="fm-mbti-deck-demo">
                  <strong>{t.scores}</strong>
                  <p>{stories[i]}</p>
                </div>
              )}
              <Link
                prefetch={false}
                className="fm-mbti-deck-more"
                href={`/${lang}/reports/samples/mbti`}
              >
                {i ? t.openSample : t.openFull} <ArrowUpRight size={17} />
              </Link>
            </article>
          );
        })}
      </div>
      <div className="fm-mbti-deck-controls" role="group" aria-label={t.controls}>
        {types.map((type, i) => (
          <button
            key={type}
            type="button"
            aria-label={
              (i === 0 ? sample.code : type) +
              " · " +
              portraits.find(([code]) => code === type)![1]
            }
            aria-pressed={active === i}
            onClick={() => select(i)}
          />
        ))}
      </div>
      <span aria-live="polite" className="fm-mbti-deck-sr">
        {active + 1} / 3 · {types[active]}
      </span>
    </aside>
  );
}
