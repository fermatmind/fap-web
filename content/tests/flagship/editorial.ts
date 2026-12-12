import type { FlagshipLink, Three } from "./schema";

export const editorialSlots = {
  1: "layeredReport", 2: "timeline", 3: "groupedDimensions", 4: "measurementHierarchy", 5: "profileCases",
  9: "behaviorComparison", 11: "interpretationBands", 12: "effectChart",
} as const;
export type SlotPlan = Partial<typeof editorialSlots>;
export type Slot = keyof typeof editorialSlots;
type Benefits = { title: string; items: readonly string[] };
type Point = { label: string; value: number };
type Tool = { tool: string; question: string; difference: string; use: string };
export type Estimate = { summary: string; statistic: string; values: readonly [Point] | readonly [Point, Point]; scope: string; interpretation: string; source: FlagshipLink };
type Case = {
  title: string; baseline: Point; facets: readonly (Point & { axis: string })[];
  misconception: string; truth: string; scene: string; question: string;
};
type Passage = { title: string; text: string };
export type EvidenceTimeline = {
  type: "timeline";
  question: string;
  context: readonly [string, string];
  nodes: readonly (Passage & { year: number; source: FlagshipLink })[];
  caption: string;
  scrollHint: string;
  reading?: {
    comparison: {
      labels: readonly [string, string];
      example: string;
      point: Point;
      peer?: number;
      peerJoiner?: string;
      unit: string;
      caption: string;
    };
    historyLink: FlagshipLink;
    interpretation: Passage;
    takeaway: Passage;
    glossary: FlagshipLink;
  };
  measures: Passage;
  limits: Passage;
  design: Passage;
  scoring: FlagshipLink;
};
export type MeasurementHierarchy = {
  type: "measurementHierarchy";
  structure: string;
  levels: Three<Passage>;
  scope: string;
  framework: Passage & { source: FlagshipLink };
  implementation: Passage;
  reference: Passage;
};
export type EditorialBlock =
  | EvidenceTimeline
  | MeasurementHierarchy
  | { type: "layeredReport"; readings: readonly (Point & { behavior: string })[];
      free: Benefits; paid: Benefits; next: FlagshipLink }
  | { type: "groupedDimensions"; headers: Three<string>;
      groups: readonly { title: string; href?: string; overview?: string; rows: readonly { id?: string; mark?: boolean; label: string; high: string; low: string }[] }[] }
  | { type: "profileCases"; cases: Three<Case> }
  | { type: "behaviorComparison"; scenes: readonly {
      dilemma: string; explanation: string; boundary: string; action: string;
    }[]; headers: Tool; tools: readonly Tool[] }
  | { type: "interpretationBands"; accuracy: string; critical: string;
      bands: readonly { end: number; label: string; meaning: string }[];
      points: readonly Point[]; focus: string; sample: { title: string; text: string }; limits: Benefits }
  | { type: "effectChart"; studies: readonly [Estimate, Estimate];
      experiment: { action: string; example: string; output: string; check: string } };

// A slot is atomic. Extra legacy charts or tables cannot be appended to it.
export type EditorialChapter = { id: string; lead: string; mode: EditorialBlock["type"]; variant: string; blocks: readonly [EditorialBlock] };
export type ChapterInput = { id: string; variant: string; mode?: EditorialBlock["type"]; lead?: string; blocks: readonly unknown[] };
