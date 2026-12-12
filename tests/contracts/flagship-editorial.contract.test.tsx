import { expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { EditorialSlot } from "@/components/tests/flagship/sections/EditorialSlot";
import { editorialSlots, type ChapterInput, type EditorialBlock, type Slot } from "@/content/tests/flagship/editorial";
import { inspectFlagshipVariants, validateFlagshipVariants } from "@/lib/tests/flagshipValidation";

const points = [{ label: "A", value: 0 }, { label: "B", value: 100 }, { label: "C", value: 100 }];
const profile = (value: number) => ({
  title: String(value), baseline: { label: "Total", value },
  facets: points.map(p => ({ ...p, axis: p.label })), misconception: "guess", truth: "finding", scene: "context", question: "check?",
});
const study = (value: number) => ({
  summary: "Sample size", statistic: "r", scope: "scope", values: [{ label: "metric", value }] as const, interpretation: "reading",
  source: { label: "study", href: "https://example.org/" + value },
});
const passage = (title: string) => ({ title, text: title + " description" });
const blocks = {
  2: { type:"timeline", question:"Why?", context:["Origins", "Evidence"], caption:"Research", scrollHint:"Swipe to explore",
    nodes:Array.from({length:6}, (_, i)=>({ ...passage("study "+i), year:1900+i, source:study(i).source })),
    measures:passage("Measures"), limits:passage("Limits"), design:passage("Design"), scoring:{label:"Scoring",href:"#c7"} },
  4: { type:"measurementHierarchy", structure:"Levels", scope:"Scope",
    levels:[passage("Domain"),passage("Facet"),passage("Item")],
    framework:{...passage("Public"),source:study(1).source},implementation:passage("Local"),reference:passage("Sample") },
  1: { type: "layeredReport", readings: points.map(p => ({ ...p, behavior: "behavior" })),
    free: { title: "Free", items: ["a", "b"] }, paid: { title: "Optional", items: ["c", "d"] },
    next: { label: "More", href: "#c3" } },
  3: { type: "groupedDimensions", headers: ["axis", "high", "low"],
    groups: [{ title: "group", rows: [{ label: "dimension", high: "initiates", low: "waits" }] }] },
  5: { type: "profileCases", cases: [profile(20), profile(40), profile(60)] },
  9: { type: "behaviorComparison", scenes: ["a", "b", "c"].map(dilemma =>
    ({ dilemma, explanation: "why", boundary: "except", action: "try" })),
    headers: { tool: "tool", question: "question", difference: "difference", use: "use" },
    tools: ["one", "two"].map(tool => ({ tool, question: "?", difference: "scope", use: "when" })) },
  11: { type: "interpretationBands", accuracy: "accuracy", critical: "threshold", points, focus: "B",
    bands: [30, 69, 100].map(end => ({ label: String(end), end, meaning: "meaning" })),
    sample: { title: "sample", text: "limits" }, limits: { title: "limits", items: ["first", "second"] } },
  12: { type: "effectChart", studies: [study(.2), study(.5)],
    experiment: { action: "test", example: "sentence", output: "record", check: "review" } },
} satisfies Record<Slot, EditorialBlock>;

function fixture(): ChapterInput[] {
  return Array.from({ length: 13 }, (_, i) => {
    const slot = (i + 1) as Slot;
    return { id: "c" + slot, variant: "standard", lead: "intro", mode: editorialSlots[slot],
      blocks: blocks[slot] ? [structuredClone(blocks[slot])] : [] };
  });
}
it("renders complete slots with accessible tables, aligned reference marks and compact effects", () => {
  const chapters = fixture();
  validateFlagshipVariants(chapters, editorialSlots);
  const html = (slot: Slot) => renderToStaticMarkup(<EditorialSlot chapters={chapters} slot={slot} />);
  expect(html(1)).toContain('href="#c3"');
  expect(html(2).match(/<li>/g)).toHaveLength(6);
  expect(html(2)).toContain('href="#c7"');
  expect(html(4)).toContain("data-measurement-hierarchy");
  expect(html(3).match(/scope="col"/g)).toHaveLength(3);
  expect(html(5)).not.toContain("<table");
  expect(html(5)).toContain("Total 20");
  expect(html(9).match(/<article/g)).toHaveLength(3);
  expect(html(9).match(/scope="col"/g)).toHaveLength(4);
  expect(html(11).match(/<circle/g)).toHaveLength(3);
  expect(html(11).match(/fill="#c28522"/g)).toHaveLength(1);
  expect(html(11)).not.toMatch(/<path[^>]* d="[^"]*[CcQqSsTt]/);
  expect(html(12)).toContain("0.50");
  expect(html(12)).toContain("sentence");
});

it.each([
  [1, "free.items", ["a"]], [1, "paid.items", [" ", "b"]], [1, "visual", {}],
  [1, "readings.0.behavior", ""], [1, "next.href", "#c1"],
  [2, "context", []], [2, "caption", ""], [2, "scrollHint", ""], [2, "nodes", []], [2, "nodes.1.year", 1900],
  [2, "nodes.2.source.href", "invalid"], [2, "nodes.3.text", ""], [2, "nodes.0.source.label", ""],
  [2, "measures", null], [2, "limits.text", ""], [2, "design", null], [2, "scoring.href", "#c5"],
  [4, "levels", []], [4, "framework.source.href", ""], [4, "implementation", null], [4, "reference.text", ""],
  [3, "headers", []], [3, "groups.0.rows.0.low", ""], [3, "groups.0.rows.0.high", "waits"],
  [5, "cases.0.baseline.value", NaN], [5, "cases.0.facets", []], [5, "cases.0.question", ""],
  [5, "cases.0.truth", ""], [5, "cases.0.misconception", ""], [5, "cases.1.baseline.value", 20],
  [9, "scenes", []], [9, "scenes.2.action", ""], [9, "headers.difference", ""], [9, "tools.1.difference", ""],
  [11, "sample", null], [11, "limits", null], [11, "focus", "absent"], [11, "bands.1.end", 29],
  [12, "studies.1.values", []], [12, "studies.0.values.0.value", .51], [12, "experiment.example", ""],
] as const)("rejects slot %i missing or invalid %s", (slot, path, value) => {
  const chapters = fixture();
  const keys = path.split(".");
  const field = keys.pop()!;
  const owner = keys.reduce<unknown>((x, k) => (x as Record<string, unknown>)[k], chapters[slot - 1].blocks[0]);
  Object.assign(owner as object, { [field]: value });
  expect(() => validateFlagshipVariants(chapters)).toThrow(editorialSlots[slot]);
});

it("does not silently downgrade planned slots or allow a table-only scene chapter", () => {
  const chapters = fixture();
  chapters[8] = { id: "c9", variant: "toolsCompare", lead: "lead", blocks: [{ type: "table" }] };
  expect(inspectFlagshipVariants(chapters, editorialSlots).join(" ")).toContain(">=3 complete real scenarios");
  expect(() => renderToStaticMarkup(<EditorialSlot chapters={chapters} slot={9} />)).toThrow("09 behaviorComparison");
});
