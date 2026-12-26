import {expect,it} from "vitest";
import {projectFreeResult,type ResultBinding} from "@/lib/i18n/freeProjection";
import {resultAxes,assessmentForms,type AssessmentRelease} from "@/lib/i18n/assessmentRelease";
import {assessmentResultRoute} from "@/lib/i18n/assessmentPaths";
import {isPrivateAnalyticsSuppressedPath} from "@/lib/tracking/browserAnalyticsSuppression";
import {isCookieBannerPath} from "@/lib/consent/bannerPaths";

const id="12345678-aaaa-aaaa-cccc-111111111111";
for(const [object,product] of Object.entries(assessmentForms)){
 if(object==="ai-job-replacement")continue;
 for(const [form,count] of Object.entries(product.forms)){
 it(form+" reads only matching free data after a new-start withdrawal",()=>{
   const release:AssessmentRelease={object:object as AssessmentRelease["object"],locale:"pt",form,count,revision:"r",
    scoring:"s",questions:"q",result:"f",newAttempt:false,oldRead:true};
   const career=object==="career94";
   const profile={title:"t",intro:"i",chapters:Array.from({length:4},()=>({title:"a",paragraphs:["p"]}))};
   const codes=resultAxes[release.object];
   const labels=Object.fromEntries(codes.map(k=>[k,k]));
   const scores=Object.fromEntries(codes.map(k=>[k,42]));
   const interest=Object.fromEntries(codes.map(k=>[k,{score:42}]));
   const binding:ResultBinding={release,copy:{locale:"pt",revision:"f",labels,profiles:{INTJ:profile,default:profile}}};
   const raw={ok:true,access_level:"free",attempt_id:id,locale:"pt",form_code:form,release:"r",result_revision:"f",
     scale_code:product.scale??"DISC_BEHAVIOR",report_purchase:{sku:"PRIVATE"},result:{
       type_code:"INTJ",scores_pct:scores,disc:{scores_100:scores},summary:{correct:42},
       form_version:form,model_version:"s",axes:{interest},premium:"PRIVATE"}};
   const read=(overrides:object)=>projectFreeResult({...raw,...overrides},id,"pt",[binding],career);
   expect(read({})?.axes[0].value).toBe(42);
   binding.copy.labels={wrong:"label"};
   expect(read({})).toBeNull();
   binding.copy.labels=labels;
   expect(JSON.stringify(read({}))).not.toContain("PRIVATE");
   for(const diff of [{access_level:"denied"},{locale:"es"},{attempt_id:"x"},{release:"new"},{result_revision:"f2"}])expect(read(diff)).toBeNull();
   if(career){
     const result={...raw.result,interest_shape:{state:"incomplete"},axes:{interest:{...interest,R:{score:null}}}};
     expect(read({result})).toBeNull();
     binding.copy.profiles.incomplete=profile;
     expect(read({result})?.axes).toHaveLength(5);
     expect(read({result:{...result,axes:{interest:{}}}})).toBeNull();
   }
   if(object==="eq"){
     const result={...raw.result,low_confidence:true};
     expect(read({result})).toBeNull();
     binding.copy.profiles.low_confidence=profile;
     expect(read({result})?.axes).toEqual([]);
   }
   if(object==="mbti"){profile.chapters.pop();expect(read({})).toBeNull();}
   expect(projectFreeResult(raw,id,"pt",[{...binding,release:{...release,oldRead:false}}],career)).toBeNull();
 });
 }
}
it("private result URLs never display a prompt or enable analytics",()=>{
 for(const path of ["/pt/result/"+id,"/es/career/assessment/result/"+id]){
  expect(assessmentResultRoute(path)?.id).toBe(id);
  expect(assessmentResultRoute(path+"/print")).toBeNull();
  expect(isPrivateAnalyticsSuppressedPath(path)).toBe(true);
  expect(isCookieBannerPath(path)).toBe(false);
 }
});
