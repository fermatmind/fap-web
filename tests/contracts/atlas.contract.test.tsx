import { it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { Practice } from "@/components/encyclopedia/atlas/Practice";
import { profile, code, scale } from "@/components/encyclopedia/atlas/math";
import { atlas } from "@/lib/encyclopedia/atlas";
import { loaders } from "@/components/encyclopedia/atlas/load";
import { encyclopediaSitemapEntries } from "@/lib/encyclopedia/sitemap";
it("uses the unrounded maximum only", () => {
  expect(profile(["80", "73.75", "70", "60"])?.map((x) => x.name)).toEqual([
    "D",
    "I",
  ]);
  expect(profile(["80", "73.7499", "70", "60"])).toHaveLength(1);
  expect(
    profile(["80", "80", "70", "60"])?.filter((x) => x.gap === 0),
  ).toHaveLength(2);
  expect(profile(["", "80", "70", "60"])).toBeNull();
});
it("validates the ordered interest triplet", () => {
  expect(code("iar")).toBe("IAR");
  for (const v of ["IIA", "XXS", "IA", "R I A"]) expect(code(v)).toBeNull();
});
it("inverts the normal model on explicit scales", () => {
  for (const sd of [15, 16, 24])
    for (const z of [-3, -2, -1, 0, 1, 2, 3]) {
      const r = scale(String(100 + sd * z), sd, false)!;
      expect(scale(String(r.pr), sd, true)?.score).toBeCloseTo(r.score, 4);
    }
  for (const v of ["34/52", "65%", "", "1e2"])
    expect(scale(v, 15, false)).toBeNull();
  for (const v of ["100", "0", "-1"]) expect(scale(v, 15, true)).toBeNull();
  for (const unit of [15, 16, 24]) {
    for (const v of ["99.990000000000001", "0.009999999999999999"])
      expect(scale(v, unit, true)).toBeNull();
    expect(
      scale(String(100 + 4 * unit) + ".00000000000001", unit, false),
    ).toBeNull();
    expect(
      scale(String(99 - 4 * unit) + ".99999999999999", unit, false),
    ).toBeNull();
    expect(scale("99.9900", unit, true)).not.toBeNull();
  }
  expect(scale("115", 15, false)?.pr).toBeCloseTo(84.134, 3);
});
it("keeps complete localized examples and alternates", async () => {
  const entries = encyclopediaSitemapEntries();
  for (const p of Object.keys(atlas))
    for (const l of ["zh", "zh-TW", "en"]) {
      const data = await loaders[l + p]();
      expect(data.rows.length).toBeGreaterThanOrEqual(2);
      expect(data.rows.every((r) => r.length === 3 && r.every(Boolean))).toBe(
        true,
      );
      const match = entries.filter((e) => e.loc.endsWith("/" + l + p));
      expect(match.length).toBe(1);
      expect(Object.keys(match[0].alternates)).toContain("x-default");
      expect(renderToStaticMarkup(<Practice {...data} />)).toContain("output");
    }
});
import { Example } from "@/components/encyclopedia/atlas/Example";
it("keeps the four component specimens readable without JavaScript", () => {
  for (const [title, action, check, figure] of [
    ["R", "20 分钟搭纸桥，提交承重记录", "检查折痕是否一致"],
    ["Ni / Ne", "提一个趋势或三个假设", "主持人要求发散时不能据此定型"],
    [
      "图形规律",
      "每行依次右移一格，第三行方形、圆形、空格",
      "填三角形",
      "○ △ □ △ □ ○ □ ○ ?",
    ],
    ["探索者", "临时改路线，为了自由还是求证？", "若只是道路封闭，先排除外因"],
  ]) {
    const html = renderToStaticMarkup(
      <Example title={title} steps={[action, check]} figure={figure} />,
    );
    expect(html).toContain(action);
    expect(html).toContain(check);
    if (figure) expect(html).toContain("figcaption");
  }
});
import { traditionalPath } from "@/lib/i18n/traditionalRoutes";
it("admits every Taiwan counterpart without admitting arbitrary suffixes", () => {
  for (const p of Object.keys(atlas)) {
    expect(traditionalPath("/zh-TW" + p)).toBe("/zh-TW" + p);
    expect(traditionalPath("/zh-TW" + p + "/invalid")).toBeNull();
  }
});
it("compares exact decimal gaps, including the full input precision", () => {
  const rejected: number[] = [];
  for (let n = 625; n <= 10000; n++) {
    const pair = [(n / 100).toFixed(2), ((n - 625) / 100).toFixed(2), "0", "0"];
    if (!profile(pair)?.some((x) => x.name === "I" && x.gap === 6.25))
      rejected.push(n);
  }
  expect(rejected).toEqual([]);
  for (const [input, count] of [
    ["63.9800", 2],
    ["63.9799", 1],
    ["63.9801", 2],
  ] as const) {
    expect(profile([input, "70.23", "30", "20"])).toHaveLength(count);
  }
  expect(profile(["80", "80.000000000000001", "0", "0"])).toEqual([
    { name: "I", gap: 0 },
    { name: "D", gap: 1e-15 },
  ]);
  expect(profile(["100.00000000000001", "1", "2", "3"])).toBeNull();
  expect(profile(["80", "75", "70", "65"])?.map((x) => x.name)).toEqual([
    "D",
    "I",
  ]);
});
