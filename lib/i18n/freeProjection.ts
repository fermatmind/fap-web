import {resultAxes,assessmentForms,resolveAssessmentRelease,type AssessmentRelease} from "./assessmentRelease";
import type {AddedLocale} from "./assessmentPaths";
import {parseIq52Reference} from "@/lib/iq/presentation";

type Section={title:string; paragraphs:string[]};
type Profile={title:string;intro:string;chapters:Section[]};
export type ResultCopy={
  locale:AddedLocale; revision:string; labels:Record<string,string>;
  profiles:Record<string,Profile>;
};
export type ResultBinding={release:AssessmentRelease;copy:ResultCopy};
const record=(value:unknown):Record<string,unknown> =>
  value && typeof value==="object" && !Array.isArray(value)?value as Record<string,unknown>:{};

export function projectFreeResult(raw:unknown,id:string,locale:AddedLocale,bindings:readonly ResultBinding[],career=false){
  const response=record(raw);
  const result=record(response.result);
  const form=career?result.form_version:response.form_code;
  if(response.locale!==locale || response.attempt_id!==id || typeof response.release!=="string" ||
     typeof form!=="string" || (!career && response.ok!==true))return null;
  const matches=bindings.filter(({release})=>release.locale===locale && release.form===form &&
    release.revision===response.release);
  if(matches.length!==1)return null;
  const {release,copy}=matches[0];
  const {object}=release;
  if((object==="career94")!==career || object==="ai-job-replacement" ||
    copy.locale!==locale || copy.revision!==release.result || response.result_revision!==copy.revision ||
    (!career && response.scale_code!==(object==="disc"?"DISC_BEHAVIOR":assessmentForms[object].scale)) ||
    (career && result.model_version!==release.scoring) ||
    !resolveAssessmentRelease(release,[release],[],{revision:response.release,authorized:response.access_level==="free"}))return null;
  const summary=record(result.summary);
  const disc=record(result.disc);
  const low=object==="eq" && result.low_confidence===true;
  const scores=low?{}:object==="disc"?record(disc.scores_100):career?record(record(result.axes).interest):
    object==="iq"?summary:record(result.scores_pct);
  const axes=Object.entries(copy.labels).flatMap(([key,label])=>{
    const value=career?record(scores[key]).score:scores[key];
    return label.trim() && typeof value==="number" && Number.isFinite(value)?[{key,label,value}]:[];
  });
  const incomplete=career && record(result.interest_shape).state==="incomplete";
  if(!low && resultAxes[object].some(key=>!axes.some(axis=>axis.key===key) &&
    !(incomplete && copy.labels[key]?.trim() && record(scores[key]).score===null)))return null;
  const reference=object==="iq"?parseIq52Reference(summary.irt_reference):null;
  const type=low?"low_confidence":career?record(result.interest_shape).state:object==="disc"?disc.profile_id:result.type_code;
  const code=typeof type==="string"?type:"";
  const key=object==="mbti"?code.toUpperCase().replace(/-[AT]$/,""):code;
  const profile=Object.prototype.hasOwnProperty.call(copy.profiles,key)?copy.profiles[key]:
    object==="mbti"||low||incomplete?null:copy.profiles.default;
  if(!profile?.title?.trim() || !profile.intro?.trim() || !Array.isArray(profile.chapters) ||
    profile.chapters.some(row=>!row.title?.trim()||!row.paragraphs.length||row.paragraphs.some(p=>!p.trim())) ||
    (object==="mbti" && (!code || profile.chapters.length!==4)) ||
    (!axes.length && !code && !reference?.label))return null;
  return {object,locale,profile,axes,reference,code};
}
export type FreeProjection=NonNullable<ReturnType<typeof projectFreeResult>>;
