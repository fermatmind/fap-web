"use client";
import {useEffect,useId,useState,type ReactNode} from "react";
import iq from "../trio/iq-an-landing.module.css";
import s from "./reading.module.css";

type Row=[string,string,string,number];
export type Pair={anchor?:string;label:string;question:string}&({custom:ReactNode}|{rows:[Row,Row];title:string;note:string;scale?:string});

type Props = {
  locale: "zh" | "zh-TW" | "en";
  controlTag: "div" | "article";
  title: string;
  hint: string;
  scale: string;
  pairs: [Pair, Pair, Pair];
};

export function ReportPairs({locale,controlTag:Control,title,hint,scale,pairs}:Props){
 const [active,setActive]=useState(0),id=useId();
 useEffect(()=>{
   if(!pairs.some(p=>p.anchor))return;
   const select=()=>{
     const index=pairs.findIndex(p=>p.anchor&&location.hash==="#"+p.anchor);
     if(index>=0)setActive(index);
   };
   select();
   window.addEventListener("hashchange",select);
   return ()=>window.removeEventListener("hashchange",select);
 },[pairs]);
 return <div className={iq.reportPairs}>
    <div><h3>{title}</h3><p>{hint}</p>
      <div role="group" aria-label={locale==="en"?"Choose a report comparison":locale==="zh-TW"?"選擇報告對照範例":"选择报告对照示例"}>{pairs.map(({anchor,label,question},i)=>
        <Control key={anchor ?? question}><button id={anchor} type="button" aria-pressed={active===i} aria-controls={id} onClick={()=>setActive(i)}>
          <span>{label}</span><strong>{question}</strong></button></Control>)}</div>
    </div>
    <div id={id} aria-live="polite" aria-atomic="true" className={s.display}>
      {pairs.map((pair,i)=><div key={pair.anchor ?? pair.question} hidden={i!==active}>
        {"custom" in pair?pair.custom:<figure data-flagship-chart="bars">
          <figcaption>{locale==="en"?"Sample report":locale==="zh-TW"?"公開報告範例":"公开报告样张"}<span>{pair.scale??scale}</span></figcaption>
          {pair.rows.map(([name,caption,value,percent])=><div key={name} className={iq.pairRow}>
            <div><strong>{name}</strong><span>{caption}</span><b>{value}</b></div>
            <div aria-hidden="true"><i style={{width:percent+"%"}}/></div>
          </div>)}
          <div className={iq.pairNote}><strong>{pair.title}</strong><p>{pair.note}</p></div>
        </figure>}
      </div>)}
    </div>
   </div>;
}

// The first item cannot scroll any higher inside the nested preview.
export function EmbeddedSample({className,children}:{className:string;children:ReactNode}){
 return <div className={className} onClick={event=>{
   if(!(event.target instanceof Element)||!event.target.closest('a[href="#jcf-preview-profile"]')) return;
   const frame=event.currentTarget.querySelector("[data-mobile]");
   requestAnimationFrame(()=>frame?.scrollIntoView({block:"start",behavior:"instant"}));
 }}>{children}</div>
}
