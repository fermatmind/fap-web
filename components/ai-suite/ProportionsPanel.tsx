import { ResultScoreRow } from "@/components/questionnaires/QuestionnaireResultPresentation";
import { roundedParts } from "../../lib/ai-suite/algorithms/proportions";
import React from "react";
import type { ProportionResult } from "../../lib/ai-suite/schemas/types";
import type { SharedContentPack } from "./types";

interface ProportionsPanelProps {
  highlight: string;
  onHighlight: (s: string) => void;
  result: ProportionResult;
  shared: SharedContentPack;
  onHairlineChange: (offset: number) => void;
}

export function ProportionsPanel({
  highlight,
  onHighlight,
  result,
  shared,
  onHairlineChange,
}: ProportionsPanelProps) {
  const t = shared.proportionsUi;

  return (
    <div className="fm-result-body" data-testid="panel-proportions">
      <div className="fm-hero-metric-card">
        <div className="fm-hero-metric-num" data-testid="harmony-index-value">
          {result.harmonyIndex}
        </div>
        <div>
          <div className="fm-hero-metric-title">{t.harmonyLabel}</div>
          <p className="fm-muted-sm">{t.harmonyScale}</p>
        </div>
      </div>

      {/* Hairline Calibration Slider */}
      <div className="fm-subcard">
        <div className="fm-row-between">
          <label htmlFor="fm-hairline-slider" className="fm-label-bold">
            {t.hairlineLabel}
          </label>
          <span
            className={`fm-pill ${result.hairlineMode === "approximate" ? "fm-pill-warn" : "fm-pill-ok"}`}
            data-testid="hairline-mode-badge"
          >
            {result.hairlineMode === "approximate"
              ? t.hairlineApproxBadge
              : t.hairlineAdjustedBadge}
          </span>
        </div>
        <div className="fm-slider-row">
          <input
            id="fm-hairline-slider"
            type="range"
            min={-0.15}
            max={0.22}
            step={0.01}
            value={result.hairlineOffsetRatio}
            onChange={(e) => onHairlineChange(Number(e.target.value))}
          />
          {result.hairlineMode === "user-adjusted" && (
            <button
              type="button"
              className="fm-btn fm-btn-ghost fm-btn-sm"
              onClick={() => onHairlineChange(0)}
            >
              {t.hairlineReset}
            </button>
          )}
        </div>
      </div>

      {/* Explainable Sub-Scores */}
      <div className="fm-subcard">
        <h4 className="fm-subcard-title">{t.subScoresHeading}</h4>
        <div className="fm-metric-list">
          {result.subScores.map((item) => (
            <ResultScoreRow
              key={item.id}
              label={
                <button
                  className="ai-feature"
                  aria-pressed={highlight === item.id}
                  onClick={() =>
                    onHighlight(highlight === item.id ? "" : item.id)
                  }
                >
                  {t.metricNames[item.id]}
                  {item.isApproximate ? " *" : ""} ↗
                </button>
              }
              value={item.score + " / 100"}
              score={item.score}
              min={0}
              max={100}
              description={item.measuredRatio + " · " + item.referenceRange}
            />
          ))}
        </div>
      </div>

      {/* Thirds & Five-Eyes Breakdown */}
      <div className="fm-two-col">
        <div className="fm-subcard">
          <h4 className="fm-subcard-title">{t.thirdsHeading}</h4>
          <div className="fm-ratio-chips">
            {roundedParts(result.thirdsRatios).map((r, i) => (
              <div key={i} className="fm-ratio-chip">
                {r}%
              </div>
            ))}
          </div>
        </div>
        <div className="fm-subcard">
          <h4 className="fm-subcard-title">{t.fiveEyesHeading}</h4>
          <div className="fm-ratio-chips">
            {roundedParts(result.fiveEyesRatios).map((r, i) => (
              <div key={i} className="fm-ratio-chip">
                {r}%
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Actionable Styling Notes */}
      <div className="fm-subcard">
        <h4 className="fm-subcard-title">{t.stylingHeading}</h4>
        <ul className="fm-bullet-list">
          {result.adviceIds.map((id) => (
            <li key={id}>{t.adviceTexts[id] || id}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
