import {expect, it} from "vitest";
import {careerComponentForV3CopyKey} from "@/lib/career/dossierRenderPlan";
import jobs from "@/lib/career/jobReadingNotes.json";
import pairs from "@/lib/career/comparisonReadingNotes.json";
import {getModularComparisonIndexEntry} from "@/lib/career/modularComparisons/discoverability";

it("routes both published FAQ identifiers to the visible section", () => {
  for (const key of ["career.item.faq", "career.item.faq-block"]) {
    expect(careerComponentForV3CopyKey(key)).toBe("faq_block");
  }
  expect(careerComponentForV3CopyKey("career.item.faq-private")).toBeNull();
});

it("binds reading notes to public locale paths and exact source revisions", () => {
  const copy = new Set<string>();
  for (const [path, note] of Object.entries(jobs)) {
    expect(path).toMatch(/^\/(en|zh|zh-TW)\/career\/jobs\/[a-z0-9-]+$/);
    expect(note.source).toMatch(/^[a-f0-9]{64}$/);
    expect(note.question.trim()).toMatch(/[?？]$/);
    expect(note.answer.trim()).toBeTruthy();
    copy.add(note.answer.trim());
  }
  for (const [key, note] of Object.entries(pairs)) {
    const [locale, pair] = key.split("/");
    if (locale !== "zh" && locale !== "en" && locale !== "zh-TW") throw Error(key);
    expect(getModularComparisonIndexEntry(locale, pair), key).toBeTruthy();
    expect(note.source).toMatch(/^[a-f0-9]{64}$/);
    expect(note.prompt.trim()).toBeTruthy();
    copy.add(note.prompt.trim());
  }
  expect(copy.size).toBe(Object.keys(jobs).length + Object.keys(pairs).length);
});
