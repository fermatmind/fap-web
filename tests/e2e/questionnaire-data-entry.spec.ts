import { openTimedActivity } from "./helpers/foundation-entry";
import { expectReadingLanguages } from "./helpers/result-alternates";
import { test, expect, type Page } from "@playwright/test";
import { readFileSync } from "node:fs";
import { prepareResultProfile } from "../../lib/questionnaires/result-content/readings";
import type { Questionnaire } from "../../lib/questionnaires/types";
import { seedAnalyticsConsent } from "./helpers/consent";

test.beforeEach(async ({ page }) => { await seedAnalyticsConsent(page); });

const quiz=JSON.parse(readFileSync("lib/questionnaires/data/data-entry.json","utf8")) as Questionnaire;
const startName=(l:"en"|"zh")=>l==="zh"?"开始60秒录入":"Start 60-second entry";
async function open(page:Page,l:"en"|"zh",mode=0,hub=false){
  if(hub){await page.goto(`/${l}/tests`);await page.locator("#more-tests").getByRole("link",{name:quiz.title[l],exact:true}).click();}else await page.goto(`/${l}/tests/explore/data-entry`);
  await expect(page.getByRole("heading",{level:1})).toHaveText(quiz.title[l]);await openTimedActivity(page);await expect(page.getByRole("button",{name:startName(l),exact:true})).toBeEnabled();
  await page.locator("#data-entry-mode").selectOption(String(mode));
}
async function guides(page:Page,l:"en"|"zh"){
  await expect(page.locator("[data-data-entry-guide]")).toHaveCount(2);
  for(const p of quiz.profiles.map(profile => prepareResultProfile(quiz.slug, profile))){const g=page.locator(`[data-data-entry-guide="${p.id}"]`);await expect(g.locator("h4")).toHaveCount(p.sections.length);for(const s of p.sections)for(const t of s.paragraphs)await expect(g).toContainText(t[l]);}
  const ids=await page.locator("#take-test [id]").evaluateAll(nodes=>nodes.map(n=>n.id));expect(new Set(ids).size).toBe(ids.length);
}
async function freeze(page:Page){await page.clock.install();}
async function pause(page:Page){const now=await page.evaluate(()=>Date.now());await page.clock.pauseAt(new Date(now+1000));}
for(const l of ["en","zh"] as const){const zh=l==="zh",mode=zh?1:0,round=quiz.dataEntry!.rounds[mode];
  test(`@release data entry ${l}: real unmocked60seconds,keyboardcorrection,wholefieldunits,fullguides andretake`,async({page})=>{
    test.setTimeout(100000);await page.setViewportSize({width:390,height:844});await open(page,l,mode,true);const posts:string[]=[];page.on("request",r=>{if(r.method()==="POST"&&round.records[0].values.some(v=>(r.postData()??"").includes(v)))posts.push(r.url());});
    const wallStart=performance.now();await page.getByRole("button",{name:startName(l),exact:true}).click();const field=page.locator("#data-entry-field-0");await expect(field).toBeFocused();
    const checkRunningView = async () => {
      const geometry = await page.evaluate(() => {
        const positions = ["#take-test h2", "[data-data-entry-remaining]", "[data-data-entry-source]", "#data-entry-field-0"]
          .map(selector => document.querySelector(selector)!.getBoundingClientRect().top);
        return { positions, header: document.querySelector("header")?.getBoundingClientRect().bottom ?? 0,
          height: innerHeight, noOverflow: document.documentElement.scrollWidth <= innerWidth };
      });
      for (const top of geometry.positions) {
        expect(top).toBeGreaterThanOrEqual(geometry.header);
        expect(top).toBeLessThan(geometry.height);
      }
      expect(geometry.noOverflow).toBe(true);
      return geometry;
    };
    await checkRunningView();
    for(let i=0;i<4;i++){const f=page.locator(`#data-entry-field-${i}`);if(i)await f.focus();await f.pressSequentially(round.records[0].values[i]+"X");await f.press("Backspace");await expect(f).toHaveValue(round.records[0].values[i]);}
    // Focusing field four scrolls past the heading. Return to the start
    // using the same scroll margin as the running-screen focus handler.
    await field.focus();
    await page.getByRole("heading", { level: 2, name: round.title[l], exact: true })
      .evaluate(el => el.scrollIntoView({ block: "start" }));
    const geometry = await checkRunningView();
    await page.screenshot({path:test.info().outputPath("entry-running.png")});await expect(page.locator("[data-data-entry-result]")).toBeVisible({timeout:75000});const elapsed=Number(await page.locator("[data-data-entry-result]").getAttribute("data-observed-elapsed-ms"));expect(elapsed).toBeGreaterThanOrEqual(60000);expect(elapsed).toBeLessThan(90000);expect(performance.now()-wallStart).toBeGreaterThanOrEqual(60000);
    const chars=round.records[0].values.join("").length;await expect(page.locator("[data-data-entry-considered]")).toHaveText("1 / 4");await expect(page.locator("[data-data-entry-exact]")).toHaveText("4 / 1");await expect(page.locator("[data-data-entry-characters]")).toHaveText(String(chars));await expect(page.locator("[data-data-entry-accuracy]")).toHaveText("100.0%");await expect(page.locator("[data-data-entry-kph]")).toHaveText((chars*60).toFixed(1));await expect(page.locator("[data-data-entry-exact-kph]")).toHaveText((chars*60).toFixed(1));await guides(page,l);expect(posts).toEqual([]);expect(new URL(page.url()).search).toBe("");await expect(page.locator("[data-data-entry-result]")).not.toContainText(round.records[0].values[0]);
    test.info().annotations.push({type:"unmocked-60-second-synthetic-input",description:JSON.stringify({locale:l,mode:round.id,observedElapsedMs:elapsed,characters:chars,geometry,notHumanSpeedBenchmark:true})});await page.getByRole("button",{name:zh?"重新选择并练习":"Choose again and practise",exact:true}).click();await expect(field).toHaveValue("");await expect(page.locator("[data-data-entry-result]")).toHaveCount(0);
  });
  test(`@release data entry ${l}: record editing,blankdenominators,paste/dropandIMEboundaries`,async({page})=>{
    await freeze(page);await open(page,l,mode);await pause(page);await page.getByRole("button",{name:startName(l),exact:true}).click();const field=page.locator("#data-entry-field-0"),target=round.records[0].values[0];await field.fill(target);
    const denied=await field.evaluate(el=>{const data=new DataTransfer();data.setData("text/plain","forbidden");return{paste:!el.dispatchEvent(new ClipboardEvent("paste",{bubbles:true,cancelable:true,clipboardData:data})),drop:!el.dispatchEvent(new DragEvent("drop",{bubbles:true,cancelable:true,dataTransfer:data}))};});expect(denied).toEqual({paste:true,drop:true});await expect(field).toHaveValue(target);
    await page.getByRole("button",{name:zh?"下一条（空字段也计入）":"Next (include blank fields)",exact:true}).click();await expect(field).toHaveValue("");await page.getByRole("button",{name:zh?"上一条并修改":"Previous and revise",exact:true}).click();await expect(field).toHaveValue(target);await field.fill(target.toLowerCase());await field.dispatchEvent("compositionstart",{data:""});await field.fill(target+"pending");await page.clock.fastForward(60000);
    await expect(page.locator("[data-data-entry-considered]")).toHaveText("1 / 4");await expect(page.locator("[data-data-entry-accuracy]")).toHaveText("0.0%");await expect(page.locator('[data-data-entry-error="case-spacing"]')).toContainText("1");await expect(page.locator('[data-data-entry-error="blank"]')).toContainText("3");await expect(page.locator("[data-data-entry-characters]")).toHaveText(String(target.length));
    await page.getByRole("button",{name:zh?"重新选择并练习":"Choose again and practise",exact:true}).click();await page.getByRole("button",{name:startName(l),exact:true}).click();await field.dispatchEvent("compositionstart",{data:""});await field.fill(target);await field.dispatchEvent("compositionend",{data:target});await field.fill("");await page.clock.fastForward(60000);await expect(page.locator("[data-data-entry-considered]")).toHaveText("1 / 4");await expect(page.locator('[data-data-entry-error="blank"]')).toContainText("4");
  });
  test(`@release data entry ${l}: sourcecapretainsfullminuteandcancel`,async({page})=>{
    await freeze(page);await open(page,l,mode);await pause(page);await page.getByRole("button",{name:startName(l),exact:true}).click();for(let i=0;i<31;i++)await page.getByRole("button",{name:zh?"下一条（空字段也计入）":"Next (include blank fields)",exact:true}).click();await page.getByRole("button",{name:zh?"将末条计入并继续核对":"Include last record and keep checking",exact:true}).click();await expect(page.locator("[data-data-entry-result]")).toHaveCount(0);await expect(page.locator("[data-data-entry-remaining]")).toContainText("60");
    await page.getByRole("button",{name:zh?"取消并清空本轮":"Cancel and clear this round",exact:true}).click();await expect(page.getByRole("button",{name:startName(l),exact:true})).toBeVisible();
  });
  test(`@release data entry ${l}: unmocked refresh,nodraftandhiddenrestore`,async({page})=>{
    await open(page,l,mode);await page.getByRole("button",{name:startName(l),exact:true}).click();await page.locator("#data-entry-field-0").fill("fictional");await page.reload();await expect(page.getByRole("button",{name:startName(l),exact:true})).toBeEnabled();await expect(page.locator("#data-entry-field-0")).toHaveValue("");expect(await page.evaluate(()=>sessionStorage.getItem("fm_questionnaire_draft:data-entry"))).toBeNull();
    await page.getByRole("button",{name:startName(l),exact:true}).click();await page.evaluate(()=>window.dispatchEvent(new PageTransitionEvent("pagehide",{persisted:true})));await page.evaluate(()=>window.dispatchEvent(new PageTransitionEvent("pageshow",{persisted:true})));await expect(page.getByRole("button",{name:startName(l),exact:true})).toBeVisible();await page.getByRole("button",{name:startName(l),exact:true}).click();await page.evaluate(()=>{Object.defineProperty(document,"visibilityState",{configurable:true,value:"hidden"});document.dispatchEvent(new Event("visibilitychange"));});await expect(page.getByRole("button",{name:startName(l),exact:true})).toBeVisible();
  });
}
test("@release data entry: clockdivergence,zeroattemptandlinkonlyshare",async({page})=>{
  await freeze(page);await page.addInitScript(()=>Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async()=>{throw Error("synthetic denial");}}}));await open(page,"en");await pause(page);await page.getByRole("button",{name:startName("en"),exact:true}).click();await page.locator("#data-entry-field-0").fill("fictional");const now=await page.evaluate(()=>Date.now());await page.clock.setSystemTime(new Date(now+5000));await page.clock.runFor(200);await expect(page.getByRole("button",{name:startName("en"),exact:true})).toBeVisible();await page.getByRole("button",{name:startName("en"),exact:true}).click();await page.clock.fastForward(60000);await expect(page.locator("[data-data-entry-accuracy]")).toHaveText("No attempted records; accuracy not applicable");await expect(page.locator("[data-data-entry-kph]")).toHaveText("0.0");await guides(page,"en");await page.getByRole("button",{name:"Copy public practice link",exact:true}).click();expect(await page.getByRole("textbox",{name:"Public link for manual copying",exact:true}).inputValue()).toBe("Data Entry Test\nhttps://fermatmind.com/en/tests/explore/data-entry");
});
test("@release data entry: all6nativepages,6PNG,canonicalalternatesandclosedIDs",async({page,request})=>{
  for(const l of ["en","zh"] as const){expect((await request.get(`/og/fun/data-entry?locale=${l}`)).status()).toBe(200);for(const p of quiz.profiles){const route=`/${l}/tests/explore/data-entry/results/${p.id}`;expect((await page.goto(route))?.status()).toBe(200);await expect(page.getByRole("heading",{level:1})).toHaveText(p.title[l]);for(const s of p.sections)for(const t of s.paragraphs)await expect(page.locator(`#report-${s.id}`)).toContainText(t[l]);await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href",`https://fermatmind.com${route}`);await expectReadingLanguages(page, `/tests/explore/data-entry/results/${p.id}`);await page.locator('a[href$="#take-test"]').first().click();
    await expect(page).toHaveURL(`/${l}/tests/explore/data-entry#take-test`, { timeout: 15000 });
    await expect(page.locator("#take-test")).toBeVisible();
    const image=await request.get(`/og/fun/data-entry?locale=${l}&portrait=${p.id}`);expect(image.status()).toBe(200);expect(image.headers()["content-type"]).toContain("image/png");}}
  expect((await request.get("/en/tests/explore/data-entry/results/fast")).status()).toBe(404);expect((await request.get("/og/fun/data-entry?portrait=private-entry")).status()).toBe(404);
});
