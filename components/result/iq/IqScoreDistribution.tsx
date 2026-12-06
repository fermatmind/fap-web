"use client";

import { useId } from "react";
import type { DisplayLocale, Locale } from "@/lib/i18n/locales";
import { assessmentChineseCopy } from "@/lib/tests/traditionalAssessmentDisplay";

const SCORE_TICKS = [55, 70, 85, 100, 115, 130, 145];
const SCORE_BASELINE = 213;
// Serialise at subpixel precision so differences in Math.exp across runtimes
// cannot change the server and browser SVG attributes.
const svgCurveY = (value: number) => value.toFixed(3);
const scoreX = (score: number) => 59 + (score - 55) * 312 / 90;
const curveY = (score: number) => SCORE_BASELINE - 7 - 184 * Math.exp(-0.5 * ((score - 100) / 13) ** 2);
const distributionPath = `M59 ${SCORE_BASELINE} L${Array.from({ length: 91 }, (_, index) => {
  const score = 55 + index;
  return `${scoreX(score)} ${svgCurveY(curveY(score))}`;
}).join(" L")} L371 ${SCORE_BASELINE}Z`;

export function IqReferenceCurveGraphic({ fraction, ticks, axisLabel, verticalLabel, label, chartTestId, markerTestId = "iq-score-marker" }: {
  fraction: number | null;
  ticks: number[];
  axisLabel: string;
  verticalLabel?: string;
  label: string;
  chartTestId?: string;
  markerTestId?: string;
}) {
  const id = useId();
  const distributionFill = `${id}-distribution`;
  const markerFill = `${id}-marker`;
  const position = fraction === null ? null : 55 + 90 * fraction;
  const markerX = position === null ? 0 : scoreX(position);
  const markerY = position === null ? 0 : curveY(position);
  const arrowTip = Math.max(12, markerY - 24);

  return (
    <svg viewBox="0 -28 424 288" className="mx-auto block w-full max-w-[424px]" role="img" aria-label={label} data-testid={chartTestId}>
        <defs>
          <linearGradient id={distributionFill}>
            <stop stopColor="#65c7ec" /><stop offset=".16" stopColor="#31b3de" />
            <stop offset=".27" stopColor="#006fae" /><stop offset=".34" stopColor="#56bce6" />
            <stop offset=".41" stopColor="#009dd0" /><stop offset=".50" stopColor="#0073b5" />
            <stop offset=".61" stopColor="#009dd0" /><stop offset=".68" stopColor="#55bce6" />
            <stop offset=".78" stopColor="#0078b7" /><stop offset=".88" stopColor="#31b3de" />
            <stop offset="1" stopColor="#65c7ec" />
          </linearGradient>
          <linearGradient id={markerFill}>
            <stop stopColor="#ff2400" /><stop offset=".62" stopColor="#ff9600" /><stop offset="1" stopColor="#ffdc00" />
          </linearGradient>
        </defs>
        <path d="M27 12V235H413" fill="none" stroke="#959b9f" strokeWidth="1.5" />
        <path d="M24 13L27 3l3 10z M410 232l10 3-10 3z" fill="#959b9f" />
        <path d={distributionPath} fill={`url(#${distributionFill})`} />
        {position !== null ? (
          <g transform={`translate(${markerX} 0)`} fill={`url(#${markerFill})`} data-testid={markerTestId}>
            <path d={`M-1.7 ${SCORE_BASELINE}V${svgCurveY(markerY + 5)}l3.4-7V${SCORE_BASELINE}z`} />
            <path d={`M-2.8 ${svgCurveY(arrowTip - 34)}h5.6v25h7l-9.8 11-9.8-11h7z`} />
          </g>
        ) : null}
        <g fill="var(--fm-text)" fontSize="12" fontWeight="700" textAnchor="middle">
          {ticks.map((tick, index) => <text key={tick} x={59 + 312 * index / (ticks.length - 1)} y="229">{tick}</text>)}
          <text x="215" y="253">{axisLabel}</text>
          {verticalLabel && <text x="13" y="122" transform="rotate(-90 13 122)">{verticalLabel}</text>}
        </g>
    </svg>
  );
}

export function ScoreDistribution({ score, locale, displayLocale, scoreLabel, showValue = true, showCaption = true }: {
  score: number | null; scoreLabel?: string | null; locale: Locale; displayLocale: DisplayLocale; showValue?: boolean; showCaption?: boolean;
}) {
  const zh = locale === "zh";
  const copy = (source: string, traditional: string) => assessmentChineseCopy(displayLocale, source, traditional);
  const chartLabel = zh
    ? copy("参考分布示意，显示范围55至145", "參考分布示意，顯示範圍55至145")
    : "Illustrative reference distribution, display range 55 to 145";
  return <figure className="m-0">
    {showValue && <div className="mb-3 text-[clamp(3rem,5vw,3.625rem)] leading-none font-bold tracking-tight tabular-nums" data-testid="iq-standard-score-value">{scoreLabel ?? score ?? "—"}</div>}
    <IqReferenceCurveGraphic fraction={score === null ? null : (score - 55) / 90}
      ticks={SCORE_TICKS} axisLabel="IQ" label={chartLabel}
      verticalLabel={zh ? copy("参考频率", "參考頻率") : "Reference frequency"} />
    {showCaption && <figcaption className="text-center text-sm text-[var(--fm-text-muted)]">{zh ? copy("参考分布示意", "參考分布示意") : "Illustrative reference distribution"}</figcaption>}
  </figure>;
}
