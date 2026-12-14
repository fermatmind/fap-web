import { expect,it,vi } from "vitest";
import {renderToStaticMarkup} from "react-dom/server";
import Page from "@/components/questionnaires/QuestionnairePage";

import raw from "@/lib/questionnaires/data/mental-age.json";
import catalog from "@/lib/questionnaires/catalog.json";
import directory from "@/lib/entertainment/directory-copy.json";
import cards from "@/components/tests/discovery-card-editorial.json";
vi.mock("next/headers",()=>({headers:async()=>new Headers()}));
it("publishes the new classic in both locales without the retired 12-item marketing or arithmetic",async()=>{
 expect(catalog.find(q=>q.slug===raw.slug)?.description).toEqual(raw.description);expect(catalog.find(q=>q.slug===raw.slug)?.questionCount).toBe(30);
 for(const locale of ["en","zh"]as const){const dom=document.createElement('div');dom.innerHTML=renderToStaticMarkup(await Page({params:Promise.resolve({locale,slug:raw.slug})}));
 expect(dom.querySelectorAll('h1')).toHaveLength(1);
 expect(dom.querySelector('[data-mental-age-classic-public]')).not.toBeNull();
 const faq=Array.from(dom.querySelectorAll(".questions details"));
 expect(faq).toHaveLength(8);
 expect(faq.filter(el=>el.hasAttribute("open"))).toEqual(faq.slice(0,3));
 const schema=Array.from(dom.querySelectorAll('script[type="application/ld+json"]'),el=>JSON.parse(el.textContent!)).filter(o=>o["@type"]==="FAQPage");
 expect(schema).toHaveLength(1);
 expect(schema[0].mainEntity).toEqual(faq.map(el=>({"@type":"Question",name:el.querySelector("summary")!.textContent,acceptedAnswer:{"@type":"Answer",text:el.querySelector("p")!.textContent}})));
 expect(faq[0].textContent).toMatch(/33.*28.*60.*40/);
 expect(dom.querySelector(".benefits")?.textContent).toMatch(/1–122|1 to 122/);
 expect(dom.querySelector(".benefits")?.textContent).toMatch(/邮箱|email/);
 expect(dom.textContent).not.toMatch(/10–70|10 to 70|10至70|12 original|十二题|原创12/);
 expect(directory['mental-age'][locale]).toMatch(/30/);expect(cards['mental-age'].subtitle[locale]).toMatch(/30/);
 }
});
