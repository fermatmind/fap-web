import { expect } from "vitest";

const immutable = /\.(type|id|personId|evidenceId|code|number|tone|variant|kind|role|style|placement|subtitlePlacement)$|\.aliases\.\d+$/;
export function compareFlagshipFields(source: unknown, target: unknown, lang: "zh" | "en" | "zh-TW", key = "landing") {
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
  expect(numbers(target), key).toEqual(numbers(source));
  for (const symbol of ["÷", "×", "−", "≈", "=", "SMD", "MSCEIT", "TEIQue"])
    expect(target.split(symbol).length, key).toBe(source.split(symbol).length);
}

export function expectFlagshipFaq(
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

export function expectScoreExample(copy: string, question: string, option: string, points: number) {
  const quotes = Array.from(copy.matchAll(/“([^”]+)”|「([^」]+)」/g));
  expect(quotes.map(match => match[1] ?? match[2])).toEqual([question, option]);
  const choice = quotes[1];
  const after = copy.slice(choice.index! + choice[0].length);
  const score = after.match(/^\s*(?:scores\s+|[记記]\s*)(\d+)(?=\s*分|[.。]$|$)/);
  expect(score?.[1]).toBe(String(points));
}
