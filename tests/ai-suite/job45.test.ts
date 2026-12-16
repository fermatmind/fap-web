import { describe, it, expect } from "vitest";
import { translator } from "../../components/ai-suite/job45/i18n";
import { localizedPreset } from "../../components/ai-suite/job45/presets";
import { getQuestion } from "../../components/ai-suite/job45/model";
import copy from "../../components/ai-suite/job45/copy.json";
import {
  axes,
  calculate,
  answer,
  order,
  forms,
  roundParts,
  portions,
  adjust,
  type Task,
  type Answers,
  branch,
} from "../../components/ai-suite/job45/model";
import top from "../../components/ai-suite/job45/top.json";
import directory from "../../content/ai-suite/job-index.json";
import { readFileSync } from "node:fs";
const q = (v: string) => Array.from(v, (s) => s.charCodeAt(0) - 65);
const ans = (v: string) => Object.fromEntries(q(v).map((n, i) => [i + 1, n]));
const tasks = (w: number[]): Task[] =>
  w
    .map((weight, i) => ({
      title: "示例",
      kind: forms[i],
      weight,
      id: String(i),
    }))
    .filter((x) => x.weight);
const samples: [number[], string, number, number][] = [
  [[70, 20, 0, 10, 0, 0], "DDCABBABC", 82.86666667, 33.33333333],
  [[0, 15, 25, 20, 0, 40], "BCBADDDDD", 29.17777778, 100],
  [[0, 0, 10, 0, 90, 0], "CBDDDCBCD", 6.56666667, 89.66666667],
  [[20, 45, 35, 0, 0, 0], "CDDACDCCC", 82.95555556, 73.33333333],
  [[0, 20, 25, 55, 0, 0], "BCCBDCDCC", 43.51666667, 85],
  [[0, 0, 25, 0, 75, 0], "CBCDDDDCD", 15.30555556, 100],
  [[15, 40, 35, 0, 0, 10], "CDCAD DCDD".replace(" ", ""), 70.15, 93.3333333],
];
describe("V4.5 full job", () => {
  it.each(samples)("validates axes for %j", (w, s, x, y) => {
    const r = calculate(tasks(w), 0, ans(s));
    expect(r.point).toBe(true);
    expect(r.low[0]).toBeCloseTo(x, 5);
    expect(r.low[1]).toBeCloseTo(y, 5);
  });
  it("decouples axes, protects communication cap and field gradient", () => {
    expect(axes([0, 0, 0, 100, 0, 0], q("DDDDDDDDD"))).toEqual([30, 100]);
    expect(
      axes([0, 0, 0, 0, 100, 0], q("AAAD BBAAA".replace(" ", "")))[1],
    ).toBeCloseTo(77.66667);
  });
  it("does not classify rounded scores", () => {
    const r = calculate(tasks([53, 0, 0, 0, 47, 0]), 0, ans("DDDBAAAAA"));
    expect(r.low[0]).toBeLessThan(50);
    expect(Math.round(r.low[0])).toBe(50);
    expect(r.near).toBe(true);
  });
  it("allows a project lead but flags self review", () => {
    for (const n of [0, 1, 2, 3])
      expect(
        calculate(tasks([75, 0, 0, 0, 0, 25]), 0, { ...ans("DDCAAAAAA"), 8: n })
          .point,
      ).toBe(n >= 2);
  });
  it("suppresses conflicts and unknown hours", () => {
    for (const w of [
      [0, 0, 40, 0, 60, 0],
      [0, 0, 40, 60, 0, 0],
      [0, 0, 40, 0, 0, 60],
    ])
      expect(calculate(tasks(w), 0, ans(samples[0][1])).point).toBe(false);
    const r = (u: number) =>
      calculate(tasks(samples[0][0]), u, ans(samples[0][1]));
    expect(r(20).range).toBe(true);
    expect(r(30).range).toBe(false);
    expect(r(-1).point).toBe(false);
    expect(calculate(tasks(samples[0][0]), 0, ans("EDCABBABC")).range).toBe(
      true,
    );
  });
  it("drops orphaned answers", () => {
    let a: Answers = { 13: 2, 10: 1, 11: 2 };
    a = answer(a, 13, 4);
    expect(branch(a)).toBe("独立");
    expect(a[10]).toBeUndefined();
    expect(a[11]).toBeUndefined();
    expect(order(answer(a, 10, 4))).toHaveLength(15);
    expect(order({ 13: 1, 10: 4 })).toHaveLength(16);
  });
  it("allocates quick shares and allows concentration", () => {
    const t = tasks([3, 2, 0, 1, 1, 0]);
    expect(roundParts(portions(t, 0))).toEqual([43, 29, 14, 14]);
    expect(roundParts(portions(adjust(t, 0, 75, 10), 10).concat(10))[0]).toBe(
      75,
    );
  });
  it("checks every prelabel against the original task", () => {
    const d = JSON.parse(
      readFileSync("public/ai-suite/job-tasks/zh.json", "utf8"),
    );
    expect(Object.keys(top)).toHaveLength(100);
    expect(directory.filter((r) => !(r.slug in top))).toHaveLength(946);
    let total = 0;
    for (const [key, [code, rows]] of Object.entries(top)) {
      expect(code).toMatch(/^[DWRCFS]+$/);
      expect(rows).toHaveLength(code.length);
      expect(rows).toEqual(d[key].rows.map((r: string[]) => r[1]));
      total += code.length;
    }
    expect(total).toBe(541);
  });
});

describe("Production job reports", () => {
  it.each(["zh", "zh-TW", "en"] as const)(
    "matches every directory entry in %s",
    (lang) => {
      const raw = readFileSync(
        "public/ai-suite/job-tasks/" + lang + ".json",
        "utf8",
      );
      const data = JSON.parse(raw);
      expect(raw).not.toContain("for the shared criteria.");
      expect(Object.keys(data)).toHaveLength(1046);
      expect(
        directory.every(
          ({ slug }) =>
            data[slug]?.rows?.length &&
            data[slug].rows.every(
              (row: string[]) => row.length === 4 && row.every(Boolean),
            ) &&
            Array.isArray(data[slug].duties),
        ),
      ).toBe(true);
    },
  );
  it.each([0, 1, 2, 3, 4, 5])(
    "localizes question paths for setting %i",
    (v) => {
      const a = { 13: v, 10: 1 };
      for (const id of order(a)) {
        const [q, options] = getQuestion(id, a);
        for (const key of [q, ...options]) {
          expect(Object.hasOwn(copy, key)).toBe(true);
          expect(translator("en")(key)).not.toMatch(/[一-龥]/);
          expect(translator("zh-TW")(key).length).toBeGreaterThan(0);
        }
      }
    },
  );
  it("checks accounting activities across languages and leaves unknown tasks open", () => {
    const key = "accountants-and-auditors";
    for (const lang of ["en", "zh-TW"] as const) {
      const rows: string[][] = JSON.parse(
        readFileSync("public/ai-suite/job-tasks/" + lang + ".json", "utf8"),
      )[key].rows;
      expect(
        rows.slice(0, 3).map((r) => localizedPreset(lang, key, r[1])),
      ).toEqual(["D", "D", "R"]);
      expect(localizedPreset(lang, key, "unmatched")).toBeUndefined();
    }
  });
});
