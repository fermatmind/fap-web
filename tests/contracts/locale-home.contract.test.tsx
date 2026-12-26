import { renderToStaticMarkup } from "react-dom/server";
import { expect,it,vi } from "vitest";
import { HomePageExperience } from "@/components/marketing/HomePageExperience";
import type { HomePageContent } from "@/lib/marketing/homepageContent";
import { assessmentPaths } from "@/lib/i18n/assessmentPaths";
import { editions, editionNavigation, editionSitemap, homeChoices, publicEdition, publishedHome, type EditionSnapshot } from "@/lib/i18n/editions";
import { NextRequest } from "next/server";
import { proxy } from "@/proxy";
const home = {object:"home",locale:"es",revision:"h1",source:"fixture",published:true,index:true,recommend:true,path:"/es",lastModified:"2026-12-20"} as const;
const iq = {...home,object:"iq",path:"/es"+assessmentPaths.iq,revision:"iq1"};
const tests = [{href:assessmentPaths.iq,label:"IQ-label"},{href:assessmentPaths.eq,label:"EQ-label"}];
const snapshot:EditionSnapshot = {
 pages:[home,iq],releases:[{object:"iq",locale:"es",form:"IQ_MIXED_52",count:52,revision:"r1",
 questions:"q1",scoring:"s1",result:"f1",newAttempt:false,oldRead:true}],
 landings:{[iq.path]:{locale:"es",revision:"iq1",title:"t",description:"d",h1:"h",
 intro:"intro",subtitle:"sub",toc:"toc",sectionLabel:"section",faqLabel:"FAQ",unavailable:"closed",
 trust:["a","b","c"],actions:{IQ_MIXED_52:"go"},sections:[{id:"sample",title:"s",body:"b"}],faq:[{question:"q",answer:"a"}]}},
 shells:{es:{_meta:{locale:"es"},dict:{cookie:{message:"m",accept:"a",decline:"d"},header:{brand:"brand",home:"home"}},
 CookieBanner:{change:"c"},SiteHeader:{language:"langs",tests},SiteFooter:{navigationLabel:"nav",testLinks:tests}}},
 homes:{es:{hero:{title:"native-hero",subhead:"native-subhead",primaryCta:"native-cta",primaryHref:assessmentPaths.iq},
   quickStart:{title:"native-section",items:tests.map(x=>({...x,title:x.label}))},trust:{items:[]},
   seo:{title:"native-title",description:"native-description"}} as unknown as HomePageContent},
};
snapshot.resultLabels={es:{loading:"l",error:"e",retry:"r"}};
snapshot.bundles=[{kind:"scale",copy:{release:snapshot.releases[0],strings:{},memory:{answer:"a",hidden:"h",memorize:"m",intro:"i",show:"s",seconds:"{seconds}"},progress:"{current}/{total}",
  loading:"l",error:"e",retry:"r",previous:"p",next:"n",submit:"s",option:"o"},
  result:{locale:"es",revision:"f1",profiles:{default:{title:"t",intro:"i",chapters:[]}},labels:{correct:"n"}}}];
it("does not expose any new editions in the application snapshot",async()=>{
 expect(editionSitemap()).toEqual([]);
 expect(homeChoices().map(row=>row.href)).toEqual(["/","/zh-TW","/en"]);
 for(const path of ["/es","/pt","/es"+assessmentPaths.iq,"/es"+assessmentPaths.iq+"/take"]) {
   expect(publicEdition(path)).toBeNull();
   const response=await proxy(new NextRequest("https://fermatmind.com"+path,{headers:{"accept-language":"en","x-fap-locale":"en"}}));
   expect(response.status).toBe(404);
 }
 expect(editions.releases).toEqual([]);
});
it("renders the same verified targets in navigation, homepage and sitemap",()=>{
 const published=publishedHome("es",snapshot)!;
 const html=renderToStaticMarkup(<HomePageExperience locale="es" copy={published.copy}/>);
 expect(html).toContain("native-hero");
 expect(html).toContain("native-subhead");
 expect(html).toContain('href="'+iq.path+'"');
 expect(html).not.toMatch(/EQ-label|href="\/(?:en|zh)|Popular assessments/);
 expect(editionNavigation("es",snapshot)?.testLinks).toEqual([{href:iq.path,label:"IQ-label"}]);
 expect(editionSitemap("es",snapshot).map(x=>[x.loc,x.lastmod])).toEqual([home,iq].map(row=>["https://fermatmind.com"+row.path,row.lastModified]));
 expect(publicEdition(iq.path+"/take",snapshot,"IQ_MIXED_52")).toBeNull();
});

it("drops an unbound object from all discovery surfaces without withdrawing its home",()=>{
 for(const partial of [{...snapshot,bundles:[]},{...snapshot,landings:{}},{...snapshot,releases:[]}]){
   expect(publicEdition(iq.path,partial)).toBeNull();
   expect(editionNavigation("es",partial)?.tests).toEqual([]);
   expect(editionSitemap("es",partial).map(row=>row.loc)).toEqual(["https://fermatmind.com/es"]);
 }
});

it("binds the visible landing, alternate and CTA to the same published release",async()=>{
 const {publishedLanding,addedAlternates,landingMetadata}=await import("@/lib/i18n/editions");
 const {EditionLanding}=await import("@/components/tests/flagship/FlagshipLandingShell");
 const release={...snapshot.releases[0],newAttempt:true};
 const original={...iq,locale:"en",path:"/en"+assessmentPaths.iq} as const;
 const source=snapshot.bundles![0];
 if(source.kind!=="scale")throw Error("fixture");
 const active={...snapshot,pages:[home,iq,original],releases:[release],
  bundles:[{...source,copy:{...source.copy,release}}]};
 const view=publishedLanding(iq.path,active)!;
 expect(view.page.languages.en).toBe("https://fermatmind.com"+original.path);
 expect(addedAlternates(view.page.languages.en,active)).toEqual({es:view.page.canonical});
 expect(addedAlternates("https://fermatmind.com/en",active)).toEqual({});
 expect(landingMetadata(view).alternates?.canonical).toBe(view.page.canonical);
 const html=renderToStaticMarkup(<EditionLanding edition={view}/>);
 expect(html).toContain("IQ_MIXED_52");
 expect(html).toContain('href="'+iq.path+'/take?form=IQ_MIXED_52"');
 expect(html).toContain("FAQPage");
 const closed=renderToStaticMarkup(<EditionLanding edition={publishedLanding(iq.path,snapshot)!}/>);
 expect(closed).not.toContain("/take?");
 expect(closed).toContain("closed");
});

it("serves only exact fixture routes and protects take and result requests",async()=>{
 const previous={...editions};
 const bundle=snapshot.bundles![0];
 if(bundle.kind!=="scale")throw Error("fixture");
 const release={...bundle.copy.release,newAttempt:true};
 const attempt="/es/result/12345678-aaaa-bbbb-cccc-123456789012";
 const path=iq.path+"/take?form="+release.form;
 const request=(href:string)=>proxy(new NextRequest("https://fermatmind.com"+href,{headers:{
  "accept-language":"en","x-fm-assessment-path":"/es","x-fap-locale":"en"
 }}));
 try{
   Object.assign(editions,snapshot,{releases:[release],bundles:[{...bundle,copy:{...bundle.copy,release}}]});
   for(const href of ["/es",iq.path,path,attempt]){
     const result=await request(href);
     expect(result.status,href).toBe(200);
     expect(result.headers.get("x-middleware-request-x-fm-assessment-path")).toBe(href.split("?")[0]);
     expect(result.headers.has("location")).toBe(false);
     if(href===attempt || href===path){
       expect(result.headers.get("cache-control")).toContain("no-store");
       expect(result.headers.get("x-robots-tag")).toContain("noindex");
     }
   }
   expect((await request(iq.path+"/take?form=mbti_93")).status).toBe(404);
   expect((await request("/es"+assessmentPaths.eq)).status).toBe(404);
   const other=await request("/es/anything");
   expect(other.headers.has("x-middleware-request-x-fm-assessment-path")).toBe(false);
   editions.pages=[home,{...iq,published:false}];
   expect((await request(path)).status).toBe(404);
   expect((await request(attempt)).status).toBe(200);
 }finally{
   for(const key of Object.keys(editions) as (keyof EditionSnapshot)[])Reflect.deleteProperty(editions,key);
   Object.assign(editions,previous);
 }
 expect((await request(attempt)).status).toBe(404);
});

it("rejects unreadable starts and incomplete MBTI type coverage before publication",async()=>{
 const {boundBundle,resultBindings}=await import("@/lib/i18n/editions");
 const source=snapshot.bundles![0];
 if(source.kind!=="scale"||!source.result)throw Error("fixture");
 const blocked={...source.copy.release,newAttempt:true,oldRead:false};
 const invalid={...snapshot,releases:[blocked],bundles:[{...source,copy:{...source.copy,release:blocked}}]};
 expect(publicEdition(iq.path+"/take",invalid,blocked.form)).toBeNull();
 expect(resultBindings("es",false,invalid)).toEqual([]);
 const release={...blocked,oldRead:true,object:"mbti" as const,form:"mbti_36",count:36};
 const profiles=structuredClone(source.result.profiles);
 const bundle={...source,copy:{...source.copy,release},result:{...source.result,profiles,labels:{EI:"a",SN:"b",TF:"c",JP:"d",AT:"e"}}};
 const fixture={...snapshot,releases:[release],bundles:[bundle]};
 expect(boundBundle(release,fixture)).toBeNull();
 for(const a of "EI")for(const b of "NS")for(const c of "FT")for(const d of "JP"){
   profiles[a+b+c+d]={title:"title",intro:"intro",chapters:Array.from({length:4},()=>({title:"t",paragraphs:["p"]}))};
 }
 expect(boundBundle(release,fixture)).toBe(bundle);
 profiles.INTJ.chapters[2].paragraphs=[" "];
 expect(boundBundle(release,fixture)).toBeNull();
 profiles.INTJ.chapters.pop();
 expect(boundBundle(release,fixture)).toBeNull();
 delete profiles.INTJ;
 expect(boundBundle(release,fixture)).toBeNull();
});

it.each(["es","pt","fr","de","ja","ko","it","nl","pl","tr","id","ar","fa","ur","hi","bn","mr","ta","ru","vi","th","tl"])("rejects every unopened %s entry even with an English preference",async locale=>{
 const paths=["",...Object.values(assessmentPaths).flatMap(base=>[base,base+"/take"])];
 expect(new Set(paths).size).toBe(23);
 for(const path of paths){
   const url="/"+locale+path;
   const response=await proxy(new NextRequest("https://fermatmind.com"+url,{headers:{"accept-language":"en"}}));
   expect(response.status,url).toBe(404);
   expect(response.headers.has("location"),url).toBe(false);
 }
});

it("withdraws only the affected landing when its free overview is incomplete",()=>{
 const fixture=structuredClone(snapshot);
 const result=fixture.bundles![0].result!;
 for(const invalidate of [
   ()=>{result.profiles.default.intro=" ";},
   ()=>{result.profiles.default.intro="intro";result.labels={};},
 ]){
   invalidate();
   expect(publicEdition(iq.path,fixture)).toBeNull();
   expect(publicEdition("/es",fixture)).not.toBeNull();
 }
});

it("reads a frozen result after take withdrawal and enforces live revocation",async()=>{
 const {resultBindings}=await import("@/lib/i18n/editions");
 const fixture=structuredClone(snapshot);
 const source=fixture.bundles![0];
 const previous={...source.copy.release,newAttempt:true};
 source.copy.release=previous;
 source.copy.progress="";
 expect(resultBindings("es",false,fixture)).toHaveLength(1);
 fixture.bundles=[];
 fixture.archivedResults=[{release:previous,copy:source.result!}];
 expect(resultBindings("es",false,fixture)).toHaveLength(1);
 fixture.releases=[{...previous,newAttempt:false,oldRead:false}];
 expect(resultBindings("es",false,fixture)).toHaveLength(0);
});

it("shows different personal scores for the same MBTI type",async()=>{
 const {EditionMbtiResult}=await import("@/components/result/mbti/MbtiResultShell");
 const profile={title:"profile",intro:"intro",chapters:Array.from({length:4},(_,i)=>({title:"section"+i,paragraphs:["p"]}))};
 const render=(value:number)=>renderToStaticMarkup(<EditionMbtiResult view={{
   object:"mbti",locale:"es",profile,reference:null,code:"INTJ-A",
   axes:["EI","SN","TF","JP","AT"].map((key,i)=>({key,label:"label"+i,value:i===0?value:50})),
 }}/>);
 expect(render(61)).toContain("<strong>61</strong>");
 expect(render(83)).toContain("<strong>83</strong>");
});

it("returns traditional homepage and assessment links to the exact published equivalent",async()=>{
 const original={...editions};
 const twHome={...home,locale:"zh-TW",path:"/zh-TW"} as const;
 const twIQ={...iq,locale:"zh-TW",path:"/zh-TW"+assessmentPaths.iq} as const;
 const homeSource=await import("@/lib/marketing/homepageContent");
 const spy=vi.spyOn(homeSource,"getHomePageContent").mockResolvedValue(snapshot.homes.es!);
 try{
   Object.assign(editions,snapshot,{pages:[home,iq,twHome,twIQ]});
   const {traditionalSearchMetadata}=await import("@/lib/seo/traditionalSearchMetadata");
   const {generateMetadata}=await import("@/app/(traditional)/zh-TW/page");
   expect((await generateMetadata()).alternates?.languages?.es).toBe("https://fermatmind.com/es");
   expect(traditionalSearchMetadata(twIQ.path,{}).alternates?.languages?.es).toBe("https://fermatmind.com"+iq.path);
   expect(publicEdition(iq.path)?.languages["zh-TW"]).toBe("https://fermatmind.com"+twIQ.path);
   editions.pages=[home,twHome,twIQ,{...iq,published:false}];
   expect(traditionalSearchMetadata(twIQ.path,{}).alternates?.languages?.es).toBeUndefined();
 }finally{
   spy.mockRestore();
   for(const k of Object.keys(editions))Reflect.deleteProperty(editions,k);
   Object.assign(editions,original);
 }
});

it.each(["ar","ru","vi","th"])("preserves the independent %s entertainment route",async locale=>{
 vi.stubEnv("NODE_ENV","development");
 vi.stubEnv("SINS_LOCAL_PREVIEW","1");
 try {
 const path="/"+locale+"/tests/explore/seven-sins-virtues-test";
 const response=await proxy(new NextRequest("https://fermatmind.com"+path));
 expect(response.headers.get("x-middleware-request-x-sins-local-path")).toBe(path);
 } finally { vi.unstubAllEnvs(); }
});

it.each(["ar","fa","ur","hi","bn","mr","ta","ru","vi","th","tl"] as const)("binds %s navigation and sitemap to only its own fixture",locale=>{
 const fixture:EditionSnapshot=JSON.parse(JSON.stringify(snapshot).replaceAll('"/es','"/'+locale).replaceAll('"es"','"'+locale+'"'));
 if (locale==="tl") {
   fixture.shells.tl!._meta.locale="fil-PH";
   expect(publicEdition("/fil",fixture)).toBeNull();
   expect(editionNavigation("tl",fixture)?.locale).toBe("tl");
 }
 const href="/"+locale+assessmentPaths.iq;
 expect(homeChoices(fixture).map(item=>item.href)).toEqual(["/","/zh-TW","/en","/"+locale]);
 expect(publishedHome(locale,fixture)?.copy.hero.title).toBe("native-hero");
 expect(editionNavigation(locale,fixture)?.testLinks).toEqual([{href,label:"IQ-label"}]);
 expect(editionSitemap(locale,fixture)).toHaveLength(2);
 expect(publicEdition("/es",fixture)).toBeNull();
});
