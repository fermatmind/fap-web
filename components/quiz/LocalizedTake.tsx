"use client";

import {useRouter} from "next/navigation";
import {useEffect,useRef,useState} from "react";
import {getOrCreateAnonId} from "@/lib/anon";
import {ensureFmTokenReady} from "@/lib/auth/authRetry";
import {openSession,resumeRelease} from "@/lib/i18n/attemptSession";
import {progressText,type FormCopy} from "@/lib/i18n/formCopy";
import {QuizShell} from "./QuizShell";
import {QuestionRenderer} from "./QuestionRenderer";
import {IqAssetCopy,IqImageCacheProvider} from "./iq/IqImageCache";
import {IqMemoryOptions,type MemoryCopy} from "./iq/IqMemoryOptions";
import {IqGraphic} from "./iq/IqStemSvg";
import {IqOptionBoard} from "./iq/IqOptionBoard";

export type TakeCopy=FormCopy & {
  memory?:MemoryCopy;
  disclaimer?:{version:string;text:string;accept:string};
  loading:string; error:string; retry:string; previous:string; next:string; submit:string; option:string;
};
type Session=Awaited<ReturnType<typeof openSession>>;
type Item=Awaited<ReturnType<Session["question"]>>;
const emptyHistory:TakeCopy[]=[];
export function LocalizedTake({copy:current,history=emptyHistory}:{copy:TakeCopy;history?:TakeCopy[]}){
  const [copy,setCopy]=useState(current);
  const router=useRouter();
  const {release}=copy;
  const [view,setView]=useState<{session:Session;index:number;item:Item;selected?:string;since:number}>();
  const [error,setError]=useState(false);
  const [pending,setPending]=useState(true);
  const busy=useRef(false);
  const [accepted,accept]=useState<TakeCopy>();
  useEffect(()=>{
    let active=true;
    async function start(){
      if(current.release.object==="big-five" && accepted!==current)return;
      const anonId=getOrCreateAnonId();
      const pinned=resumeRelease(current.release,history.map(row=>row.release),anonId,window.localStorage);
      const original=history.find(row=>row.release===pinned)??current;
      await ensureFmTokenReady({anonId,locale:pinned.locale});
      if(!active)return;
      const session=await openSession(pinned,anonId,window.localStorage,accepted?.disclaimer);
      const index=session.index;
      const item=await session.question(index);
      if(active){
        setCopy(original);
        setView({session,index,item,selected:session.selected(index),since:Date.now()});
        setPending(false);
      }
    }
    void start().catch(()=>{if(active)setError(true);});
    return ()=>{active=false;};
  },[current,history,accepted]);
  if(current.release.object==="big-five" && current.disclaimer && accepted!==current)
    return <QuizShell><p>{current.disclaimer.text}</p>
      <button onClick={()=>accept(current)}>{current.disclaimer.accept}</button></QuizShell>;
  if(error)return <QuizShell><p role="alert">{copy.error}</p><button onClick={()=>location.reload()}>{copy.retry}</button></QuizShell>;
  if(!view)return <QuizShell><p role="status">{copy.loading}</p></QuizShell>;
  const {session,index,item,selected,since}=view;
  const select=(code:string)=>{
    if(busy.current)return;
    try{session.answer(index,code,Date.now()-since);setView({...view,selected:code});}
    catch{setError(true);}
  };
  async function move(i:number){
    if(busy.current)return;
    busy.current=true;
    setPending(true);
    try{
      if(i===release.count){
        const id=await session.submit();
        router.push("/"+release.locale+"/result/"+encodeURIComponent(id));
        return;
      }
      const row=await session.question(i);
      setView({session,index:i,item:row,selected:session.selected(i),since:Date.now()});
    }catch{setError(true);}
    finally{busy.current=false;setPending(false);}
  }
  const graphic=item.graphic;
  const board=graphic?<IqOptionBoard questionId={item.id} options={graphic.options.map(row=>({...row}))}
        locale={release.locale} value={selected} noOptionsLabel={copy.error} disabled={pending}
        onChange={select} showTextOptions />:null;
  return <QuizShell>
    <p>{progressText(copy,index+1)}</p>
    {graphic?<IqAssetCopy.Provider value={copy}><IqImageCacheProvider>
      <h2>{item.title}</h2>
      <IqGraphic image={graphic.stem?.image??undefined} svg={graphic.stem?.svg??undefined} ariaLabel={item.title}/>
      {item.stimulus?<IqMemoryOptions key={item.id} locale={release.locale} native={copy.memory}
        stimulus={item.stimulus} exposed={Boolean(selected)||session.exposed(index)}
        onBegin={()=>{
          try{session.expose(index);return true;}
          catch{setError(true);return false;}
        }}>{board}</IqMemoryOptions>:board}
    </IqImageCacheProvider></IqAssetCopy.Provider>:
    <QuestionRenderer question={item} selectedOptionId={selected} onSelect={(_,code)=>select(code)}/>}
    <button disabled={!index||pending} onClick={()=>move(index-1)}>{copy.previous}</button>
    <button disabled={!selected||pending} onClick={()=>move(index+1)}>{index+1===release.count?copy.submit:copy.next}</button>
  </QuizShell>;
}


import type {EditionBundle} from "@/lib/i18n/editions";
import {CareerAssessmentForm} from "@/app/(localized)/[locale]/career/assessment/CareerAssessmentForm";
import {Job45} from "@/components/ai-suite/job45/Job45";
import {DiscTake} from "@/components/disc60/DiscTake";
import {key as discKey} from "@/components/disc60/draft";
import {career94DraftKey} from "@/lib/career/career94Draft";
import {formDraftKey,selectStandalone} from "@/lib/i18n/formCopy";
import {randomUuid} from "@/lib/browser/compat";

export function StandaloneTake({choices,error}:{choices:EditionBundle[];error:string}){
  const [index,setIndex]=useState<number>();
  useEffect(()=>{
    const {locale,form}=choices[0].copy.release;
    const lock="fm:take:"+locale+":"+form;
    const token=randomUuid();
    let live=true;
    const check=()=>{if(localStorage.getItem(lock)!==token)setIndex(-1);};
    try{
      const entries=choices.map(({kind,copy})=>formDraftKey(
        kind==="disc"?discKey(locale):kind==="career94"?career94DraftKey:"job45",copy.release));
      const chosen=selectStandalone(entries,sessionStorage);
      localStorage.setItem(lock,token);
      queueMicrotask(()=>{if(live)setIndex(localStorage.getItem(lock)===token?chosen:-1);});
      window.addEventListener("storage",check);
      window.addEventListener("pageshow",check);
    }catch{queueMicrotask(()=>{if(live)setIndex(-1);});}
    return ()=>{
      live=false;
      window.removeEventListener("storage",check);
      window.removeEventListener("pageshow",check);
      try{if(localStorage.getItem(lock)===token)localStorage.removeItem(lock);}catch{}
    };
  },[choices]);
  if(index===undefined)return null;
  const item=choices[index];
  if(!item || item.kind==="scale")return <p role="alert">{error}</p>;
  const locale=item.copy.release.locale;
  if(item.kind==="career94")return <CareerAssessmentForm locale={locale} copy={item.copy}/>;
  if(item.kind==="disc")return <DiscTake locale={locale} copy={item.copy}/>;
  return <Job45 locale={locale} native={item.copy} directory={item.directory}/>;
}
