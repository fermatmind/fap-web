import { openTimedActivity } from "./helpers/foundation-entry";
import { isArchivedEntertainmentPath } from "../../lib/seo/discoverabilityExposurePolicy";
import { test, expect, type Page } from "@playwright/test";
import { readFileSync } from "node:fs";
import { prepareResultProfile } from "../../lib/questionnaires/result-content/readings";
import type { Questionnaire } from "../../lib/questionnaires/types";
const quiz=JSON.parse(readFileSync("lib/questionnaires/data/typing-speed.json","utf8")) as Questionnaire;
const startName=(locale:"en"|"zh")=>locale==="zh"?"开始60秒练习":"Start 60-second round";
async function open(page:Page,locale:"en"|"zh",mode="english",fromHub=false){
  await page.addInitScript(() => localStorage.setItem("fm_consent_v1", JSON.stringify({ analytics: "denied", updatedAt: new Date().toISOString() })));
  if(fromHub){await page.goto(`/${locale}/tests`);await page.locator("#more-tests").getByRole("link",{name:quiz.title[locale],exact:true}).click();}else await page.goto(`/${locale}/tests/explore/typing-speed`);await expect(page.getByRole("heading",{level:1})).toHaveText(quiz.title[locale]);await openTimedActivity(page);await expect(page.getByRole("button",{name:startName(locale),exact:true})).toBeEnabled();
  await page.locator("#typing-mode").selectOption(String(quiz.typing!.rounds.findIndex(r=>r.id===mode)));
}
async function checkGuides(page:Page,locale:"en"|"zh"){
  await expect(page.locator("[data-typing-guide]")).toHaveCount(2);
  for(const p of quiz.profiles.map(profile => prepareResultProfile(quiz.slug, profile))){const guide=page.locator(`[data-typing-guide="${p.id}"]`);await expect(guide.locator("h4")).toHaveCount(p.sections.length);for(const s of p.sections)for(const t of s.paragraphs)await expect(guide).toContainText(t[locale]);}
  const ids=await page.locator("#take-test [id]").evaluateAll(nodes=>nodes.map(n=>n.id));expect(new Set(ids).size).toBe(ids.length);
}
async function freeze(page:Page){await page.clock.install();}
async function pause(page:Page){const now=await page.evaluate(()=>Date.now());await page.clock.pauseAt(new Date(now+1000));}
for(const locale of ["en","zh"] as const){
  const zh=locale==="zh",mode=zh?"chinese":"english",round=quiz.typing!.rounds.find(r=>r.id===mode)!;
  test(`@release typing ${locale}: actual unmocked60seconds,correction,units,allguides and retake`,async({page})=>{
    test.setTimeout(100000);await page.setViewportSize({width:390,height:844});await open(page,locale,mode,true);
    const prefix=Array.from(round.passage).slice(0,20).join(""),posts:string[]=[];page.on("request",r=>{if(r.method()==="POST"&&(r.postData()??"").includes(prefix))posts.push(r.url());});
    const wallStart=performance.now();await page.getByRole("button",{name:startName(locale),exact:true}).click();const field=page.locator("#typing-input");await expect(field).toBeFocused();await field.pressSequentially(prefix+"X");await field.press("Backspace");await expect(field).toHaveValue(prefix);await expect(page.locator("[data-typing-result]")).toHaveCount(0);
    const geometry=await page.evaluate(()=>{const h=document.querySelector("#take-test h2")!,timer=document.querySelector("[data-typing-remaining]")!,source=document.querySelector("[data-typing-passage]")!,input=document.querySelector("#typing-input")!,header=document.querySelector("header");return{heading:h.getBoundingClientRect().top,timer:timer.getBoundingClientRect().top,source:source.getBoundingClientRect().top,input:input.getBoundingClientRect().top,header:header?.getBoundingClientRect().bottom??0,noOverflow:document.documentElement.scrollWidth<=innerWidth};});expect(geometry.heading).toBeGreaterThanOrEqual(geometry.header);expect(geometry.timer).toBeGreaterThanOrEqual(geometry.header);expect(geometry.source).toBeGreaterThanOrEqual(geometry.header);expect(geometry.input).toBeGreaterThanOrEqual(geometry.header);expect(geometry.noOverflow).toBe(true);
    await page.screenshot({path:test.info().outputPath("typing-running.png")});await expect(page.locator("[data-typing-result]")).toBeVisible({timeout:75000});
    const elapsed=Number(await page.locator("[data-typing-result]").getAttribute("data-observed-elapsed-ms"));expect(elapsed).toBeGreaterThanOrEqual(60000);expect(performance.now()-wallStart).toBeGreaterThanOrEqual(60000);expect(elapsed).toBeLessThan(90000);
    await expect(page.locator("[data-typing-cpm]")).toHaveText("20.0");await expect(page.locator("[data-typing-correct-cpm]")).toHaveText("20.0");await expect(page.locator("[data-typing-accuracy]")).toHaveText("100.0%");
    if(zh)await expect(page.locator("[data-typing-wpm]")).toHaveCount(0);else{await expect(page.locator("[data-typing-wpm]")).toHaveText("4.0");await expect(page.locator("[data-typing-correct-wpm]")).toHaveText("4.0");}
    await expect(page.getByRole("heading",{level:2,name:quiz.resultHeading![locale],exact:true})).toBeFocused();await checkGuides(page,locale);await expect(page.locator("[data-typing-result]")).not.toContainText(prefix);expect(posts).toEqual([]);expect(new URL(page.url()).search).toBe("");
    test.info().annotations.push({type:"unmocked-60-second-synthetic-input",description:JSON.stringify({locale,mode,observedElapsedMs:elapsed,finalCharacters:20,geometry,notHumanSpeedBenchmark:true})});
    await page.getByRole("button",{name:zh?"重新选择并练习":"Choose again and practise",exact:true}).click();await expect(page.locator("#typing-input")).toHaveValue("");await expect(page.locator("[data-typing-result]")).toHaveCount(0);
  });
  test(`@release typing ${locale}: both unchanged source languages,paste/dropdenial,committed and pending IME boundaries`,async({page})=>{
    await freeze(page);await open(page,locale,"english");await pause(page);
    for(const [i,r] of quiz.typing!.rounds.entries()){await page.locator("#typing-mode").selectOption(String(i));await expect(page.locator("[data-typing-passage]")).toHaveText(r.passage);}
    const chinese=quiz.typing!.rounds[1],prefix=Array.from(chinese.passage).slice(0,2).join("");await page.getByRole("button",{name:startName(locale),exact:true}).click();const field=page.locator("#typing-input");await field.fill(prefix);
    const denied=await field.evaluate(el=>{const data=new DataTransfer();data.setData("text/plain","forbidden paste");const paste=new ClipboardEvent("paste",{bubbles:true,cancelable:true,clipboardData:data}),drop=new DragEvent("drop",{bubbles:true,cancelable:true,dataTransfer:data});return{pasteCancelled:!el.dispatchEvent(paste),dropCancelled:!el.dispatchEvent(drop)};});expect(denied).toEqual({pasteCancelled:true,dropCancelled:true});await expect(field).toHaveValue(prefix);
    await field.dispatchEvent("compositionstart",{data:""});await field.fill(prefix+"uncommitted");await page.clock.fastForward(60000);await expect(page.locator("[data-typing-result]")).toBeVisible();await expect(page.locator("[data-typing-cpm]")).toHaveText("2.0");await expect(page.locator("[data-typing-accuracy]")).toHaveText("100.0%");await expect(page.locator("[data-typing-wpm]")).toHaveCount(0);await checkGuides(page,locale);
    await page.getByRole("button",{name:zh?"重新选择并练习":"Choose again and practise",exact:true}).click();await page.getByRole("button",{name:startName(locale),exact:true}).click();const four=Array.from(chinese.passage).slice(0,4).join("");await field.dispatchEvent("compositionstart",{data:""});await field.fill(four);await field.dispatchEvent("compositionend",{data:four});await page.clock.fastForward(60000);await expect(page.locator("[data-typing-cpm]")).toHaveText("4.0");await expect(page.locator("[data-typing-accuracy]")).toHaveText("100.0%");
  });
  test(`@release typing ${locale}: cancel,refresh,no draft,pagehide persisted restore and visibility clear`,async({page})=>{
    await open(page,locale);await page.getByRole("button",{name:startName(locale),exact:true}).click();await page.locator("#typing-input").fill("On");await page.getByRole("button",{name:zh?"取消并清空本轮":"Cancel and clear this round",exact:true}).click();await expect(page.locator("#typing-input")).toHaveValue("");
    await page.getByRole("button",{name:startName(locale),exact:true}).click();await page.locator("#typing-input").fill("On");await page.reload();await expect(page.getByRole("button",{name:startName(locale),exact:true})).toBeEnabled();await expect(page.locator("#typing-input")).toHaveValue("");expect(await page.evaluate(()=>sessionStorage.getItem("fm_questionnaire_draft:typing-speed"))).toBeNull();
    await page.getByRole("button",{name:startName(locale),exact:true}).click();await page.locator("#typing-input").fill("On");await page.evaluate(()=>window.dispatchEvent(new PageTransitionEvent("pagehide",{persisted:true})));await page.evaluate(()=>window.dispatchEvent(new PageTransitionEvent("pageshow",{persisted:true})));await expect(page.getByRole("button",{name:startName(locale),exact:true})).toBeVisible();await expect(page.locator("#typing-input")).toHaveValue("");await expect(page.locator("[data-typing-result]")).toHaveCount(0);
    await page.getByRole("button",{name:startName(locale),exact:true}).click();await page.locator("#typing-input").fill("On");await page.evaluate(()=>{Object.defineProperty(document,"visibilityState",{configurable:true,value:"hidden"});document.dispatchEvent(new Event("visibilitychange"));});await expect(page.getByRole("button",{name:startName(locale),exact:true})).toBeVisible();await expect(page.locator("#typing-input")).toHaveValue("");await expect(page.locator("[data-typing-result]")).toHaveCount(0);
  });
}
test("@release typing: clock divergence clears,zero attempt preserves allguides and public-link-only sharing",async({page})=>{
  await freeze(page);await page.addInitScript(()=>Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async()=>{throw Error("synthetic clipboard denial");}}}));await open(page,"en");await pause(page);await page.getByRole("button",{name:startName("en"),exact:true}).click();await page.locator("#typing-input").fill("On");const now=await page.evaluate(()=>Date.now());await page.clock.setSystemTime(new Date(now+5000));await page.clock.runFor(200);await expect(page.getByRole("button",{name:startName("en"),exact:true})).toBeVisible();await expect(page.locator("#typing-input")).toHaveValue("");
  await page.getByRole("button",{name:startName("en"),exact:true}).click();await page.clock.fastForward(60000);await expect(page.locator("[data-typing-cpm]")).toHaveText("0.0");await expect(page.locator("[data-typing-accuracy]")).toHaveText("No input; accuracy not applicable");await checkGuides(page,"en");await page.getByRole("button",{name:"Copy public practice link",exact:true}).click();const shared=await page.getByRole("textbox",{name:"Public link for manual copying",exact:true}).inputValue();expect(shared).toBe("Typing Speed Test\nhttps://fermatmind.com/en/tests/explore/typing-speed");expect(shared).not.toMatch(/answers|elapsed|accuracy|[?&]score/);
});
test("@release typing:6native full pages,6bilingual PNGs,stable alternates and closed result identifiers",async({page,request})=>{
  for(const locale of ["en","zh"] as const){const entry=await request.get(`/og/fun/typing-speed?locale=${locale}`);expect(entry.status()).toBe(200);expect(entry.headers()["content-type"]).toContain("image/png");for(const p of quiz.profiles){const route=`/${locale}/tests/explore/typing-speed/results/${p.id}`;expect((await page.goto(route))?.status()).toBe(200);await expect(page.getByRole("heading",{level:1})).toHaveText(p.title[locale]);for(const s of p.sections)for(const t of s.paragraphs)await expect(page.locator(`#report-${s.id}`)).toContainText(t[locale]);await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href",`https://fermatmind.com${route}`);if (isArchivedEntertainmentPath(route)) {
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
      await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(0);
    } else {
      await expect(page.locator('link[rel="alternate"][hreflang="zh-CN"]')).toHaveAttribute("href",`https://fermatmind.com/zh/tests/explore/typing-speed/results/${p.id}`);
    }
    await page.locator('a[href$="#take-test"]').first().click();await expect(page.locator("#take-test")).toBeVisible();const image=await request.get(`/og/fun/typing-speed?locale=${locale}&portrait=${p.id}`);expect(image.status()).toBe(200);expect(image.headers()["content-type"]).toContain("image/png");}}
  expect((await request.get("/en/tests/explore/typing-speed/results/fast")).status()).toBe(404);expect((await request.get("/og/fun/typing-speed?portrait=private-typing" )).status()).toBe(404);
});
