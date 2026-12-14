import { badges } from "@/components/questionnaires/values/badges";
import { expect, it } from "vitest";
import {
  axes,
  cardCopy,
  compute,
  contributions,
  entry,
  focus,
  sampleChoices,
} from "@/components/questionnaires/values/model";
import { entertainmentAdPlacement } from "@/lib/entertainment/adPlacement";
import { shouldSuppressAnalyticsForUrl } from "@/lib/tracking/privacy";

it("keeps all three 8values flows and public guides out of tracking and ads", () => {
  for (const lang of ["en", "zh", "zh-TW"] as const) {
    const path = entry(lang);
    for (const suffix of [
      "",
      "/take",
      ...axes.flatMap(({ positive, negative }) => ["/results/" + positive, "/results/" + negative]),
    ]) {
      expect(shouldSuppressAnalyticsForUrl(path + suffix)).toBe(true);
      expect(entertainmentAdPlacement(path + suffix, new URLSearchParams())).toBeNull();
    }
  }
});

it("reconciles every example contribution with the live four-axis score", () => {
  const choices = sampleChoices();
  expect(choices).toHaveLength(70);
  expect(compute(choices.slice(1))).toBeNull();
  const scores = compute(choices)!;
  const rows = choices.map((choice, i) => contributions(i, choice));
  expect(rows.filter((row) => row.filter((item) => item.weight !== 0).length > 1)).toHaveLength(36);
  axes.forEach(({ axis }, i) => {
    expect(rows.reduce((sum, row) => sum + row[i].points, 0)).toBe(scores[axis].sum);
    expect(scores[axis].percentage + scores[axis].complement).toBeCloseTo(100);
  });
  const neutral = compute(Array(70).fill("3"))!;
  expect(focus(neutral)).toBe(-1);
  expect(
    focus({ ...neutral, econ: { ...neutral.econ, percentage: 55 }, dipl: { ...neutral.dipl, percentage: 45 } }),
  ).toBe(-2);
});

it("maps all 48 ordered pairs, eight single poles and two ties to distinct localized cards", () => {
  const point = (...values: number[]) => {
    const chart = compute(Array(70).fill("3"))!;
    axes.forEach(({ axis }, i) => {
      chart[axis].percentage = values[i] ?? 50;
      chart[axis].complement = 100 - chart[axis].percentage;
    });
    return chart;
  };
  const cards = [];
  for (let first = 0; first < 8; first++) {
    const values = Array(4).fill(50);
    values[first >> 1] = first % 2 ? 30 : 70;
    for (let second = 0; second < 8; second++) {
      if (second >> 1 === first >> 1) continue;
      const pair = values.slice();
      pair[second >> 1] = second % 2 ? 45 : 55;
      cards.push(point(...pair));
    }
  }
  for (let first = 0; first < 8; first++) {
    const single = Array(4).fill(50);
    single[first >> 1] = first % 2 ? 30 : 70;
    cards.push(point(...single));
  }
  cards.push(point(70, 30), point());
  for (const lang of ["zh", "zh-TW", "en"] as const) {
    const rows = cards.map((c, i) => {
      const role = cardCopy(lang, c);
      expect(role.code).toBe("8V-" + String(i + 1).padStart(2, "0"));
      expect(badges[role.code]).toBeDefined();
      return role;
    });
    for (const field of ["name", "line", "reading"] as const) expect(new Set(rows.map((r) => r[field])).size).toBe(58);
    expect(new Set(rows.map((r) => badges[r.code])).size).toBe(58);
  }
  expect(cardCopy("zh", point(70, 54.9)).code).toBe("8V-49");
  expect(cardCopy("zh", point(70, 60, 40)).code).toBe("8V-49");
  expect(cardCopy("zh", point(50, 50, 50, 49.9)).code).toBe("8V-56");
  expect(cardCopy("zh", compute(sampleChoices())!)).toMatchObject({
    code: "8V-15",
    name: "世界漫游者",
    line: "地图上有边界，好奇心没有。",
  });
});

import { markerX } from "@/components/questionnaires/values/Poster";
import examples from "@/components/questionnaires/values/examples.json";

it.each([
  [0, 560],
  [25, 430],
  [50, 300],
  [75, 170],
  [100, 40],
])("places a left share of %i at x=%i", (left, x) => {
  expect(markerX(100 - left)).toBeCloseTo(x);
});
it("reproduces all gallery roles from complete sample ballots", () => {
  expect(Object.keys(examples)).toHaveLength(58);
  expect(examples["8V-15"]).toBe(sampleChoices().join(""));
  for (const [code, picks] of Object.entries(examples)) {
    const scores = compute(picks.split(""))!;
    for (const lang of ["zh", "zh-TW", "en"] as const) expect(cardCopy(lang, scores).code).toBe(code);
  }
});
import { axisSummary, band } from "@/components/questionnaires/values/model";
it("selects the largest contribution on the net side first and distinguishes cancellation from neutrality", () => {
  expect(axisSummary([-10, 6, 6]).indices).toEqual([1, 0]);
  expect(axisSummary([10, -6, -6]).indices).toEqual([1, 0]);
  expect(axisSummary([-10, 10]).indices).toEqual([1, 0]);
  expect(axisSummary([0, 0]).indices).toEqual([]);
  expect(axisSummary([0, -5, -10]).indices).toEqual([2]);
  const vectors = sampleChoices().map((choice, i) => contributions(i, choice));
  for (const [j, expected] of [
    [2, [18, 6]],
    [3, [56, 54]],
  ] as const)
    expect(axisSummary(vectors.map((row) => row[j].points)).indices.map((i) => i + 1)).toEqual(expected);
  expect([50, 60, 60.1, 75, 75.1, 90, 90.1, 100].map((n) => band("zh", n))).toEqual([
    "接近中点",
    "接近中点",
    "偏向一端",
    "偏向一端",
    "偏向较明显",
    "偏向较明显",
    "接近端点",
    "接近端点",
  ]);
});
