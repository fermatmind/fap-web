import {notFound} from "next/navigation";
import {assessmentRoute} from "@/lib/i18n/assessmentPaths";
import {resolveAssessmentRelease} from "@/lib/i18n/assessmentRelease";
import {publicEdition,editions,boundBundle} from "@/lib/i18n/editions";
import {LocalizedTake,StandaloneTake} from "./LocalizedTake";

export function EditionTake({path,form}:{path:string;form:string}){
  const route=assessmentRoute(path);
  if(route?.stage!=="take" || !publicEdition(path,editions,form))notFound();
  const {locale,object}=route;
  const release=resolveAssessmentRelease({locale,object,form},editions.releases,editions.pages);
  const bundle=release && boundBundle(release);
  if(!bundle)notFound();
  const history=editions.releases.flatMap(old=>{
    if(old.locale!==locale || old.form!==form || old.object!==object || old.revision===release?.revision || !old.oldRead)return [];
    const previous=boundBundle(old);
    return previous?.kind===bundle.kind?[previous]:[];
  });
  if(bundle.kind==="scale")return <LocalizedTake key={path+":"+form+":"+bundle.copy.release.revision} copy={bundle.copy}
    history={history.flatMap(item=>item.kind==="scale"?[item.copy]:[])}/>;
  return <StandaloneTake key={path+":"+form+":"+bundle.copy.release.revision}
    choices={[bundle,...history]} error={editions.resultLabels?.[locale]?.error??bundle.copy.strings["重新开始"]}/>;
}
