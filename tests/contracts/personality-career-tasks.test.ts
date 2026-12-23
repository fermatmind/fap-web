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
    expect(enabled.sort()).toEqual([
      ...Object.keys(scenes).filter(type => type !== "intj").map(type => "zh-TW/" + type),
      ...["enfj","enfp","entp","infp","intp","isfp"].map(type => "zh/" + type),
      "en/infj", "en/infp",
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
