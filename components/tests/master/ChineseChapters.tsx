import { editionOrder, order } from "@/content/iq-master/entries/order";
import { chinese } from "@/content/iq-master/entries/chinese";
import { sections } from "@/content/iq-master/entries/sections.zh";
import {CareerScience} from "./CareerScience";
import {ArchetypeReasons} from "./ArchetypeReasons";
import {DiscReasons} from "./DiscReasons";
import {EqReasons} from "./EqReasons";
import {EnneagramReasons} from "./EnneagramReasons";
import {BigFiveReasons} from "./BigFiveReasons";
import {CognitiveReasons} from "./CognitiveReasons";
import {HollandReasons} from "./HollandReasons";
import {CareerReasons} from "./CareerReasons";
import {JobDecision} from "./JobDecision";
import {ArchetypeDecision} from "./ArchetypeDecision";
import {DiscDecision} from "./DiscDecision";
import {EqDecision} from "./EqDecision";
import {EnneagramDecision} from "./EnneagramDecision";
import {BigFiveDecision} from "./BigFiveDecision";
import { CognitiveDecision } from "./CognitiveDecision";
import { HollandDecision } from "./HollandDecision";
import { JobChange } from "./JobChange";
import { JobScoring } from "./JobScoring";
import { ArchetypeChoice } from "./ArchetypeChoice";
import { DiscChoice } from "./DiscChoice";
import { EqChoice } from "./EqChoice";
import { EnneagramChoice } from "./EnneagramChoice";
import { BigFiveChoice } from "./BigFiveChoice";
import { CareerChoice } from "./CareerChoice";
import { JobMix } from "./JobMix";
import dimensions from "./dimensions.module.css";
import { JobDefinition } from "./JobDefinition";
import type { ReactNode } from "react";
import type { ChapterHeading } from "@/content/tests/flagship/schema";
import content from "@/content/tests/zh-reading.json";
import {MasterSection} from "./CoreMasterShell";
import labels from "@/content/tests/iq-master/layout.zh.json";
import opening from "./opening.module.css";
import s from "./reading.module.css";

export { order };

type Chapter = Pick<ChapterHeading,"title"|"question"|"id"|"tone"> & { comparisonLead?:string; body: ReactNode; opening?:boolean; dimensions?:boolean; styleSlot?: string };

function article(id:string,key:keyof typeof content):Chapter {
 const {title,lead,items}=content[key];
 return {id,title,question:"",tone:"warm",body:<div className={s.guide}>
 <p>{lead}</p><ol>{items.map(([name,detail,href],i)=><li key={name}><span aria-hidden="true">0{i+1}</span><h3>{href?<a href={href}>{name}</a>:name}</h3><p>{detail}</p></li>)}</ol></div>};
}
// Anchor IDs survive translations and changes to the original chapter order.
export function readingPlan(product:keyof typeof order,chapters:readonly ChapterHeading[],body:Record<string,ReactNode>){
 const byId=new Map(chapters.map(c=>[c.id,c]));
 return editionOrder(product, chinese[product].guide).map(id=>{
  if(id==="reading-choice" && product==="career")return {id,tone:"warm" as const,title:content.career.title,question:chinese.career.sections["reading-choice"].question,comparisonLead:chinese.career.sections["reading-choice"].lead,body:<CareerChoice/>};
  if(id==="reading-choice" && product==="big5")return {id,tone:"warm" as const,title:content.big5.title,question:chinese.big5.sections["reading-choice"].question,comparisonLead:chinese.big5.sections["reading-choice"].lead,body:<BigFiveChoice/>};
  if(id==="reading-choice" && product==="enneagram")return {id,tone:"warm" as const,title:content.enneagram.title,question:chinese.enneagram.sections["reading-choice"].question,comparisonLead:chinese.enneagram.sections["reading-choice"].lead,body:<EnneagramChoice/>};
  if(id==="reading-choice" && product==="eq")return {id,tone:"warm" as const,title:content.eq.title,question:chinese.eq.sections["reading-choice"].question,comparisonLead:chinese.eq.sections["reading-choice"].lead,body:<EqChoice/>};
  if(id==="reading-choice" && product==="disc")return {id,tone:"warm" as const,title:content.disc.title,question:chinese.disc.sections["reading-choice"].question,comparisonLead:chinese.disc.sections["reading-choice"].lead,body:<DiscChoice/>};
  if(id==="reading-choice" && product==="archetypes")return {id,tone:"warm" as const,title:content.archetypes.title,question:chinese.archetypes.sections["reading-choice"].question,comparisonLead:chinese.archetypes.sections["reading-choice"].lead,body:<ArchetypeChoice/>};
  if(id==="reading-choice" && product==="holland")return {id,tone:"warm" as const,title:content.holland.title,question:chinese.holland.sections["reading-choice"].question,body:<HollandDecision/>};
  if(id==="reading-choice" && product==="cognitive")return {id,tone:"warm" as const,title:content.cognitive.title,question:chinese.cognitive.sections["reading-choice"].question,body:<CognitiveDecision/>};
  if(id==="reading-choice")return article(id,product);
  if(product==="career" && id==="reading-fermat")return {id,title:content.careerWhy.title,question:chinese.career.sections["reading-fermat"].question,tone:"warm" as const,comparisonLead:chinese.career.sections["reading-fermat"].lead,body:<CareerReasons/>};
  if(product==="holland" && id==="reading-fermat")return {id,title:content.hollandWhy.title,question:chinese.holland.sections["reading-fermat"].question,tone:"warm" as const,comparisonLead:chinese.holland.sections["reading-fermat"].lead,body:<HollandReasons/>};
  if(product==="cognitive" && id==="reading-fermat")return {id,title:content.cognitiveWhy.title,question:chinese.cognitive.sections["reading-fermat"].question,tone:"warm" as const,comparisonLead:chinese.cognitive.sections["reading-fermat"].lead,body:<CognitiveReasons/>};
  if(product==="big5" && id==="reading-fermat")return {id,title:content.big5Why.title,question:chinese.big5.sections["reading-fermat"].question,tone:"warm" as const,comparisonLead:chinese.big5.sections["reading-fermat"].lead,body:<BigFiveReasons/>};
  if(product==="enneagram" && id==="reading-fermat")return {id,title:content.enneagramWhy.title,question:chinese.enneagram.sections["reading-fermat"].question,tone:"warm" as const,comparisonLead:chinese.enneagram.sections["reading-fermat"].lead,body:<EnneagramReasons/>};
  if(product==="eq" && id==="reading-fermat")return {id,title:content.eqWhy.title,question:chinese.eq.sections["reading-fermat"].question,tone:"warm" as const,comparisonLead:chinese.eq.sections["reading-fermat"].lead,body:<EqReasons/>};
  if(product==="disc" && id==="reading-fermat")return {id,title:chinese.disc.sections["reading-fermat"].title,question:chinese.disc.sections["reading-fermat"].question,tone:"warm" as const,comparisonLead:chinese.disc.sections["reading-fermat"].lead,body:<DiscReasons/>};
  if(product==="archetypes" && id==="reading-fermat")return {id,title:content.archetypesWhy.title,question:chinese.archetypes.sections["reading-fermat"].question,tone:"warm" as const,comparisonLead:chinese.archetypes.sections["reading-fermat"].lead,body:<ArchetypeReasons/>};
  if(id==="reading-fermat")return article(id,`${product}Why`);
  const c=byId.get(id);
  if(!c||body[id]==null)throw new Error("Missing landing chapter "+product+"/"+id);
  if(product==="cognitive" && id==="start")return {...c,tone:"warm" as const,question:chinese.cognitive.sections["start"].question,comparisonLead:chinese.cognitive.sections["start"].lead,styleSlot:c.number,body:body[id]};
  if(product==="cognitive" && id==="balance")return {...c,question:chinese.cognitive.sections["balance"].question,comparisonLead:chinese.cognitive.sections["balance"].lead,styleSlot:c.number,body:body[id]};
  if(product==="cognitive" && id==="sample")return {...c,question:chinese.cognitive.sections["sample"].question,comparisonLead:chinese.cognitive.sections["sample"].lead,styleSlot:c.number,body:body[id]};
  if(product==="cognitive" && id==="limits")return {...c,question:chinese.cognitive.sections["limits"].question,comparisonLead:chinese.cognitive.sections["limits"].lead,styleSlot:c.number,body:body[id]};
  if(product==="cognitive" && id==="validity")return {...c,question:chinese.cognitive.sections["validity"].question,comparisonLead:chinese.cognitive.sections["validity"].lead,styleSlot:c.number,body:body[id]};
  if(product==="cognitive" && id==="scoring")return {...c,question:chinese.cognitive.sections["scoring"].question,comparisonLead:chinese.cognitive.sections["scoring"].lead,styleSlot:c.number,body:body[id]};
  if(product==="cognitive" && id==="apply" && "lead" in c && typeof c.lead==="string")return {...c,comparisonLead:c.lead,styleSlot:c.number,body:body[id]};
  if(product==="holland" && id==="holland-measurement-evidence")return {...c,question:chinese.holland.sections["holland-measurement-evidence"].question,comparisonLead:chinese.holland.sections["holland-measurement-evidence"].lead,styleSlot:c.number,body:body[id]};
  if(product==="holland" && id==="holland-evidence")return {...c,question:chinese.holland.sections["holland-evidence"].question,comparisonLead:chinese.holland.sections["holland-evidence"].lead,styleSlot:c.number,body:body[id]};
  if(product==="holland" && id==="faq-riasec-code")return {...c,question:chinese.holland.sections["faq-riasec-code"].question,comparisonLead:chinese.holland.sections["faq-riasec-code"].lead,styleSlot:c.number,body:body[id]};
  if(product==="holland" && id==="holland-fit")return {...c,question:chinese.holland.sections["holland-fit"].question,comparisonLead:chinese.holland.sections["holland-fit"].lead,styleSlot:c.number,body:body[id]};
  if(product==="holland" && id==="holland-flow")return {...c,tone:"warm" as const,question:chinese.holland.sections["holland-flow"].question,comparisonLead:chinese.holland.sections["holland-flow"].lead,styleSlot:c.number,body:body[id]};
  if(product==="holland" && id==="holland-method")return {...c,question:chinese.holland.sections["holland-method"].question,comparisonLead:chinese.holland.sections["holland-method"].lead,styleSlot:c.number,body:body[id]};
  if(product==="holland" && id==="holland-comparison")return {...c,question:chinese.holland.sections["holland-comparison"].question,comparisonLead:chinese.holland.sections["holland-comparison"].lead,styleSlot:c.number,body:body[id]};
  if(product==="enneagram" && id==="enneagram-science")return {...c,question:chinese.enneagram.sections["enneagram-science"].question,styleSlot:c.number,body:<EnneagramDecision/>};
  if(product==="enneagram" && id==="choose-version")return {...c,question:chinese.enneagram.sections["choose-version"].question,comparisonLead:chinese.enneagram.sections["choose-version"].lead,styleSlot:c.number,body:body[id]};
  if(product==="enneagram" && id==="profiles")return {...c,question:chinese.enneagram.sections["profiles"].question,comparisonLead:chinese.enneagram.sections["profiles"].lead,styleSlot:c.number,body:body[id]};
  if(product==="enneagram" && id==="enneagram-application")return {...c,question:chinese.enneagram.sections["enneagram-application"].question,comparisonLead:chinese.enneagram.sections["enneagram-application"].lead,styleSlot:c.number,body:body[id]};
  if(product==="enneagram" && id==="enneagram-model")return {...c,question:chinese.enneagram.sections["enneagram-model"].question,comparisonLead:chinese.enneagram.sections["enneagram-model"].lead,styleSlot:c.number,body:body[id]};
  if(product==="enneagram" && id==="why-choose")return {...c,question:chinese.enneagram.sections["why-choose"].question,comparisonLead:chinese.enneagram.sections["why-choose"].lead,styleSlot:c.number,body:body[id]};
  if(product==="enneagram" && id==="trio-method")return {...c,question:chinese.enneagram.sections["trio-method"].question,comparisonLead:chinese.enneagram.sections["trio-method"].lead,styleSlot:c.number,body:body[id]};
  if(product==="big5" && id==="big5-action")return {...c,question:chinese.big5.sections["big5-action"].question,styleSlot:c.number,body:<BigFiveDecision/>};
  if(product==="big5" && id==="big5-start")return {...c,tone:"warm" as const,question:chinese.big5.sections["big5-start"].question,comparisonLead:chinese.big5.sections["big5-start"].lead,styleSlot:c.number,body:body[id]};
  if(product==="big5" && id==="trio-insight")return {...c,question:chinese.big5.sections["trio-insight"].question,comparisonLead:chinese.big5.sections["trio-insight"].lead,styleSlot:c.number,body:body[id]};
  if(product==="big5" && id==="big5-application")return {...c,question:chinese.big5.sections["big5-application"].question,comparisonLead:chinese.big5.sections["big5-application"].lead,styleSlot:c.number,body:body[id]};
  if(product==="big5" && id==="big5-model")return {...c,question:chinese.big5.sections["big5-model"].question,comparisonLead:chinese.big5.sections["big5-model"].lead,styleSlot:c.number,body:body[id]};
  if(product==="big5" && id==="big5-standardization")return {...c,question:chinese.big5.sections["big5-standardization"].question,comparisonLead:chinese.big5.sections["big5-standardization"].lead,styleSlot:c.number,body:body[id]};
  if(product==="big5" && id==="big5-scoring")return {...c,question:chinese.big5.sections["big5-scoring"].question,comparisonLead:chinese.big5.sections["big5-scoring"].lead,styleSlot:c.number,body:body[id]};
  if(product==="archetypes" && id==="trio-insight")return {...c,styleSlot:c.number,body:<ArchetypeDecision/>};
  if(product==="disc" && id==="questionnaire-reading-scope")return {...c,styleSlot:c.number,body:<DiscDecision/>};
  if(product==="eq" && id==="eq-practice")return {...c,styleSlot:c.number,body:<EqDecision/>};
  if(product==="eq" && id==="trio-insight")return {...c,question:chinese.eq.sections["trio-insight"].question,comparisonLead:chinese.eq.sections["trio-insight"].lead,styleSlot:c.number,body:body[id]};
  if(product==="eq" && id==="eq-application")return {...c,comparisonLead:chinese.eq.sections["eq-application"].lead,styleSlot:c.number,body:body[id]};
  if(product==="eq" && id==="trio-method")return {...c,question:chinese.eq.sections["trio-method"].question,comparisonLead:chinese.eq.sections["trio-method"].lead,styleSlot:c.number,body:body[id]};
  if(product==="eq" && id==="eq-standardization")return {...c,question:chinese.eq.sections["eq-standardization"].question,comparisonLead:chinese.eq.sections["eq-standardization"].lead,styleSlot:c.number,body:body[id]};
  if(product==="eq" && id==="eq-start")return {...c,tone:"warm" as const,question:chinese.eq.sections["eq-start"].question,title:chinese.eq.sections["eq-start"].title,comparisonLead:chinese.eq.sections["eq-start"].lead,styleSlot:c.number,body:body[id]};
  if(product==="eq" && id==="eq-scoring")return {...c,comparisonLead:chinese.eq.sections["eq-scoring"].lead,styleSlot:c.number,body:body[id]};
  if(product==="disc" && id==="disc-evidence")return {...c,question:chinese.disc.sections["disc-evidence"].question,comparisonLead:chinese.disc.sections["disc-evidence"].lead,styleSlot:c.number,body:body[id]};
  if(product==="disc" && id==="disc-examples")return {...c,question:chinese.disc.sections["disc-examples"].question,comparisonLead:chinese.disc.sections["disc-examples"].lead,styleSlot:c.number,body:body[id]};
  if(product==="disc" && id==="disc-cooperation")return {...c,question:chinese.disc.sections["disc-cooperation"].question,comparisonLead:chinese.disc.sections["disc-cooperation"].lead,styleSlot:c.number,body:body[id]};
  if(product==="disc" && id==="disc-framework")return {...c,question:chinese.disc.sections["disc-framework"].question,comparisonLead:chinese.disc.sections["disc-framework"].lead,styleSlot:c.number,body:body[id]};
  if(product==="disc" && id==="disc-steps")return {...c,tone:"warm" as const,question:chinese.disc.sections["disc-steps"].question,comparisonLead:chinese.disc.sections["disc-steps"].lead,styleSlot:c.number,body:body[id]};
  if(product==="disc" && id==="questionnaire-method")return {...c,comparisonLead:chinese.disc.sections["questionnaire-method"].lead,styleSlot:c.number,body:body[id]};
  if(product==="archetypes" && id==="profiles")return {...c,question:chinese.archetypes.sections["profiles"].question,comparisonLead:chinese.archetypes.sections["profiles"].lead,styleSlot:c.number,body:body[id]};
  if(product==="archetypes" && id==="jung-application")return {...c,comparisonLead:chinese.archetypes.sections["jung-application"].lead,styleSlot:c.number,body:body[id]};
  if(product==="archetypes" && id==="jung-evidence")return {...c,question:chinese.archetypes.sections["jung-evidence"].question,comparisonLead:chinese.archetypes.sections["jung-evidence"].lead,styleSlot:c.number,body:body[id]};
  if(product==="archetypes" && id==="why-choose")return {...c,question:chinese.archetypes.sections["why-choose"].question,comparisonLead:chinese.archetypes.sections["why-choose"].lead,styleSlot:c.number,body:body[id]};
  if(product==="archetypes" && id==="choose-version")return {...c,tone:"warm" as const,comparisonLead:chinese.archetypes.sections["choose-version"].lead,styleSlot:c.number,body:body[id]};
  if(product==="archetypes" && id==="trio-method")return {...c,question:chinese.archetypes.sections["trio-method"].question,comparisonLead:chinese.archetypes.sections["trio-method"].lead,styleSlot:c.number,body:body[id]};
  if(product==="career" && id==="career-start")return {...c,tone:"warm" as const,question:chinese.career.sections["career-start"].question,comparisonLead:chinese.career.sections["career-start"].lead,styleSlot:c.number,body:body[id]};
  if(product==="career" && id==="career-seven-days")return {...c,question:chinese.career.sections["career-seven-days"].question,comparisonLead:chinese.career.sections["career-seven-days"].lead,styleSlot:c.number,body:body[id]};
  if(product==="career" && id==="career-tradeoffs")return {...c,question:chinese.career.sections["career-tradeoffs"].question,comparisonLead:chinese.career.sections["career-tradeoffs"].lead,styleSlot:c.number,body:body[id]};
  if(product==="career" && id==="career-theory")return {...c,question:chinese.career.sections["career-theory"].question,comparisonLead:chinese.career.sections["career-theory"].lead,styleSlot:c.number,body:<CareerScience/>};
  if(product==="career" && id==="career-evidence")return {...c,styleSlot:c.number,question:chinese.career.sections["career-evidence"].question,comparisonLead:chinese.career.sections["career-evidence"].lead,body:body[id]};
  if(product==="career" && id==="career-scoring")return {...c,question:chinese.career.sections["career-scoring"].question,comparisonLead:chinese.career.sections["career-scoring"].lead,styleSlot:c.number,body:body[id]};
  const question = product === "career" && id === "career-definition" ? chinese.career.sections["career-definition"].question
    : product === "archetypes" && id === "trio-results" ? chinese.archetypes.sections["trio-results"].question
    : product === "eq" && id === "how-it-works" ? chinese.eq.sections["how-it-works"].question : c.question;
  return {...c,question,dimensions:["big5","enneagram","eq","archetypes"].includes(product) && id==="trio-exploration",opening: (["career","holland","cognitive","big5","enneagram","eq","disc","archetypes"].includes(product) && order[product].indexOf(id)<2),styleSlot:c.number,body:body[id]};
 });
}
export function jobPlan(slots:Record<"benefits"|"compare"|"jobs"|"method"|"limits"|"reason"|"signals"|"read"|"try",ReactNode>){
 function slot(id:keyof typeof slots,title:string){return {id,title,question:"",body:slots[id]};}
 return [
 {id:"benefits",title:sections.job["benefits"].title,question:sections.job["benefits"].question,opening:true,body:slots.benefits},{id:"scope",title:content.scope.title,question:sections.job["scope"].question,opening:true,body:<JobDefinition/>},{id:"mix",title:content.mix.title,question:sections.job["mix"].question,dimensions:true,body:<JobMix/>},
 {...slot("compare",labels.job.compare),question:sections.job["compare"].question,comparisonLead:sections.job["compare"].lead},{id:"basis",title:content.basis.title,question:sections.job["basis"].question,comparisonLead:sections.job["basis"].lead,body:<JobScoring/>},
 {...slot("jobs",labels.job.jobs),question:sections.job["jobs"].question},{id:"change",title:content.change.title,question:sections.job["change"].question,tone:"warm" as const,body:<JobChange/>},{id:"review",title:content.review.title,question:sections.job["review"].question,tone:"warm" as const,body:<JobDecision/>},
 {...slot("method",sections.job.method.title),question:sections.job["method"].question,tone:"warm" as const,comparisonLead:sections.job["method"].lead},{...slot("limits",sections.job.limits.title),question:sections.job["limits"].question,comparisonLead:sections.job["limits"].lead},{...slot("reason",content.reason.title),question:sections.job["reason"].question,tone:"warm" as const,comparisonLead:sections.job["reason"].lead},
 {...slot("signals",content.signals.title),question:sections.job["signals"].question,comparisonLead:sections.job["signals"].lead},{...slot("read",content.jobRead.title),question:sections.job["read"].question,comparisonLead:sections.job["read"].lead},
 {...slot("try",labels.job.try),question:sections.job["try"].question,comparisonLead:sections.job["try"].lead}];
}
export function ChineseChapters({plan}:{plan:Chapter[]}){
 return <>{plan.map((c,i)=><MasterSection className={c.dimensions||["career-matrix-title","holland-careers","functions","disc-directions"].includes(c.id)?dimensions.section:c.opening?opening.opening:undefined} key={c.id} id={c.id} tone={c.tone} slot={c.styleSlot??c.id}
   position={i+1} lead={c.comparisonLead} question={c.question||labels.stages[i]} title={c.title}>
   {c.body}
 </MasterSection>)}</>;
}
