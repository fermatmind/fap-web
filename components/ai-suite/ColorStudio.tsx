import React from "react";
import type {
  ColorAnalysisResult,
  TwelveSeasonId,
} from "../../lib/ai-suite/schemas/types";
import type { SharedContentPack } from "./types";

interface ColorStudioProps {
  onDrape: (s: string) => void;
  result: ColorAnalysisResult;
  shared: SharedContentPack;
  portraitUrl: string;
  activeEyedropper: "skin" | "iris" | "hair" | null;
  onSelectEyedropper: (target: "skin" | "iris" | "hair" | null) => void;
  onToggleWb: (corrected: boolean) => void;
  onResetColor: () => void;
  onSelectSeason: (season: TwelveSeasonId) => void;
}

export function ColorStudio({
  onDrape,
  result,
  shared,
  portraitUrl,
  activeEyedropper,
  onSelectEyedropper,
  onToggleWb,
  onResetColor,
  onSelectSeason,
}: ColorStudioProps) {
  const t = shared.colorUi;
  const [[now, previous], pair] = React.useState<string[]>([]);
  React.useEffect(() => {
    pair([]);
  }, [result]);
  React.useEffect(() => onDrape(now || ""), [now, onDrape]);
  const choose = (hex: string) => pair(([a]) => [hex, a]);

  const candidateList: TwelveSeasonId[] = [
    result.recommendedTwelveSeason,
    ...result.adjacentCandidates.filter(
      (c) => c !== result.recommendedTwelveSeason,
    ),
  ];

  return (
    <div className="fm-result-body" data-testid="panel-color">
      {/* Low confidence daylight warning */}
      {result.confidence === "low" && (
        <div className="fm-alert-warn" data-testid="color-low-confidence">
          {t.lowConfidenceWarning}
        </div>
      )}

      {/* White-balance & Ambient Cast Bar */}
      {/* Season Read + Drape Ring + Candidate Switcher */}
      <div className="fm-subcard">
        <div className="fm-drape-stage">
          <div
            className="fm-drape-ring"
            style={{
              background:
                now ||
                `conic-gradient(${result.palette.primary.join(", ")}, ${result.palette.accent.join(", ")}, ${result.palette.primary[0]})`,
            }}
          >
            <picture>
              <img src={portraitUrl} alt="" className="fm-drape-avatar" />
            </picture>
          </div>
          <div className="fm-drape-info">
            {now && <b>{now} </b>}
            {previous && (
              <button
                className="fm-btn fm-btn-secondary"
                onClick={() => choose(previous)}
              >
                {shared.suite.last} {previous}
              </button>
            )}
            <div className="fm-muted-xs">
              {t.primarySeasonLabel}:{" "}
              <strong>{t.seasons4[result.primarySeason]}</strong>
            </div>
            <div
              className="fm-hero-shape-name"
              data-testid="color-active-season"
            >
              {t.seasons12[result.activeTwelveSeason]}
            </div>
            <div className="fm-muted-xs" style={{ marginTop: 8 }}>
              {t.candidatesLabel}
            </div>
            <div
              className="fm-btn-group"
              style={{ marginTop: 6, flexWrap: "wrap" }}
            >
              {candidateList.map((seasonId) => (
                <button
                  key={seasonId}
                  type="button"
                  className={`fm-btn fm-btn-sm ${
                    result.activeTwelveSeason === seasonId
                      ? "fm-btn-primary"
                      : "fm-btn-ghost"
                  }`}
                  data-testid={`btn-season-${seasonId}`}
                  onClick={() => onSelectSeason(seasonId)}
                >
                  {t.seasons12[seasonId]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Swatch Rows */}
        <div className="fm-palette-groups">
          {[
            { label: t.palettePrimary, colors: result.palette.primary },
            { label: t.paletteNeutral, colors: result.palette.neutral },
            { label: t.paletteAccent, colors: result.palette.accent },
            { label: t.paletteCaution, colors: result.palette.caution },
          ].map((grp) => (
            <div key={grp.label} className="fm-palette-row">
              <div className="fm-muted-xs">{grp.label}</div>
              <div className="fm-palette-chips">
                {grp.colors.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    aria-pressed={hex === now}
                    onClick={() => {
                      choose(hex);
                      document
                        .querySelector(".fm-drape-stage")
                        ?.scrollIntoView({ block: "center" });
                    }}
                    className="fm-color-tile"
                  >
                    <span
                      className="fm-color-box"
                      style={{ backgroundColor: hex }}
                    />
                    <span>{hex}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <details className="ai-adjust">
        <summary>{shared.suite.adjust}</summary>{" "}
        <div className="fm-subcard">
          <div className="fm-row-between fm-wrap-gap">
            <div>
              <div className="fm-label-bold">{t.castLabel}</div>
              <div className="fm-muted-sm">
                {t.castLevels[result.ambientCastSeverity]} ·{" "}
                {t.castTints[result.ambientCastTint]}
              </div>
            </div>
            <div className="fm-btn-group">
              <button
                type="button"
                className={`fm-btn fm-btn-sm ${!result.wbCorrected ? "fm-btn-primary" : "fm-btn-ghost"}`}
                data-testid="btn-wb-before"
                onClick={() => onToggleWb(false)}
              >
                {t.wbBefore}
              </button>
              <button
                type="button"
                className={`fm-btn fm-btn-sm ${result.wbCorrected ? "fm-btn-primary" : "fm-btn-ghost"}`}
                data-testid="btn-wb-after"
                onClick={() => onToggleWb(true)}
              >
                {t.wbAfter}
              </button>
              <button
                type="button"
                className="fm-btn fm-btn-sm fm-btn-ghost"
                data-testid="btn-color-reset"
                onClick={onResetColor}
              >
                {t.wbReset}
              </button>
            </div>
          </div>
        </div>
        {/* Interactive Swatch Calibration */}
        <div className="fm-subcard">
          <h4 className="fm-subcard-title">{t.eyedropperHeading}</h4>
          <div className="fm-swatch-picker-grid">
            {(["skin", "iris", "hair"] as const).map((key) => {
              const sw = result[key];
              const active = activeEyedropper === key;
              return (
                <button
                  key={key}
                  type="button"
                  className={`fm-swatch-card${active ? " is-active" : ""}`}
                  data-testid={`btn-eyedropper-${key}`}
                  onClick={() => onSelectEyedropper(active ? null : key)}
                >
                  <span
                    className="fm-swatch-dot"
                    style={{ backgroundColor: sw.hex }}
                  />
                  <span className="fm-swatch-meta">
                    <strong>{t.eyedropperTargets[key]}</strong>
                    <span className="fm-muted-xs">
                      {sw.hex} · L*{sw.lab.l} a*{sw.lab.a} b*{sw.lab.b}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
          <p className="fm-muted-xs" style={{ marginTop: 8 }}>
            {result.hairSamplingNote !== "manual" && t.hairHeuristicNote}
          </p>
        </div>
        {/* Three Separated Axes */}
        <div className="fm-subcard">
          <h4 className="fm-subcard-title">{t.axesHeading}</h4>
          <div className="fm-metric-list">
            <div className="fm-metric-row">
              <div className="fm-row-between">
                <span>{t.axisUndertone}</span>
                <strong>
                  {result.axes.undertoneWarmth > 0
                    ? `+${result.axes.undertoneWarmth}`
                    : result.axes.undertoneWarmth}
                </strong>
              </div>
              <div className="fm-bar-track">
                <div
                  className="fm-bar-fill"
                  style={{
                    width: `${Math.round((result.axes.undertoneWarmth + 100) / 2)}%`,
                  }}
                />
              </div>
            </div>
            <div className="fm-metric-row">
              <div className="fm-row-between">
                <span>{t.axisValue}</span>
                <strong>{result.axes.valueDepth} / 100</strong>
              </div>
              <div className="fm-bar-track">
                <div
                  className="fm-bar-fill fm-bar-teal"
                  style={{ width: `${result.axes.valueDepth}%` }}
                />
              </div>
            </div>
            <div className="fm-metric-row">
              <div className="fm-row-between">
                <span>{t.axisChroma}</span>
                <strong>{result.axes.chromaClarity} / 100</strong>
              </div>
              <div className="fm-bar-track">
                <div
                  className="fm-bar-fill fm-bar-gold"
                  style={{ width: `${result.axes.chromaClarity}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </details>
    </div>
  );
}
