import type {
  Career94FlagshipContent, FlagshipBlock, FlagshipCard, FlagshipPortrait, FlagshipVisual, PortraitEvidence,
} from "@/content/tests/flagship/schema";
import { findHistoryPerson } from "@/lib/entertainment/global-history/people";
import { validFlagshipLink } from "./flagshipLinks";

function check(ok: unknown, rule: string): asserts ok {
  if (!ok) throw new Error(`Flagship: ${rule}`);
}
const filled = (value?: string) => Boolean(value?.trim());
const distinct = (values: readonly string[]) => values.every(filled) && new Set(values).size === values.length;
const validInterval = (interval: readonly [number, number], value: number, min: number, max: number) =>
  interval.length === 2 && interval.every(n => Number.isFinite(n) && n >= min && n <= max) &&
  interval[0] <= value && value <= interval[1];
const within = (n: number, max: number) => Number.isFinite(n) && n >= 0 && n <= max;

export function validPortraitEvidence(evidence: PortraitEvidence, hasEstimate: boolean) {
  return evidence.mode === "historicalEstimate"
    ? hasEstimate && evidence.evidenceId === "cox-1926"
    : evidence.mode === "documentedActivity" && /^e[1-9]\d*$/.test(evidence.evidenceId);
}

export function validatePortraits(stories: readonly FlagshipPortrait[]) {
  check(stories.length === 8 && distinct(stories.map(s => s.personId)), "eight unique portraits");
  for (const story of stories) {
    check(findHistoryPerson(story.personId), "unknown person");
    check(filled(story.interest) && filled(story.activity) &&
      validPortraitEvidence({ mode: "documentedActivity", evidenceId: story.evidenceId }, false), "portrait evidence");
  }
}

export function validateVisual(visual: FlagshipVisual) {
  check(filled(visual.label), "chart label");
  switch (visual.kind) {
    case "bars":
      check(Number.isFinite(visual.maximum) && visual.maximum > 0 && visual.values.length &&
        visual.values.every(v => filled(v.label) && within(v.value, visual.maximum) && (!v.ci || validInterval(v.ci, v.value, 0, visual.maximum))), "bar scale");
      break;
    case "profile":
      check(visual.points.map(p => p.axis).join("") === "RIASEC" &&
        visual.points.every(p => within(p.value, 100)), "profile axes");
      if (visual.tie) {
        const [a, b] = visual.tie.axes.map(axis => visual.points.find(p => p.axis === axis));
        check(distinct(visual.tie.axes) && a && b && a.value === b.value && filled(visual.tie.label), "profile tie");
      }
      break;
    case "status":
      check(visual.items.length === 2 && new Set(visual.items.map(i => i.tone)).size === 2 &&
        distinct(visual.items.map(i => i.text)), "status contrast");
      break;
    default: throw new Error("Flagship: unsupported chart");
  }
}

type Block<K extends FlagshipBlock["type"]> = Extract<FlagshipBlock, { type: K }>;
export function validateTrend(block: Block<"trend">) {
  const [min, max] = block.range ?? [0, 1];
  check(within(min, 1) && within(max, 1) && max > min &&
    (!block.ticks || block.ticks.every((value, index) => value >= min && value <= max && (!index || value > block.ticks![index - 1]))), "trend scale");
  check(!block.highlight || (Number.isInteger(block.highlight.index) && block.highlight.index >= 0 &&
    block.highlight.index < block.points.length && filled(block.highlight.label)), "trend annotation");
  check(block.points.length >= 2 && distinct(block.points.map(p => p.label)) &&
    block.points.every(p => p.value >= min && p.value <= max && (!p.ci || validInterval(p.ci, p.value, min, max))), "trend points");
  check([block.researchTitle, block.scenarioTitle, block.title, block.caption, block.source.href, block.source.label].every(filled)
    && block.scenario.length >= 2 && block.scenario.every(s => filled(s.label) && filled(s.detail)), "trend evidence");
}

export function validateBands(block: Block<"scoreBands">) {
  check(block.bands.length === 3 && block.bands[2].end === 100 && within(block.marker, 100) &&
    [block.title, block.caption, block.markerLabel].every(filled) &&
    block.bands.every((b, i) => b.end > (block.bands[i - 1]?.end ?? 0) && filled(b.label) && filled(b.text)), "measurement bands");
}

function cards(items: readonly FlagshipCard[], count: number, fields = 0) {
  check(items.length === count && distinct(items.map(c => c.title)), "card count or title");
  for (const item of items) {
    check(fields ? item.fields && item.fields.length >= fields && item.fields.every(f => filled(f.label) && filled(f.text))
      : filled(item.text), "card body");
    if (item.visual) validateVisual(item.visual);
  }
}

// The two references use different visual grammars. These invariants belong only to Career94.
export function validateCareer94(copy: Career94FlagshipContent) {
  const { locale, heroSample, chapters, faq } = copy;
  check(heroSample.locale === locale && heroSample.samples.length === 3 &&
    heroSample.samples.every(s => s.scores.length === 6 && distinct(s.scores.map(([axis]) => axis)) &&
      s.scores.every(([, value]) => within(value, 100)) && s.candidates.length && s.style.length && s.conditions.length), "localized hero sample");
  check(validFlagshipLink(locale, copy.start.href, { purpose: "careerStart" }) &&
    validFlagshipLink(locale, copy.sample.href, { purpose: "careerSample" }) &&
    copy.hero.secondaryCta.href === copy.sample.href, "delivery routes");
  check(chapters.length === 13 && distinct(chapters.map(c => c.id)) &&
    chapters.every(c => filled(c.title) && filled(c.lead) && filled(c.label)), "chapter headings");
  for (const chapter of chapters) {
    for (const block of chapter.blocks) {
      if ("items" in block) check(block.items.length, "empty items");
      if (block.type === "cards") {
        for (const item of block.items) {
          check(filled(item.title) && (filled(item.text) || item.fields?.some(f => filled(f.text))), "empty card");
        }
      }
      if (block.type === "links") {
        for (const link of block.items) {
          const purpose = link.purpose ?? "editorial";
          check(purpose !== "careerStart" && filled(link.label) && ((purpose === "editorial" && link.href.startsWith("https://")) ||
            validFlagshipLink(locale, link.href, { purpose })), "editorial link");
        }
      }
    }
  }
  function required<K extends FlagshipBlock["type"]>(slot: number, type: K, variant?: Block<"cards">["variant"]) {
    const found = chapters[slot - 1].blocks.filter(b => b.type === type &&
      (b.type !== "cards" || b.variant === variant));
    check(found.length === 1, `slot ${slot} requires ${variant ?? type}`);
    return found[0] as Block<K>;
  }
  const sample = required(1, "sample");
  cards([sample.free], 1);
  cards(sample.trials.items, 2);
  check(sample.deep.style.axes.length === 5 && sample.deep.conditions.axes.length === 6 &&
    filled(sample.deep.plan.text) && copy.sampleLabels.length === 6 && filled(required(1, "note").text), "report preview");
  const modules = required(2, "modules");
  cards(modules.items, 4);
  check(modules.items.map(m => m.count).join() === "42,20,24,8", "question allocation");
  if (modules.groups) check(modules.groups.map(g => g.size).join() === "3,1" &&
    modules.groups.every(g => filled(g.label)) && modules.groups[1].patterned, "question allocation groups");
  cards(required(2, "cards").items, 2);
  cards(required(3, "cards", "activities").items, 6);
  const style = required(3, "spectra").items;
  cards(style, 5);
  const conditions = required(3, "conditions").items;
  check(distinct(style.map(s => s.axis)) && style.every(s => s.ends.length === 2 && distinct(s.ends)) &&
    conditions.length === 6 && distinct(conditions.map(c => c.axis)) && conditions.every(c => filled(c.label) && filled(c.text)), "dimension rails");
  const framework = required(4, "funnel");
  cards(framework.items, 3);
  cards(framework.sources, 3);
  check(framework.sources.every(s => filled(s.link?.href)), "framework sources");
  const cases = required(5, "cards", "tradeoffs").items;
  cards(cases, 3, 3);
  check(cases.map(c => c.visual?.kind).join() === "profile,status,profile", "three illustrated cases");
  const flat = cases[2].visual;
  check(flat?.kind === "profile", "low differentiation");
  const mean = flat.points.reduce((sum, p) => sum + p.value, 0) / 6;
  check(flat.points.reduce((sum, p) => sum + (p.value - mean) ** 2, 0) / 6 < 100, "SD < 10");
  const first = cases[0].visual;
  check(first?.kind === "profile" && new Set(first.points.map(p => p.value)).size < 6 &&
    first.points.some((p, i) => p.value !== flat.points[i].value), "distinct tied case");
  validatePortraits(required(6, "portraits").items);
  check(filled(required(6, "note").text), "portrait exercise");
  check(filled(required(7, "formula").formula), "scoring example");
  const rules = chapters[6].blocks.filter(b => b.type === "cards");
  const coverage = chapters[6].blocks.find(b => b.type === "coverage");
  check(rules.length === (coverage ? 1 : 2), "scoring rules and coverage");
  cards(rules[0].items, 2);
  if (coverage) {
    cards(coverage.items, 3);
    check(coverage.items.map(i => i.count).join() === "339,743,1046" && filled(coverage.scaleLabel), "coverage counts");
  } else cards(rules[1].items, 3);
  validateTrend(required(8, "trend"));
  cards(required(8, "cards", "darkAccent").items, 2, 3);
  cards(required(8, "cards").items, 3);
  const jobs = required(9, "cards", "jobs").items;
  cards(jobs, 8, 3);
  check(jobs.every(j => filled(j.link?.href) && j.interestCode?.length), "job references");
  const comparisons = chapters[8].blocks.filter(b => b.type === "cards" && b.variant === "compare");
  check(comparisons.length === 2, "paired comparisons");
  for (const compare of comparisons) if (compare.type === "cards") cards(compare.items, 2, 3);
  const table = required(9, "table");
  check(table.rows.length === 4 && table.columns.length >= 2 && table.rows.every(r => r.length === table.columns.length)
    && filled(required(9, "featureLink").item.href), "tool comparison");
  cards(required(10, "cards", "steps").items, 4);
  required(10, "start");
  validateBands(required(11, "scoreBands"));
  cards(required(11, "cards", "evidence").items, 2, 3);
  const research = required(12, "cards").items;
  cards(research, 2);
  check(research.every(c => c.visual?.kind === "bars" && filled(c.badge)) &&
    research[0].visual?.kind === "bars" && research[1].visual?.kind === "bars" && research[0].visual.maximum === research[1].visual.maximum &&
    distinct(research.map(c => c.link?.href ?? "")), "two sourced research graphics");
  cards(required(12, "cards", "days").items, 4, 3);
  cards(required(12, "cards", "workshop").items, locale === "zh" ? 1 : 2, 3);
  check(chapters[12].blocks.length === 0 && faq.length > 0 && distinct(faq.map(f => f.question)) &&
    faq.every(f => filled(f.answer)), "complete FAQ");
}
