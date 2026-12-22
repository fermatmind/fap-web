import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { Answers, FunQuiz } from "@/lib/entertainment/types";
import { readFileSync } from "node:fs";
import { resolveFunQuiz } from "@/lib/entertainment/scoring";
import { CampfireStorytellerPage } from "@/components/entertainment/CampfireStorytellerPage";
import { campfireStorytellerSections, campfireStorytellerFaq } from "@/components/entertainment/CampfireStorytellerEditorial";
vi.mock("next/headers", () => ({ headers: async () => new Headers() }));
const quiz = JSON.parse(readFileSync("lib/entertainment/data/campfire-storyteller.json", "utf8")) as FunQuiz;
afterEach(() => vi.unstubAllEnvs());
describe("CampfireStoryteller: actual six-choice game and bilingual editorial", () => {
  it("executes all729 complete answers, preserves all seven highest combinations and the six-point sum", () => {
    const outcomes = new Set<string>();
    for (let n=0; n<729; n++) {
      let digits=n; const answers:Answers={};
      for(const q of quiz.questions) { answers[q.id]=q.options[digits%3].id; digits=Math.floor(digits/3); }
      const r=resolveFunQuiz(quiz,answers), expected=Object.fromEntries(quiz.tieOrder.map(id=>[id,0]));
      for(const q of quiz.questions) for(const [id,point] of Object.entries(q.options.find(o=>o.id===answers[q.id])!.points!)) expected[id]+=point;
      expect(r.complete).toBe(true); expect(r.scores).toEqual(expected);expect(Object.values(r.scores).reduce((a,b)=>a+b,0)).toBe(6);
      expect(r.resultIds).toEqual(quiz.tieOrder.filter(id=>expected[id]===Math.max(...Object.values(expected))));outcomes.add(r.resultIds.join(","));
    }
    expect(outcomes.size).toBe(7);
    expect(resolveFunQuiz(quiz,{q1:"o1"}).complete).toBe(false);
  });
  it.each(["en","zh"] as const)("renders ten bespoke chapters, twelve FAQ, three complete guide links and direct entry: %s", locale=>{
    const d=document.createElement("div");d.innerHTML=renderToStaticMarkup(<CampfireStorytellerPage quiz={quiz} locale={locale}/>);
    for(const s of campfireStorytellerSections) for(const p of s.paragraphs) expect(d.textContent).toContain(p[locale].replace(/ \[[123]\]/g, ""));
    for(const f of [quiz.seo.faq,...campfireStorytellerFaq]) expect(d.textContent).toContain(f.answer[locale]);
    expect(d.querySelectorAll('[aria-labelledby="quiz-faq"] h3')).toHaveLength(12);
    expect(d.querySelectorAll("[data-explore-start]")).toHaveLength(1);expect(d.querySelectorAll('input[type="checkbox"]')).toHaveLength(0);
    for(const r of quiz.results) { expect(d.querySelector(`a[href="/${locale}/tests/explore/campfire-storyteller/results/${r.id}"]`)).not.toBeNull();expect(d.textContent).toContain(r.summary[locale]); }
    const ids=[...d.querySelectorAll("[id]")].map(n=>n.id);expect(new Set(ids).size).toBe(ids.length);
    for(const a of d.querySelectorAll('a[href^="#campfire-storyteller-reference-"]')) expect(d.querySelector(a.getAttribute("href")!)).not.toBeNull();
    expect(d.textContent).not.toContain(locale==="zh"?"内容与规则版本":"Content and rules version");
  });
});

 it.each(["en","zh"] as const)("real play route preserves metadata and uses the Foundation campfire-storyteller page: %s", async locale=>{
   vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://fermatmind.com");
   const entry=await import("@/app/(localized)/[locale]/tests/play/[slug]/page");
   const props={params:Promise.resolve({locale,slug:"campfire-storyteller"})};
   const meta=await entry.generateMetadata(props);const dom=document.createElement("div");dom.innerHTML=renderToStaticMarkup(await entry.default(props));
   expect(dom.querySelector("h1")?.textContent).toBe(quiz.title[locale]);expect(meta.title).toBe(quiz.seo.title[locale]);expect(meta.description).toBe(quiz.seo.description[locale]);
   expect(dom.querySelectorAll('[data-faq-panel] details')).toHaveLength(12);expect(dom.querySelector("#play")?.textContent).toContain(locale === "zh" ? "虚构故事圈" : "imagined story-circle");const graph = JSON.parse(dom.querySelector('script[type="application/ld+json"]')!.textContent!)["@graph"];
   expect(graph.map((item: { "@type": string }) => item["@type"])).toEqual(["WebApplication", "FAQPage", "BreadcrumbList"]);
   expect(graph[1].mainEntity).toHaveLength(12);
   expect(meta.alternates?.canonical).toBe(`https://fermatmind.com/${locale}/tests/explore/campfire-storyteller`);
 });
