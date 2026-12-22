import { archiveSessionCopy } from "@/components/entertainment/landing/foundation/archiveSessionCopy";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { Answers, FunQuiz } from "@/lib/entertainment/types";
import { resolveFunQuiz } from "@/lib/entertainment/scoring";
import { additionalStoryEditorials } from "@/components/entertainment/AdditionalStoryEditorials";
vi.mock("next/headers", () => ({ headers: async () => new Headers() }));
afterEach(() => vi.unstubAllEnvs());
// Independently transcribed terminal routes; expected endings do not come from the resolver.
const routes = [
 ["q1:1,q2:1,q4:1","workshop"], ["q1:1,q2:1,q4:2","listening"],
 ["q1:1,q2:2,q5:1","listening"], ["q1:1,q2:2,q5:2,q6:1","garden"],
 ["q1:1,q2:2,q5:2,q6:2","workshop"], ["q1:2,q3:1,q5:1","listening"],
 ["q1:2,q3:1,q5:2,q6:1","garden"], ["q1:2,q3:1,q5:2,q6:2","workshop"],
 ["q1:2,q3:2,q6:1","garden"], ["q1:2,q3:2,q6:2","workshop"],
];
const bytes = readFileSync("lib/entertainment/data/house-of-doors.json");
const quiz = JSON.parse(bytes.toString()) as FunQuiz;
describe("house-of-doors: authored branching fiction, not tally scoring", () => {
 it("preserves the source bytes and checks all ten terminal paths and every incomplete prefix", () => {
  expect(createHash("sha256").update(bytes).digest("hex")).toBe("9dadd6405197a97b6781956b35d9d227cc0f3c4c6d4112cca0629b3c28cf2c09");
  const lengths: Record<number,number> = {}, endings: Record<string,number> = {};
  for (const [encoded,ending] of routes) {
   const steps=encoded.split(",").map(s=>s.split(":")); const answers: Answers = {};
   for (const [qid,option] of steps) {expect(resolveFunQuiz(quiz,answers).complete).toBe(false);answers[qid]=`o${option}`;}
   const value=resolveFunQuiz(quiz,answers);
   expect(value.path).toEqual(steps.map(s=>s[0]));expect(value.complete).toBe(true);expect(value.resultIds).toEqual([ending]);
   expect(Object.values(value.scores)).toEqual([0,0,0]);lengths[steps.length]=(lengths[steps.length]??0)+1;endings[ending]=(endings[ending]??0)+1;
  }
  expect(lengths).toEqual({3:6,4:4});expect(endings).toEqual({workshop:4,listening:3,garden:3});
  expect(()=>resolveFunQuiz(quiz,{q1:"o9"})).toThrow();expect(()=>resolveFunQuiz(quiz,{unknown:"o1"})).toThrow();
 });
 it.each(["en","zh"] as const)("renders actual %s entry, source meaning and complete public endings without tally claims", async locale=>{
  vi.stubEnv("NEXT_PUBLIC_SITE_URL","https://fermatmind.com");
  const route=await import("@/app/(localized)/[locale]/tests/play/[slug]/page");const props={params:Promise.resolve({locale,slug:quiz.slug})};
  const dom=document.createElement("div");dom.innerHTML=renderToStaticMarkup(await route.default(props));
  const editorial=additionalStoryEditorials[quiz.slug]!;
  for(const section of editorial.sections)for(const p of section.paragraphs)expect(dom.textContent).toContain(archiveSessionCopy(p[locale],locale).replace(/\s*\[\d+\]/g,""));
  for(const item of editorial.faq)expect(dom.textContent).toContain(archiveSessionCopy(item.answer[locale],locale));
  expect(dom.querySelector("[data-hero-facts]")?.textContent).toContain("3–4");
  expect(dom.querySelectorAll("[data-explore-start]")).toHaveLength(1);expect(dom.querySelectorAll('#play input:not([type="hidden"])')).toHaveLength(0);expect(dom.querySelector("#play form")?.getAttribute("action")).toBe(`/${locale}/tests/explore/${quiz.slug}/take`);expect([...dom.querySelectorAll<HTMLInputElement>('#play input[type="hidden"]')].map(input => [input.name, input.value])).toEqual([["start", "1"]]);
  expect(dom.textContent).not.toMatch(/retains every highest tie|本次结果会保留并完整显示所有最高并列/);
  for(const result of quiz.results)expect(dom.querySelector(`a[href="/${locale}/tests/explore/${quiz.slug}/results/${result.id}"]`)).not.toBeNull();
  const ids=[...dom.querySelectorAll("[id]")].map(n=>n.id);expect(new Set(ids).size).toBe(ids.length);
  const meta=await route.generateMetadata(props);expect(meta.alternates?.canonical).toBe(`https://fermatmind.com/${locale}/tests/explore/${quiz.slug}`);expect(meta.title).toBe(quiz.seo.title[locale]);
 });
});
