import hollandEnNav from "@/content/tests/iq-master/holland-nav.en.json";
import hollandTwNav from "@/content/tests/iq-master/holland-nav.zh-TW.json";
import careerEnNav from "@/content/tests/iq-master/career-nav.en.json";
import careerTwNav from "@/content/tests/iq-master/career-nav.zh-TW.json";
import hollandNav from "@/content/tests/iq-master/holland-nav.zh.json";
import { career94Delivery, validFlagshipLink } from "@/lib/tests/flagshipLinks";
import { validateCareer94, validPortraitEvidence, validateVisual } from "@/lib/tests/flagshipValidation";
import { getCoxEstimate } from "@/lib/entertainment/global-history/result-v2";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { createElement, Fragment } from "react";
import { render } from "@testing-library/react";
import ts from "typescript";
import { describe, expect, it, vi } from "vitest";
import { HollandFlagshipLanding } from "@/components/tests/flagship/HollandFlagshipLanding";
import { Career94FlagshipLanding } from "@/components/tests/flagship/Career94FlagshipLanding";
import { FlagshipFaqSchema } from "@/components/tests/flagship/FlagshipFaqSection";
import { hollandLandingContent } from "@/content/tests/flagship/holland";
import { career94ZhFlagship } from "@/content/tests/flagship/career94/zh";
import hollandStyles from "@/components/tests/holland-flagship.module.css";
import { globalHistoryPortraitPath, globalHistoryResultPath } from "@/lib/entertainment/global-history/config";
import { findHistoryPerson } from "@/lib/entertainment/global-history/people";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { career94FlagshipContent } from "@/lib/tests/career94Flagship";
import type { FlagshipBlock, FlagshipClosingCopy, FlagshipHeroCopy, StructuredChapters } from "@/content/tests/flagship/schema";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

const closesWithFourBlocks: FlagshipClosingCopy = career94ZhFlagship.closing;

function typeBoundary() {
  // @ts-expect-error A closing card must have a subtitle.
  const missingSubtitle: FlagshipClosingCopy = { title: "Title", trustBadges: ["A", "B", "C"] };
  // @ts-expect-error The closing card cannot append another link or fourth badge.
  const extraLink: FlagshipClosingCopy = { ...closesWithFourBlocks, extraLink: "/zh/sample" };
  // @ts-expect-error Four step cards cannot be assigned to a three-column band.
  const orphan: FlagshipBlock = { type: "cards", variant: "steps", columns: 3, items: Array(4) as [{ title: "1" }, { title: "2" }, { title: "3" }, { title: "4" }] };
  // @ts-expect-error The final slot is reserved for FAQ and the fixed closing card.
  const illegalFaq: StructuredChapters[12] = { ...career94ZhFlagship.chapters[12], blocks: [{ type: "links", items: [] }] };
  // @ts-expect-error New hero copies default to exactly three trust badges.
  const missingHeroBadge: FlagshipHeroCopy = { ...career94ZhFlagship.hero, trustBadges: ["A", "B"] };
  return [missingSubtitle, extraLink, orphan, illegalFaq, missingHeroBadge];
}

// The frozen Holland visuals keep their original markup and artwork.
const hollandVisuals = [
  ["#holland-fit", `.${hollandStyles.zhScienceDiagram} svg`, 1],
  ["#faq-riasec-code", "[data-holland-code-example] dl[aria-label]", 3],
  ["#holland-life-stages", `figure.${hollandStyles.zhLifeProfile} dl`, 2],
  ["#holland-measurement-evidence", `figure.${hollandStyles.zhAccuracyFigure}`, 1],
  ["#holland-evidence", `.${hollandStyles.slotResearch} article > strong`, 2],
] as const;

const structuredVisuals = [
  ['[data-assessment-slot="04"]', "[data-career-funnel] ol", 1],
  ['[data-assessment-slot="05"]', '[data-flagship-chart="profile"], [data-flagship-chart="status"]', 3],
  ['[data-assessment-slot="08"]', '[data-flagship-chart="trend"]', 1],
  ['[data-assessment-slot="11"]', '[data-flagship-chart="score-bands"]', 1],
  ['[data-assessment-slot="12"]', '[data-flagship-chart="bars"]', 2],
] as const;

function assertTextDensity(node: Element | null, locale: DisplayLocale, chinese: readonly [number, number], english: readonly [number, number]) {
  const copy = node?.textContent?.trim() ?? "";
  const length = locale === "en" ? (copy.match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu) ?? []).length
    : [...copy.replace(/\s/gu, "")].length;
  const [min, max] = locale === "en" ? english : chinese;
  expect(length, copy).toBeGreaterThanOrEqual(min);
  expect(length, copy).toBeLessThanOrEqual(max);
}

function assertVisualContract(root: HTMLElement, slug: string, locale: DisplayLocale) {
  const portraitSection = slug === "holland" ? "#holland-role-stories" : '[data-assessment-slot="06"]';
  const portraits = [...root.querySelector(portraitSection)!.querySelectorAll("[data-holland-role-person], [data-flagship-portrait]")];
  const personIds = new Set<string>();
  expect(portraits).toHaveLength(8);
  for (const portrait of portraits) {
    const id = portrait.getAttribute("data-holland-role-person") ?? portrait.getAttribute("data-flagship-portrait")!;
    const person = findHistoryPerson(id);
    expect(person, id).toBeDefined();
    personIds.add(id);

    const img = portrait.querySelector("img")!;
    const src = new URL(img.getAttribute("src")!, "https://fermatmind.com");
    const photo = globalHistoryPortraitPath(id);
    expect(src.searchParams.get("url") ?? src.pathname).toBe(photo);
    expect(Number(img.getAttribute("width"))).toBeGreaterThan(0);
    expect(Number(img.getAttribute("height"))).toBeGreaterThan(0);
    const jpeg = readFileSync(join(process.cwd(), "public", photo));
    expect(jpeg.subarray(0, 3).toString("hex")).toBe("ffd8ff");

    const href = new URL(portrait.querySelector("a")!.getAttribute("href")!, "https://fermatmind.com");
    expect(href.origin).toBe("https://fermatmind.com");
    expect(href.pathname).toBe(globalHistoryResultPath(locale, id));
    expect(href.search).toBe("");
    expect(href.hash).toMatch(/^#e[1-9]\d*$/);
    assertTextDensity(portrait.querySelector("strong"), locale, [2, 32], [2, 16]);
    assertTextDensity(portrait.querySelector("p"), locale, [10, 100], [7, 48]);
  }
  expect(personIds.size).toBe(8);

  let total = 0;
  for (const [id, selector, minimum] of slug === "holland" ? hollandVisuals : structuredVisuals) {
    const count = root.querySelector(id)!.querySelectorAll(selector).length;
    expect(count, `${id} ${selector}`).toBeGreaterThanOrEqual(minimum);
    total += count;
  }
  expect(total).toBeGreaterThanOrEqual(8);
}

function renderContract(root: HTMLElement, slug: string, locale: DisplayLocale, closedFrom: number, start: string) {
  const careerNav = slug === "career94" && locale !== "zh" ? (locale === "en" ? careerEnNav : careerTwNav) : undefined;
  const hollandLabels = slug === "holland" ? (locale==="en" ? hollandEnNav : locale==="zh-TW" ? hollandTwNav : hollandNav) : undefined;
  const chapterCount = locale === "zh" || hollandLabels || careerNav ? 15 : 13;
  if (careerNav) {
    expect([...root.querySelectorAll("[data-reading-order]")].map(n=>n.id)).toEqual(Object.keys(careerNav));
    const grid = root.querySelector("#reading-choice #sample-comparison-4[role=group]");
    expect(grid?.getAttribute("aria-labelledby")).toBe("reading-choice-heading");
    expect(grid?.getAttribute("aria-describedby")).toBe("sample-comparison-4-hint");
    expect(root.querySelector("#reading-choice p#sample-comparison-4-hint")?.textContent?.trim()).toBeTruthy();
    expect(grid?.querySelectorAll("article > svg")).toHaveLength(4);
    expect(grid?.querySelectorAll("article > a")).toHaveLength(4);
    expect(root.querySelectorAll("#reading-choice h3")).toHaveLength(6);
    expect(root.querySelectorAll("#reading-choice table, #reading-choice details")).toHaveLength(0);
    expect(root.querySelector("#reading-choice a[href='#career-tradeoffs']")).toBeTruthy();
    expect(root.querySelector("#reading-choice a:last-child[href='" + start + "']")).toBeTruthy();
    expect(root.querySelector("#sample-comparison-4-hint")).toBeTruthy();
    expect(root.querySelectorAll("#reading-fermat h3").length).toBeGreaterThanOrEqual(2);
    expect(root.querySelector("[data-master-hero=career] h1 span")?.textContent).toContain(locale==="en" ? "What career is right for me?" : "我適合什麼工作");
  }
  if (locale === "zh") {
    expect(root.querySelector("#real-example")).toBeNull();
    if (slug === "career94") {
      const hero = root.querySelector('[data-master-hero="career"][data-career-hero]');
      expect(hero?.querySelector("h1")?.textContent).toContain(career94ZhFlagship.hero.title);
      expect(hero?.querySelector("section h3")).toBeTruthy();
    } else {
      expect(root.querySelector('[data-assessment-chart="report"]')).toBeTruthy();
    }
    if (slug === "holland") {
      expect(root.querySelector("h1")?.firstChild?.textContent).toBe("霍兰德职业兴趣测试");
      expect(root.querySelector("h1 span:last-child")?.textContent).toContain("RIASEC");
      expect([...root.querySelectorAll("figure svg circle[data-letter]")].map(dot => dot.getAttribute("data-letter"))).toEqual([..."RIASEC"]);
    }
  }
  const headings = [...root.querySelectorAll("[data-assessment-slot] h2")];
  expect(root.querySelectorAll("h1")).toHaveLength(1);
  expect(root.querySelectorAll("h2")).toHaveLength(chapterCount);
  expect(headings).toHaveLength(chapterCount);
  const hrefs = [...root.querySelectorAll("[data-assessment-slot-nav] a")].map(a => a.getAttribute("href"));
  expect(hrefs).toEqual(headings.map(heading => `#${heading.closest("section")?.id}`));
  for (const href of hrefs) expect(root.querySelectorAll(href!)).toHaveLength(1);

  expect([...root.querySelectorAll("[data-assessment-slot-nav] a")].map(a => a.textContent))
    .toEqual(hollandLabels ? Object.values(hollandLabels) : careerNav ? Object.values(careerNav) : headings.map(h => h.textContent));
  const internal = [...root.querySelectorAll<HTMLAnchorElement>("a[href]")].map(a => a.getAttribute("href")!)
    .filter(href => href.startsWith("/") && !href.startsWith("//"));
  for (const href of internal) {
    if (href === "/") continue; // Site breadcrumb.
    if (slug === "holland" && href === `/${locale}/career/compare?c1=industrial-designers&c2=graphic-designers`) continue;
    const purpose = href === start
      ? (slug === "career94" ? { purpose: "careerStart" } as const : { purpose: "officialStart", approvedHref: start } as const)
      : slug === "career94" && href === career94Delivery(locale).sample
        ? { purpose: "careerSample" } as const : { purpose: "editorial" } as const;
    expect(validFlagshipLink(locale, href, purpose), href).toBe(true);
  }
  expect(new Set(internal.map(href => href.split(/[?#]/)[0])).size).toBeLessThanOrEqual(30);

  assertVisualContract(root, slug, locale);

  const faqSection = root.querySelector(`[data-assessment-slot="${chapterCount}"]`)!;
  const details = [...faqSection.querySelectorAll("details")];
  const faq = JSON.parse(document.getElementById(slug === "holland" ? "contract-holland-faq" : "free-assessment-faq")!.textContent!);
  expect(details.map(item => item.open)).toEqual(details.map((_, i) => i < closedFrom));
  expect(faq.mainEntity).toEqual(details.map(item => ({
    "@type": "Question",
    name: item.querySelector("summary")!.textContent,
    acceptedAnswer: { "@type": "Answer", text: item.querySelector("p")!.textContent },
  })));

  const closing = faqSection.querySelector("h3")!.parentElement!;
  expect([...closing.children].map(node => node.tagName)).toEqual(["svg", "H3", "P", "A", "UL"]);
  expect(closing.querySelector("p")?.textContent?.trim()).toBeTruthy();
  expect(closing.querySelectorAll("ul > li")).toHaveLength(3);
}

describe("flagship landing shell", () => {
  it.each(Object.values(hollandLandingContent))("renders Holland $locale through the locked shell", copy => {
    const href = `/${copy.locale}/tests/holland-career-interest-test-riasec/take?form=riasec_60`;
    const { container } = render(createElement(Fragment, null,
      createElement(FlagshipFaqSchema, { id: "contract-holland-faq", faq: copy.faq }),
      createElement(HollandFlagshipLanding, { copy, start: { href } }),
    ));
    const root = container.querySelector<HTMLElement>("[data-holland-flagship]")!;
    renderContract(root, "holland", copy.locale, 2, href);
    const flowSelector = copy.locale === "zh" ? '#holland-flow ol[aria-label="从作答到霍兰德报告的三个步骤"]' : copy.locale==="zh-TW" ? '#holland-flow ol[aria-label="從作答到霍蘭德報告的三個步驟"]' : '#holland-flow ol[aria-label="Three steps from the first answer to your Holland report"]' ;
    expect(root.querySelectorAll(flowSelector + " > li")).toHaveLength(3);
    expect(root.querySelectorAll(flowSelector + " button[aria-pressed]")).toHaveLength(3);
    expect([...root.querySelectorAll('[role="region"][aria-describedby]')]).toHaveLength(8);
  });

  it.each(Object.values(career94FlagshipContent))("renders registered Career94 $locale through the locked shell", copy => {
    const { container } = render(createElement(Career94FlagshipLanding, { copy }));
    const root = container.querySelector<HTMLElement>("[data-career94-landing]")!;
    renderContract(root, "career94", copy.locale, 2, copy.start.href);
    expect(root.querySelectorAll("#assessment-faq details a")).toHaveLength(8);
    if(copy.locale==="zh-TW"){
      expect(root.querySelector("#career-faq-3 summary")?.textContent).toContain("繁體中文");
    }
    expect([...root.querySelectorAll('#career-tradeoffs figure')].map(n => n.getAttribute("data-flagship-chart")))
      .toEqual(["profile", "status", "profile"]);
    expect(root.querySelectorAll('#career-tradeoffs [data-flagship-chart="profile"] li')).toHaveLength(12);
    expect(root.querySelectorAll('#career-tradeoffs [data-flagship-chart="status"] li')).toHaveLength(2);
    expect(root.querySelectorAll('#career-tradeoffs dd')).toHaveLength(9);
    expect(root.querySelectorAll('#career-seven-days [data-variant="days"] dd')).toHaveLength(12);
    expect(root.querySelectorAll('#career-seven-days [data-flagship-chart="bars"] li')).toHaveLength(3);
    for (const layout of ["compact", "wide"]) {
      const trend = root.querySelector(`#career-scenario-title [data-flagship-chart="trend"] svg[data-plot-layout="${layout}"]`);
      expect(trend?.querySelectorAll("circle")).toHaveLength(4);
    }
    expect(root.querySelectorAll('#career-evidence [data-flagship-chart="score-bands"] li')).toHaveLength(3);
    if (copy.locale === "zh") {
      expect(root.querySelector("#career-tradeoffs")?.textContent).toContain("SD < 10");
      expect(root.querySelector("#career-jobs ul")?.nextElementSibling?.textContent).toContain("30 秒就地对照练习");
    }
    {
      const flow = root.querySelector("#career-start")!;
      expect(flow.textContent).toContain("12–15");
      expect(flow.querySelectorAll("ol > li > h3")).toHaveLength(3);
      expect(flow.querySelectorAll("ol > li > div")).toHaveLength(3);
      expect(flow.querySelectorAll("button[aria-pressed]")).toHaveLength(2);
      expect(flow.querySelector('a[href="#career-scoring"]')).toBeTruthy();
      expect(flow.querySelector(`a[href="/${copy.locale}/reports/samples/career94"]`)).toBeTruthy();
      for (const feature of copy.locale==="en" ? ["question 2","resume where you left off","A skipped question doesn’t","free report includes all six","seven-day plan"] : copy.locale==="zh-TW" ? ["從第 2 題繼續","恢復進度","跳過的題目則不計入","免費查看完整興趣報告","七天驗證計畫"] : ["从第 2 题继续", "跳过则不计入", "免费查看完整兴趣报告", "七天验证计划可按次解锁"]) {
        expect(flow.textContent).toContain(feature);
      }
    }
    {
      const compare = root.querySelector("#sample-comparison")!;
      expect(compare.querySelectorAll('table[aria-labelledby="decision-choice"] tbody tr')).toHaveLength(8);
      expect(compare.querySelectorAll('#career-trial-jobs [data-variant="jobs"] > li')).toHaveLength(8);
      expect(Array.from(compare.querySelectorAll("figure ol li"), li => li.getAttribute("data-task")).join("")).toBe("1220210210001002");
      expect(compare.querySelector('a[href="/'+copy.locale+'/career/jobs/industrial-engineers#career-content-ai-impact"]')).not.toBeNull();
    }
    // Preserve the original scroll marker on the simplified Chinese page only.
    expect(root.querySelectorAll("[data-career-scroll]")).toHaveLength(copy.locale === "zh" ? 1 : 0);
    if (copy.locale !== "zh") {
      expect([...root.querySelectorAll("#sample-comparison-4 article > a")].map(a=>a.getAttribute("href"))).toEqual([
        "/tests/holland-career-interest-test-riasec", "/reports/samples/career94",
        "/career-compare/occupational-therapists-vs-physical-therapists", "/tests/will-ai-replace-my-job",
      ].map(path => "/" + copy.locale + path));
    }
    const rails = [...root.querySelectorAll('[data-assessment-slot="03"] [data-flagship-dimension-rail]')];
    expect(rails.map(rail => [rail.getAttribute("data-flagship-dimension-rail"), rail.children.length])).toEqual([
      ["activities", 6], ["style", 5], ["conditions", 6],
    ]);
    for (const rail of rails) {
      expect(rail.getAttribute("aria-label")).toBeTruthy();
      expect(rail.getAttribute("tabindex")).toBe("0");
      for (const card of rail.children) assertTextDensity(card.querySelector("p"), copy.locale, [12, 90], [7, 45]);
    }
  });

  it("keeps copy assets free of JSX and routes the two migrated assessments to the shell", () => {
    expect(typeBoundary()).toHaveLength(5);
    const assetDir = join(process.cwd(), "content/tests/flagship");
    const assets = readdirSync(assetDir, { recursive: true, encoding: "utf8" }).filter(file => file.endsWith(".ts") || file.endsWith(".tsx"));
    expect(assets).toContain("career94/zh.ts");
    for (const filename of assets) {
      expect(filename).not.toMatch(/\.tsx$/);
      const source = ts.createSourceFile(filename, readFileSync(join(assetDir, filename), "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
      const inspect = (node: ts.Node) => {
        expect(ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node) || ts.isJsxFragment(node)).toBe(false);
        if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) {
          expect(node.moduleSpecifier.text).not.toMatch(/^(?:react|next\/|@\/components\/)/);
        }
        ts.forEachChild(node, inspect);
      };
      inspect(source);
    }
    expect(readFileSync("app/(localized)/[locale]/tests/[slug]/page.tsx", "utf8")).toContain('<HollandFlagshipLanding');
    expect(readFileSync("components/tests/FreeAssessmentLanding.tsx", "utf8")).toContain('<Career94FlagshipLanding');
  });
});

describe("flagship content integrity", () => {
  it("accepts the complete reference and requires every registered locale", () => {
    expect(() => validateCareer94(career94ZhFlagship)).not.toThrow();
    const assets = readdirSync("content/tests/flagship/career94").filter(f => /^(zh|en|zh-TW)\.ts$/.test(f));
    expect(Object.keys(career94FlagshipContent).sort()).toEqual(assets.map(f => f.slice(0, -3)).sort());
    for (const [locale, copy] of Object.entries(career94FlagshipContent)) expect(copy?.locale).toBe(locale);
  });

  it.each(Array.from({ length: 13 }, (_, i) => i))("rejects empty required content at chapter index %i", i => {
    const copy = structuredClone(career94ZhFlagship);
    if (i === 12) copy.faq.splice(0);
    else copy.chapters[i].blocks.splice(0);
    expect(() => validateCareer94(copy)).toThrow(/Flagship/);
  });

  // Mutate a plain copy to exercise data arriving past the TypeScript boundary.
  it.each([
    ["missing person", "5.blocks.0.items.7", null],
    ["duplicate person", "5.blocks.0.items.1.personId", "leonardo-da-vinci"],
    ["missing archive", "5.blocks.0.items.1.personId", "unknown-person"],
    ["blank activity", "5.blocks.0.items.0.activity", "  "],
    ["bad anchor", "5.blocks.0.items.0.evidenceId", "e0"],
    ["wrong archive mode", "5.blocks.0.items.0.evidenceId", "cox-1926"],
    ["missing practice", "5.blocks.1", null],
    ["empty profile", "4.blocks.0.items.0.visual.points", []],
    ["empty status", "4.blocks.0.items.1.visual.items", []],
    ["wrong SD", "4.blocks.0.items.2.visual.points.0.value", 100],
    ["missing action fields", "4.blocks.0.items.1.fields", []],
    ["blank title", "9.blocks.0.items.1.title", " "],
    ["formula deleted", "6.blocks.0.formula", ""],
    ["one observation", "7.blocks.0.points", [{ label: "one", value: 0.6 }]],
    ["missing trend title", "7.blocks.0.researchTitle", ""],
    ["missing job", "8.blocks.0.items.7", null],
    ["missing measurement", "10.blocks.0", null],
    ["empty bands", "10.blocks.0.bands", []],
    ["missing paper", "11.blocks.0.items.0", null],
    ["missing source", "11.blocks.0.items.0.link.href", ""],
    ["bar denominator", "11.blocks.0.items.0.visual.maximum", 0],
    ["empty bars", "11.blocks.0.items.0.visual.values", []],
    ["no action", "11.blocks.1", null],
    ["empty card", "1.blocks.1.items.0.text", ""],
  ] as const)("rejects %s", (_, path, value) => {
    const copy = structuredClone(career94ZhFlagship);
    const keys = path.split(".");
    const key = keys.pop()!;
    const parent = keys.reduce<Record<string, unknown>>((obj, k) => obj[k] as Record<string, unknown>,
      copy.chapters as unknown as Record<string, unknown>);
    if (Array.isArray(parent) && value === null) parent.splice(Number(key), 1);
    else parent[key] = value;
    expect(() => validateCareer94(copy)).toThrow(/Flagship/);
  });

  it("rejects replacing all three case graphics with text", () => {
    const copy = structuredClone(career94ZhFlagship);
    const block = copy.chapters[4].blocks[0];
    if (block.type !== "cards") throw new Error("Missing cases");
    for (const item of block.items) Reflect.deleteProperty(item, "visual");
    expect(() => validateCareer94(copy)).toThrow(/illustrated cases/);
    expect(() => validateVisual({ kind: "bars", maximum: 1, label: "r", values: [{ label: "r", value: NaN }] })).toThrow();
  });

  it("binds the evidence anchor to its archive", () => {
    expect(validPortraitEvidence({ mode: "documentedActivity", evidenceId: "e1" }, false)).toBe(true);
    const estimate = { mode: "historicalEstimate", evidenceId: "cox-1926" } as const;
    expect(validPortraitEvidence(estimate, !!getCoxEstimate("isaac-newton"))).toBe(true);
    expect(validPortraitEvidence(estimate, !!getCoxEstimate("william-shakespeare"))).toBe(false);
  });

  it("limits locale fallback to the exact approved purpose and destination", () => {
    const tw = career94Delivery("zh-TW");
    expect(tw).toMatchObject({ page: "zh-TW", form: "zh-TW", report: "zh-TW", formLocale: "zh-TW" });
    expect(validFlagshipLink("zh-TW", "/zh/career/assessment/take", { purpose: "careerStart" })).toBe(false);
    expect(validFlagshipLink("zh-TW", "/zh-TW/reports/samples/career94", { purpose: "careerSample" })).toBe(true);
    expect(validFlagshipLink("zh-TW", "/zh/reports/samples/career94", { purpose: "careerSample" })).toBe(false);
    expect(validFlagshipLink("zh-TW", "/zh/reports/samples/career94", { purpose: "editorial" })).toBe(false);
    expect(validFlagshipLink("zh-TW", "/zh-TW/career/assessment/take", { purpose: "careerStart" })).toBe(true);
    expect(validFlagshipLink("en", tw.start, { purpose: "careerStart" })).toBe(false);
    expect(validFlagshipLink("zh-TW", tw.start + "?x=1", { purpose: "careerStart" })).toBe(false);
    expect(validFlagshipLink("en", "/en/career/assessment/take", { purpose: "careerStart" })).toBe(true);
    const href = "/zh/tests/mbti-personality-test-16-personality-types/take?form=mbti_144&entry_surface=mbti_test_landing";
    const action = { purpose: "officialStart", approvedHref: href } as const;
    expect(validFlagshipLink("zh", href, action)).toBe(true);
    expect(validFlagshipLink("zh", href.replace("144", "93"), action)).toBe(false);
    expect(validFlagshipLink("zh", href, { purpose: "editorial" })).toBe(false);
    expect(validFlagshipLink("zh", "/zh/articles/example?x=1", { purpose: "editorial" })).toBe(false);
  });
});
