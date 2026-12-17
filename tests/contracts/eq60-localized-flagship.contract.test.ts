import { describe, expect, it, vi } from "vitest";
import { eqEditions } from "@/content/tests/flagship/eq60";
import { eqUi } from "@/content/tests/flagship/eq60/ui";
import * as en from "@/content/tests/flagship/eq60/sample.en";
import * as tw from "@/content/tests/flagship/eq60/sample.zh-TW";
import * as zh from "@/content/tests/flagship/eq60/sample";
import { validateEqLanding } from "@/lib/tests/flagshipValidation";


const immutable = /\.(type|id|personId|evidenceId|code|number|tone|variant|kind|role|style|placement|subtitlePlacement)$|\.aliases\.\d+$/;
function compareFlagshipFields(source: unknown, target: unknown, lang: "zh" | "en" | "zh-TW", key = "landing") {
  if (source && typeof source === "object") {
    if (!target || typeof target !== "object" || Array.isArray(source) !== Array.isArray(target)) throw Error(key);
    expect(Object.keys(target).sort(), key).toEqual(Object.keys(source).sort());
    for (const [k, value] of Object.entries(source)) compareFlagshipFields(value, Reflect.get(target, k), lang, key + "." + k);
    return;
  }
  if (typeof source !== "string" || immutable.test(key) || !source || /^https:|^[#/]/.test(source)) {
    const expected = typeof source === "string" && lang !== "zh" ?
      (source === "/" ? "/" + lang : source.replace(/^\/zh\//, "/" + lang + "/")) : source;
    expect(target, key).toEqual(expected);
    return;
  }
  if (typeof target !== "string" || !target.trim() || /TODO|FIXME|lorem ipsum/i.test(target)) throw Error(key);
  if (lang === "en" && /\p{Script=Han}/u.test(target)) throw Error(key);
  if (lang === "zh-TW" && /测|调|评|绪|题|说|觉|样|导|标|维|应|发|练|问|择|反馈|樣張|默認|質量|視頻|軟件|鏈接/.test(target)) throw Error(key);
  const numbers = (text: string) => text.match(/\d+(?:\.\d+)?%?/g)?.sort() ?? [];
  // English states the item count in the intro. Localized leads name EQ60.
  if (key === "landing.hero.titleSuffix.text" && lang === "en") {
    expect(target).toBe("— How do you handle");
    expect(numbers(source)).toEqual(["60"]);
  } else if (key === "landing.chapters.1.lead" && lang !== "zh") {
    expect(target).toContain("EQ60");
    expect(numbers(target)).toEqual(["60"]);
    expect(numbers(source)).toEqual([]);
  } else {
    expect(numbers(target), key).toEqual(numbers(source));
  }
  for (const symbol of ["÷", "×", "−", "≈", "=", "SMD", "MSCEIT", "TEIQue"])
    expect(target.split(symbol).length, key).toBe(source.split(symbol).length);
}

function expectFlagshipFaq(
  doc: Document,
  faq: readonly { question: string; answer: string }[],
  openCount: number,
  allowed = true,
) {
  const visible = Array.from(doc.querySelectorAll("#faq details"), (node,i) => {
    expect(node.hasAttribute("open")).toBe(i < openCount);
    return { question: node.querySelector("summary")?.textContent, answer: node.querySelector("p")?.textContent };
  });
  expect(visible).toEqual(faq);
  const ld = Array.from(doc.querySelectorAll('script[type="application/ld+json"]'), n => JSON.parse(n.textContent!))
    .flatMap(x => Array.isArray(x) ? x : [x])
    .flatMap(x => [x, ...(x["@graph"] ?? [])])
    .filter(x => x["@type"] === "FAQPage");
  expect(ld).toHaveLength(allowed ? 1 : 0);
  if (!allowed) return;
  expect(ld[0].mainEntity.map((q: { name: string; acceptedAnswer: { text: string } }) =>
    ({ question: q.name, answer: q.acceptedAnswer.text }))).toEqual(visible);
}

function expectScoreExample(copy: string, question: string, option: string, points: number) {
  const quotes = Array.from(copy.matchAll(/“([^”]+)”|「([^」]+)」/g));
  expect(quotes.map(match => match[1] ?? match[2])).toEqual([question, option]);
  const choice = quotes[1];
  const after = copy.slice(choice.index! + choice[0].length);
  const score = after.match(/^\s*(?:scores\s+|[记記]\s*)(\d+)(?=\s*分|[.。]$|$)/);
  expect(score?.[1]).toBe(String(points));
}

const samples = { zh, en, "zh-TW": tw };
type Lang = keyof typeof samples;
const content = (l: Lang) => ({ ...eqEditions[l], ...samples[l] });
describe("EQ60 localized content", () => {
  for (const l of ["zh", "en", "zh-TW"] as const) it(l, () => {
    const { chapters, faq } = eqEditions[l];
    validateEqLanding(chapters, faq, l);
    compareFlagshipFields(content("zh"), content(l), l);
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
    expect(() => compareFlagshipFields(content("zh"),changed,"en")).toThrow();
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
  if (locale === "en") {
    expect(doc.querySelector("h1")?.textContent).toBe("Free EQ Test — How do you handle emotions under pressure?");
    expect(text).toContain("60-question emotional intelligence test");
  }
  const count = 15;
  expect(doc.querySelectorAll("h2")).toHaveLength(count);
  const toc = Array.from(doc.querySelectorAll("[data-assessment-slot-nav] a"));
  expect(toc).toHaveLength(count);
  expect(toc.map(a=>a.getAttribute("href"))).toEqual(Array.from(doc.querySelectorAll("h2"), h=>"#"+h.closest("section[id]")?.id));
  if (locale === "zh") {
    const sections = Array.from(doc.querySelectorAll("[data-assessment-slot]"));
    expect(toc.map(a => a.getAttribute("href"))).toEqual(sections.map(section => "#" + section.id));
    expect(toc.every(a => /^.{1,18}$/u.test(a.textContent ?? ""))).toBe(true);
    const first = sections[0];
    expect(first.id).toBe("how-it-works");
    expect(first.textContent).toContain("为什么要做情商测试？");
    expect(first.querySelectorAll("ul > li")).toHaveLength(4);
    expect(first.querySelectorAll("figure svg")).toHaveLength(1);
    expect(first.querySelectorAll("details, aside")).toHaveLength(0);
    expect(Array.from(first.querySelectorAll("li a"), a => a.getAttribute("href"))).toEqual([
      "#eq-start", "#eq-scoring", "#trio-exploration", "/zh/reports/samples/eq",
    ]);
  }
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
  expectFlagshipFaq(doc, faq, 2);
  expect(doc.querySelectorAll("#faq details a")).toHaveLength(8);
  expect(doc.querySelectorAll("#faq #trio-faq-heading")).toHaveLength(1);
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

it.each([
  "“Wrong Item” “Agree” scores 4.",
  "“Item” “Agree” is option 4, scores 3.",
  "“Another item” “Agree” scores 4.",
  "“Item” “Disagree” scores 4.",
  "“Item” “Agree” scores 14.",
  "“Item” “Agree” scores 3. The next option scores 4.",
])("rejects a mismatched scoring example %s", copy => {
  expect(() => expectScoreExample(copy, "Item", "Agree", 4)).toThrow();
});

it("keeps the estimate with its comparison, even if the page totals match", () => {
  const source = { control: "SMD 0.47", before: "SMD 0.44" };
  expect(() => compareFlagshipFields(source, { control: source.before, before: source.control }, "en")).toThrow();
  expect(() => compareFlagshipFields(source, { ...source, control: "SMD 0.47%" }, "en")).toThrow();
});

it("checks visible answers, schema eligibility and graph duplicates", () => {
  const faq = [{ question: "Q", answer: "A" }];
  const node = { "@type": "FAQPage", mainEntity: [{ name: "Q", acceptedAnswer: { text: "A" } }] };
  const doc = new DOMParser().parseFromString(
    '<section id="faq"><details open><summary>Q</summary><p>A</p></details></section>', "text/html");
  expectFlagshipFaq(doc, faq, 1, false);
  const script = doc.createElement("script");
  script.type = "application/ld+json";
  doc.body.append(script);
  script.textContent = JSON.stringify({ "@graph": [node] });
  expectFlagshipFaq(doc, faq, 1);
  expect(() => expectFlagshipFaq(doc, faq, 1, false)).toThrow();
  expect(() => expectFlagshipFaq(doc, [{ question: "Q", answer: "B" }], 1)).toThrow();
  script.textContent = JSON.stringify([node, { "@graph": [node] }]);
  expect(() => expectFlagshipFaq(doc, faq, 1)).toThrow();
});
