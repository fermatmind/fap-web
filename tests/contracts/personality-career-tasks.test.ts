import { describe, expect, it, vi } from "vitest";
import { readPublishedCareerTaskPage } from "@/lib/career/compare";
import { getPersonalityCareerScene, readPersonalityCareerExamples } from "@/lib/career/personalityCareerExploration";
import scenes from "@/lib/career/personalityCareerScenes.json";

vi.mock("@/lib/career/compare", async (original) => ({
  ...await original<typeof import("@/lib/career/compare")>(),
  readPublishedCareerTaskPage: vi.fn(),
}));

describe("MBTI career task projection", () => {
  it("limits profile evidence to the reviewed locale and type combinations", () => {
    const enabled = Object.keys(scenes).flatMap(type =>
      getPersonalityCareerScene(type)?.profileTaskLocales?.map(locale => locale + "/" + type) ?? []);
    const directOnly = ["en/intj", "en/isfj", "en/estp", "en/estj", "en/entj"];
    const all = Object.keys(scenes).flatMap(type => ["en", "zh", "zh-TW"].map(locale => locale + "/" + type));
    expect(enabled.sort()).toEqual(all.filter(key => !directOnly.includes(key)).sort());
    const snapshots = Object.keys(scenes).flatMap(type =>
      getPersonalityCareerScene(type)?.comparison.snapshotLocales?.map(locale => locale + "/" + type) ?? []);
    expect(snapshots.sort()).toEqual([
      ...["entj","esfj","esfp","estj","estp","infj","intj","isfj","istj","istp"].map(t => "zh/" + t),
      ...["enfj","enfp","entp","esfj","esfp","intp","isfp","istj","istp"].map(t => "en/" + t),
    ].sort());
    expect(getPersonalityCareerScene("infp-a")).toBeUndefined();
    expect(getPersonalityCareerScene("infp-vs-intp")).toBeUndefined();
  });

  it("keeps only distinct public responsibilities and their own references", async () => {
    const read = vi.mocked(readPublishedCareerTaskPage);
    const block = { copyKey: "career.item.responsibilities-block", availability: "available", type: "prose" };
    read.mockResolvedValue({state: "missing"});
    read.mockResolvedValueOnce({ state: "ready", page: { content: {
      subject: { summary: "Writer" }, sources: [],
      blocks: [{ availability: "available", items: [
        { ...block, sourceRefs: ["a"], data: { paragraphs: ["Draft", " Draft ", "No data"] } },
        { ...block, type: "list", sourceRefs: ["b"], data: { entries: ["Edit"] } },
        { ...block, availability: "hidden", sourceRefs: ["c"], data: { paragraphs: ["Private"] } },
      ] }],
    } } } as never);
    const scene = getPersonalityCareerScene("infp")!;
    const cards = await readPersonalityCareerExamples("en", scene);
    expect(cards).toHaveLength(1);
    expect(cards[0]).toMatchObject({fromProfile:true, tasks:["Draft","Edit"], taskSourceRefs:["a","b"],
      href: "/en/career/jobs/" + scene.examples[0].slug + "#fit"});
    expect(read.mock.calls).toEqual(scene.examples.map(e => ["en",e.slug,"server-cache"]));
  });
});

describe("reviewed workload evidence", () => {
  it("replaces the event planner placeholder only with the sourced English workload answer", async () => {
    const { personalityCareerTasks } = await import("@/lib/career/personalityCareerTasks");
    const slug = "meeting-convention-and-event-planners";
    const id = slug + ".faq.batch7-entry";
    const list = { availability: "available", copyKey: "career.item.responsibilities-block",
      type: "list", data: { entries: ["See the occupational profile for the shared criteria."] } };
    const faq = { availability: "available", type: "faq", copyKey: "career.item.faq-block",
      data: { entries: [{ id: "pay", answer: "Not work" }, { id, answer: "Trace a guest-count change.", source_refs: ["job"] }] } };
    const project = (locale = "en", canonicalSlug = slug, url = "https://example.org/job") =>
      personalityCareerTasks({ content: { locale, subject: { canonicalSlug }, sources: [{ id: "job", url }],
        blocks: [{ availability: "available", items: [list, faq] }] } } as never);
    expect(project()).toMatchObject([{ type: "prose", sourceRefs: ["job"], data: { paragraphs: ["Trace a guest-count change."] } }]);
    expect(project("zh")).toEqual([]);
    expect(project("en", "lodging-managers")).toEqual([]);
    expect(project("en", slug, "")).toEqual([]);
    faq.availability = "missing";
    expect(project()).toEqual([]);
    list.data.entries = ["Check the room layout."];
    expect(project()).toEqual([list]);
  });
});
