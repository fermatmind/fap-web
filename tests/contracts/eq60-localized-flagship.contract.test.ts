import { compareFlagshipFields as compare, expectFlagshipFaq, expectScoreExample } from "./helpers/flagship";
import { describe, expect, it, vi } from "vitest";
import { eqEditions } from "@/content/tests/flagship/eq60";
import { eqUi } from "@/content/tests/flagship/eq60/ui";
import * as en from "@/content/tests/flagship/eq60/sample.en";
import * as tw from "@/content/tests/flagship/eq60/sample.zh-TW";
import * as zh from "@/content/tests/flagship/eq60/sample";
import { validateEqLanding } from "@/lib/tests/flagshipValidation";

const samples = { zh, en, "zh-TW": tw };
type Lang = keyof typeof samples;
const content = (l: Lang) => ({ ...eqEditions[l], ...samples[l] });
describe("EQ60 localized content", () => {
  for (const l of ["zh", "en", "zh-TW"] as const) it(l, () => {
    const { chapters, faq } = eqEditions[l];
    validateEqLanding(chapters, faq, l);
    compare(content("zh"), content(l), l);
    expect(Object.keys(eqUi[l])).toEqual(Object.keys(eqUi.zh));
    const terms = { zh: ["免费", "质量反馈", "付费", "无需订阅"], en: ["free", "quality feedback", "Paying cannot", "No subscription"], "zh-TW": ["免費", "品質回饋", "付費", "無須訂閱"] };
    for (const term of terms[l]) expect(faq[1].answer).toContain(term);
    expect(samples[l].first.labels).toHaveLength(5);
    expect(samples[l].axes.map(a => [a.raw,a.score])).toEqual([[58,109],[47,87],[54,101],[48,89]]);
  });
  it.each([
    ["missing", "hero", "intro", undefined],
    ["cards", "chapters", "length", 7],
    ["sample", "axes", "0.score", 99],
    ["source", "chapters", "1.blocks.0.nodes.0.source.href", ""],
    ["wrong route", "hero", "secondaryCta.href", "/zh/reports/samples/eq"],
    ["fallback", "faq", "0.answer", "中文"],
  ] as const)("rejects %s", (_, top, path, value) => {
    const changed = structuredClone(content("en"));
    const parts = path.split(".");
    const field = parts.pop()!;
    const parent = parts.reduce<object>((obj,k) => Reflect.get(obj,k), changed[top]);
    expect(Reflect.has(parent,field)).toBe(true);
    Reflect.set(parent,field,value);
    expect(() => compare(content("zh"),changed,"en")).toThrow();
  });
});

import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { EqFlagshipLanding } from "@/components/tests/flagship/EqFlagshipLanding";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

it.each(["zh", "zh-TW", "en"] as const)("renders the complete %s edition without hydration", locale => {
  const href = "/" + locale + "/tests/eq-test-emotional-intelligence-assessment/take";
  const html = renderToStaticMarkup(createElement(EqFlagshipLanding, {
    locale, faqAllowed: true, primaryCta: { href, label: "Start", unavailableLabel: "Unavailable", eventProperties: {} },
  }));
  const doc = new DOMParser().parseFromString(html, "text/html");
  const text = doc.body.textContent + Array.from(doc.querySelectorAll("[aria-label],[title],[alt]"), el =>
    ["aria-label","title","alt"].map(k => el.getAttribute(k)).join(" ")).join(" ");
  if (locale === "en") expect(text).not.toMatch(/[、，。]|\p{Script=Han}/u);
  if (locale === "zh-TW") expect(text).not.toMatch(/[测态标图语维绪觉应评题写调见选间]/u);
  expect(doc.querySelectorAll("h1")).toHaveLength(1);
  expect(doc.querySelectorAll("h2")).toHaveLength(13);
  expect(doc.querySelectorAll("[data-assessment-slot-nav] a")).toHaveLength(13);
  expect(doc.querySelectorAll('[role="tab"]')).toHaveLength(3);
  expect(doc.querySelector("#eq-first")?.textContent).toEqual(samples[locale].first.question);
  const urls = new Set(Array.from(doc.links, a => a.getAttribute("href")!));
  expect(urls.has(href)).toBe(true);
  expect([...urls].filter(x => x.startsWith("/")).length).toBeLessThanOrEqual(30);
  for (const url of urls) {
    if (url.startsWith("#")) expect(doc.getElementById(url.slice(1)), url).toBeTruthy();
    if (url.startsWith("/") && !(locale === "zh" && url === "/"))
      expect(url === "/" + locale || url.startsWith("/" + locale + "/"), url).toBe(true);
  }
  const { chapters, faq } = eqEditions[locale];
  const wall = chapters[5].blocks[0];
  for (const { personId, evidenceId } of wall.items)
    expect(urls.has('/' + locale + '/tests/explore/global-history-quiz/results/' + personId + '#' + evidenceId)).toBe(true);
  expectFlagshipFaq(doc, faq, 3);
});

const intervalLabels = {
  zh: ["训练前与训练结束时相比", "训练前与后续随访时相比", "训练组与对照组 · 27 项", "同组训练前后 · 50 项"],
  "zh-TW": ["訓練前與訓練結束時相比", "訓練前與後續追蹤時相比", "訓練組與對照組 · 27 項", "同組訓練前後 · 50 項"],
  en: ["Before training vs. end of training", "Before training vs. follow-up", "Training vs. control · 27 studies", "Before vs. after · 50 studies"],
};

// Mehler et al., Table 2. Keep each time point or comparison tied to its interval.
it.each(["zh", "zh-TW", "en"] as const)("binds %s labels to their estimates and limits", locale => {
  const { chapters } = eqEditions[locale];
  const estimates = [chapters[7], chapters[11]].flatMap(ch =>
    ch.blocks.flatMap(b => b.type === "evidenceIntervals" ? b.data.map(d => [d.label, d.value, d.low, d.high]) : []),
  );
  const labels = intervalLabels[locale];
  expect(estimates).toEqual([
    [labels[0], 0.6, 0.21, 0.98],
    [labels[1], 0.97, 0.42, 1.52],
    [labels[2], 0.47, 0.31, 0.62],
    [labels[3], 0.44, 0.29, 0.59],
  ]);
  const scoreCopy = JSON.stringify(chapters[6]);
  const first = samples[locale].first;
  const example = chapters[6].blocks[0].items[1].text;
  expectScoreExample(example, first.question, first.labels[3], 4);
  expect(scoreCopy).toContain({ zh: "质量反馈", "zh-TW": "品質回饋", en: "quality feedback" }[locale]);
  for (const axis of samples[locale].axes) {
    expect(100 + 15 * ((axis.raw - 53.5) / 7.5)).toBe(axis.score);
  }
});
