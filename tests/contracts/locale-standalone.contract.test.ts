import {expect,it} from "vitest";
import {createDraft,readDraft} from "@/components/disc60/draft";
import {getQuestion} from "@/components/ai-suite/job45/model";
import {translator,type JobCopy} from "@/components/ai-suite/job45/i18n";
import {formDraftKey} from "@/lib/i18n/formCopy";
import {career94DraftKey} from "@/lib/career/career94Draft";

it("separates DISC owners and Career releases",()=>{
 const raw=JSON.stringify(createDraft("es","a"));
 expect(readDraft(raw,"es","a")).toBeTruthy();
 expect(readDraft(raw,"es","b")).toBeNull();
 expect(readDraft(raw,"pt","a")).toBeNull();
 const release={locale:"pt",object:"career94",form:"career_v1",revision:"r",questions:"q",
 scoring:"s",result:"f",count:94,newAttempt:true,oldRead:true} as const;
 const key=formDraftKey(career94DraftKey,release);
 for(const field of ["revision","questions","scoring","result"]) {
   expect(formDraftKey(career94DraftKey,{...release,[field]:"next"})).not.toBe(key);
 }
});
it("retains Job45 branch option positions and rejects missing localized branches",()=>{
 const copy:JobCopy={release:{locale:"es",object:"ai-job-replacement",form:"job45",revision:"r",
 questions:"q",scoring:"s",result:"f",count:16,newAttempt:true,oldRead:true},
 strings:{},progress:"",title:"t",quoteClose:"x",clear:"c",selected:"s",tasks:{},titles:{},questions:{},overrides:{}};
 expect(()=>translator("pt",copy)("x")).toThrow();
 expect(()=>translator("es",copy)("x")).toThrow();
 for(const id of [10,11]){
   copy.questions[id]=["team",getQuestion(id,{})[1].map((_,i)=>String(i))];
   expect(getQuestion(id,{},copy)[0]).toBe("team");
   for(const [value,key] of [[4,"独立"],[0,"外部"]] as const){
     const answers={13:value};
     expect(()=>getQuestion(id,answers,copy)).toThrow();
     copy.overrides[key]??={};
     copy.overrides[key][id]=["variant",getQuestion(id,answers)[1].map((_,i)=>String(i))];
     expect(getQuestion(id,answers,copy)[0]).toBe("variant");
   }
 }
});

it("checks the full Job45 bank and both conditional branches before exposing a landing",async()=>{
 const {boundBundle,editions,standalonePrompts}=await import("@/lib/i18n/editions");
 const release={locale:"es",object:"ai-job-replacement",form:"job45",revision:"r",
   questions:"q",scoring:"s",result:"f",count:16,newAttempt:true,oldRead:true} as const;
 const copy:JobCopy={release,strings:Object.fromEntries(standalonePrompts["ai-job-replacement"].map(k=>[k,"text"])),progress:"{current}/{total}",title:"t",quoteClose:"x",clear:"c",selected:"s",
   tasks:{job:{rows:[["direction","title","aid","human"]],duties:[]}},titles:{job:"job"},
   questions:{},overrides:{"独立":{},"外部":{}}};
 for(let id=1;id<=release.count;id++){
   copy.questions[id]=["question",getQuestion(id,{})[1].map((_,i)=>String(i))];
   if(id===10||id===11)for(const [key,value] of [["独立",4],["外部",0]] as const){
     copy.overrides[key][id]=["branch",getQuestion(id,{13:value})[1].map((_,i)=>String(i))];
   }
 }
 const bundle={kind:"ai-job-replacement" as const,copy,directory:[{slug:"job",en:"",zh:"","zh-TW":""}]};
 const check=()=>boundBundle(release,{...editions,bundles:[bundle]});
 expect(check()).toBe(bundle);
 const strings=copy.strings;
 copy.strings={};
 expect(check()).toBeNull();
 copy.strings=strings;
 copy.questions[13][1].pop();
 expect(check()).toBeNull();
 copy.questions[13][1].push("last");
 delete copy.overrides["外部"][11];
 expect(check()).toBeNull();
});

it("selects a single original tab draft and refuses a conflicting upgrade",async()=>{
 const {selectStandalone}=await import("@/lib/i18n/formCopy");
 const keys=["new","old"];
 sessionStorage.clear();
 expect(selectStandalone(keys,sessionStorage)).toBe(0);
 sessionStorage.setItem("old","draft");
 expect(selectStandalone(keys,sessionStorage)).toBe(1);
 sessionStorage.setItem("new","different");
 expect(()=>selectStandalone(keys,sessionStorage)).toThrow("AMBIGUOUS_DRAFT");
 sessionStorage.clear();
});

it("rejects swapped DISC item IDs, missing prompts and wrong option codes",async()=>{
 const {boundBundle,editions,standalonePrompts}=await import("@/lib/i18n/editions");
 const release={locale:"es",object:"disc",form:"disc_likert_60",revision:"r",questions:"q",scoring:"s",
  result:"f",count:60,newAttempt:true,oldRead:true} as const;
 const items=Object.fromEntries(Array.from({length:60},(_,i)=>["DISC_L60_"+String(i+1).padStart(3,"0"),"item"]));
 const labels_by_code:Record<string,string>={"1":"a","2":"b","3":"c","4":"d","5":"e"};
 const strings=Object.fromEntries(standalonePrompts.disc.map(k=>[k,"text"]));
 const copy={release,items,labels_by_code,strings,progress:"{current}/{total}",title:"t",durationLabel:"d",instruction:"i",review:"r"};
 const result={locale:"es" as const,revision:"f",labels:{D:"d",I:"i",S:"s",C:"c"},profiles:{default:{title:"t",intro:"i",chapters:[]}}};
 const bundle={kind:"disc" as const,copy,result};
 const check=()=>boundBundle(release,{...editions,resultLabels:{es:{error:"e",loading:"l",retry:"r"}},bundles:[bundle]});
 expect(check()).toBe(bundle);
 delete items.DISC_L60_001;items.fake="text";
 expect(check()).toBeNull();
 delete items.fake;items.DISC_L60_001="item";
 delete labels_by_code["4"];
 expect(check()).toBeNull();
 labels_by_code["4"]="d";delete strings["检查回答"];
 expect(check()).toBeNull();
});
