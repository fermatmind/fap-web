import React from "react";
import type { FaceShapeResult } from "../../lib/ai-suite/schemas/types";
import type { SharedContentPack } from "./types";

interface FaceShapePanelProps {
  result: FaceShapeResult;
  shared: SharedContentPack;
}

export function FaceShapePanel({ result, shared }: FaceShapePanelProps) {
  const t = shared.faceShapeUi;
  const primarySpec = t.shapes[result.primaryShape];
  const secondarySpec = t.shapes[result.secondaryShape];

  return (
    <div className="fm-result-body" data-testid="panel-face-shape">
      <div className="fm-hero-metric-card">
        <div>
          <div className="fm-muted-xs">{t.primaryLabel}</div>
          <div className="fm-hero-shape-name" data-testid="face-shape-primary">
            {primarySpec?.name || result.primaryShape}
          </div>
          <div className="fm-muted-sm">
            {t.secondaryLabel}: <strong>{secondarySpec?.name || result.secondaryShape}</strong>
          </div>
        </div>
      </div>

      {result.boundaryClose && (
        <div className="fm-alert-info" data-testid="face-shape-boundary-alert">
          {t.boundaryCloseNote}
        </div>
      )}

      {/* Rule-based match degree ranking */}
      <div className="fm-subcard">
        <p className="fm-muted-xs">{t.matchDegreeNote}</p>
        <div className="fm-metric-list">
          {result.ranking.map((entry) => (
            <div key={entry.shape} className="fm-metric-row">
              <div className="fm-row-between">
                <span>{t.shapes[entry.shape]?.name || entry.shape}</span>
                <strong>{entry.matchDegree}</strong>
              </div>
              <div className="fm-bar-track">
                <div className="fm-bar-fill fm-bar-teal" style={{ width: `${entry.matchDegree}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Measured ratios */}
      <div className="fm-subcard">
        <h4 className="fm-subcard-title">{t.ratiosHeading}</h4>
        <div className="fm-kv-grid">
          <div className="fm-kv-item">
            <span>{t.ratioLabels.lengthToCheekbone}</span>
            <strong>{result.ratios.lengthToCheekbone}</strong>
          </div>
          <div className="fm-kv-item">
            <span>{t.ratioLabels.foreheadToCheekbone}</span>
            <strong>{result.ratios.foreheadToCheekbone}</strong>
          </div>
          <div className="fm-kv-item">
            <span>{t.ratioLabels.jawToCheekbone}</span>
            <strong>{result.ratios.jawToCheekbone}</strong>
          </div>
          <div className="fm-kv-item">
            <span>{t.ratioLabels.jawTaperAngleDeg}</span>
            <strong>{result.ratios.jawTaperAngleDeg}°</strong>
          </div>
        </div>
      </div>

      {/* Styling advice grid */}
      {primarySpec && (
        <div className="fm-subcard">
          <div className="fm-advice-grid">
            <div className="fm-advice-tile">
              <div className="fm-label-bold">{t.adviceLabels.hair}</div>
              <p>{primarySpec.hair}</p>
            </div>
            <div className="fm-advice-tile">
              <div className="fm-label-bold">{t.adviceLabels.glasses}</div>
              <p>{primarySpec.glasses}</p>
            </div>
            <div className="fm-advice-tile">
              <div className="fm-label-bold">{t.adviceLabels.neckline}</div>
              <p>{primarySpec.neckline}</p>
            </div>
            <div className="fm-advice-tile">
              <div className="fm-label-bold">{t.adviceLabels.earrings}</div>
              <p>{primarySpec.earrings}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
