import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import {
  CognitiveFunctionsEntryLink,
  MbtiProfileEntryLink,
} from "@/components/cognitive/CognitiveTypeCrossLink";
import { Reading } from "@/components/cognitive/Reading";
import { cognitiveSlug } from "@/lib/tests/cognitiveRoutes";
import { MBTI_GUIDE_TYPES } from "@/lib/personality/mbtiTypeGuide";
import { MbtiHubTypeGuide } from "@/components/personality/MbtiHubTypeGuide";
import {
  ENNEAGRAM_TYPE_EDITORIAL,
  ENNEAGRAM_TYPE_NUMBERS,
  type EnneagramTypeNumber,
} from "@/lib/personality/enneagramEditorial";
import {
  EnneagramEditorialSupplement,
  EnneagramHubQuickReference,
  EnneagramTypeQuickReference,
} from "@/components/personality/EnneagramEditorialSupplement";
import { buildMbtiTopicScenarioDeepModules } from "@/lib/mbti/sceneDeepContent";
import { splitMarkdownBeforeAtSuffixHeading } from "@/lib/mbti/cognitiveLinkPlacement";
import { renderTraditionalPersonalityProjectionSectionWithInsert } from "@/lib/cms/personality-sections";
import {
  TRADITIONAL_MBTI_TOPIC_HREF_MAP,
  localizeTraditionalMbtiAnswerSurface,
  localizeTraditionalMbtiTopicHref,
} from "@/lib/mbti/traditionalMbtiTopicLinks";
import type { AnswerSurfaceViewModel } from "@/lib/answer/answerSurface";

const LOCALES = ["en", "zh", "zh-TW"] as const;
const TYPES = MBTI_GUIDE_TYPES.map((type) => type.code);
const ANCHORS = {
  en: {
    forward: (type: string) => `Explore ${type} cognitive functions`,
    reverse: (type: string) => `Read the ${type} personality profile`,
  },
  zh: {
    forward: (type: string) => `了解 ${type} 的认知功能栈`,
    reverse: (type: string) => `查看 ${type} 人格特点`,
  },
  "zh-TW": {
    forward: (type: string) => `了解 ${type} 的認知功能順序`,
    reverse: (type: string) => `查看 ${type} 人格特質`,
  },
} as const;

function parse(html: string) {
  return new DOMParser().parseFromString(html, "text/html");
}

describe("A2 base type ↔ cognitive function result cross-links", () => {
  it.each(LOCALES)("links 16 profiles to the test and matching stack, preserving the reverse link (%s)", (locale) => {
    expect(TYPES).toHaveLength(16);
    expect(new Set(TYPES).size).toBe(16);
    for (const type of TYPES) {
      const lower = type.toLowerCase();
      const profile = parse(renderToStaticMarkup(<CognitiveFunctionsEntryLink locale={locale} typeCode={lower} />));
      const profileLinks = [...profile.querySelectorAll("a")];
      expect(profileLinks).toHaveLength(2);
      expect(profileLinks[0].getAttribute("href")).toBe(`/${locale}/tests/jung-cognitive-functions-test`);
      expect(profileLinks[0].textContent).toBe({
        en: "64-item cognitive functions self-report",
        zh: "64 题认知功能自评",
        "zh-TW": "64 題認知功能自評",
      }[locale]);
      expect(profileLinks[1].getAttribute("href")).toBe(`/${locale}/tests/jung-cognitive-functions-test/results/${lower}`);
      expect(profileLinks[1].textContent).toBe(ANCHORS[locale].forward(type));
      expect(profileLinks[1].getAttribute("href")).not.toMatch(/[?#]/);

      const result = parse(renderToStaticMarkup(<MbtiProfileEntryLink locale={locale} typeCode={type} />));
      const resultLinks = [...result.querySelectorAll("a")];
      expect(resultLinks).toHaveLength(1);
      expect(resultLinks[0].getAttribute("href")).toBe(`/${locale}/personality/${lower}`);
      expect(resultLinks[0].textContent).toBe(ANCHORS[locale].reverse(type));
      expect(resultLinks[0].getAttribute("href")).not.toMatch(/[?#]/);
    }
  });

  it.each(LOCALES)("renders the reverse link on all 16 stack readings and none on function pages (%s)", (locale) => {
    for (const type of TYPES) {
      const stack = parse(renderToStaticMarkup(<Reading route={{ locale, slug: cognitiveSlug, profile: type.toLowerCase() }} />));
      const links = [...stack.querySelectorAll(`a[href^="/${locale}/personality/"]`)];
      expect(links).toHaveLength(1);
      expect(links[0].getAttribute("href")).toBe(`/${locale}/personality/${type.toLowerCase()}`);
      expect(links[0].textContent).toBe(ANCHORS[locale].reverse(type));
    }
    for (const fn of ["ni", "ne", "ti", "te", "fi", "fe", "si", "se"]) {
      const functionPage = parse(renderToStaticMarkup(<Reading route={{ locale, slug: cognitiveSlug, profile: fn }} />));
      expect(functionPage.querySelectorAll(`a[href^="/${locale}/personality/"]`)).toHaveLength(0);
    }
  });

  it("does not create links for invalid or non-base slugs", () => {
    expect(renderToStaticMarkup(<CognitiveFunctionsEntryLink locale="en" typeCode="infj-a" />)).toBe("");
    expect(renderToStaticMarkup(<MbtiProfileEntryLink locale="en" typeCode="infj-vs-intp" />)).toBe("");
  });

  it("places the profile link before the A/T suffix subsection when one follows the function positions", () => {
    const sample = [
      "### The four function positions for ENFJ",
      "",
      "Fe is dominant and Ni is auxiliary.",
      "",
      "### Where the A/T suffix sits for ENFJ",
      "",
      "Assertive and Turbulent describe self-assurance.",
    ].join("\n");
    const split = splitMarkdownBeforeAtSuffixHeading(sample);
    expect(split.after).toContain("Where the A/T suffix sits for ENFJ");
    expect(split.before).toContain("four function positions");
    expect(split.before).not.toContain("A/T suffix sits");
    expect(splitMarkdownBeforeAtSuffixHeading("### The four function positions for INFJ\n\nNi is dominant.").after).toBeNull();
    expect(
      splitMarkdownBeforeAtSuffixHeading("### 功能位置\n\n功能段。\n\n### Reading the base type and A/T separately\n\nx").after
    ).toContain("A/T separately");
    expect(splitMarkdownBeforeAtSuffixHeading("### 功能位置\n\n功能段。\n\n### 基礎類型與 A/T 分開閱讀\n\nx").after).toContain("A/T 分開閱讀");
  });

  it("renders the traditional split insert inside one section card with one title", () => {
    const section = {
      key: "meaning",
      title: "ENTJ 字母含義與框架",
      render: "rich_text",
      bodyMd: "### ENTJ 的四個功能位置\n\n功能段落。\n\n### ENTJ 的 A/T 後綴在哪裡\n\n後綴段落。",
      payload: {},
      source: {},
    } as never;
    const html = renderToStaticMarkup(
      <div>{renderTraditionalPersonalityProjectionSectionWithInsert(section, <span>八維入口</span>, "ENTJ 字母含義與框架")}</div>
    );
    expect(html.split("ENTJ 字母含義與框架")).toHaveLength(2);
    expect(html.indexOf("八維入口")).toBeLessThan(html.indexOf("A/T 後綴在哪裡"));
    expect(html.indexOf("八維入口")).toBeGreaterThan(html.indexOf("功能段落"));
  });
});

describe("A3 zh-TW MBTI topic anchor localisation", () => {
  it("maps every legacy /zh/ target to a verified zh-TW path and removes /zh/ destinations", () => {
    for (const [from, to] of Object.entries(TRADITIONAL_MBTI_TOPIC_HREF_MAP)) {
      expect(from.startsWith("/zh/")).toBe(true);
      expect(to.startsWith("/zh-TW/")).toBe(true);
      expect(localizeTraditionalMbtiTopicHref(from)).toBe(to);
    }
    expect(localizeTraditionalMbtiTopicHref("/zh/personality/entp#entp-career-exploration")).toBe("/zh-TW/personality/entp#work_style");
    expect(localizeTraditionalMbtiTopicHref("/zh/personality/enfp#enfp-career-exploration")).toBe("/zh-TW/personality/enfp#growth_edges");
    expect(localizeTraditionalMbtiTopicHref("/zh/personality/infj#infj-career-exploration")).toBe("/zh-TW/personality/infj#growth_edges");
    expect(localizeTraditionalMbtiTopicHref("/zh/unlisted-path")).toBe("/zh/unlisted-path");
  });

  it("localises the 16 deep-dive source links and the 1 answer-surface link on the zh-TW MBTI topic", () => {
    const legacyDeepLinks = buildMbtiTopicScenarioDeepModules("zh")
      .flatMap((module) => module.links)
      .filter((link) => link.kind !== "start_test" && link.href.startsWith("/zh/"));
    expect(legacyDeepLinks).toHaveLength(16);
    const discLinks = buildMbtiTopicScenarioDeepModules("zh").flatMap((scene) =>
      scene.links.filter((link) => link.href === "/zh/tests/disc-behavioral-style-test")
        .map((link) => [scene.sceneKey, localizeTraditionalMbtiTopicHref(link.href)]),
    );
    expect(discLinks).toEqual([["team_collaboration", "/zh-TW/tests/disc-behavioral-style-test"]]);
    for (const link of legacyDeepLinks) {
      const localized = localizeTraditionalMbtiTopicHref(link.href);
      expect(localized.startsWith("/zh-TW/")).toBe(true);
      expect(localized).not.toBe(link.href);
    }
    const localizedTargets = legacyDeepLinks.map((link) => localizeTraditionalMbtiTopicHref(link.href));
    expect(localizedTargets).toContain("/zh-TW/career/recommendations");
    expect(localizedTargets).toContain("/zh-TW/career/guides/from-mbti-to-job-fit");
    expect(localizedTargets).toContain("/zh-TW/personality");
    expect(localizedTargets).toContain("/zh-TW/personality/infj-a");
    expect(localizedTargets).toContain("/zh-TW/personality/estp-a");
    expect(localizedTargets).toContain("/zh-TW/personality/istj-a");
    expect(localizedTargets).toContain("/zh-TW/personality/isfj-a");
    expect(localizedTargets).toContain("/zh-TW/articles/mbti-growth-guide");
    expect(localizedTargets).toContain("/zh-TW/articles/mbti-narrative-portrait");
    expect(localizedTargets).toContain("/zh-TW/personality/entp#work_style");
    expect(localizedTargets).toContain("/zh-TW/personality/enfp#growth_edges");
    expect(localizedTargets).toContain("/zh-TW/personality/infj#growth_edges");

    const surface = localizeTraditionalMbtiAnswerSurface({
      summaryBlocks: [],
      compareBlocks: [],
      sceneSummaryBlocks: [{ key: "career", title: "職涯方向", body: "x", href: "/zh/career/recommendations", kind: null }],
      nextStepBlocks: [],
    } as unknown as AnswerSurfaceViewModel);
    expect(surface.sceneSummaryBlocks[0].href).toBe("/zh-TW/career/recommendations");
  });
});

describe("A4 MBTI hub type guide", () => {
  it.each(LOCALES)("keeps all 16 base type entries plus separate Know/Do test entries (%s)", (locale) => {
    const mbtiTestHref = `/${locale}/tests/mbti-personality-test-16-personality-types`;
    const doc = parse(renderToStaticMarkup(<MbtiHubTypeGuide locale={locale} mbtiTestHref={mbtiTestHref} />));
    expect(doc.body.textContent).not.toMatch(/\b(?:Know|Do) (?:path|路径|路徑)|[（(](?:Know|Do)[)）]|decides whether/);
    const prompts = new Set<string>();
    for (const { code, pairNote } of MBTI_GUIDE_TYPES) {
      const prompt = pairNote[locale];
      const peer = prompt.match(/[EI][SN][TF][JP]/)?.[0];
      expect(peer).toBeDefined();
      const differences = [...code].filter((letter, index) => letter !== peer?.[index]);
      expect(differences).toHaveLength(1);
      expect(prompt).toContain(code[3] === peer?.[3] ? "T/F" : "J/P");
      expect(doc.querySelector(`[data-testid="personality-quick-type-${code}"]`)?.textContent).toContain(prompt);
      prompts.add(prompt);
    }
    expect(prompts.size).toBe(16);
    for (const type of TYPES) {
      const links = [...doc.querySelectorAll(`a[href="/${locale}/personality/${type.toLowerCase()}"]`)];
      expect(links).toHaveLength(1);
      expect(links[0].textContent).toContain(type);
      expect(doc.querySelector(`[data-testid="personality-quick-type-${type}"]`)?.textContent).toContain(type);
    }
    const typeLinks = [...doc.querySelectorAll(`a[href^="/${locale}/personality/"]`)];
    expect(typeLinks).toHaveLength(16);
    expect(doc.querySelectorAll("dl")).toHaveLength(0);
    expect(doc.querySelectorAll(`a[href^="/${locale}/personality/"]`).length).toBe(16);
    expect(doc.querySelector('a[href="#meaning"]')).not.toBeNull();
    expect(doc.querySelector('a[href="#growth_edges"]')).not.toBeNull();
    expect(doc.querySelector('a[href="#sources_and_method"]')).not.toBeNull();
    expect(doc.querySelector(`a[href="${mbtiTestHref}"]`)).not.toBeNull();
    expect(doc.querySelector('#type-directory input[type="search"]')).not.toBeNull();
    for (const group of ["nt", "nf", "sj", "sp"]) {
      expect(doc.querySelector(`nav a[href="#${group}"]`)).not.toBeNull();
      expect(doc.querySelectorAll(`#${group} article details`)).toHaveLength(4);
    }
    expect(doc.querySelectorAll('[data-testid="personality-hub-type-quick-guide"] article > a[href]')).toHaveLength(16);
    for (const link of typeLinks) {
      expect(link.getAttribute("href")).not.toMatch(/[?#]/);
    }
  });
});

describe("A5 enneagram editorial supplements", () => {
  const EXPECTED_ARROWS: Record<EnneagramTypeNumber, { stress: EnneagramTypeNumber; growth: EnneagramTypeNumber }> = {
    1: { stress: 4, growth: 7 },
    2: { stress: 8, growth: 4 },
    3: { stress: 9, growth: 6 },
    4: { stress: 2, growth: 1 },
    5: { stress: 7, growth: 8 },
    6: { stress: 3, growth: 9 },
    7: { stress: 1, growth: 5 },
    8: { stress: 5, growth: 2 },
    9: { stress: 6, growth: 3 },
  };

  it("uses type-specific copy and verified wings/arrows for all nine types in every locale", () => {
    for (const locale of LOCALES) {
      const focus = new Set<string>();
      const relation = new Set<string>();
      const boundary = new Set<string>();
      const wingCodes = new Set<string>();
      for (const n of ENNEAGRAM_TYPE_NUMBERS) {
        const item = ENNEAGRAM_TYPE_EDITORIAL[n];
        focus.add(item.coreFocus[locale]);
        relation.add(item.workRelation[locale]);
        boundary.add(item.boundary[locale]);
        expect(item.stress.type).toBe(EXPECTED_ARROWS[n].stress);
        expect(item.growth.type).toBe(EXPECTED_ARROWS[n].growth);
        expect(item.contrast.type).not.toBe(n);
        expect(item.wings).toHaveLength(2);
        for (const wing of item.wings) {
          expect(item.coreFocus[locale]).not.toContain(wing.code);
          wingCodes.add(wing.code);
        }
      }
      expect(focus.size).toBe(9);
      expect(relation.size).toBe(9);
      expect(boundary.size).toBe(9);
      expect(wingCodes.size).toBe(18);
    }
  });

  it.each(LOCALES)("renders hub quick reference with 9 types, 18 wings, arrows, and the same-language test CTA (%s)", (locale) => {
    const doc = parse(renderToStaticMarkup(<EnneagramHubQuickReference locale={locale} />));
    for (const n of ENNEAGRAM_TYPE_NUMBERS) {
      expect(doc.querySelector(`[data-testid="enneagram-hub-type-${n}"]`)).not.toBeNull();
      expect(doc.querySelectorAll(`a[href="/${locale}/personality/enneagram/type-${n}"]`).length).toBeGreaterThanOrEqual(1);
    }
    const wingLinks = [...doc.querySelectorAll(`a[href^="/${locale}/personality/enneagram/wings/"]`)];
    expect(wingLinks).toHaveLength(18);
    expect(doc.querySelector(`a[href="/${locale}/tests/enneagram-personality-test-nine-types"]`)).not.toBeNull();
    expect(doc.querySelector(`a[href="/${locale}/personality/enneagram"]`)).toBeNull();
    const navLinks = [...doc.querySelectorAll('nav a[href^="#"]')];
    expect(navLinks.map((a) => a.getAttribute("href"))).toEqual([
      "#understanding_motivation",
      "#centers",
      "#wings",
      "#instincts",
      "#forms",
      "#evidence",
      "#compare_next",
    ]);
    expect(doc.body.textContent).not.toContain("Back to the Enneagram overview");
    expect(doc.body.textContent).not.toContain("Work and relationship watch-point");
  });

  it.each(LOCALES)("renders a type quick reference with unique copy, both wings, arrows, contrast, and test CTA (%s)", (locale) => {
    for (const n of ENNEAGRAM_TYPE_NUMBERS) {
      const item = ENNEAGRAM_TYPE_EDITORIAL[n];
      const doc = parse(renderToStaticMarkup(<EnneagramTypeQuickReference locale={locale} typeNumber={n} />));
      const html = doc.body.textContent ?? "";
      expect(html).toContain(item.boundary[locale]);
      expect(item.boundary[locale]).toContain("105");
      expect(item.boundary[locale]).toMatch(/[?？]/);
      expect(item.contrast.note[locale]).not.toMatch(/may not care|不在乎原[則则]/);
      expect(html).toContain(item.stress.note[locale]);
      expect(html).toContain(item.growth.note[locale]);
      expect(html).toContain(item.contrast.note[locale]);
      expect(html).not.toContain(item.workRelation[locale]);
      expect(html).not.toContain(item.coreFear[locale]);
      for (const wing of item.wings) {
        expect(doc.querySelector(`a[href="/${locale}/personality/enneagram/wings/${wing.code}"]`)).not.toBeNull();
      }
      expect(doc.querySelector(`a[href="/${locale}/personality/enneagram/type-${item.stress.type}"]`)).not.toBeNull();
      expect(doc.querySelector(`a[href="/${locale}/personality/enneagram/type-${item.growth.type}"]`)).not.toBeNull();
      expect(doc.querySelector(`a[href="/${locale}/personality/enneagram/type-${item.contrast.type}"]`)).not.toBeNull();
      expect(doc.querySelector(`a[href="/${locale}/tests/enneagram-personality-test-nine-types"]`)).not.toBeNull();
      expect(doc.querySelector(`a[href="/${locale}/personality/enneagram"]`)).not.toBeNull();
      expect(doc.querySelectorAll("a")).toHaveLength(7);
    }
  });

  it("injects only on enneagram hub and core type assets, not wings or other frameworks", () => {
    const base = { framework: "enneagram", code: "type-5", entityType: "core_type" } as never;
    expect(renderToStaticMarkup(<EnneagramEditorialSupplement asset={{ ...(base as object), entityType: "hub", code: "enneagram" } as never} locale="en" />)).toContain(
      "enneagram-hub-quick-reference"
    );
    expect(renderToStaticMarkup(<EnneagramEditorialSupplement asset={base} locale="en" />)).toContain("enneagram-type-quick-reference");
    expect(renderToStaticMarkup(<EnneagramEditorialSupplement asset={{ ...(base as object), entityType: "wing", code: "5w6" } as never} locale="en" />)).toBe("");
    expect(renderToStaticMarkup(<EnneagramEditorialSupplement asset={{ ...(base as object), framework: "big_five" } as never} locale="en" />)).toBe("");
  });
});
