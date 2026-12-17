import { editorialSlots, type ChapterInput, type EditorialBlock, type Slot, type SlotPlan } from "@/content/tests/flagship/editorial";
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

export function validatePortraits(stories: readonly FlagshipPortrait[], layout?: "archetypeCases") {
  check(stories.length === 8 && distinct(stories.map(s => s.personId)), "eight unique portraits");
  for (const story of stories) {
    if (layout) check(filled(story.alternatives) && filled(story.prompt), "archetype comparison");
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
    // Only simplified Chinese uses the curated pool. Other previews show up to three matches.
    const expectedCounts = locale === "zh" ? "339,743,1046" : "3,743,1046";
    check(coverage.items.map(i => i.count).join() === expectedCounts && filled(coverage.scaleLabel), "coverage counts");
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
  cards(required(12, "cards", "workshop").items, 2, 3);
  check(chapters[12].blocks.length === 0 && faq.length > 0 && distinct(faq.map(f => f.question)) &&
    faq.every(f => filled(f.answer)), "complete FAQ");
}

// Legacy pages have separate validators. New slots are selected by declaration
// or by an explicit migration plan, never by a product name.
export function inspectFlagshipVariants(chapters: readonly ChapterInput[], plan: SlotPlan = {}) {
  const errors: string[] = [];
  const text = (s: unknown): s is string => typeof s === "string" && !!s.trim();
  const unique = (xs: readonly string[]) => xs.every(text) && new Set(xs.map(x => x.trim())).size === xs.length;
  const list = <T>(xs: readonly T[] | undefined, n: number, valid: (x: T) => boolean) =>
    Array.isArray(xs) && xs.length >= n && xs.every(x => x && valid(x));
  const benefits = (b?: { title: string; items: readonly string[] }) =>
    text(b?.title) && list(b?.items, 2, text) && unique(b!.items);
  const passage = (p?: { title: string; text: string }) => text(p?.title) && text(p?.text);
  const evidence = (source?: { label: string; href: string }) => {
    if (!text(source?.label) || !text(source?.href)) return false;
    try {
      const url = new URL(source.href);
      return url.protocol === "https:" && !!url.hostname && !url.username && !url.password;
    } catch { return false; }
  };
  const modes = new Set<string>(Object.values(editorialSlots));
  if ((Object.keys(plan).length || chapters.some(c => c.mode || modes.has(c.variant))) &&
      (chapters.length !== 13 || !unique(chapters.map(c => c.id)))) errors.push("13 unique chapter anchors");
  for (let i = 0; i < Math.max(13, chapters.length); i++) {
    const slot = (i + 1) as Slot;
    const chapter = chapters[i];
    const declared = chapter?.mode ?? chapter?.variant;
    const expected = plan[slot] ?? (modes.has(declared) ? declared : undefined);
    if (!expected) continue;
    const requireField = (ok: unknown, rule: string) => {
      if (!ok) errors.push(`${String(slot).padStart(2, "0")} ${expected}: ${rule}`);
    };
    requireField(expected === editorialSlots[slot] && declared === expected, "slot declaration");
    requireField(text(chapter?.lead), "chapter lead");
    const blocks = Array.isArray(chapter?.blocks) ? chapter.blocks : [];
    const block = blocks.find(b => (b as { type?: string } | null)?.type === expected) as EditorialBlock | undefined;
    requireField(block && blocks.length === 1, "one dedicated block");
    // Legacy blocks can contain related prose. Report what cannot be verified
    // from that shape, without treating prose as empty or inventing scores.
    if (!block) {
      const missing = {
        timeline: "definition, six sourced milestones, measurement boundaries, design and scoring",
        measurementHierarchy: "three measurement levels, framework, implementation and reference",
        layeredReport: "behavior readings separate from Hero, free benefits >=2, paid benefits >=2, later chapter anchor",
        groupedDimensions: "three explicit headers, high and low behavior per row",
        profileCases: "three distinct datasets with overall baseline, contrasting facets, misconception, truth, scene and review question",
        behaviorComparison: ">=3 complete real scenarios and four tool headers including difference",
        interpretationBands: "multi-point ruler, sample boundary card and interpretation limits card",
        effectChart: "compact estimate with sample and scope, experiment with example",
      };
      if (expected === editorialSlots[slot]) requireField(false, "unverified: " + missing[editorialSlots[slot]]);
      continue;
    }
    switch (expected) {
      case "timeline": {
        const b = block.type === expected ? block : undefined;
        requireField(b && text(b.question) && list(b.context, 2, text) && unique(b.context) && text(b.caption) && text(b.scrollHint), "context and caption or scroll hint");
        requireField(b && b.nodes?.length === 6 && list(b.nodes, 6, node =>
          Number.isInteger(node.year) && node.year >= 1000 && node.year <= new Date().getFullYear() &&
          passage(node) && evidence(node.source)) &&
          b.nodes.every((node, i) => i === 0 || node.year > b.nodes[i-1].year) &&
          unique(b.nodes.map(node => node.title)) && unique(b.nodes.map(node => node.source.href)), "six chronological sourced milestones");
        requireField(b && passage(b.measures) && passage(b.limits) && unique([b.measures.text, b.limits.text]), "two measurement boundaries");
        requireField(b && passage(b.design) && text(b.scoring?.label) && b.scoring.href === "#" + chapters[6]?.id && text(chapters[6]?.id), "design and chapter 07 scoring link");
        break;
      }
      case "measurementHierarchy": {
        const b = block.type === expected ? block : undefined;
        requireField(b && unique([b.structure, b.scope]) && b.levels?.length === 3 &&
          list(b.levels, 3, passage) && unique(b.levels.map(level => level.title)), "measurement levels");
        requireField(b && passage(b.framework) && evidence(b.framework.source) &&
          passage(b.implementation) && passage(b.reference) &&
          unique([b.framework.text, b.implementation.text, b.reference.text]), "framework, implementation and reference");
        break;
      }
      case "layeredReport": {
        const b = block.type === expected ? block : undefined;
        requireField(list(b?.readings, 2, r => text(r.label) && within(r.value, 100) && text(r.behavior)) && unique(b!.readings.map(r => r.label)), "behavior readings");
        requireField(b && !("visual" in b || "chart" in b || "hero" in b), "no bare Hero chart");
        requireField(benefits(b?.free), "free benefits >=2");
        requireField(benefits(b?.paid) && b?.paid.title !== b?.free?.title &&
          b?.paid.items.some(item => !Array.isArray(b.free?.items) || !b.free.items.includes(item)), "paid benefits >=2");
        requireField(text(b?.next?.label) && chapters.slice(i + 1).some(c => "#" + c.id === b?.next.href), "later chapter anchor");
        break;
      }
      case "groupedDimensions": {
        const b = block.type === expected ? block : undefined;
        requireField(Array.isArray(b?.headers) && b.headers.length === 3 && unique(b.headers), "three explicit headers");
        requireField(list(b?.groups, 1, g => text(g.title) && list(g.rows, 1, r =>
          text(r.label) && unique([r.high, r.low]))), "high and low behavior per row");
        break;
      }
      case "profileCases": {
        const cases = block.type === expected ? block.cases : undefined;
        requireField(cases?.length === 3, "three cases");
        const signatures = new Set<string>();
        requireField(list(cases, 3, c => text(c.baseline?.label) && within(c.baseline.value, 100)), "overall baseline");
        requireField(list(cases, 3, c => {
          if (!list(c.facets, 2, f => text(f.axis) && text(f.label) && within(f.value, 100)) ||
              c.facets.length > 6 || !unique(c.facets.map(f => f.axis))) return false;
          const values = c.facets.map(f => f.value);
          signatures.add(JSON.stringify([c.baseline?.value, values.slice().sort((a, b) => a - b)]));
          return Math.min(...values) < Math.max(...values);
        }), "contrasting facets");
        requireField(signatures.size === 3, "distinct datasets");
        requireField(list(cases, 3, c => text(c.title) && unique([c.misconception, c.truth, c.scene, c.question])),
          "misconception, truth, scene and review question");
        break;
      }
      case "behaviorComparison": {
        const b = block.type === expected ? block : undefined;
        requireField(list(b?.scenes, 3, s => unique([s.dilemma, s.explanation, s.boundary, s.action])) &&
          unique(b!.scenes.map(s => s.dilemma)), ">=3 complete real scenarios");
        requireField(b?.headers && unique([b.headers.tool, b.headers.question, b.headers.difference, b.headers.use]),
          "four headers including difference");
        requireField(list(b?.tools, 2, r => [r.tool, r.question, r.difference, r.use].every(text)), "tool differences");
        break;
      }
      case "interpretationBands": {
        const b = block.type === expected ? block : undefined;
        requireField(text(b?.accuracy) && text(b?.critical), "accuracy and threshold explanation");
        requireField(list(b?.points, 2, p => text(p.label) && within(p.value, 100)) &&
          unique(b!.points.map(p => p.label)) && b!.points.some(p => p.label === b!.focus), "one focus on multi-point ruler");
        requireField(list(b?.bands, 2, r => text(r.label) && text(r.meaning) && within(r.end, 100)) &&
          b!.bands.every((r, j, a) => r.end > (a[j - 1]?.end ?? 0)) && b!.bands.at(-1)?.end === 100, "ordered bands");
        requireField(text(b?.sample?.title) && text(b?.sample?.text), "sample boundary card");
        requireField(benefits(b?.limits) && b?.limits.title !== b?.sample?.title, "interpretation limits card");
        break;
      }
      case "effectChart": {
        const b = block.type === expected ? block : undefined;
        requireField(b?.studies?.length === 2 && list(b.studies, 2, study =>
          list(study.values, 1, p => text(p.label) && within(p.value, .5)) &&
          study.values.length <= 2 && unique(study.values.map(p => p.label)) &&
          [study.summary, study.statistic, study.scope, study.interpretation, study.source?.label].every(text) &&
          text(study.source?.href) && study.source.href.startsWith("https://")) && unique(b.studies.map(s => s.source.href)),
          "two sourced studies 0.00–0.50 with sample and scope");
        requireField(b?.experiment && unique([b.experiment.action, b.experiment.example, b.experiment.output, b.experiment.check]), "experiment with example");
        break;
      }
    }
  }
  return errors;
}

export function validateFlagshipVariants(chapters: readonly ChapterInput[], plan?: SlotPlan) {
  const errors = inspectFlagshipVariants(chapters, plan);
  check(!errors.length, errors.join("\n"));
}

export function validateEqLanding(
  chapters: readonly import("@/content/tests/flagship/schema").SelfReportChapter[],
  faq: import("@/content/tests/flagship/schema").FlagshipFaq,
  locale: "zh" | "zh-TW" | "en" = "zh",
) {
  const modes = [
    "reportLayers",
    "timeline",
    "cards",
    "keyBalance",
    "pairedReading",
    "portraits",
    "scorePaths",
    "evidenceIntervals",
    "table",
    "start",
    "referenceScale",
    "evidenceIntervals",
  ];
  check(
    chapters.length === 13 &&
      distinct(chapters.flatMap((c) => [c.id, ...(c.aliases ?? [])])) &&
      chapters[12].id === "faq",
    "EQ chapters",
  );
  check(
    faq.length === 8 && distinct(faq.map((f) => f.question)) && faq.every((f) => filled(f.answer)),
    "EQ FAQ",
  );
  chapters.forEach((ch, i) => {
    check(
      ch.number === String(i + 1).padStart(2, "0") &&
        [ch.title, ch.question, ch.lead].every(filled) &&
        (!modes[i] || ch.blocks.some((b) => b.type === modes[i])),
      "EQ slot " + ch.number,
    );
    if (i === 4)
      check(
        ch.blocks.some((b) => b.type === "guidance"),
        "EQ checks",
      );
    if (i === 5) {
      const [wall, prompts] = ch.blocks;
      check(ch.blocks.length === 2 && wall?.type === "portraits" &&
        wall.items.every((item, index) => filled(item.reflection) && filled(item.displayName) &&
          item.interest === (locale === "en" ? ["Emotional awareness", "Emotion regulation", "Understanding others", "Relationship communication"] : locale === "zh-TW" ? ["情緒覺察", "情緒調節", "理解他人", "關係溝通"] : ["情绪觉察", "情绪调节", "理解他人", "关系沟通"])[Math.floor(index / 2)]) &&
        prompts?.type === "cards" && prompts.items.length === 4 && filled(prompts.caption) &&
        prompts.items.every(item => filled(item.link?.href)), "EQ story pairs and prompts");
    }
    if (i === 9)
      check(
        ch.blocks.some((b) => b.type === "trust"),
        "EQ trust",
      );
    if (i === 8) check(ch.blocks.filter((b) => b.type === "table").length === 4, "EQ application");
    for (const b of ch.blocks) {
      if ("axes" in b)
        check(
          b.axes.map((a) => [a.code, a.raw, a.score, a.reverse].join("/")).join(",") ===
            "SA/58/109/4,ER/47/87/6,EM/54/101/3,RM/48/89/3",
          "EQ sample",
        );
      switch (b.type) {
        case "timeline":
          check(
            b.nodes.length === 6 &&
              b.nodes.every(
                (n, j) =>
                  n.source.href.startsWith("https://") &&
                  filled(n.text) &&
                  (!j || n.year > b.nodes[j - 1].year),
              ),
            "EQ timeline",
          );
          break;
        case "portraits":
          validatePortraits(b.items);
          break;
        case "guidance":
          check(b.items.length === 3 && b.items.every(filled) && filled(b.title), "EQ guidance");
          break;
        case "trust":
          check(filled(b.text), "EQ trust");
          break;
        case "keyBalance":
          check(filled(b.caption) && filled(b.source.href), "EQ design");
          break;
        case "reportLayers":
          check(b.items.length === 4 && filled(b.free) && filled(b.optional), "EQ layers");
          break;
        case "pairedReading":
          check(
            b.pairs.length === 3 &&
              distinct(b.pairs.map((p) => p.axes.join())) &&
              b.pairs.every(
                (p) =>
                  p.axes[0] !== p.axes[1] &&
                  p.axes.every((n) => b.axes[n]) &&
                  [p.explanation, p.example, p.check, p.assumption].every(filled),
              ),
            "EQ pairs",
          );
          break;
        case "referenceScale":
          check(b.bands.map((v) => v.min).join() === "55,85,93,108,116", "EQ bands");
          break;
        case "evidenceIntervals":
          check(
            b.data.length === 2 &&
              b.data.every((d) => validInterval([d.low, d.high], d.value, 0, 1.6)) &&
              filled(b.caption) &&
              b.source.href.startsWith("https://"),
            "EQ study",
          );
          break;
        case "scorePaths":
          check(b.raw === 58 && b.paths.length === 3 && b.paths.every((p) => filled(p.text)), "EQ scoring");
          break;
        case "table":
          check(b.rows.length && b.rows.every((r) => r.length === b.columns.length), "EQ columns");
          break;
      }
    }
  });
}
