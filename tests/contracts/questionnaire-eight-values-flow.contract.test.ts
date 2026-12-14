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

it("shares one localized nickname per direction and handles ties without picking a winner", () => {
  const neutral = compute(Array(70).fill("3"))!;
  const tie = { ...neutral, econ: { ...neutral.econ, percentage: 55 }, dipl: { ...neutral.dipl, percentage: 45 } };
  for (const lang of ["zh", "zh-TW", "en"] as const) {
    const cards = [cardCopy(lang, neutral), cardCopy(lang, tie)];
    for (const { axis } of axes) {
      for (const percentage of [40, 60]) {
        cards.push(
          cardCopy(lang, { ...neutral, [axis]: { ...neutral[axis], percentage, complement: 100 - percentage } }),
        );
      }
    }
    expect(new Set(cards.map((c) => c.name)).size).toBe(10);
    expect(new Set(cards.map((c) => c.line)).size).toBe(10);
  }
  expect(cardCopy("zh", compute(sampleChoices())!)).toEqual({ name: "主场队长", line: "我的主场，我来拍板。" });
});
