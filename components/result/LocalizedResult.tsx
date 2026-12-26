"use client";
import {useEffect,useState} from "react";
import type {AddedLocale} from "@/lib/i18n/assessmentPaths";
import {projectFreeResult,type FreeProjection,type ResultBinding} from "@/lib/i18n/freeProjection";
import {ensureFmTokenReady} from "@/lib/auth/authRetry";
import {fetchAttemptResult} from "@/lib/api/v0_3";
import {requestCareer94Result} from "@/app/(localized)/[locale]/career/assessment/career94-api";
import {readResultAccessTokenForAttempt} from "@/lib/result/resultAccessTokenHandoff";
import {EditionMbtiResult} from "./mbti/MbtiResultShell";
import {EditionFreeOverview} from "@/components/commerce/MainstreamPaidResult";

export function LocalizedResult({id,locale,career,bindings,labels}:{
  id:string;locale:AddedLocale;career:boolean;bindings:ResultBinding[];
  labels:{loading:string;error:string;retry:string};
}){
  const [view,setView]=useState<FreeProjection|null>();
  useEffect(()=>{
    let active=true;
    let timer:ReturnType<typeof setTimeout>|undefined;
    async function fetchView(n:number){
      try{
        await ensureFmTokenReady({locale});
        if(!active)return;
        const data=career?await requestCareer94Result("/"+id,undefined,undefined,locale):
          await fetchAttemptResult({attemptId:id,locale,accessToken:readResultAccessTokenForAttempt(id)});
        if(!active)return;
        if("generating" in data && data.generating===true && n<5){
          timer=setTimeout(()=>void fetchView(n+1),1500);
          return;
        }
        setView(projectFreeResult(data,id,locale,bindings,career));
      }catch{if(active)setView(null);}
    }
    void fetchView(0);
    return ()=>{active=false;clearTimeout(timer);};
  },[bindings,career,id,locale]);
  if(view===undefined)return <p role="status">{labels.loading}</p>;
  if(!view)return <p role="alert">{labels.error} <button onClick={()=>location.reload()}>{labels.retry}</button></p>;
  return view.object==="mbti"?<EditionMbtiResult view={view}/>:<EditionFreeOverview view={view}/>;
}
