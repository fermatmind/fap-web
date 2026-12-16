import React from "react";
import { interpolate } from "../../lib/ai-suite/registry/i18n";
import { getVerifiedExternalSiteLinks } from "../../lib/ai-suite/registry/tools";
import type {
  AgeEstimateResult,
  AiSuiteLocale,
} from "../../lib/ai-suite/schemas/types";
import type { SharedContentPack } from "./types";

interface AgeResultProps {
  locale: AiSuiteLocale;
  result: AgeEstimateResult;
  shared: SharedContentPack;
  realAgeInput: string;
  onRealAgeChange: (val: string) => void;
  onRetryAge: () => void;
}

export function AgeResult({
  locale,
  result,
  shared,
  realAgeInput,
  onRealAgeChange,
  onRetryAge,
}: AgeResultProps) {
  const t = shared.ageUi;
  const links = getVerifiedExternalSiteLinks(locale);

  if (result.status !== "ready") {
    return (
      <div className="fm-result-body" data-testid="panel-age-unavailable">
        <div className="fm-alert-warn">
          <strong>{t.unavailableTitle}</strong>
          <p>{t.unavailableBody}</p>
          {result.errorMessage && (
            <p className="fm-muted-xs">{result.errorMessage}</p>
          )}
          <button
            type="button"
            className="fm-btn fm-btn-secondary fm-btn-sm"
            data-testid="btn-retry-age"
            onClick={onRetryAge}
          >
            {shared.errors.retryBtn}
          </button>
        </div>
      </div>
    );
  }

  const parsedRealAge = Number(realAgeInput);
  const hasValidRealAge =
    realAgeInput.trim().length > 0 &&
    Number.isFinite(parsedRealAge) &&
    parsedRealAge >= 1 &&
    parsedRealAge <= 115;
  const ageDiff = hasValidRealAge
    ? result.centerEstimate - Math.round(parsedRealAge)
    : null;

  return (
    <div className="fm-result-body" data-testid="panel-age">
      <div className="fm-hero-metric-card">
        <div className="fm-hero-metric-num" data-testid="age-range-value">
          {result.rangeMin}–{result.rangeMax}
        </div>
        <div>
          <div className="fm-hero-metric-title">
            {t.rangeLabel} ({t.yearsUnit})
          </div>
          <p className="fm-muted-sm">
            {t.centerLabel}:{" "}
            <strong>
              {result.centerEstimate} {t.yearsUnit}
            </strong>
          </p>
        </div>
      </div>

      {/* Optional local real-age comparison */}
      <div className="fm-subcard">
        <label htmlFor="fm-real-age-input" className="fm-label-bold">
          {t.realAgeLabel}
        </label>
        <div className="fm-slider-row" style={{ marginTop: 8 }}>
          <input
            id="fm-real-age-input"
            type="number"
            min={1}
            max={115}
            value={realAgeInput}
            placeholder={t.realAgePlaceholder}
            className="fm-text-input"
            data-testid="input-real-age"
            onChange={(e) => onRealAgeChange(e.target.value)}
          />
          {ageDiff !== null && (
            <span className="fm-pill fm-pill-ok" data-testid="real-age-diff">
              {ageDiff === 0
                ? t.diffSame
                : ageDiff < 0
                  ? interpolate(t.diffYounger, { n: Math.abs(ageDiff) })
                  : interpolate(t.diffOlder, { n: ageDiff })}
            </span>
          )}
        </div>
      </div>

      {/* 8-Bracket Distribution */}
      <div className="fm-subcard">
        <details>
          <summary>{t.bracketsHeading}</summary>
          <p>
            {result.modelId} ({result.modelLicense})
          </p>
          <div className="fm-metric-list">
            {result.brackets.map((b) => {
              const pct = Math.round(b.probability * 100);
              return (
                <div key={b.label} className="fm-metric-row">
                  <div className="fm-row-between">
                    <span>
                      {b.label} {t.yearsUnit}
                    </span>
                    <strong>{pct}%</strong>
                  </div>
                  <div className="fm-bar-track">
                    <div
                      className="fm-bar-fill fm-bar-teal"
                      style={{ width: `${Math.max(2, pct)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </details>
      </div>

      {/* Disclaimer & verified Mental Age cross-link */}
      <div className="fm-alert-info">
        <p>{t.disclaimer}</p>
        <a
          href={links.mentalAge}
          className="fm-inline-link"
          rel="noopener noreferrer"
        >
          {t.mentalAgeCta}
        </a>
      </div>
    </div>
  );
}
