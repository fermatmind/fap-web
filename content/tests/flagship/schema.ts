import type { DisplayLocale } from "@/lib/i18n/locales";

export type FlagshipLink = { label: string; href: string };
type Field = { label: string; text: string };
type InterestAxis = "R" | "I" | "A" | "S" | "E" | "C";
type InterestCode = readonly [InterestAxis, InterestAxis] | Three<InterestAxis>;
type StyleAxis = "coordination" | "method_discretion" | "task_switching" | "external_contact" | "physical_activity";
export type FlagshipCard = {
  title: string; text?: string; badge?: string; fields?: readonly Field[]; link?: FlagshipLink;
  chips?: readonly { label: string; tone: "preference" | "constraint" }[];
  interestCode?: InterestCode;
};
type MiniSpectrum = { axis: StyleAxis; label: string; ends: readonly [string, string] };
type ScoredCondition = { axis: "predictable_hours" | "stable_income"; label: string };
type Cell = string | FlagshipLink;
type Group = "standard" | "jobs" | "tradeoffs" | "compare" | "evidence" | "days" | "workshop" | "darkAccent";
type StepCards =
  | { type: "cards"; variant: "steps"; title?: string; caption?: string; columns: 3; items: readonly [FlagshipCard, FlagshipCard, FlagshipCard] }
  | { type: "cards"; variant: "steps"; title?: string; caption?: string; columns: 4; items: readonly [FlagshipCard, FlagshipCard, FlagshipCard, FlagshipCard] };

export type FlagshipBlock =
  | StepCards
  | { type: "cards"; items: readonly FlagshipCard[]; columns: 1 | 2 | 3 | 4; variant?: Group; title?: string; caption?: string }
  | { type: "modules"; items: readonly (FlagshipCard & { count: number; countLabel: string })[]; label: string }
  | { type: "spectra"; items: readonly (FlagshipCard & { axis: StyleAxis; ends: readonly [string, string] })[]; scale: string }
  | { type: "funnel"; items: Three<FlagshipCard>; sources: readonly FlagshipCard[] }
  | { type: "formula"; title: string; formula: string; reverse: string; direct: string; mean: string; unit: string }
  | { type: "table"; title: string; columns: readonly string[]; rows: readonly (readonly Cell[])[] }
  | { type: "note"; title: string; text: string }
  | { type: "links"; items: readonly FlagshipLink[] }
  | { type: "sample"; free: FlagshipCard; deep: {
    title: string;
    style: { title: string; axes: readonly [MiniSpectrum, MiniSpectrum] };
    conditions: { title: string; axes: readonly [ScoredCondition, ScoredCondition]; constraint: string };
    plan: Field;
  } }
  | { type: "start" };

export type Thirteen<T> = readonly [T, T, T, T, T, T, T, T, T, T, T, T, T];
export type Three<T> = readonly [T, T, T];
export type ChapterHeading = { id: string; title: string; question: string; number: string; tone?: "dark" | "warm" };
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
  ChapterData<"dimensionSpectrum", "spectra" | "note" | "links">,
  ChapterData<"framework", "funnel" | "links">,
  ChapterData<"comparisonCards", StandardBlocks>,
  ChapterData<"showcaseGrid", StandardBlocks>,
  ChapterData<"scoring", StandardBlocks | "formula">,
  ChapterData<"stageComparison", StandardBlocks>,
  ChapterData<"toolsCompare", StandardBlocks | "table">,
  ChapterData<"steps", "cards" | "start" | "links">,
  ChapterData<"evidenceBoundary", StandardBlocks>,
  ChapterData<"actionPlan", StandardBlocks>,
  ChapterData<"faq">,
];
export type Chapter = StructuredChapters[number];
export type FlagshipFaq = readonly { question: string; answer: string }[];
export type FlagshipClosingCopy = { title: string; subtitle: string; trustBadges: Three<string> };
export type FlagshipHeroCopy<Badges extends readonly string[] = Three<string>> = {
  breadcrumb: { home: FlagshipLink; tests: FlagshipLink; label: string };
  eyebrow: string | null;
  title: string;
  titleSuffix?: { prefix: string; text: string };
  subtitle: string;
  subtitlePlacement: "inside" | "outside";
  intro: string;
  secondaryCta: FlagshipLink;
  trustBadges: Badges;
};
export type FlagshipPrimaryCta = { href: string | null; label: string; unavailableLabel: string; testId?: string; eventProperties: Record<string, string>; prefetch?: false };


export type Career94FlagshipContent = {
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
  first: { progress: string; hint: string };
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
