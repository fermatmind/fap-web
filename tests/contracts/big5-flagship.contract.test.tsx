import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { Big5FlagshipLanding, big5Chapters } from "@/components/tests/flagship/Big5FlagshipLanding";
import { slots, faq, stories } from "@/content/tests/flagship/big5/zh";
import { editorialSlots } from "@/content/tests/flagship/editorial";
import { inspectFlagshipVariants, validateFlagshipVariants } from "@/lib/tests/flagshipValidation";

vi.mock("next/navigation",()=>({useRouter:()=>({push:vi.fn()})}));
const href="/zh/tests/big-five-personality-test-ocean-model/take?form=big5_90";
const primaryCta={href,label:"免费开始",unavailableLabel:"暂停",eventProperties:{}};
function documentFor(node:React.ReactElement) {
  return new DOMParser().parseFromString(renderToStaticMarkup(node),"text/html");
}

describe("Big Five 90 简中旗舰",()=>{
  it("retains every destination, chapter, facet and FAQ in initial HTML",()=>{
    const doc=documentFor(<Big5FlagshipLanding primaryCta={primaryCta} faqAllowed/>);
    expect(doc.querySelectorAll("h1")).toHaveLength(1);
    expect(doc.querySelector("h1")?.textContent).toBe("大五人格免费测试 —测出你的完整五维人格剖面。");
    expect(doc.querySelector("h1 + p")?.textContent).toMatch(/OCEAN.*0–100.*完成 90 题.*免费.*五维分数和基础解读.*按次解锁 30 个侧面/);
    const toc=[...doc.querySelectorAll("[data-assessment-slot-nav] a")];
    expect(toc).toHaveLength(15);
    expect(toc.map(a=>a.getAttribute("href"))).toEqual([...doc.querySelectorAll("[data-assessment-slot]")].map(section=>"#"+section.id));
    expect(toc.every(a=>/^.{1,18}$/u.test(a.textContent??""))).toBe(true);
    for (const id of "what-it-is choose-version scored-report-example trio-report-view how-it-works trio-results trio-insight trio-insight-heading trio-explorer-panel trio-exploration trio-matrix-heading trio-scenario-heading trio-choice-heading faq trio-faq-heading trio-method trio-method-heading why-choose why-choose-title big5-model big5-scoring big5-standardization big5-method big5-application".split(" ")) {
      expect(doc.querySelectorAll("#"+id),id).toHaveLength(1);
    }
    const links=[...doc.querySelectorAll("a:not(nav a)")].map(a=>a.getAttribute("href")!).filter(x=>x.startsWith("/zh/")&&x!==href);
    expect(links.some(l=>l.includes("?"))).toBe(false);
    expect(new Set(links).size).toBe(28);
    expect(doc.querySelectorAll('a[href$="#e1"]')).toHaveLength(8);
    expect(doc.querySelectorAll('[data-facet]')).toHaveLength(30);
    expect(doc.querySelectorAll('[data-assessment-slot="05"] [data-flagship-chart="profile"] svg')).toHaveLength(3);
    expect(doc.querySelectorAll('[data-assessment-slot="12"] article figure')).toHaveLength(2);
    expect(doc.querySelectorAll('#faq details[open]')).toHaveLength(2);
    const questions=[...doc.querySelectorAll('#faq details')].map(d=>[d.querySelector('summary')?.textContent,d.querySelector('p')?.textContent]);
    const json=JSON.parse(doc.querySelector('script[type="application/ld+json"]')!.textContent!);
    expect(json.mainEntity.map((q:{name:string;acceptedAnswer:{text:string}})=>[q.name,q.acceptedAnswer.text])).toEqual(questions);
    expect(questions).toHaveLength(8);
    expect(doc.querySelector("header")?.textContent).not.toContain("Big Five · OCEAN");
    expect([...doc.querySelectorAll("h1 span")].map(n=>n.textContent)).toEqual(["测出你的完整","五维人格剖面。"]);
    const card = doc.querySelector("#scored-report-example")!;
    expect(card.getAttribute("aria-label")).toBe("大五人格剖面样张");
    expect(card.textContent).toContain("固定公开样张");
    expect(card.querySelector("[data-summary]")?.textContent).toContain("3 项侧面范围 · 共 6 项11 — 88");
    expect(card.querySelector("[data-reference-band]")?.textContent).toBe("常位区 31–69");
    expect(card.querySelectorAll('[role="tab"]')).toHaveLength(3);
    expect(card.querySelector('[aria-selected="true"]')?.textContent).toBe("社交反差");
    expect([...card.querySelectorAll("#trio-report-view dd")].map(n=>n.textContent)).toEqual(["42","39","30","47","13"]);
    expect(card.querySelectorAll("polygon")).toHaveLength(0);
    expect(card.querySelectorAll("[data-track]")).toHaveLength(5);
    expect(card.querySelector("[data-selected] dt")?.textContent).toBe("E 外向性");
    expect([...card.querySelectorAll("[data-facet-row] path")].map(p=>p.getAttribute("d")))
      .toEqual(["M30 5 H88","M30 5 H72","M30 5 H11"]);
    expect([...card.querySelectorAll("[data-facet-row] b")].map(n=>n.textContent)).toEqual(["88","72","11"]);
    expect(card.querySelector("[data-baseline]")?.textContent).toBe("总分 30");
    expect(card.querySelector("a")?.getAttribute("href")).toBe("#trio-insight");
    const report = doc.querySelector("#how-it-works")!;
    expect(report.querySelector("h2")?.textContent).toBe("大五人格测试能告诉你什么？");
    expect(report.querySelector("[data-percentile-example]")).toBeNull();
    expect(report.textContent).not.toContain("虚构答卷");
    const points = [...report.querySelectorAll("li")];
    expect(points).toHaveLength(4);
    expect(points[2].textContent).toMatch(/秩序感.*77.*自律续航.*5/);
    expect(report.querySelectorAll("figure")).toHaveLength(1);
    expect(report.querySelectorAll("article,aside,details")).toHaveLength(0);
    expect([...report.querySelectorAll("figure dl > div")].map(row=>[
      row.querySelector("dt")?.textContent, Number(row.querySelector("dd b")?.textContent)
    ])).toEqual([...slots[1].readings,...slots[5].cases[1].facets].map(({label,value})=>[label,value]));
    expect([...report.querySelectorAll("a")].map(a=>a.getAttribute("href"))).toEqual([
      "#big5-start","#big5-scoring","#trio-insight","/zh/reports/samples/big5"
    ]);
    expect(doc.querySelector('a[href="#big5-standardization"]')).not.toBeNull();
    const scoring = doc.querySelector("#big5-scoring")!;
    expect(doc.querySelector("#big5-model")?.textContent).not.toMatch(/线性分|25 ×|怎么计分/);
    expect(scoring.querySelector("[data-linear-scale]")).not.toBeNull();
    expect(scoring.querySelectorAll("ol li")).toHaveLength(3);
    expect(scoring.querySelector("figure svg")?.getAttribute("aria-label")).toContain("84%");
    expect([...scoring.querySelectorAll("tbody td:first-of-type")].map(cell=>cell.textContent))
      .toEqual(["第 16 百分位","第 50 百分位","第 84 百分位","线性分 63/100"]);
    const firstStep = scoring.querySelector("ol li");
    expect(firstStep?.textContent).toContain("2 → 4");
    expect(firstStep?.textContent).not.toMatch(/维度均|线性分|3\.5|63/);
    expect(doc.body.textContent).toContain("M=3.50");
    expect(doc.body.textContent).toContain("63/100");
  });
  it("separates sourced history, behavior pairs and local measurement design",()=>{
    const doc=documentFor(<Big5FlagshipLanding primaryCta={primaryCta} faqAllowed/>);
    const section=doc.querySelector("#why-choose")!;
    expect(section.querySelector("h2")?.textContent).toBe("什么是大五人格测试？");
    expect(section.querySelector("[data-ruler]")?.textContent).toContain("参考百分位 49 与 51");
    expect(section.querySelectorAll("[data-milestone]")).toHaveLength(6);
    expect(section.querySelectorAll("aside h4")).toHaveLength(1);
    expect(section.textContent).toContain(slots[2].reading.interpretation.title);
    expect(section.textContent).toContain(slots[2].reading.takeaway.title);
    const nodes=[...section.querySelectorAll("[data-evidence-timeline] li")];
    expect(nodes.map(node=>node.querySelector("strong")?.textContent)).toEqual(["1936","1961","1963","1990","1992","2014"]);
    expect(nodes.map(node=>node.querySelector("a")?.getAttribute("href"))).toEqual(slots[2].nodes.map(n=>n.source.href));
    expect(section.querySelectorAll("article")).toHaveLength(2);
    expect(section.querySelector('a[href="#big5-scoring"]')).not.toBeNull();
    expect(section.textContent).toMatch(/49 道正向题.*41 道反向题/);
    expect(doc.querySelector("#trio-exploration")?.textContent).toMatch(/刺激寻求.*冒险项目/);
    const guide = doc.querySelector("#trio-exploration [data-dimension-guide]")!;
    expect(guide.querySelectorAll("article")).toHaveLength(6);
    expect(guide.querySelectorAll("article h3 a")).toHaveLength(5);
    expect(guide.lastElementChild?.textContent).toMatch(/秩序感为 77.*自律续航为 5/);
    expect(doc.querySelectorAll("#trio-exploration details table")).toHaveLength(5);
    expect(doc.querySelectorAll("#big5-model [data-measurement-hierarchy] li")).toHaveLength(3);
    expect(doc.querySelector("#big5-model")?.textContent).not.toMatch(/1936|1961|1963|1990|1992|2014/);
  });
  it("connects the three taking steps to scoring, the public sample and the original form",()=>{
    const doc=documentFor(<Big5FlagshipLanding primaryCta={primaryCta} faqAllowed/>);
    const flow=doc.querySelector("#big5-start")!;
    expect(flow.querySelector("h2")?.textContent).toBe("大五人格测试怎么做？");
    expect(flow.textContent).toMatch(/90 题.*11 分钟.*免费查看/);
    const steps=flow.querySelectorAll("ol > li");
    expect(steps).toHaveLength(3);
    expect(steps[0].textContent).toContain("模拟作答");
    expect(steps[1].querySelector("a")?.getAttribute("href")).toBe("#big5-scoring");
    expect(steps[2].textContent).toMatch(/按次购买.*第 30 百分位.*主张表达.*第 88 百分位/);
    expect(steps[2].querySelector("a")?.getAttribute("href")).toBe("/zh/reports/samples/big5");
    expect(flow.querySelector("a[href*='/take']")?.getAttribute("href")).toBe(href);
  });
  it("keeps disabled entries disabled",()=>{
    const doc=documentFor(<Big5FlagshipLanding primaryCta={{...primaryCta,href:null}} faqAllowed={false}/>);
    expect(doc.querySelector("#big5-start button:disabled")?.textContent).toBe("暂停");
    expect(doc.querySelector('a[href*="/take"],[role=radio],script[type="application/ld+json"]')).toBeNull();
  });
  it("validates the eight required modes, detects a downgrade and binds every reading to the sample",()=>{
    expect(inspectFlagshipVariants(big5Chapters,editorialSlots)).toEqual([]);
    validateFlagshipVariants(big5Chapters, editorialSlots);
    for(const [number,mode] of Object.entries(editorialSlots)){
      const stripped=big5Chapters.map((c,i)=>i===Number(number)-1?{...c,mode:undefined,blocks:[]}:c);
      expect(()=>validateFlagshipVariants(stripped,editorialSlots)).toThrow(mode);
    }
    expect(slots[1].readings.map(r=>r.value)).toEqual([42,39,30,47,13]);
    expect(slots[5].cases.map(c=>[c.baseline.value,...c.facets.map(f=>f.value)])).toEqual([[30,72,88,11],[39,77,55,5],[42,48,46,75]]);
    expect(slots[11].focus).toBe("E 外向性");
    expect(slots[11].points).toEqual(slots[1].readings);
    expect(slots[12].studies.map(s=>s.values.map(v=>v.value))).toEqual([[.2,.28],[.2]]);
    expect(stories.every(p=>p.shortName.length>=2&&p.shortName.length<=6)).toBe(true);
    expect(faq.every(a=>a.answer.length>=95&&a.answer.length<=135)).toBe(true);
  });
  it("keeps behavior contrasts, scene cards and statistical boundaries visible",()=>{
    const doc=documentFor(<Big5FlagshipLanding primaryCta={primaryCta} faqAllowed/>);
    expect(doc.querySelectorAll("[data-case-link]")).toHaveLength(6);
    const profile = doc.querySelector("#trio-insight")!;
    expect(profile.querySelectorAll("table")).toHaveLength(0);
    expect(profile.querySelectorAll("aside")).toHaveLength(1);
    expect(profile.querySelectorAll("article")).toHaveLength(2);
    expect(profile.querySelectorAll("figure [data-flagship-chart='profile']")).toHaveLength(3);
    for (const item of slots[5].cases) {
      expect(profile.textContent).toContain(item.question);
      expect(profile.textContent).toContain(item.truth);
    }
    const retest = doc.querySelector("#big5-retest")!;
    expect(retest.querySelectorAll("article")).toHaveLength(2);
    expect([...retest.querySelectorAll("figure [data-r]")].map(el=>el.getAttribute("data-r"))).toEqual(["0.31","0.54","0.64","0.74"]);
    expect(retest.textContent).not.toContain("模拟");
    expect(retest.querySelector('figure a[href="https://pubmed.ncbi.nlm.nih.gov/10668348/"]')).not.toBeNull();
    expect(retest.querySelectorAll('a[href^="https://pubmed.ncbi.nlm.nih.gov/"]')).toHaveLength(2);
    expect(retest.querySelectorAll("ul:last-child > li:has(span)")).toHaveLength(4);
    const application = doc.querySelector("#big5-application")!;
    expect(application.querySelectorAll("ul li")).toHaveLength(3);
    const tables = [...application.querySelectorAll("table")];
    expect(tables.map(t=>t.querySelectorAll("thead th").length)).toEqual([3,3,3,4]);
    expect(tables.map(t=>t.querySelectorAll("tbody tr").length)).toEqual([3,3,3,6]);
    expect(tables[3].querySelectorAll("tbody a")).toHaveLength(4);
    for (const [i,scene] of slots[9].scenes.entries()) {
      const table = tables[Math.floor(i/2)];
      const column = [...table.querySelectorAll("tr")].map(row=>row.cells[i%2+1].textContent);
      expect(column[0]).toContain(scene.dilemma);
      expect(column.slice(1)).toEqual([scene.explanation,scene.boundary,scene.action]);
    }
    const accuracy = doc.querySelector("#big5-standardization")!;
    expect([...accuracy.querySelectorAll("dl dt")].map(el=>el.textContent)).toEqual(["内部一致性","重测信度","效度"]);
    expect(accuracy.querySelectorAll("dl dd strong")).toHaveLength(3);
    expect(accuracy.querySelectorAll("figure button[aria-pressed]")).toHaveLength(5);
    expect([...accuracy.querySelectorAll("[data-point]")].map(n=>n.textContent)).toEqual(["30","31"]);
    expect(accuracy.querySelectorAll("article")).toHaveLength(2);
    const outcomes = doc.querySelector("#big5-action")!;
    expect(outcomes.querySelectorAll("figure svg")).toHaveLength(3);
    expect([...outcomes.querySelectorAll("ol li span")].map(n=>n.textContent)).toEqual(["3 分钟","5 分钟","8 分钟","4 分钟"]);
    for (const study of slots[12].studies) {
      expect(outcomes.querySelector('article a[href="'+study.source.href+'"]')).not.toBeNull();
    }
    expect(doc.querySelectorAll("#big5-standardization circle")).toHaveLength(5);
    expect(doc.querySelectorAll("#big5-action blockquote")).toHaveLength(2);
    expect(doc.querySelectorAll("#big5-standardization path[d*='C']")).toHaveLength(0);
    expect(doc.body.textContent).not.toMatch(/全国代表性常模|最佳平衡点|防敷衍检测|智商诊断|10686528|34857041|DISC.{0,4}24 题/);
  });
});
