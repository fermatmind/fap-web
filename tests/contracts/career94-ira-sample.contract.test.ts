import { describe, expect, it } from "vitest";
import fixture from "@/content/career94/ira-synthetic-sample.json";
import { career94SyntheticInterest, career94SyntheticProfile } from "@/lib/career/career94SyntheticSample";
import { buildCareer94Report } from "@/components/career/result-v2/reportData";
import formContract from "./fixtures/career94-question-contract.json";

describe("Career94 reproducible synthetic sample", () => {
  it("covers the 94 known items and preserves the IRA profile and tie", () => {
    expect(Object.keys(fixture.answers)).toEqual(formContract.items.map(item => item.id));
    expect(career94SyntheticInterest()).toEqual({
      code: "IRA", tie: ["A", "C"], scores: [
        { axis: "R", score: 75 }, { axis: "I", score: 100 }, { axis: "A", score: 50 },
        { axis: "S", score: 25 }, { axis: "E", score: 25 }, { axis: "C", score: 50 },
      ],
    });
    const profile = career94SyntheticProfile();
    expect(Object.values(profile.axes.style).map(axis => axis.score)).toEqual([50, 75, 25, 50, 50]);
    expect(Object.values(profile.axes.value).map(axis => axis.score)).toEqual([100, 75, 100, 50, 50, 50]);
    expect(profile.context).toMatchObject({ experience: "two_to_five", night_shifts: "cannot", travel: null });
  });

  it("derives the free and deep outputs with the regular report engine", async () => {
    const profile = career94SyntheticProfile();
    const free = await buildCareer94Report("synthetic-ira", profile, { deep: false });
    const deep = await buildCareer94Report("synthetic-ira", profile, { deep: true });
    expect(free.kind).toBe("free");
    expect(deep.kind).toBe("deep");
    if (free.kind !== "free" || deep.kind !== "deep") throw new Error("Missing sample projection");
    expect(free.directions.map(({ slug }) => slug)).toEqual(["chemists", "aerospace-engineers"]);
    expect(deep.directions[0]).toMatchObject({ slug: "computer-systems-analysts", lane: "A" });
    expect(deep.directions.find(({ lane }) => lane === "B")?.slug).toBe("health-and-safety-engineers");
    expect(deep.archetype.id).toBe("I_focus");
    expect(deep.actualTrack).toBe("T");
    expect(deep.defaultConditions).toEqual(["predictable_hours", "stable_income"]);
    expect(deep.answers.context.night_shifts).toBe("cannot");
  });
});
