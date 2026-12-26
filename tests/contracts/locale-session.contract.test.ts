import { expect,it,vi } from "vitest";
import { openSession, resumeRelease, projectQuestion, sessionKey } from "@/lib/i18n/attemptSession";
import { assessmentForms,type AssessmentRelease } from "@/lib/i18n/assessmentRelease";
import { fetchAttemptQuestions,startAttempt,submitAttempt } from "@/lib/api/v0_3";
vi.mock("@/lib/api/v0_3",()=>({fetchAttemptQuestions:vi.fn(),startAttempt:vi.fn(),submitAttempt:vi.fn()}));
const item=(i:number)=>({question_id:"q"+i,title:"test"+i,options:[{code:"10",label:"a"},{code:"20",label:"b"}]});
for(const [object,product] of Object.entries(assessmentForms)){
 if(!product.scale)continue;
 for(const [form,count] of Object.entries(product.forms)){
 it.each(["es","ar","fa","ur","hi","bn","mr","ta","ru","vi","th","tl"] as const)(form+" %s recovers across tabs without mixing answers or versions",async locale=>{
   localStorage.clear();
   const r:AssessmentRelease={object:object as AssessmentRelease["object"],locale,form,count,questions:"q",
    scoring:"s",result:"result",newAttempt:true,oldRead:true,revision:"R1"};
   vi.mocked(startAttempt).mockResolvedValue({ok:true,attempt_id:"first"});
   vi.mocked(fetchAttemptQuestions).mockImplementation(async({index})=>({
    ok:true,question_count:count,delivery:{index},questions:{items:object==="iq"?[item(index)]:Array.from({length:count},(_,i)=>item(i))}}));
   vi.mocked(submitAttempt).mockResolvedValue({ok:true,attempt_id:"first"});
   if(object==="big-five")await expect(openSession(r,"owner",localStorage)).rejects.toThrow("CONSENT_REQUIRED");
   const first=await openSession(r,"owner",localStorage,{version:"v1",text:"Aviso"});
   expect(vi.mocked(startAttempt).mock.calls.at(-1)?.[0]).toMatchObject({locale,formCode:form,release:"R1"});
   const stale=await openSession(r,"owner",localStorage);
   expect(()=>first.answer(0,"30",0)).toThrow();
   first.answer(0,"20",10);
   expect(()=>stale.answer(0,"10",0)).toThrow("STALE_TAB");
   expect(localStorage.getItem(sessionKey("owner",{...r,revision:"next"}))).toBeNull();
   expect(resumeRelease({...r,revision:"next"},[{...r,newAttempt:false}],"owner",localStorage).revision).toBe("R1");
   expect(resumeRelease({...r,revision:"next"},[{...r,newAttempt:false}],"second",localStorage).revision).toBe("next");
   await expect(openSession({...r,oldRead:false},"owner",localStorage)).rejects.toThrow();
   const current=await openSession({...r,newAttempt:false},"owner",localStorage);
   expect(current.selected(0)).toBe("20");
   await expect(current.submit()).rejects.toThrow("INCOMPLETE_ATTEMPT");
   for(let i=1;i<count;i++){
    await current.question(i);
    current.answer(i,"10",10);
   }
   expect(await current.submit()).toBe("first");
   const answers=vi.mocked(submitAttempt).mock.calls.at(-1)![0].answers;
   expect(answers).toHaveLength(count);
   expect(answers[0].code).toBe("20");
   expect(answers[1].question_index).toBe(["riasec","iq"].includes(object)?1:undefined);
 });
 }
}
it("never substitutes an untranslated option",()=>{
 const row=item(0);row.options[0].label="";
 expect(()=>projectQuestion(row,false)).toThrow("INVALID_RELEASE_QUESTION");
});

it("reserves IQ exposure before showing the sequence, including a reload without answering",async()=>{
 localStorage.clear();
 const release:AssessmentRelease={object:"iq",locale:"es",form:"IQ_MIXED_52",count:52,questions:"q",scoring:"s",
   revision:"m1",result:"f",newAttempt:true,oldRead:true};
 vi.mocked(startAttempt).mockResolvedValue({ok:true,attempt_id:"iq1"});
 vi.mocked(fetchAttemptQuestions).mockResolvedValue({ok:true,delivery:{index:0},question_count:52,
   questions:{items:[{...item(0),memory_stimulus:"12345"}]}});
 const first=await openSession(release,"user",localStorage);
 const other=await openSession(release,"user",localStorage);
 expect(first.exposed(0)).toBe(false);
 first.expose(0);
 expect(()=>other.expose(0)).toThrow("STALE_TAB");
 expect(localStorage.getItem(sessionKey("user",release))).not.toContain("12345");
 const restored=await openSession(release,"user",localStorage);
 expect(restored.exposed(0)).toBe(true);
 expect(()=>restored.expose(0)).toThrow("INVALID_EXPOSURE");
 expect(restored.selected(0)).toBeUndefined();
});
