import { type AssessmentRelease, startBinding, validRelease } from "./assessmentRelease";
import { formDraftKey } from "./formCopy";
import { fetchAttemptQuestions, startAttempt, submitAttempt, type ScaleQuestionItem } from "@/lib/api/v0_3";
import { normalizeIqQuestionForRenderer } from "@/lib/iq/renderer";

type Answer = {question_id:string; code:string; question_index?:number; elapsed_ms?:number};
type Draft = {key:string; attemptId:string; started:number; answers:Answer[]; exposed?:Record<number,string>};
export function sessionKey(owner:string,release:AssessmentRelease) {
  return formDraftKey("fm:quiz:"+owner,release);
}

export function projectQuestion(item: ScaleQuestionItem,iq:boolean) {
  const title="title" in item ? item.title : null;
  const options=(item.options??[]).map(option=>({id:option.code,text:option.label??""}));
  if(!item.question_id || typeof title!=="string" || !title.trim() || options.length<2 ||
    options.some(option=>!option.id || !option.text.trim()) || new Set(options.map(row=>row.id)).size!==options.length)
    throw new Error("INVALID_RELEASE_QUESTION");
  const graphic=iq ? normalizeIqQuestionForRenderer(item):null;
  if(iq && (!graphic || graphic.options.length!==options.length ||
    graphic.options.some((row,i)=>row.code!==options[i].id || (item.options?.[i]?.type==="image"&&!row.image)) ||
    (item.stem?.type==="image"&&!graphic.stem?.image))) throw new Error("INVALID_RELEASE_GRAPHIC");
  const stimulus=iq && typeof item.memory_stimulus==="string"?item.memory_stimulus:undefined;
  return {id:item.question_id,title,options,graphic,stimulus};
}

export function resumeRelease(current:AssessmentRelease,history:readonly AssessmentRelease[],owner:string,storage:Storage){
  const drafts=[current,...history].filter(row=>row.locale===current.locale && row.object===current.object &&
    row.form===current.form && row.oldRead && validRelease(row) && storage.getItem(sessionKey(owner,row)));
  if(drafts.length>1)throw new Error("AMBIGUOUS_DRAFT");
  return drafts[0]??current;
}

export async function openSession(release:AssessmentRelease,anonId:string,storage:Storage,notice?:{version:string;text:string}) {
  if(!validRelease(release)||!release.oldRead||!anonId) throw new Error("INVALID_RELEASE");
  const key=sessionKey(anonId,release);
  const iq=release.object==="iq";
  const read=()=>storage.getItem(key);
  let previous=read();
  let draft:Draft;
  if(previous){
    draft=JSON.parse(previous);
    if(!release.oldRead || draft.key!==key || !draft.attemptId || !Number.isFinite(draft.started) ||
      !Array.isArray(draft.answers) || draft.answers.length>release.count) throw new Error("INVALID_DRAFT");
  } else {
    const binding=startBinding(release);
    if(!binding) throw new Error("CLOSED_RELEASE");
    let consent;
    if(release.object==="big-five"){
      if(!notice?.text.trim() || !notice.version.trim())throw new Error("CONSENT_REQUIRED");
      const bytes=new TextEncoder().encode(notice.version+"|"+notice.text);
      const hash=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",bytes)),
        n=>n.toString(16).padStart(2,"0")).join("");
      consent={accepted:true,locale:release.locale,version:notice.version,hash};
    }
    const started=await startAttempt({scaleCode:binding.scale_code,formCode:release.form,
      locale:release.locale,release:release.revision,anonId,...(consent?{consent}:{})});
    draft={key,attemptId:started.attempt_id,started:Date.now(),answers:[]};
  }
  const attemptId=draft.attemptId;
  const assertCurrent=()=>{if(read()!==previous)throw new Error("STALE_TAB");};
  const save=()=>{
    assertCurrent();
    const next=JSON.stringify(draft);
    storage.setItem(key,next);
    previous=next;
  };
  const cache=new Map<number,ReturnType<typeof projectQuestion>>();
  async function question(index:number){
    assertCurrent();
    if(!Number.isInteger(index)||index<0||index>=release.count)throw new Error("INVALID_INDEX");
    if(!cache.has(index)){
      const delivery=await fetchAttemptQuestions({anonId,attemptId,index:iq?index:0,
        locale:release.locale,release:release.revision,formCode:release.form});
      assertCurrent();
      const items=delivery.questions.items;
      if(delivery.question_count!==release.count || items.length!==(iq?1:release.count) ||
          (iq&&delivery.delivery?.index!==index) || new Set(items.map(row=>row.question_id)).size!==items.length)
        throw new Error("QUESTION_COUNT_MISMATCH");
      items.forEach((item,i)=>cache.set(iq?index:i,projectQuestion(item,iq)));
    }
    const row=cache.get(index)!;
    const answer=draft.answers[index];
    if(answer && (answer.question_id!==row.id||!row.options.some(opt=>opt.id===answer.code))) throw new Error("INVALID_DRAFT");
    return row;
  }
  const index=Math.min(draft.answers.length,release.count-1);
  await question(index);
  if(!previous)save();
  return {
    index,attemptId,question,
    exposed:(i:number)=>Boolean(draft.exposed?.[i] && draft.exposed[i]===cache.get(i)?.id),
    expose(i:number){
      const row=cache.get(i);
      if(!row?.stimulus || draft.exposed?.[i] || draft.answers[i])throw new Error("INVALID_EXPOSURE");
      assertCurrent();
      draft.exposed={...draft.exposed,[i]:row.id};
      save();
    },
    selected:(i:number)=>draft.answers[i]?.code,
    answer(i:number,code:string,elapsed:number){
      const item=cache.get(i);
      if(!item || i>draft.answers.length || !item.options.some(row=>row.id===code))throw new Error("INVALID_OPTION");
      assertCurrent();
      draft.answers[i]={question_id:item.id,code,...(iq||release.object==="riasec"?{question_index:i}:{}),
        ...(iq?{elapsed_ms:Math.min(86400000,Math.max(0,Math.round(elapsed)))}:{})};
      save();
    },
    async submit(){
      assertCurrent();
      if(draft.answers.length!==release.count || new Set(draft.answers.map(row=>row.question_id)).size!==release.count)
        throw new Error("INCOMPLETE_ATTEMPT");
      const answers=draft.answers.map(({question_id,code,elapsed_ms},i)=>{
        const item=cache.get(i);
        if(!question_id || !code || (item && (item.id!==question_id||!item.options.some(opt=>opt.id===code))))
          throw new Error("INVALID_DRAFT");
        return {question_id,code,...(iq||release.object==="riasec"?{question_index:i}:{}),...(iq?{elapsed_ms}:{})};
      });
      const saved=await submitAttempt({anonId,attemptId,answers,durationMs:Math.max(1000,Date.now()-draft.started)});
      if(!saved.ok || saved.submission_state==="failed" || (saved.attempt_id&&saved.attempt_id!==attemptId))
        throw new Error("SUBMISSION_FAILED");
      if(read()===previous)storage.removeItem(key);
      return attemptId;
    },
  };
}
