import type { AxisValues } from "@/content/tests/flagship/schema";
import sample from "@/lib/reports/fixed-samples/zh-enneagram_likert_105.json";

import english from "@/lib/reports/fixed-samples/en-enneagram_likert_105.json";

function readScores(vector: readonly { type: string; score_norm: number }[]): AxisValues<9> {
  if (
    vector.length !== 9 ||
    vector.some(
      (v, i) =>
        v.type !== String(i + 1) || !Number.isFinite(v.score_norm) || v.score_norm < 0 || v.score_norm > 100,
    )
  ) {
    throw new Error("Invalid Enneagram sample order or score");
  }
  return [
    vector[0].score_norm,
    vector[1].score_norm,
    vector[2].score_norm,
    vector[3].score_norm,
    vector[4].score_norm,
    vector[5].score_norm,
    vector[6].score_norm,
    vector[7].score_norm,
    vector[8].score_norm,
  ];
}
export const nineSampleScores = readScores(sample.enneagram_public_projection_v2.scores.all9_profile);
export const englishSampleScores = readScores(english.enneagram_public_projection_v2.scores.all9_profile);
