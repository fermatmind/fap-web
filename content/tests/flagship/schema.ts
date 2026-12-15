import type { DisplayLocale } from "@/lib/i18n/locales";

export type FlagshipLink = { label: string; href: string; purpose?: "editorial" | "careerSample" | "careerStart" };
type Field = { label: string; text: string; tag?: string };
export type InterestAxis = "R" | "I" | "A" | "S" | "E" | "C";
export type ChartInterval = readonly [number, number];
type InterestCode = readonly [InterestAxis, InterestAxis] | Three<InterestAxis>;
type StyleAxis = "coordination" | "method_discretion" | "task_switching" | "external_contact" | "physical_activity";
export type FlagshipCard = {
  title: string; text?: string; badge?: string; fields?: readonly Field[]; link?: FlagshipLink;
  chips?: readonly { label: string; tone: "preference" | "constraint" }[];
  interestCode?: InterestCode;
  visual?: FlagshipVisual;
};
type MiniSpectrum = { axis: StyleAxis; label: string; ends: readonly [string, string] };
export type ConditionAxis = "predictable_hours" | "stable_income" | "learning_support" | "visible_benefit" | "advancement_path" | "flexible_location";
type ScoredCondition = { axis: ConditionAxis; label: string };
export type PortraitEvidence =
  | { mode: "documentedActivity"; evidenceId: `e${number}` }
  | { mode: "historicalEstimate"; evidenceId: "cox-1926" };
export type FlagshipPortrait = { personId: string; displayName?: string; reflection?: string; alternatives?: string; prompt?: string; evidenceId: `e${number}`; activity: string; interest: string };
export type FlagshipMeter = { label: string; shortLabel?: string; value: number; tone?: "warm" | "green"; display?: string; ci?: ChartInterval };
export type FlagshipVisual =
  | { kind: "bars"; label: string; maximum: number; values: readonly FlagshipMeter[] }
  | { kind: "profile"; label: string; points: readonly { axis: InterestAxis; value: number }[]; tie?: { axes: readonly [InterestAxis, InterestAxis]; label: string }; flat?: string }
  | { kind: "status"; label: string; items: readonly { text: string; tone: "preference" | "constraint" }[]; diagram?: { rows: readonly [string, string, string]; states: readonly [string, string] } };
type Cell = string | FlagshipLink;
type Group = "activities" | "standard" | "jobs" | "tradeoffs" | "compare" | "evidence" | "days" | "workshop" | "darkAccent" | "scoreReadings";
type StepCards =
  | { type: "cards"; variant: "steps"; layout?: "takingFlow"; title?: string; caption?: string; columns: 3; items: readonly [FlagshipCard, FlagshipCard, FlagshipCard] }
  | { type: "cards"; variant: "steps"; title?: string; caption?: string; columns: 4; items: readonly [FlagshipCard, FlagshipCard, FlagshipCard, FlagshipCard] };

export type FlagshipBlock =
  | StepCards
  | { type: "cards"; items: readonly FlagshipCard[]; columns: 1 | 2 | 3 | 4; anchor?: string; disclosure?: string; variant?: Group; title?: string; caption?: string }
  | { type: "modules"; items: readonly (FlagshipCard & { count: number; countLabel: string })[]; label: string; groups?: readonly { size: number; label: string; patterned?: boolean }[] }
  | { type: "spectra"; items: readonly (FlagshipCard & { axis: StyleAxis; ends: readonly [string, string] })[]; scale: string }
  | { type: "funnel"; items: Three<FlagshipCard>; sources: readonly FlagshipCard[] }
  | { type: "portraits"; layout?: "archetypeCases"; items: readonly FlagshipPortrait[] }
  | { type: "conditions"; title: string; caption: string; items: readonly (ScoredCondition & { text: string })[] }
  | { type: "trend"; researchTitle: string; scenarioTitle: string; title: string; caption: string; source: FlagshipLink; points: readonly { label: string; axisLabel?: string; value: number; ci?: ChartInterval }[]; range?: ChartInterval; ticks?: readonly number[]; highlight?: { index: number; label: string }; scenario: readonly { label: string; detail: string }[] }
  | { type: "scoreBands"; title: string; caption: string; marker: number; markerLabel: string; breakLabel?: string; bands: readonly { end: number; label: string; text: string }[] }
  | { type: "featureLink"; item: FlagshipLink; description: string }
  | { type: "formula"; title: string; formula: string; reverse: string; direct: string; mean: string; unit: string; graphics?: { reversal: string; profileTitle: string; profileLabels: readonly [string, string]; profileNote: string; compareSlug: "industrial-engineers" } }
  | { type: "coverage"; scaleLabel: string; items: Three<{ count: number; title: string; text: string }> }
  | { type: "table"; title: string; collapsible?: boolean; columns: readonly string[]; rows: readonly (readonly Cell[])[] }
  | { type: "note"; title: string; text: string }
  | { type: "links"; items: readonly FlagshipLink[] }
  | { type: "sample"; free: FlagshipCard & { text: string }; trials: { title: string; items: readonly FlagshipCard[] }; deep: {
    title: string;
    style: { title: string; axes: readonly [MiniSpectrum, MiniSpectrum, MiniSpectrum, MiniSpectrum, MiniSpectrum] };
    conditions: { title: string; axes: readonly [ScoredCondition, ScoredCondition, ScoredCondition, ScoredCondition, ScoredCondition, ScoredCondition]; constraint: string };
    plan: Field;
  } }
  | { type: "start"; reassurance?: string };

export type Thirteen<T> = readonly [T, T, T, T, T, T, T, T, T, T, T, T, T];
export type Three<T> = readonly [T, T, T];
export type ChapterHeading = { group?: string; id: string; title: string; question: string; number: string; tone?: "dark" | "warm" };
type StandardBlocks = "cards" | "note" | "links";
type ChapterData<V extends ChapterVariant | "faq", B extends FlagshipBlock["type"] = never> =
  Omit<ChapterHeading, "question" | "number"> & {
    variant: V;
    label: string;
    lead: string;
    blocks: readonly Extract<FlagshipBlock, { type: B }>[];
  };

export type StructuredChapters = readonly [
  ChapterData<"resultShowcase", "sample" | "note" | "links">,
  ChapterData<"structure", StandardBlocks | "modules">,
  ChapterData<"dimensionSpectrum", "spectra" | "conditions" | StandardBlocks>,
  ChapterData<"framework", "funnel" | "links">,
  ChapterData<"comparisonCards", StandardBlocks>,
  ChapterData<"showcaseGrid", StandardBlocks | "portraits">,
  ChapterData<"scoring", StandardBlocks | "formula" | "coverage">,
  ChapterData<"stageComparison", StandardBlocks | "trend">,
  ChapterData<"toolsCompare", StandardBlocks | "table" | "featureLink">,
  ChapterData<"steps", "cards" | "start" | "links">,
  ChapterData<"evidenceBoundary", StandardBlocks | "scoreBands">,
  ChapterData<"actionPlan", StandardBlocks>,
  ChapterData<"faq">,
];
export type Chapter = StructuredChapters[number];
export type FlagshipFaq = readonly { question: string; answer: string }[];
export type FlagshipClosingCopy = { title: string; subtitle: string; trustBadges: Three<string> };
export type FlagshipHeroCopy<Badges extends readonly string[] = Three<string>> = {
  breadcrumb: { home: FlagshipLink; tests: FlagshipLink; label: string };
  eyebrow: string | null;
  primaryLabel?: string;
  title: string;
  titleSuffix?: { prefix: string; text: string };
  subtitle: string;
  subtitlePlacement: "inside" | "outside";
  intro: string;
  secondaryCta: FlagshipLink;
  trustBadges: Badges;
};
export type FlagshipPrimaryCta = { switchLink?: FlagshipLink; href: string | null; label: string; unavailableLabel: string; testId?: string; eventProperties: Record<string, string>; prefetch?: false };


export type Career94HeroSample = {
  locale: DisplayLocale;
  axisLabels: Record<InterestAxis, readonly [string, string]>;
  samples: Three<{
    label: string; interest: string;
    scores: readonly (readonly [InterestAxis, number])[];
    candidates: readonly (readonly [string, string])[];
    style: readonly string[]; conditions: readonly string[];
  }>;
  labels: Record<"title" | "switcher" | "interest" | "code" | "fiction" | "free" | "candidates" |
    "top" | "remaining" | "deep" | "filter" | "style" | "conditions", string>;
};
export type Career94FlagshipContent = {
  heroSample: Career94HeroSample;
  locale: DisplayLocale;
  language: string;
  brand: string;
  publisher: { name: string; description: string };
  breadcrumb: { home: FlagshipLink; tests: FlagshipLink };
  title: string;
  description: string;
  hero: FlagshipHeroCopy;
  start: FlagshipLink;
  resume: string;
  sample: FlagshipLink;
  sampleLabels: readonly string[];
  sampleCaption: string;
  samplePreview: { example: string; tie: string; candidates: string };
  sections: string;
  toc: string;
  first: { progress: string; hint: string; anchors?: readonly [string, string, string, string, string] };
  swipe: string;
  chapters: StructuredChapters;
  faq: FlagshipFaq;
  closing: FlagshipClosingCopy;
};


export type ChapterVariant =
  | "resultShowcase" | "structure" | "dimensionSpectrum" | "framework" | "comparisonCards" | "showcaseGrid"
  | "scoring" | "stageComparison" | "toolsCompare" | "steps" | "evidenceBoundary" | "actionPlan";
type VariantChapters<T extends readonly { variant: ChapterVariant | "faq" }[]> = {
  readonly [K in keyof T]: ChapterHeading & Pick<T[K], "variant">;
};
export type HollandFlagshipContent = {
  locale: DisplayLocale;
  brand: string;
  hero: FlagshipHeroCopy<readonly [string, string]>;
  primaryLabel: string;
  unavailableLabel: string;
  toc: string;
  sections: string;
  chapters: VariantChapters<StructuredChapters>;
  faq: FlagshipFaq;
  closing: FlagshipClosingCopy;
};

// Independent four-axis frequency scale. Profile IDs remain stable across form versions.
export type DiscExample = {
  sample: "single-d" | "single-c" | "tied-d-i" | "tied-d-i-s-c";
  title: string; text: string;
};
type EvidenceScope = {
  title: string; source: FlagshipLink;
  sample: string; contrast: string; finding: string; limit: string;
};
type DiscSituation = { question: string; text: string; prompt: string };
type DiscFour<T> = readonly [T, T, T, T];
type DiscContext = { title: string; pairs: DiscFour<readonly [string, string]> };
export type DiscBlock =
  | {
      type: "discDimensions";
      items: DiscFour<DiscSituation & { axis: "D" | "I" | "S" | "C"; name: string; href: string }>;
      examples: readonly [DiscSituation, DiscSituation];
      summary: string; hint: string; description: string; legacy: string;
      contexts: readonly [DiscContext, DiscContext, DiscContext, DiscContext, DiscContext];
    }
  | (import("./editorial").EvidenceTimeline & { counts: readonly [15, 15, 15, 15] })
  | { type: "profilePreview"; title: string; context: string; checklist: readonly [Field, Field, Field, Field]; caption: string }
  | { type: "profileCases"; items: Three<DiscExample> }
  | { type: "contextComparison"; items: readonly [DiscExample, DiscExample] }
  | { type: "transformScore"; steps: Three<Field>; result: string }
  | { type: "stepRuler"; title: string; caption: string; inside: string; outside: string }
  | { type: "evidenceScope"; items: readonly [EvidenceScope, EvidenceScope] }
  | { type: "readingList"; title: string; references: Three<FlagshipLink> };
type SharedBlock = Extract<FlagshipBlock, { type: StandardBlocks | "modules" | "funnel" | "portraits" | "table" | "start" }>;
export type DiscChapter = Omit<ChapterHeading, "number" | "question"> & {
  label: string; lead: string; variant: ChapterVariant | "faq"; blocks: readonly (DiscBlock | SharedBlock)[];
};
export type DiscFlagshipContent = {
  locale: DisplayLocale; brand: string; title: string; description: string;
  hero: FlagshipHeroCopy; start: string; toc: string; sections: string; swipe: string;
  preview: { title: string; tabs: Three<string> };
  chapters: Thirteen<DiscChapter>; faq: FlagshipFaq; closing: FlagshipClosingCopy;
};

export type SelfReportAxis = {
  code: string;
  name: string;
  raw: number;
  score: number;
  reverse: number;
  band: string;
  prompt: string;
  contrast: string;
  check: string;
};
export type ProfilePair = {
  tab: string;
  axes: readonly [number, number];
  title: string;
  assumption: string;
  explanation: string;
  example: string;
  check: string;
};
export type StudyInterval = { label: string; value: number; low: number; high: number };
export type SelfReportBlock =
  | SharedBlock
  | import("./editorial").EvidenceTimeline
  | {
      type: "reportLayers";
      items: readonly FlagshipCard[];
      axes: readonly SelfReportAxis[];
      title: string;
      free: string;
      optional: string;
    }
  | {
      type: "keyBalance";
      axes: readonly SelfReportAxis[];
      title: string;
      caption: string;
      source: FlagshipLink;
    }
  | { type: "pairedReading"; axes: readonly SelfReportAxis[]; pairs: Three<ProfilePair & { readings: readonly [Field, Field, Field, Field] }>; caption: string }
  | {
      type: "referenceScale";
      axes: readonly SelfReportAxis[];
      bands: readonly { min: number; label: string }[];
      title: string;
      caption: string;
    }
  | {
      type: "evidenceIntervals";
      title: string;
      caption: string;
      source: FlagshipLink;
      data: readonly StudyInterval[];
    }
  | { type: "scorePaths"; raw: number; title: string; paths: Three<FlagshipCard> }
  | { type: "guidance"; title: string; items: Three<string> }
  | { type: "trust"; text: string };
export type SelfReportChapter = ChapterHeading & {
  lead: string;
  aliases?: readonly string[];
  blocks: readonly SelfReportBlock[];
};

// Only registered variants can be rendered. Reserved keys have no content or UI yet.
export type ProfileInterfaces = {
  enneagram: { axes: 9; framework: "relationshipMap"; transform: "signedWeights"; ruler: "rawGapBands" };
  archetypes: { axes: 12; framework: "classificationMatrix"; transform: "fourItemRange"; ruler: "discreteSteps" };
};
type Nine<T> = readonly [...Three<T>, ...Three<T>, ...Three<T>];
export type AxisValues<N extends 9 | 12> = N extends 9 ? Nine<number> : readonly [...Nine<number>, ...Three<number>];
export type ProfileExample = { title: string; source: string; scores: AxisValues<9>; reading: string; action: string };
type Pair<T> = readonly [T, T];
type Ennea = ProfileInterfaces["enneagram"];
type TimelineEvent = { year: string; title: string; text: string; source: FlagshipLink };
export type FlagshipHistory = {
  id: string; title: string; paragraphs: Pair<{ before: string; link: FlagshipLink; after: string }>;
  events: readonly [...Three<TimelineEvent>, ...Three<TimelineEvent>];
  caption: string;
  comparison: {
    title: string; lead: string; statements: Pair<string>; caption: string;
    note: string; explanation: string; meaning: string;
  };
  scoring: FlagshipLink;
};

export type ProfileBlock =
  | { type: "profilePreview"; scores: AxisValues<Ennea["axes"]>; names: Nine<string>; caption: string }
  | { type: "allocation"; counts: Nine<number>; labels: Nine<string>; history?: FlagshipHistory; }
  | { type: "categoryGrid"; items: Nine<Required<Pick<FlagshipCard,"title"|"text"|"link">> & {center?: string; drive?: string; distinction?: string; question?: string}>; counts: Nine<number> }
  | { type: Ennea["framework"]; notes: Three<Field> }
  | { type: "profileCases"; cases: Three<ProfileExample> }
  | { type: Ennea["transform"]; steps: Three<Field & {formula?: string}>; examples: Pair<Field> }
  | { type: "contextComparison"; states: Pair<string>; rows: readonly [Three<string>,Three<string>,Three<string>,Three<string>] }
  | { type: Ennea["ruler"]; marker: number; questions?: Three<Field>; bands: Three<Field & {equivalent?: string}> }
  | { type: "evidenceScope"; studies: Pair<{ citation: FlagshipLink; scope: string; journal?: string; mixed?: string; nodes: Three<string>; finding: string; limit: string }> };
type CommonProfileBlock = Extract<FlagshipBlock, {type: "cards"|"note"|"links"|"table"|"start"|"portraits"}>;
type ProfileSlot<K extends ProfileBlock["type"] | "portraits" | "table" | "start" | "faq"> = {
  id: string; title: string; label: string; lead: string; aliases?: readonly string[]; tone?: "warm";
  variant: K; blocks: K extends "faq" ? readonly [] : K extends "start" ? readonly [StepCards, {type:"start"; reassurance?: string}] : K extends "table" ? readonly [Extract<CommonProfileBlock, {type:"cards"}>, Extract<CommonProfileBlock, {type:"table"}>, ...CommonProfileBlock[]] | readonly [Extract<CommonProfileBlock, {type:"table"}>, ...CommonProfileBlock[]] : readonly [Extract<ProfileBlock | CommonProfileBlock, {type: K}>, ...CommonProfileBlock[]];
};
export type ProfileChapters = readonly [
  ProfileSlot<"profilePreview">, ProfileSlot<"allocation">, ProfileSlot<"categoryGrid">,
  ProfileSlot<"relationshipMap">, ProfileSlot<"profileCases">, ProfileSlot<"portraits">,
  ProfileSlot<"signedWeights">, ProfileSlot<"contextComparison">, ProfileSlot<"table">,
  ProfileSlot<"start">, ProfileSlot<"rawGapBands">, ProfileSlot<"evidenceScope">, ProfileSlot<"faq">
];
export type ProfileLandingContent = {
  locale: DisplayLocale; swipe: string; hero: FlagshipHeroCopy; chapters: ProfileChapters;
  faq: readonly [...Three<FlagshipFaq[number]>, ...Three<FlagshipFaq[number]>, ...Pair<FlagshipFaq[number]>];
  closing: FlagshipClosingCopy;
};

type Archetype = ProfileInterfaces["archetypes"];
export type ArchetypeExample = Omit<ProfileExample, "scores"> & {
  scores: AxisValues<Archetype["axes"]>;
};
export type ArchetypePlot = {
  type: "archetypePlot";
  view: "rolePreview" | "origins" | Archetype["framework"] | "caseComparison"
    | Archetype["transform"] | "roleShift" | "roleApplications" | "toolChoice" | "careerPractice" | Archetype["ruler"] | "sourceScope";
};
export type ArchetypeChapter = ChapterHeading & {
  lead: string;
  aliases?: readonly string[];
  blocks: readonly (CommonProfileBlock | ArchetypePlot)[];
};
export type ArchetypeLandingContent = {
  locale: DisplayLocale; swipe: string; hero: FlagshipHeroCopy;
  chapters: Thirteen<ArchetypeChapter>;
  examples: Three<ArchetypeExample>;
  faq: ProfileLandingContent["faq"];
  closing: FlagshipClosingCopy;
};

// Cognitive frequency profiles use fixed slots, with figures drawn from the public fixture.
type CognitiveTile = {title:string;text:string};
type EightItems<T> = readonly [...Three<T>, ...Three<T>, T, T];
type CognitiveSlot<K extends string,V extends string,C extends readonly CognitiveTile[]> = ChapterHeading & {id:K;variant:V;lead:string;cards:C};
type Duo = readonly [CognitiveTile,CognitiveTile];
type Trio = Three<CognitiveTile>;
export type CognitiveGuide = {
 locale: DisplayLocale; intro:string;subtitle:string;end:string;endnote:string;
 faq: EightItems<FlagshipFaq[number]>; portraits: EightItems<FlagshipPortrait>; examples: Readonly<Record<"Ni"|"Ne"|"Ti"|"Te"|"Fi"|"Fe"|"Si"|"Se",string>>;
 chapters: readonly [
 CognitiveSlot<"benefits","layeredReport",Duo>,
 CognitiveSlot<"compare","moduleBreakdown",readonly [...Duo,...Duo]>,
 CognitiveSlot<"functions","groupedDimensions",readonly []>,
 CognitiveSlot<"balance","relationshipMap",Trio>,
 CognitiveSlot<"sample","distributionCases",Trio>,
 CognitiveSlot<"scenario","documentedActivity",readonly []>,
 CognitiveSlot<"scoring","transformScore",Trio>,
 CognitiveSlot<"retest","contextComparison",Trio>,
 CognitiveSlot<"apply","assessmentBoundary",Trio>,
 CognitiveSlot<"start","threeSteps",Trio>,
 CognitiveSlot<"validity","stepRuler",Duo>,
 CognitiveSlot<"limits","evidenceScope",Duo>,
 CognitiveSlot<"faq","partiallyOpen",readonly []>]
};
