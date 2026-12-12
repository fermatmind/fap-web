import type { FlagshipLink, Three } from "./schema";

export const editorialSlots = {
  1: "layeredReport", 3: "groupedDimensions", 5: "profileCases",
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
export type EditorialBlock =
  | { type: "layeredReport"; readings: readonly (Point & { behavior: string })[];
      free: Benefits; paid: Benefits; next: FlagshipLink }
  | { type: "groupedDimensions"; headers: Three<string>;
      groups: readonly { title: string; rows: readonly { label: string; high: string; low: string }[] }[] }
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
