import { IqReferenceCurveGraphic } from "./IqScoreDistribution";

export function IqAccuracyChart({ correct, total, correctCount, accuracy, correctLabel, accuracyLabel }: {
  correct: number | null;
  total: number;
  correctCount: string;
  accuracy: string;
  correctLabel: string;
  accuracyLabel: string;
}) {
  const fraction = correct !== null && correct >= 0 && correct <= total ? correct / total : null;
  return <figure>
    <div className="primary-value" data-testid="iq-correct-count">{correctCount}</div>
    <IqReferenceCurveGraphic fraction={fraction} ticks={[0, total / 4, total / 2, 3 * total / 4, total]}
      axisLabel={correctLabel} label={`${correctLabel} ${correctCount} · ${accuracyLabel} ${accuracy}`}
      chartTestId="iq-accuracy-chart" markerTestId="iq-accuracy-marker" />
  </figure>;
}
