import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { analyzePersonalColor } from "../../lib/ai-suite/algorithms/colorAnalysis";
import { classifyFaceShape } from "../../lib/ai-suite/algorithms/faceShape";
import { computeProportions } from "../../lib/ai-suite/algorithms/proportions";
import { validateLocaleParity } from "../../lib/ai-suite/registry/i18n";
import {
  ALL_AI_SUITE_SLUGS,
  buildProductionSeoMetadata,
  PRODUCTION_LOCALES,
} from "../../lib/ai-suite/registry/tools";
import { scoreJobAssessment } from "../../lib/ai-suite/scoring/jobAssessment";
import {
  createUnavailableAgeResult,
  interpretAgeBracketOutput,
} from "../../lib/ai-suite/vision/ageEstimator";
import type { FaceMetrics, FacePoint } from "../../lib/ai-suite/schemas/types";

const WORKTREE = path.resolve(process.cwd());
const CONTENT_ROOT = path.join(WORKTREE, "content", "ai-suite");

function makeSyntheticMetrics(overrides?: Partial<FaceMetrics>): FaceMetrics {
  const lm: FacePoint[] = Array.from({ length: 478 }, () => ({
    x: 0.5,
    y: 0.5,
    z: 0,
  }));
  lm[10] = { x: 0.5, y: 0.2, z: 0 };
  lm[152] = { x: 0.5, y: 0.8, z: 0 };
  lm[234] = { x: 0.28, y: 0.5, z: 0 };
  lm[454] = { x: 0.72, y: 0.5, z: 0 };
  lm[103] = { x: 0.31, y: 0.28, z: 0 };
  lm[332] = { x: 0.69, y: 0.28, z: 0 };
  lm[172] = { x: 0.33, y: 0.68, z: 0 };
  lm[397] = { x: 0.67, y: 0.68, z: 0 };
  lm[168] = { x: 0.5, y: 0.4, z: 0 };
  lm[2] = { x: 0.5, y: 0.6, z: 0 };
  lm[205] = { x: 0.38, y: 0.55, z: 0 };
  lm[425] = { x: 0.62, y: 0.55, z: 0 };
  lm[468] = { x: 0.41, y: 0.42, z: 0 };
  lm[473] = { x: 0.59, y: 0.42, z: 0 };
  lm[33] = { x: 0.36, y: 0.42, z: 0 };
  lm[133] = { x: 0.45, y: 0.42, z: 0 };
  lm[362] = { x: 0.55, y: 0.42, z: 0 };
  lm[263] = { x: 0.64, y: 0.42, z: 0 };

  return {
    imageToken: "test_token_1",
    imageWidth: 600,
    imageHeight: 800,
    landmarks: lm,
    bbox: { x: 0.28, y: 0.2, width: 0.44, height: 0.6 },
    quality: {
      ok: true,
      blockingIssue: null,
      warnings: [],
      faceCount: 1,
      faceWidthRatio: 0.44,
      yawDeg: 0.5,
      pitchDeg: 0.2,
      rollDeg: 0.1,
      meanLuma: 150,
      clippedWhiteRatio: 0,
      clippedBlackRatio: 0,
      occlusionHeuristicScore: 0,
      occlusionHeuristicNote: "ok",
    },
    foreheadWidth: 0.29,
    cheekboneWidth: 0.33,
    jawWidth: 0.26,
    faceLengthApprox: 0.45,
    interpupillaryDist: 0.14,
    leftEyeWidth: 0.068,
    rightEyeWidth: 0.068,
    noseWidth: 0.08,
    mouthWidth: 0.13,
    leftTempleGap: 0.06,
    rightTempleGap: 0.06,
    foreheadTopY: 0.2,
    browMidY: 0.4,
    noseBaseY: 0.6,
    chinY: 0.8,
    midlineX: 0.5,
    symmetryErrorMean: 0.02,
    inferenceMs: 18,
    ...overrides,
  };
}

describe("AI Suite i18n parity (en.master.json as single source of truth)", () => {
  const dirs = ["shared", ...ALL_AI_SUITE_SLUGS];
  for (const dir of dirs) {
    for (const loc of ["zh", "zh-TW", "pseudo-xx"] as const) {
      it(`${dir}: ${loc}.json matches en.master.json keys, types, arrays, placeholders, and stable IDs`, () => {
        const master = JSON.parse(
          fs.readFileSync(
            path.join(CONTENT_ROOT, dir, "en.master.json"),
            "utf8",
          ),
        );
        const candidate = JSON.parse(
          fs.readFileSync(path.join(CONTENT_ROOT, dir, `${loc}.json`), "utf8"),
        );
        const issues = validateLocaleParity(master, candidate);
        expect(issues).toEqual([]);
      });
    }
  }
});

describe("Proposed production SEO metadata (canonical, hreflang, x-default, pseudo-xx exclusion)", () => {
  for (const slug of ALL_AI_SUITE_SLUGS) {
    for (const locale of PRODUCTION_LOCALES) {
      const section =
        slug === "will-ai-replace-my-job" ? "tests" : "tests/explore";
      it(`builds reciprocal production metadata for /${locale}/${section}/${slug}`, () => {
        const file = locale === "en" ? "en.master.json" : `${locale}.json`;
        const pack = JSON.parse(
          fs.readFileSync(path.join(CONTENT_ROOT, slug, file), "utf8"),
        );
        const meta = buildProductionSeoMetadata(
          locale,
          slug,
          pack.seo.title,
          pack.seo.description,
        );

        expect(meta.canonical).toBe(
          `https://fermatmind.com/${locale}/${section}/${slug}`,
        );
        expect(meta.alternates.en).toBe(
          `https://fermatmind.com/en/${section}/${slug}`,
        );
        expect(meta.alternates["zh-CN"]).toBe(
          `https://fermatmind.com/zh/${section}/${slug}`,
        );
        expect(meta.alternates["zh-TW"]).toBe(
          `https://fermatmind.com/zh-TW/${section}/${slug}`,
        );
        expect(meta.alternates["x-default"]).toBe(
          `https://fermatmind.com/en/${section}/${slug}`,
        );
        expect(meta.robots).toBe("index, follow");
        expect(JSON.stringify(meta)).not.toContain("pseudo-xx");
      });
    }
  }

  it("strictly rejects pseudo-xx in production metadata builder", () => {
    expect(() =>
      buildProductionSeoMetadata(
        // @ts-expect-error testing runtime rejection
        "pseudo-xx",
        "ai-attractiveness-test",
        "t",
        "d",
      ),
    ).toThrow(/PSEUDO_OR_INVALID_PRODUCTION_LOCALE/);
  });
});

describe("Vision algorithms & scoring contracts", () => {
  it("proportions: deterministic, labels approximate hairline, switches to user-adjusted on offset", () => {
    const m = makeSyntheticMetrics();
    const r1 = computeProportions(m, 0);
    const r2 = computeProportions(m, 0);
    expect(r1).toEqual(r2);
    expect(r1.hairlineMode).toBe("approximate");
    expect(
      r1.subScores.find((s) => s.id === "facial-thirds")?.isApproximate,
    ).toBe(true);

    const rAdj = computeProportions(m, 0.08);
    expect(rAdj.hairlineMode).toBe("user-adjusted");
    expect(
      rAdj.subScores.find((s) => s.id === "facial-thirds")?.isApproximate,
    ).toBe(false);
  });

  it("face shape: ranks all 6 shapes and flags close boundaries", () => {
    const m = makeSyntheticMetrics();
    const res = classifyFaceShape(m);
    expect(res.ranking).toHaveLength(6);
    expect(res.primaryShape).toBe("oval");
    expect(res.ratios.lengthToCheekbone).toBeGreaterThan(1.2);
  });

  it("color analysis: supports WB toggle and manual eyedropper override", () => {
    const m = makeSyntheticMetrics();
    const w = 100;
    const h = 100;
    const rgba = new Uint8ClampedArray(w * h * 4);
    for (let i = 0; i < w * h; i++) {
      rgba[i * 4] = 220;
      rgba[i * 4 + 1] = 175;
      rgba[i * 4 + 2] = 140;
      rgba[i * 4 + 3] = 255;
    }
    const autoRes = analyzePersonalColor({
      rgba,
      width: w,
      height: h,
      metrics: m,
      wbCorrected: true,
    });
    expect(autoRes.hairSamplingNote).toBe("landmark-heuristic");
    expect(autoRes.adjacentCandidates).toHaveLength(2);

    const manualRes = analyzePersonalColor({
      rgba,
      width: w,
      height: h,
      metrics: m,
      wbCorrected: false,
      manualPoints: { hair: { x: 0.5, y: 0.1 } },
    });
    expect(manualRes.hairSamplingNote).toBe("manual");
    expect(manualRes.wbCorrected).toBe(false);
  });

  it("age estimator: interprets 8-bracket age-only probabilities and supports unavailable fallback", () => {
    const res = interpretAgeBracketOutput(
      "t1",
      [0.01, 0.01, 0.02, 0.08, 0.72, 0.1, 0.04, 0.02],
      42,
    );
    expect(res.status).toBe("ready");
    expect(res.brackets).toHaveLength(8);
    expect(res.rangeMin).toBeLessThanOrEqual(res.centerEstimate);
    expect(res.rangeMax).toBeGreaterThanOrEqual(res.centerEstimate);
    expect("gender" in res).toBe(false);

    const unavail = createUnavailableAgeResult("t1", "MODEL_OFFLINE");
    expect(unavail.status).toBe("unavailable");
  });

  it("job assessment: 4 distinct profiles always sum to 100% and adapt actions", () => {
    const highRepetition = scoreJobAssessment(
      {
        q1_standard_templates: 4,
        q2_data_formatting: 4,
        q3_first_drafts: 4,
        q4_summarize_docs: 4,
        q5_error_verification: 1,
        q6_domain_judgment: 1,
        q7_conflict_negotiation: 0,
        q8_trust_relationships: 0,
        q9_physical_onsite: 0,
        q10_realtime_adaptation: 0,
        q11_signoff_liability: 0,
        q12_ambiguous_goals: 0,
      },
      "operations-admin",
    );

    const highAccountability = scoreJobAssessment(
      {
        q1_standard_templates: 1,
        q2_data_formatting: 1,
        q3_first_drafts: 1,
        q4_summarize_docs: 1,
        q5_error_verification: 4,
        q6_domain_judgment: 4,
        q7_conflict_negotiation: 3,
        q8_trust_relationships: 3,
        q9_physical_onsite: 1,
        q10_realtime_adaptation: 2,
        q11_signoff_liability: 4,
        q12_ambiguous_goals: 4,
      },
      "finance-legal",
    );

    const onsiteCollab = scoreJobAssessment(
      {
        q1_standard_templates: 0,
        q2_data_formatting: 0,
        q3_first_drafts: 0,
        q4_summarize_docs: 0,
        q5_error_verification: 2,
        q6_domain_judgment: 2,
        q7_conflict_negotiation: 4,
        q8_trust_relationships: 4,
        q9_physical_onsite: 4,
        q10_realtime_adaptation: 4,
        q11_signoff_liability: 3,
        q12_ambiguous_goals: 2,
      },
      "trades-onsite",
    );

    const sameOccVariantA = scoreJobAssessment(
      {
        q1_standard_templates: 4,
        q2_data_formatting: 4,
        q3_first_drafts: 3,
        q4_summarize_docs: 3,
        q5_error_verification: 2,
        q6_domain_judgment: 1,
        q7_conflict_negotiation: 0,
        q8_trust_relationships: 0,
        q9_physical_onsite: 0,
        q10_realtime_adaptation: 0,
        q11_signoff_liability: 1,
        q12_ambiguous_goals: 1,
      },
      "software-data",
    );

    const sameOccVariantB = scoreJobAssessment(
      {
        q1_standard_templates: 0,
        q2_data_formatting: 0,
        q3_first_drafts: 1,
        q4_summarize_docs: 1,
        q5_error_verification: 4,
        q6_domain_judgment: 4,
        q7_conflict_negotiation: 4,
        q8_trust_relationships: 4,
        q9_physical_onsite: 1,
        q10_realtime_adaptation: 2,
        q11_signoff_liability: 4,
        q12_ambiguous_goals: 4,
      },
      "software-data",
    );

    for (const r of [
      highRepetition,
      highAccountability,
      onsiteCollab,
      sameOccVariantA,
      sameOccVariantB,
    ]) {
      expect(r.delegatableDraftPct + r.humanReviewPct + r.humanCorePct).toBe(
        100,
      );
      expect(r.actionIds.length).toBeGreaterThanOrEqual(3);
    }

    expect(highRepetition.delegatableDraftPct).toBeGreaterThan(
      highAccountability.delegatableDraftPct,
    );
    expect(onsiteCollab.humanCorePct).toBeGreaterThan(
      highRepetition.humanCorePct,
    );
    expect(sameOccVariantA.delegatableDraftPct).toBeGreaterThan(
      sameOccVariantB.delegatableDraftPct,
    );
    expect(sameOccVariantA.actionIds).not.toEqual(sameOccVariantB.actionIds);
  });
});

it("rejects corrupt age predictions instead of fabricating an age", () => {
  for (const raw of [
    [],
    Array(8).fill(0),
    [1, 0, 0, 0, 0, 0, 0, NaN],
    [-1, 1, 1, 0, 0, 0, 0, 0],
    Array(9).fill(0.1),
  ]) {
    expect(interpretAgeBracketOutput("invalid", raw, 1).status).toBe(
      "unavailable",
    );
  }
});

import { JOB_QUESTIONS as items } from "../../lib/ai-suite/scoring/jobAssessment";
const sheet = (values: number[]) =>
  Object.fromEntries(items.map((q, i) => [q.id, values[i]]));
it("rejects missing, empty and invalid answers", () => {
  for (const v of [
    [],
    Array(12).fill(0),
    Array(12).fill(5),
    Array(12).fill(-1),
    Array(12).fill(0.5),
  ])
    expect(() => scoreJobAssessment(sheet(v))).toThrow();
});
it("normalizes means, not group lengths; job labels don't change scores", () => {
  const a = sheet([1, 1, 1, 1, 2, 2, 1, 1, 1, 1, 1, 1]);
  for (const key of ["software-data", "finance-legal"]) {
    const r = scoreJobAssessment(a, key);
    expect([r.delegatableDraftPct, r.humanReviewPct, r.humanCorePct]).toEqual([
      25, 50, 25,
    ]);
  }
});
it("every non-empty group combination sums to 100", () => {
  for (let x = 0; x <= 4; x++)
    for (let y = 0; y <= 4; y++)
      for (let z = 0; z <= 4; z++) {
        if (!x && !y && !z) continue;
        const r = scoreJobAssessment(
          sheet([x, x, x, x, y, y, z, z, z, z, z, z]),
        );
        expect(r.delegatableDraftPct + r.humanReviewPct + r.humanCorePct).toBe(
          100,
        );
      }
});
