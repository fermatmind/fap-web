import landing1 from "@/content/tests/landing-copy/career94/zh.json";
import { zhHeroSample } from "./zh-sample-presets";
import type { Career94FlagshipContent, FlagshipCard, FlagshipPortrait } from "../schema";

export const career94ZhTitle = landing1["career94Flagship.title"];
export const career94ZhDescription = landing1["career94Flagship.description"];
const unlock = landing1["career94Flagship.chapters.0.blocks.2.text"];

const link = (label: string, href: string) => ({ label, href });
const field = (label: string, text: string) => ({ label, text });
const sample = { ...link(landing1["career94Flagship.hero.secondaryCta.label"], "/zh/reports/samples/career94"), purpose: "careerSample" } as const;
const start = { ...link(landing1["career94Flagship.start.label"], "/zh/career/assessment/take"), purpose: "careerStart" } as const;
const worksheet = link(landing1["career94Flagship.chapters.4.blocks.1.items.1.label"], "/zh/career/interest-worksheet");
const guide = link(landing1["career94Flagship.chapters.7.blocks.3.items.0.label"], "/zh/articles/career-confusion-test-map");
const validity = link(landing1["career94Flagship.chapters.10.blocks.2.items.0.label"], "/zh/reliability-validity");
const onet = link(landing1["career94Flagship.chapters.3.blocks.0.sources.0.link.label"], "https://www.onetcenter.org/reports/IP_Manual.html");
const hoff = link(landing1["career94Flagship.chapters.11.blocks.0.items.0.link.label"], "https://www.sciencedirect.com/science/article/pii/S0001879120301287");
const nye = link(landing1["career94Flagship.chapters.11.blocks.0.items.1.link.label"], "https://pubmed.ncbi.nlm.nih.gov/26168474/");
const twa = link(landing1["career94Flagship.chapters.3.blocks.0.sources.1.link.label"], "https://vpr.psych.umn.edu/theory-work-adjustment");
const context = link(landing1["career94Flagship.chapters.3.blocks.0.sources.2.link.label"], "https://www.onetonline.org/find/descriptor/browse/4.C");
const low = link(landing1["career94Flagship.chapters.7.blocks.0.source.label"], "https://pubmed.ncbi.nlm.nih.gov/16187855/");
const fit = link(landing1.support[0], "https://doi.org/10.1111/j.1744-6570.2005.00672.x");
const tools = link(landing1["career94Flagship.chapters.8.blocks.5.items.0.label"], "/zh/career/tests#career-tests-comparison");
const holland = link(landing1["career94Flagship.chapters.8.blocks.4.rows.1.0.label"], "/zh/tests/holland-career-interest-test-riasec");

function job(title: string, slug: string, interestCode: NonNullable<FlagshipCard["interestCode"]>, task: string, artifact: string, question: string) {
  return { title, interestCode, fields: [field(landing1["career94Flagship.chapters.8.blocks.0.items.0.fields.0.label"], task), field(landing1["career94Flagship.chapters.8.blocks.0.items.0.fields.1.label"], artifact), field(landing1["career94Flagship.chapters.8.blocks.0.items.0.fields.2.label"], question)], link: link(landing1["career94Flagship.chapters.8.blocks.0.items.0.link.label"], `/zh/career/jobs/${slug}`) };
}

const jobs = [
  job(landing1["career94Flagship.heroSample.samples.0.candidates.0.0"], "industrial-engineers", ["C", "I", "R"], landing1["career94Flagship.chapters.8.blocks.0.items.0.fields.0.text"], landing1["career94Flagship.chapters.8.blocks.0.items.0.fields.1.text"], landing1["career94Flagship.chapters.8.blocks.0.items.0.fields.2.text"]),
  job(landing1["career94Flagship.heroSample.samples.0.candidates.1.0"], "operations-research-analysts", ["I", "C"], landing1["career94Flagship.chapters.8.blocks.0.items.1.fields.0.text"], landing1["career94Flagship.chapters.8.blocks.0.items.1.fields.1.text"], landing1["career94Flagship.chapters.8.blocks.0.items.1.fields.2.text"]),
  job(landing1["career94Flagship.chapters.8.blocks.0.items.2.title"], "logisticians", ["C", "E", "I"], landing1["career94Flagship.chapters.8.blocks.0.items.2.fields.0.text"], landing1["career94Flagship.chapters.8.blocks.0.items.2.fields.1.text"], landing1["career94Flagship.chapters.8.blocks.0.items.2.fields.2.text"]),
  job(landing1["career94Flagship.chapters.8.blocks.0.items.3.title"], "data-scientists", ["I", "C"], landing1["career94Flagship.chapters.8.blocks.0.items.3.fields.0.text"], landing1["career94Flagship.chapters.8.blocks.0.items.3.fields.1.text"], landing1["career94Flagship.chapters.8.blocks.0.items.3.fields.2.text"]),
  job(landing1["career94Flagship.chapters.8.blocks.0.items.4.title"], "technical-writers", ["C", "A", "I"], landing1["career94Flagship.chapters.8.blocks.0.items.4.fields.0.text"], landing1["career94Flagship.chapters.8.blocks.0.items.4.fields.1.text"], landing1["career94Flagship.chapters.8.blocks.0.items.4.fields.2.text"]),
  job(landing1["career94Flagship.chapters.8.blocks.0.items.5.title"], "human-resources-specialists", ["E", "C", "S"], landing1["career94Flagship.chapters.8.blocks.0.items.5.fields.0.text"], landing1["career94Flagship.chapters.8.blocks.0.items.5.fields.1.text"], landing1["career94Flagship.chapters.8.blocks.0.items.5.fields.2.text"]),
  job(landing1["career94Flagship.chapters.8.blocks.0.items.6.title"], "occupational-therapists", ["S", "I"], landing1["career94Flagship.chapters.8.blocks.0.items.6.fields.0.text"], landing1["career94Flagship.chapters.8.blocks.0.items.6.fields.1.text"], landing1["career94Flagship.chapters.8.blocks.0.items.6.fields.2.text"]),
  job(landing1["career94Flagship.chapters.8.blocks.0.items.7.title"], "physical-therapists", ["S", "I", "R"], landing1["career94Flagship.chapters.8.blocks.0.items.7.fields.0.text"], landing1["career94Flagship.chapters.8.blocks.0.items.7.fields.1.text"], landing1["career94Flagship.chapters.8.blocks.0.items.7.fields.2.text"]),
];

const portraits = [
  { personId: "leonardo-da-vinci", evidenceId: "e2", interest: landing1["career94Flagship.chapters.5.blocks.0.items.0.interest"], activity: landing1["career94Flagship.chapters.5.blocks.0.items.0.activity"] },
  { personId: "marie-curie", evidenceId: "e1", interest: landing1["career94Flagship.chapters.5.blocks.0.items.1.interest"], activity: landing1["career94Flagship.chapters.5.blocks.0.items.1.activity"] },
  { personId: "florence-nightingale", evidenceId: "e1", interest: landing1["career94Flagship.chapters.5.blocks.0.items.2.interest"], activity: landing1["career94Flagship.chapters.5.blocks.0.items.2.activity"] },
  { personId: "benjamin-franklin", evidenceId: "e1", interest: landing1["career94Flagship.chapters.5.blocks.0.items.3.interest"], activity: landing1["career94Flagship.chapters.5.blocks.0.items.3.activity"] },
  { personId: "ada-lovelace", evidenceId: "e2", interest: landing1["career94Flagship.chapters.5.blocks.0.items.4.interest"], activity: landing1["career94Flagship.chapters.5.blocks.0.items.4.activity"] },
  { personId: "charles-darwin", evidenceId: "e2", interest: landing1["career94Flagship.chapters.5.blocks.0.items.5.interest"], activity: landing1["career94Flagship.chapters.5.blocks.0.items.5.activity"] },
  { personId: "cai-lun", evidenceId: "e1", interest: landing1["career94Flagship.chapters.5.blocks.0.items.6.interest"], activity: landing1["career94Flagship.chapters.5.blocks.0.items.6.activity"] },
  { personId: "james-watt", evidenceId: "e1", interest: landing1["career94Flagship.chapters.5.blocks.0.items.7.interest"], activity: landing1["career94Flagship.chapters.5.blocks.0.items.7.activity"] },
] satisfies readonly FlagshipPortrait[];

const activityCards = [
  { badge: landing1["career94Flagship.chapters.2.blocks.0.items.0.badge"], title: landing1["career94Flagship.chapters.2.blocks.0.items.0.title"], text: landing1["career94Flagship.chapters.2.blocks.0.items.0.text"] },
  { badge: landing1["career94Flagship.chapters.2.blocks.0.items.1.badge"], title: landing1["career94Flagship.chapters.2.blocks.0.items.1.title"], text: landing1["career94Flagship.chapters.2.blocks.0.items.1.text"] },
  { badge: landing1["career94Flagship.chapters.2.blocks.0.items.2.badge"], title: landing1["career94Flagship.chapters.2.blocks.0.items.2.title"], text: landing1["career94Flagship.chapters.2.blocks.0.items.2.text"] },
  { badge: landing1["career94Flagship.chapters.2.blocks.0.items.3.badge"], title: landing1["career94Flagship.chapters.2.blocks.0.items.3.title"], text: landing1["career94Flagship.chapters.2.blocks.0.items.3.text"] },
  { badge: landing1["career94Flagship.chapters.2.blocks.0.items.4.badge"], title: landing1["career94Flagship.chapters.2.blocks.0.items.4.title"], text: landing1["career94Flagship.chapters.2.blocks.0.items.4.text"] },
  { badge: landing1["career94Flagship.chapters.2.blocks.0.items.5.badge"], title: landing1["career94Flagship.chapters.2.blocks.0.items.5.title"], text: landing1["career94Flagship.chapters.2.blocks.0.items.5.text"] },
];

const faq = [
  { question: landing1["career94Flagship.faq.0.question"], answer: landing1["career94Flagship.faq.0.answer"] },
  { question: landing1["career94Flagship.faq.1.question"], answer: landing1["career94Flagship.faq.1.answer"] },
  { question: landing1["career94Flagship.faq.2.question"], answer: landing1["career94Flagship.faq.2.answer"] },
  { question: landing1["career94Flagship.faq.3.question"], answer: landing1["career94Flagship.faq.3.answer"] },
  { question: landing1["career94Flagship.faq.4.question"], answer: landing1["career94Flagship.faq.4.answer"] },
  { question: landing1["career94Flagship.faq.5.question"], answer: landing1["career94Flagship.faq.5.answer"] },
  { question: landing1["career94Flagship.faq.6.question"], answer: landing1["career94Flagship.faq.6.answer"] },
  { question: landing1["career94Flagship.faq.7.question"], answer: landing1["career94Flagship.faq.7.answer"] },
];

export const career94ZhFlagship = {
  heroSample: zhHeroSample,
  locale: "zh",
  language: "zh-CN",
  brand: landing1["career94Flagship.brand"],
  publisher: { name: landing1["career94Flagship.publisher.name"], description: landing1["career94Flagship.publisher.description"] },
  breadcrumb: { home: link(landing1["career94Flagship.breadcrumb.home.label"], "/"), tests: link(landing1["career94Flagship.breadcrumb.tests.label"], "/zh/tests") },
  title: career94ZhTitle,
  description: career94ZhDescription,
  hero: {
    breadcrumb: { home: link(landing1["career94Flagship.breadcrumb.home.label"], "/"), tests: link(landing1["career94Flagship.breadcrumb.tests.label"], "/zh/tests"), label: landing1["career94Flagship.brand"] },
    eyebrow: null,
    title: landing1["career94Flagship.hero.title"],
    subtitle: landing1["career94Flagship.hero.subtitle"],
    subtitlePlacement: "inside",
    intro: landing1["career94Flagship.hero.intro"],
    secondaryCta: sample,
    trustBadges: [landing1["career94Flagship.hero.trustBadges.0"], landing1["career94Flagship.hero.trustBadges.1"], landing1["career94Flagship.hero.trustBadges.2"]],
  },
  start,
  resume: landing1["career94Flagship.resume"],
  sample,
  sampleLabels: [landing1["career94Flagship.sampleLabels.0"], landing1["career94Flagship.sampleLabels.1"], landing1["career94Flagship.sampleLabels.2"], landing1["career94Flagship.sampleLabels.3"], landing1["career94Flagship.sampleLabels.4"], landing1["career94Flagship.sampleLabels.5"]],
  sampleCaption: landing1["career94Flagship.sampleCaption"],
  samplePreview: { example: landing1["career94Flagship.samplePreview.example"], tie: landing1["career94Flagship.samplePreview.tie"], candidates: landing1["career94Flagship.samplePreview.candidates"] },
  toc: landing1["career94Flagship.toc"],
  sections: landing1["career94Flagship.sections"],
  first: { progress: landing1["career94Flagship.first.progress"], hint: landing1["career94Flagship.first.hint"] },
  swipe: landing1["career94Flagship.swipe"],
  closing: {
    title: landing1["career94Flagship.closing.title"],
    subtitle: landing1["career94Flagship.closing.subtitle"],
    trustBadges: [landing1["career94Flagship.closing.trustBadges.0"], landing1["career94Flagship.closing.trustBadges.1"], landing1["career94Flagship.closing.trustBadges.2"]],
  },
  faq,
  chapters: [
    { variant: "resultShowcase", id: "career-results-title", title: landing1["career94Flagship.chapters.0.title"], label: landing1["career94Flagship.chapters.0.label"],
      lead: landing1["career94Flagship.chapters.0.lead"],
      blocks: [
        { type: "sample", free: { title: landing1["career94Flagship.chapters.0.blocks.0.free.title"], text: landing1["career94Flagship.chapters.0.blocks.0.free.text"] },
          trials: { title: landing1["career94Flagship.chapters.0.blocks.0.trials.title"], items: [
            { title: landing1["career94Flagship.heroSample.samples.0.candidates.1.0"], text: landing1["career94Flagship.chapters.0.blocks.0.trials.items.0.text"], link: link(landing1["career94Flagship.heroSample.samples.0.candidates.1.0"], "#career-trial-jobs") },
            { title: landing1["career94Flagship.heroSample.samples.0.candidates.0.0"], text: landing1["career94Flagship.chapters.0.blocks.0.trials.items.1.text"], link: link(landing1["career94Flagship.heroSample.samples.0.candidates.0.0"], "#career-seven-days") },
          ] },
          deep: {
            title: landing1["career94Flagship.chapters.0.blocks.0.deep.title"],
            style: { title: landing1.axisTitle, axes: [
              { axis: "method_discretion", label: landing1.workAxes.method_discretion.label, ends: [landing1.workAxes.method_discretion.low, landing1.workAxes.method_discretion.high] },
              { axis: "task_switching", label: landing1.workAxes.task_switching.label, ends: [landing1.workAxes.task_switching.low, landing1.workAxes.task_switching.high] },
              { axis: "coordination", label: landing1.workAxes.coordination.label, ends: [landing1.workAxes.coordination.low, landing1.workAxes.coordination.high] },
              { axis: "external_contact", label: landing1.workAxes.external_contact.label, ends: [landing1.workAxes.external_contact.low, landing1.workAxes.external_contact.high] },
              { axis: "physical_activity", label: landing1.workAxes.physical_activity.label, ends: [landing1.workAxes.physical_activity.low, landing1.workAxes.physical_activity.high] },
            ] },
            conditions: { title: landing1["career94Flagship.chapters.0.blocks.0.deep.conditions.title"], axes: [
              { axis: "predictable_hours", label: landing1["career94Flagship.chapters.0.blocks.0.deep.conditions.axes.0.label"] },
              { axis: "stable_income", label: landing1["career94Flagship.chapters.0.blocks.0.deep.conditions.axes.1.label"] },
              { axis: "learning_support", label: landing1["career94Flagship.chapters.0.blocks.0.deep.conditions.axes.2.label"] },
              { axis: "visible_benefit", label: landing1["career94Flagship.chapters.0.blocks.0.deep.conditions.axes.3.label"] },
              { axis: "advancement_path", label: landing1["career94Flagship.chapters.0.blocks.0.deep.conditions.axes.4.label"] },
              { axis: "flexible_location", label: landing1["career94Flagship.chapters.0.blocks.0.deep.conditions.axes.5.label"] },
            ], constraint: landing1["career94Flagship.chapters.0.blocks.0.deep.conditions.constraint"] },
            plan: field(landing1["career94Flagship.chapters.0.blocks.0.deep.plan.label"], landing1["career94Flagship.chapters.0.blocks.0.deep.plan.text"]),
          } },
        { type: "links", items: [sample, link(landing1["career94Flagship.chapters.0.blocks.1.items.1.label"], "#career-seven-days")] },
        { type: "note", title: landing1["career94Flagship.chapters.0.blocks.2.title"], text: unlock },
      ],
    },
    { variant: "structure", id: "career-definition", title: landing1["career94Flagship.chapters.1.title"], label: landing1["career94Flagship.chapters.1.label"],
      lead: landing1["career94Flagship.chapters.1.lead"],
      blocks: [
        { type: "modules", groups: [{ size: 3, label: landing1["career94Flagship.chapters.1.blocks.0.groups.0.label"] }, { size: 1, label: landing1["career94Flagship.chapters.1.blocks.0.groups.1.label"], patterned: true }], label: landing1["career94Flagship.chapters.1.blocks.0.label"], items: [
          { count: 42, countLabel: landing1["career94Flagship.chapters.1.blocks.0.items.0.countLabel"], title: landing1["career94Flagship.chapters.1.blocks.0.items.0.title"], text: landing1["career94Flagship.chapters.1.blocks.0.items.0.text"] },
          { count: 20, countLabel: landing1["career94Flagship.chapters.1.blocks.0.items.1.countLabel"], title: landing1["career94Flagship.chapters.1.blocks.0.items.1.title"], text: landing1["career94Flagship.chapters.1.blocks.0.items.1.text"] },
          { count: 24, countLabel: landing1["career94Flagship.chapters.1.blocks.0.items.2.countLabel"], title: landing1["career94Flagship.chapters.1.blocks.0.items.2.title"], text: landing1["career94Flagship.chapters.1.blocks.0.items.2.text"] },
          { count: 8, countLabel: landing1["career94Flagship.chapters.1.blocks.0.items.3.countLabel"], title: landing1["career94Flagship.chapters.1.blocks.0.items.3.title"], badge: landing1.support[1], text: landing1["career94Flagship.chapters.1.blocks.0.items.3.text"] },
        ] },
        { type: "cards", columns: 2, items: [
          { title: landing1["career94Flagship.chapters.1.blocks.1.items.0.title"], text: landing1["career94Flagship.chapters.1.blocks.1.items.0.text"] },
          { title: landing1["career94Flagship.chapters.1.blocks.1.items.1.title"], text: landing1["career94Flagship.chapters.1.blocks.1.items.1.text"] },
        ] },
        { type: "links", items: [link(landing1["career94Flagship.chapters.1.blocks.2.items.0.label"], "#career-matrix-title"), link(landing1.support[2], "#career-theory"), link(landing1.support[3], "#career-scoring")] },
      ],
    },
    { variant: "dimensionSpectrum", id: "career-matrix-title", title: landing1["career94Flagship.chapters.2.title"], label: landing1["career94Flagship.chapters.2.label"],
      lead: landing1["career94Flagship.chapters.2.lead"],
      blocks: [
        { type: "cards", variant: "activities", columns: 3, title: landing1["career94Flagship.chapters.2.blocks.0.title"], caption: landing1["career94Flagship.chapters.2.blocks.0.caption"], items: activityCards },
        { type: "spectra", scale: landing1["career94Flagship.chapters.2.blocks.1.scale"],
          items: [
            { title: landing1["career94Flagship.chapters.2.blocks.1.items.0.title"], axis: "coordination", ends: [landing1["career94Flagship.chapters.2.blocks.1.items.0.ends.0"], landing1["career94Flagship.chapters.2.blocks.1.items.0.ends.1"]], text: landing1["career94Flagship.chapters.2.blocks.1.items.0.text"] },
            { title: landing1["career94Flagship.chapters.2.blocks.1.items.1.title"], axis: "method_discretion", ends: [landing1["career94Flagship.chapters.2.blocks.1.items.1.ends.0"], landing1["career94Flagship.chapters.2.blocks.1.items.1.ends.1"]], text: landing1["career94Flagship.chapters.2.blocks.1.items.1.text"] },
            { title: landing1["career94Flagship.chapters.2.blocks.1.items.2.title"], axis: "task_switching", ends: [landing1["career94Flagship.chapters.2.blocks.1.items.2.ends.0"], landing1["career94Flagship.chapters.2.blocks.1.items.2.ends.1"]], text: landing1["career94Flagship.chapters.2.blocks.1.items.2.text"] },
            { title: landing1["career94Flagship.chapters.2.blocks.1.items.3.title"], axis: "external_contact", ends: [landing1["career94Flagship.chapters.2.blocks.1.items.3.ends.0"], landing1["career94Flagship.chapters.2.blocks.1.items.3.ends.1"]], text: landing1["career94Flagship.chapters.2.blocks.1.items.3.text"] },
            { title: landing1["career94Flagship.chapters.2.blocks.1.items.4.title"], axis: "physical_activity", ends: [landing1["career94Flagship.chapters.2.blocks.1.items.4.ends.0"], landing1["career94Flagship.chapters.2.blocks.1.items.4.ends.1"]], text: landing1["career94Flagship.chapters.2.blocks.1.items.4.text"] },
          ],
        },
        { type: "conditions", title: landing1["career94Flagship.chapters.2.blocks.2.title"], caption: landing1["career94Flagship.chapters.2.blocks.2.caption"],
          items: [
            { axis: "predictable_hours", label: landing1["career94Flagship.chapters.0.blocks.0.deep.conditions.axes.0.label"], text: landing1["career94Flagship.chapters.2.blocks.2.items.0.text"] },
            { axis: "stable_income", label: landing1["career94Flagship.chapters.0.blocks.0.deep.conditions.axes.1.label"], text: landing1["career94Flagship.chapters.2.blocks.2.items.1.text"] },
            { axis: "learning_support", label: landing1["career94Flagship.chapters.0.blocks.0.deep.conditions.axes.2.label"], text: landing1["career94Flagship.chapters.2.blocks.2.items.2.text"] },
            { axis: "visible_benefit", label: landing1["career94Flagship.chapters.0.blocks.0.deep.conditions.axes.3.label"], text: landing1["career94Flagship.chapters.2.blocks.2.items.3.text"] },
            { axis: "advancement_path", label: landing1["career94Flagship.chapters.0.blocks.0.deep.conditions.axes.4.label"], text: landing1["career94Flagship.chapters.2.blocks.2.items.4.text"] },
            { axis: "flexible_location", label: landing1["career94Flagship.chapters.0.blocks.0.deep.conditions.axes.5.label"], text: landing1["career94Flagship.chapters.2.blocks.2.items.5.text"] },
          ] },
        { type: "links", items: [link(landing1["career94Flagship.chapters.2.blocks.3.items.0.label"], "#career-trial-jobs"), link(landing1.support[4], "#sample-comparison")] },
      ],
    },
    { variant: "framework", id: "career-theory", title: landing1["career94Flagship.chapters.3.title"], label: landing1["career94Flagship.chapters.3.label"], tone: "warm",
      lead: landing1["career94Flagship.chapters.3.lead"],
      blocks: [
        { type: "funnel", items: [
          { title: landing1["career94Flagship.chapters.3.blocks.0.items.0.title"], badge: landing1["career94Flagship.chapters.3.blocks.0.items.0.badge"], text: landing1["career94Flagship.chapters.3.blocks.0.items.0.text"] },
          { title: landing1["career94Flagship.chapters.3.blocks.0.items.1.title"], badge: landing1["career94Flagship.chapters.3.blocks.0.items.1.badge"], text: landing1["career94Flagship.chapters.3.blocks.0.items.1.text"] },
          { title: landing1["career94Flagship.chapters.3.blocks.0.items.2.title"], badge: landing1["career94Flagship.chapters.3.blocks.0.items.2.badge"], text: landing1["career94Flagship.chapters.3.blocks.0.items.2.text"] },
        ], sources: [
          { title: landing1["career94Flagship.chapters.3.blocks.0.sources.0.title"], text: landing1["career94Flagship.chapters.3.blocks.0.sources.0.text"], link: onet },
          { title: landing1["career94Flagship.chapters.3.blocks.0.sources.1.title"], text: landing1["career94Flagship.chapters.3.blocks.0.sources.1.text"], link: twa },
          { title: landing1["career94Flagship.chapters.3.blocks.0.sources.2.title"], text: landing1["career94Flagship.chapters.3.blocks.0.sources.2.text"], link: context },
        ] },
        { type: "links", items: [link(landing1["career94Flagship.chapters.3.blocks.1.items.0.label"], "#career-scoring"), link(landing1.support[5], "#career-evidence")] },
      ],
    },
    { variant: "comparisonCards", id: "career-tradeoffs", title: landing1["career94Flagship.chapters.4.title"], label: landing1["career94Flagship.chapters.4.label"],
      lead: landing1["career94Flagship.chapters.4.lead"],
      blocks: [
        { type: "cards", variant: "tradeoffs", columns: 3, items: [
          { visual: { kind: "profile", label: landing1["career94Flagship.chapters.4.blocks.0.items.0.visual.label"], tie: { axes: ["A", "C"], label: landing1["career94Flagship.chapters.4.blocks.0.items.0.visual.tie.label"] }, points: [{ axis: "R", value: 75 }, { axis: "I", value: 100 }, { axis: "A", value: 50 }, { axis: "S", value: 25 }, { axis: "E", value: 25 }, { axis: "C", value: 50 }] }, chips: [{ label: "A 50", tone: "preference" }, { label: "C 50", tone: "preference" }], title: landing1["career94Flagship.chapters.4.blocks.0.items.0.title"], fields: [field(landing1["career94Flagship.chapters.4.blocks.0.items.0.fields.0.label"], landing1["career94Flagship.chapters.4.blocks.0.items.0.fields.0.text"]), field(landing1["career94Flagship.chapters.4.blocks.0.items.0.fields.1.label"], landing1["career94Flagship.chapters.4.blocks.0.items.0.fields.1.text"]), field(landing1["career94Flagship.chapters.4.blocks.0.items.0.fields.2.label"], landing1["career94Flagship.chapters.4.blocks.0.items.0.fields.2.text"])] },
          { visual: { kind: "status", label: landing1["career94Flagship.chapters.4.blocks.0.items.1.visual.label"], diagram: { rows: [landing1["career94Flagship.chapters.4.blocks.0.items.1.visual.diagram.rows.0"], landing1["career94Flagship.chapters.4.blocks.0.items.1.visual.diagram.rows.1"], landing1["career94Flagship.chapters.4.blocks.0.items.1.visual.diagram.rows.2"]], states: [landing1["career94Flagship.chapters.4.blocks.0.items.1.visual.diagram.states.0"], landing1["career94Flagship.chapters.4.blocks.0.items.1.visual.diagram.states.1"]] }, items: [{ text: landing1["career94Flagship.chapters.4.blocks.0.items.1.visual.items.0.text"], tone: "preference" }, { text: landing1["career94Flagship.chapters.4.blocks.0.items.1.visual.items.1.text"], tone: "constraint" }] }, chips: [{ label: landing1["career94Flagship.chapters.4.blocks.0.items.1.chips.0.label"], tone: "constraint" }, { label: landing1["career94Flagship.chapters.4.blocks.0.items.1.chips.1.label"], tone: "constraint" }], title: landing1["career94Flagship.chapters.4.blocks.0.items.1.title"], fields: [field(landing1["career94Flagship.chapters.4.blocks.0.items.0.fields.0.label"], landing1["career94Flagship.chapters.4.blocks.0.items.1.fields.0.text"]), field(landing1["career94Flagship.chapters.4.blocks.0.items.0.fields.1.label"], landing1["career94Flagship.chapters.4.blocks.0.items.1.fields.1.text"]), field(landing1["career94Flagship.chapters.4.blocks.0.items.0.fields.2.label"], landing1["career94Flagship.chapters.4.blocks.0.items.1.fields.2.text"])] },
          { visual: { kind: "profile", label: landing1["career94Flagship.chapters.4.blocks.0.items.2.visual.label"], flat: landing1["career94Flagship.chapters.4.blocks.0.items.2.visual.flat"], points: [{ axis: "R", value: 50 }, { axis: "I", value: 57 }, { axis: "A", value: 54 }, { axis: "S", value: 50 }, { axis: "E", value: 46 }, { axis: "C", value: 43 }] },
            chips: [{ label: "SD < 10", tone: "preference" }, { label: landing1["career94Flagship.chapters.4.blocks.0.items.2.chips.1.label"], tone: "constraint" }],
            title: landing1["career94Flagship.chapters.4.blocks.0.items.2.title"],
            fields: [field(landing1["career94Flagship.chapters.4.blocks.0.items.0.fields.0.label"], landing1["career94Flagship.chapters.4.blocks.0.items.2.fields.0.text"]), field(landing1["career94Flagship.chapters.4.blocks.0.items.0.fields.1.label"], landing1["career94Flagship.chapters.4.blocks.0.items.2.fields.1.text"]), field(landing1["career94Flagship.chapters.4.blocks.0.items.0.fields.2.label"], landing1["career94Flagship.chapters.4.blocks.0.items.2.fields.2.text"])] },
        ] },
        { type: "links", items: [sample, worksheet, link(landing1.support[6], "/zh/articles/career-interests-vs-work-values"), link(landing1.support[7], "#sample-comparison")] },
      ],
    },
    { variant: "showcaseGrid", id: "career-jobs", title: landing1["career94Flagship.chapters.5.title"], label: landing1["career94Flagship.chapters.5.label"],
      lead: landing1["career94Flagship.chapters.5.lead"],
      blocks: [
        { type: "portraits", items: portraits },
        { type: "note", title: landing1["career94Flagship.chapters.5.blocks.1.title"], text: landing1["career94Flagship.chapters.5.blocks.1.text"] },
        { type: "links", items: [link(landing1["career94Flagship.chapters.5.blocks.2.items.0.label"], "#career-trial-jobs"), worksheet] },
      ],
    },
    { variant: "scoring", id: "career-scoring", title: landing1["career94Flagship.chapters.6.title"], label: landing1["career94Flagship.chapters.6.label"], tone: "warm",
      lead: landing1["career94Flagship.chapters.6.lead"],
      blocks: [
        { type: "formula", title: landing1["career94Flagship.chapters.6.blocks.0.title"], formula: landing1["career94Flagship.chapters.6.blocks.0.formula"], graphics: { reversal: landing1["career94Flagship.chapters.6.blocks.0.graphics.reversal"], profileTitle: landing1["career94Flagship.chapters.6.blocks.0.graphics.profileTitle"], profileLabels: [landing1["career94Flagship.chapters.6.blocks.0.graphics.profileLabels.0"], landing1["career94Flagship.chapters.6.blocks.0.graphics.profileLabels.1"]], profileNote: landing1["career94Flagship.chapters.6.blocks.0.graphics.profileNote"], compareSlug: "industrial-engineers" }, direct: landing1["career94Flagship.chapters.6.blocks.0.direct"], reverse: landing1["career94Flagship.chapters.6.blocks.0.reverse"], mean: landing1["career94Flagship.chapters.6.blocks.0.mean"], unit: landing1["career94Flagship.chapters.6.blocks.0.unit"] },
        { type: "cards", columns: 2, items: [
          { title: landing1["career94Flagship.chapters.6.blocks.1.items.0.title"], text: landing1["career94Flagship.chapters.6.blocks.1.items.0.text"] },
          { title: landing1["career94Flagship.chapters.6.blocks.1.items.1.title"], text: landing1["career94Flagship.chapters.6.blocks.1.items.1.text"] },
        ] },
        { type: "coverage", scaleLabel: landing1.support[8], items: [
          { count: 339, title: landing1["career94Flagship.chapters.6.blocks.2.items.0.title"], text: landing1["career94Flagship.chapters.6.blocks.2.items.0.text"] },
          { count: 743, title: landing1["career94Flagship.chapters.6.blocks.2.items.1.title"], text: landing1["career94Flagship.chapters.6.blocks.2.items.1.text"] },
          { count: 1046, title: landing1["career94Flagship.chapters.6.blocks.2.items.2.title"], text: landing1["career94Flagship.chapters.6.blocks.2.items.2.text"] },
        ] },
        { type: "links", items: [link(landing1["career94Flagship.chapters.6.blocks.3.items.0.label"], "#career-tradeoffs"), link(landing1.support[9], "#career-evidence")] },
      ],
    },
    { variant: "stageComparison", id: "career-scenario-title", title: landing1["career94Flagship.chapters.7.title"], label: landing1["career94Flagship.chapters.7.label"],
      lead: landing1["career94Flagship.chapters.7.lead"],
      blocks: [
        { type: "trend", researchTitle: landing1["career94Flagship.chapters.7.blocks.0.researchTitle"], scenarioTitle: landing1["career94Flagship.chapters.7.blocks.0.scenarioTitle"], title: landing1["career94Flagship.chapters.7.blocks.0.title"], source: low, range: [0.40, 0.85], ticks: [0.40, 0.55, 0.70, 0.85], highlight: { index: 2, label: landing1["career94Flagship.chapters.7.blocks.0.highlight.label"] },
          points: [{ label: landing1["career94Flagship.chapters.7.blocks.0.points.0.label"], axisLabel: "14–15.9", value: 0.57 }, { label: landing1["career94Flagship.chapters.7.blocks.0.points.1.label"], axisLabel: "16–17.9", value: 0.58 }, { label: landing1["career94Flagship.chapters.7.blocks.0.points.2.label"], axisLabel: "18–21.9", value: 0.67, ci: [0.66, 0.68] }, { label: landing1["career94Flagship.chapters.7.blocks.0.points.3.label"], axisLabel: "22–24.9", value: 0.70 }],
          scenario: [{ label: landing1["career94Flagship.chapters.7.blocks.0.scenario.0.label"], detail: landing1["career94Flagship.chapters.7.blocks.0.scenario.0.detail"] }, { label: landing1["career94Flagship.chapters.7.blocks.0.scenario.1.label"], detail: landing1["career94Flagship.chapters.7.blocks.0.scenario.1.detail"] }, { label: landing1["career94Flagship.chapters.7.blocks.0.scenario.2.label"], detail: landing1["career94Flagship.chapters.7.blocks.0.scenario.2.detail"] }],
          caption: landing1["career94Flagship.chapters.7.blocks.0.caption"] },
        { type: "cards", variant: "darkAccent", columns: 2, title: landing1["career94Flagship.chapters.7.blocks.1.title"],
          items: [
            { title: landing1["career94Flagship.chapters.7.blocks.1.items.0.title"], badge: landing1["career94Flagship.chapters.7.blocks.1.items.0.badge"],
              fields: [field(landing1["career94Flagship.chapters.7.blocks.1.items.0.fields.0.label"], landing1["career94Flagship.chapters.7.blocks.1.items.0.fields.0.text"]), field(landing1["career94Flagship.chapters.7.blocks.1.items.0.fields.1.label"], landing1["career94Flagship.chapters.7.blocks.1.items.0.fields.1.text"]), field(landing1["career94Flagship.chapters.7.blocks.1.items.0.fields.2.label"], landing1["career94Flagship.chapters.7.blocks.1.items.0.fields.2.text"])] },
            { title: landing1["career94Flagship.chapters.7.blocks.1.items.1.title"], badge: landing1["career94Flagship.chapters.7.blocks.1.items.1.badge"],
              fields: [field(landing1["career94Flagship.chapters.7.blocks.1.items.0.fields.0.label"], landing1["career94Flagship.chapters.7.blocks.1.items.1.fields.0.text"]), field(landing1["career94Flagship.chapters.7.blocks.1.items.0.fields.1.label"], landing1["career94Flagship.chapters.7.blocks.1.items.1.fields.1.text"]), field(landing1["career94Flagship.chapters.7.blocks.1.items.0.fields.2.label"], landing1["career94Flagship.chapters.7.blocks.1.items.1.fields.2.text"])] },
          ],
        },
        { type: "cards", columns: 3, title: landing1["career94Flagship.chapters.7.blocks.2.title"], items: [
          { title: landing1["career94Flagship.chapters.7.blocks.2.items.0.title"], text: landing1["career94Flagship.chapters.7.blocks.2.items.0.text"] },
          { title: landing1["career94Flagship.chapters.7.blocks.2.items.1.title"], text: landing1["career94Flagship.chapters.7.blocks.2.items.1.text"] },
          { title: landing1["career94Flagship.chapters.7.blocks.2.items.2.title"], text: landing1["career94Flagship.chapters.7.blocks.2.items.2.text"] },
        ] },
        { type: "links", items: [guide, worksheet, link(landing1.support[10], "#sample-comparison")] },
      ],
    },
    { variant: "toolsCompare", id: "sample-comparison", title: landing1["career94Flagship.chapters.8.title"], label: landing1["career94Flagship.chapters.8.label"],
      lead: landing1["career94Flagship.chapters.8.lead"],
      blocks: [
        { type: "cards", variant: "jobs", columns: 4, title: landing1["career94Flagship.chapters.8.blocks.0.title"], caption: landing1["career94Flagship.chapters.8.blocks.0.caption"], items: jobs },
        { type: "cards", variant: "compare", columns: 2, title: landing1["career94Flagship.chapters.8.blocks.1.title"], caption: landing1.support[11],
          items: [
            { title: landing1["career94Flagship.chapters.8.blocks.1.items.0.title"], fields: [field(landing1["career94Flagship.chapters.8.blocks.1.items.0.fields.0.label"], landing1["career94Flagship.chapters.8.blocks.1.items.0.fields.0.text"]), field(landing1["career94Flagship.chapters.8.blocks.1.items.0.fields.1.label"], landing1["career94Flagship.chapters.8.blocks.1.items.0.fields.1.text"]), field(landing1["career94Flagship.chapters.8.blocks.1.items.0.fields.2.label"], landing1["career94Flagship.chapters.8.blocks.1.items.0.fields.2.text"])] },
            { title: landing1["career94Flagship.chapters.8.blocks.1.items.1.title"], fields: [field(landing1["career94Flagship.chapters.8.blocks.1.items.0.fields.0.label"], landing1["career94Flagship.chapters.8.blocks.1.items.1.fields.0.text"]), field(landing1["career94Flagship.chapters.8.blocks.1.items.0.fields.1.label"], landing1["career94Flagship.chapters.8.blocks.1.items.1.fields.1.text"]), field(landing1["career94Flagship.chapters.8.blocks.1.items.0.fields.2.label"], landing1["career94Flagship.chapters.8.blocks.1.items.1.fields.2.text"])] },
          ],
        },
        { type: "cards", variant: "compare", columns: 2, title: landing1["career94Flagship.chapters.8.blocks.2.title"],
          caption: landing1.support[12],
          items: [
            { title: landing1["career94Flagship.chapters.8.blocks.0.items.6.title"], fields: [field(landing1["career94Flagship.chapters.8.blocks.2.items.0.fields.0.label"], landing1["career94Flagship.chapters.8.blocks.2.items.0.fields.0.text"]), field(landing1["career94Flagship.chapters.8.blocks.2.items.0.fields.1.label"], landing1["career94Flagship.chapters.8.blocks.2.items.0.fields.1.text"]), field(landing1["career94Flagship.chapters.8.blocks.2.items.0.fields.2.label"], landing1["career94Flagship.chapters.8.blocks.2.items.0.fields.2.text"]), field(landing1["career94Flagship.chapters.8.blocks.0.items.0.fields.2.label"], landing1["career94Flagship.chapters.8.blocks.2.items.0.fields.3.text"])], link: jobs[6].link },
            { title: landing1["career94Flagship.chapters.8.blocks.0.items.7.title"], fields: [field(landing1["career94Flagship.chapters.8.blocks.2.items.0.fields.0.label"], landing1["career94Flagship.chapters.8.blocks.2.items.1.fields.0.text"]), field(landing1["career94Flagship.chapters.8.blocks.2.items.0.fields.1.label"], landing1["career94Flagship.chapters.8.blocks.2.items.1.fields.1.text"]), field(landing1["career94Flagship.chapters.8.blocks.2.items.0.fields.2.label"], landing1["career94Flagship.chapters.8.blocks.2.items.1.fields.2.text"]), field(landing1["career94Flagship.chapters.8.blocks.0.items.0.fields.2.label"], landing1["career94Flagship.chapters.8.blocks.2.items.1.fields.3.text"])], link: jobs[7].link },
          ],
        },
        { type: "featureLink", item: link(landing1["career94Flagship.chapters.8.blocks.3.item.label"], "/zh/career-compare/occupational-therapists-vs-physical-therapists"), description: landing1["career94Flagship.chapters.8.blocks.3.description"] },
        { type: "table", title: landing1["career94Flagship.chapters.8.blocks.4.title"], columns: [landing1["career94Flagship.chapters.8.blocks.4.columns.0"], landing1["career94Flagship.chapters.8.blocks.4.columns.1"], landing1["career94Flagship.chapters.8.blocks.4.columns.2"]], rows: [
          [landing1["career94Flagship.chapters.8.blocks.4.rows.0.0"], landing1["career94Flagship.chapters.8.blocks.4.rows.0.1"], landing1["career94Flagship.chapters.8.blocks.4.rows.0.2"]],
          [holland, landing1["career94Flagship.chapters.8.blocks.4.rows.1.1"], landing1["career94Flagship.chapters.8.blocks.4.rows.1.2"]],
          [landing1["career94Flagship.chapters.8.blocks.4.rows.2.0"], landing1["career94Flagship.chapters.8.blocks.4.rows.2.1"], landing1["career94Flagship.chapters.8.blocks.4.rows.2.2"]],
          [landing1["career94Flagship.chapters.8.blocks.4.rows.3.0"], landing1["career94Flagship.chapters.8.blocks.4.rows.3.1"], landing1["career94Flagship.chapters.8.blocks.4.rows.3.2"]],
        ] },
        { type: "links", items: [tools] },
      ],
    },
    { variant: "steps", id: "career-start", title: landing1["career94Flagship.chapters.9.title"], label: landing1["career94Flagship.chapters.9.label"], tone: "dark",
      lead: landing1["career94Flagship.chapters.9.lead"],
      blocks: [
        { type: "cards", variant: "steps", columns: 4, items: [
          { title: landing1["career94Flagship.chapters.9.blocks.0.items.0.title"], text: landing1["career94Flagship.chapters.9.blocks.0.items.0.text"] },
          { title: landing1["career94Flagship.chapters.9.blocks.0.items.1.title"], text: landing1["career94Flagship.chapters.9.blocks.0.items.1.text"] },
          { title: landing1["career94Flagship.chapters.9.blocks.0.items.2.title"], text: landing1["career94Flagship.chapters.9.blocks.0.items.2.text"] },
          { title: landing1["career94Flagship.chapters.9.blocks.0.items.3.title"], text: landing1["career94Flagship.chapters.9.blocks.0.items.3.text"] },
        ] },
        { type: "start" },
      ],
    },
    { variant: "evidenceBoundary", id: "career-evidence", title: landing1["career94Flagship.chapters.10.title"], label: landing1["career94Flagship.chapters.10.label"],
      lead: landing1["career94Flagship.chapters.10.lead"],
      blocks: [
        { type: "scoreBands", title: landing1["career94Flagship.chapters.10.blocks.0.title"], marker: 25, markerLabel: landing1["career94Flagship.chapters.10.blocks.0.markerLabel"], breakLabel: landing1["career94Flagship.chapters.10.blocks.0.breakLabel"],
          bands: [
            { end: 5, label: landing1["career94Flagship.chapters.10.blocks.0.bands.0.label"], text: landing1["career94Flagship.chapters.10.blocks.0.bands.0.text"] },
            { end: 12, label: landing1["career94Flagship.chapters.10.blocks.0.bands.1.label"], text: landing1["career94Flagship.chapters.10.blocks.0.bands.1.text"] },
            { end: 100, label: landing1["career94Flagship.chapters.10.blocks.0.bands.2.label"], text: landing1["career94Flagship.chapters.10.blocks.0.bands.2.text"] },
          ],
          caption: landing1["career94Flagship.chapters.10.blocks.0.caption"] },
        { type: "cards", variant: "evidence", columns: 2, items: [
          { title: landing1["career94Flagship.chapters.10.blocks.1.items.0.title"], badge: landing1["career94Flagship.chapters.10.blocks.1.items.0.badge"],
            fields: [field(landing1["career94Flagship.chapters.10.blocks.1.items.0.fields.0.label"], landing1["career94Flagship.chapters.10.blocks.1.items.0.fields.0.text"]), field(landing1["career94Flagship.chapters.10.blocks.1.items.0.fields.1.arg0"], landing1["career94Flagship.chapters.10.blocks.1.items.0.fields.1.text"]), field(landing1["career94Flagship.chapters.10.blocks.1.items.0.fields.2.label"], landing1["career94Flagship.chapters.10.blocks.1.items.0.fields.2.text"])] },
          { title: landing1["career94Flagship.chapters.10.blocks.1.items.1.title"], badge: landing1["career94Flagship.chapters.10.blocks.1.items.1.badge"],
            fields: [field(landing1["career94Flagship.chapters.10.blocks.1.items.1.fields.0.label"], landing1["career94Flagship.chapters.10.blocks.1.items.1.fields.0.text"]), field(landing1["career94Flagship.chapters.10.blocks.1.items.1.fields.1.label"], landing1["career94Flagship.chapters.10.blocks.1.items.1.fields.1.text"]), field(landing1["career94Flagship.chapters.10.blocks.1.items.1.fields.2.label"], landing1["career94Flagship.chapters.10.blocks.1.items.1.fields.2.text"])] },
        ] },
        { type: "links", items: [validity, link(landing1["career94Flagship.chapters.10.blocks.2.items.1.label"], "#career-scoring"), link(landing1.support[13], "#career-seven-days")] },
      ],
    },
    { variant: "actionPlan", id: "career-seven-days", title: landing1["career94Flagship.chapters.11.title"], label: landing1["career94Flagship.chapters.11.label"],
      lead: landing1["career94Flagship.chapters.11.lead"],
      blocks: [
        { type: "cards", columns: 2, items: [
          { title: landing1["career94Flagship.chapters.11.blocks.0.items.0.title"], badge: landing1["career94Flagship.chapters.11.blocks.0.items.0.badge"], text: landing1["career94Flagship.chapters.11.blocks.0.items.0.text"], visual: { kind: "bars", label: landing1["career94Flagship.chapters.11.blocks.0.items.0.visual.label"], maximum: 0.5, values: [{ label: landing1["career94Flagship.chapters.11.blocks.0.items.0.visual.values.0.label"], value: 0.19, ci: [0.16, 0.21] }] }, link: hoff },
          { title: landing1["career94Flagship.chapters.11.blocks.0.items.1.title"], badge: landing1["career94Flagship.chapters.11.blocks.0.items.1.badge"], text: landing1["career94Flagship.chapters.11.blocks.0.items.1.text"], visual: { kind: "bars", label: landing1["career94Flagship.chapters.11.blocks.0.items.1.visual.label"], maximum: 0.5, values: [{ label: landing1["career94Flagship.chapters.11.blocks.0.items.1.visual.values.0.label"], shortLabel: landing1["career94Flagship.chapters.11.blocks.0.items.1.visual.values.0.shortLabel"], value: 0.20, tone: "warm" }, { label: landing1["career94Flagship.chapters.11.blocks.0.items.1.visual.values.1.label"], shortLabel: landing1["career94Flagship.chapters.11.blocks.0.items.1.visual.values.1.shortLabel"], value: 0.36 }] }, link: nye },
        ] },
        { type: "cards", variant: "days", columns: 4, title: landing1["career94Flagship.chapters.11.blocks.1.title"],
          items: [
            { badge: landing1["career94Flagship.chapters.11.blocks.1.items.0.badge"], title: landing1["career94Flagship.chapters.11.blocks.1.items.0.title"], fields: [field(landing1["career94Flagship.chapters.11.blocks.1.items.0.fields.0.label"], landing1["career94Flagship.chapters.11.blocks.1.items.0.fields.0.text"]), field(landing1["career94Flagship.chapters.11.blocks.1.items.0.fields.1.label"], landing1["career94Flagship.chapters.11.blocks.1.items.0.fields.1.text"]), field(landing1["career94Flagship.chapters.11.blocks.1.items.0.fields.2.label"], landing1["career94Flagship.chapters.11.blocks.1.items.0.fields.2.text"])] },
            { badge: landing1["career94Flagship.chapters.11.blocks.1.items.1.badge"], title: landing1["career94Flagship.chapters.11.blocks.1.items.1.title"], fields: [field(landing1["career94Flagship.chapters.11.blocks.1.items.0.fields.0.label"], landing1["career94Flagship.chapters.11.blocks.1.items.1.fields.0.text"]), field(landing1["career94Flagship.chapters.11.blocks.1.items.0.fields.1.label"], landing1["career94Flagship.chapters.11.blocks.1.items.1.fields.1.text"]), field(landing1["career94Flagship.chapters.11.blocks.1.items.0.fields.2.label"], landing1["career94Flagship.chapters.11.blocks.1.items.1.fields.2.text"])] },
            { badge: landing1["career94Flagship.chapters.11.blocks.1.items.2.badge"], title: landing1["career94Flagship.chapters.11.blocks.1.items.2.title"], fields: [field(landing1["career94Flagship.chapters.11.blocks.1.items.0.fields.0.label"], landing1["career94Flagship.chapters.11.blocks.1.items.2.fields.0.text"]), field(landing1["career94Flagship.chapters.11.blocks.1.items.0.fields.1.label"], landing1["career94Flagship.chapters.11.blocks.1.items.2.fields.1.text"]), field(landing1["career94Flagship.chapters.11.blocks.1.items.0.fields.2.label"], landing1["career94Flagship.chapters.11.blocks.1.items.2.fields.2.text"])] },
            { badge: landing1["career94Flagship.chapters.11.blocks.1.items.3.badge"], title: landing1["career94Flagship.chapters.11.blocks.1.items.3.title"], fields: [field(landing1["career94Flagship.chapters.11.blocks.1.items.0.fields.0.label"], landing1["career94Flagship.chapters.11.blocks.1.items.3.fields.0.text"]), field(landing1["career94Flagship.chapters.11.blocks.1.items.0.fields.1.label"], landing1["career94Flagship.chapters.11.blocks.1.items.3.fields.1.text"]), field(landing1["career94Flagship.chapters.11.blocks.1.items.0.fields.2.label"], landing1["career94Flagship.chapters.11.blocks.1.items.3.fields.2.text"])] },
          ],
        },
        { type: "cards", variant: "workshop", columns: 2, items: [
          { title: landing1["career94Flagship.chapters.11.blocks.2.items.0.title"], fields: [
            field(landing1["career94Flagship.chapters.11.blocks.2.items.0.fields.0.label"], landing1["career94Flagship.chapters.11.blocks.2.items.0.fields.0.text"]),
            field(landing1["career94Flagship.chapters.11.blocks.2.items.0.fields.1.label"], landing1["career94Flagship.chapters.11.blocks.2.items.0.fields.1.text"]),
            field(landing1["career94Flagship.chapters.11.blocks.2.items.0.fields.2.label"], landing1["career94Flagship.chapters.11.blocks.2.items.0.fields.2.text"]),
          ] },
          { title: landing1["career94Flagship.chapters.11.blocks.2.items.1.title"], fields: [
            field(landing1["career94Flagship.chapters.11.blocks.2.items.1.fields.0.label"], landing1["career94Flagship.chapters.11.blocks.2.items.1.fields.0.text"]),
            field(landing1["career94Flagship.chapters.11.blocks.2.items.1.fields.1.label"], landing1["career94Flagship.chapters.11.blocks.2.items.1.fields.1.text"]),
            field(landing1["career94Flagship.chapters.11.blocks.2.items.1.fields.2.label"], landing1["career94Flagship.chapters.11.blocks.2.items.1.fields.2.text"]),
          ] },
        ] },
        { type: "links", items: [worksheet, sample, link(landing1["career94Flagship.chapters.11.blocks.3.items.2.arg0"], "/zh/articles/internal-transfer-try-one-task"), fit] },
      ],
    },
    { variant: "faq", id: "assessment-faq", title: landing1["career94Flagship.chapters.12.title"], label: landing1["career94Flagship.chapters.12.label"],
      lead: landing1["career94Flagship.chapters.12.lead"],
      blocks: [],
    },
  ],
} satisfies Career94FlagshipContent;
