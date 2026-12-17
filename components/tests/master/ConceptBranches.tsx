"use client";
import {useId,useState} from "react";
import iq from "../trio/iq-an-landing.module.css";
import s from "./science.module.css";

type Branch=[string,string,string,string,string,string];
export type Model={instruction?:string;careerFunnel?:boolean;title:string;root:[string,string];branches:[Branch,Branch,Branch];caption:string};
export function ConceptBranches({instruction,careerFunnel,title,root,branches,caption}:Model){
  const [active,pick]=useState(0);
  const id=useId();
  const [, , ,task,example,note]=branches[active];
  return <figure data-career-funnel={careerFunnel||undefined} className={iq.abilityMap+" "+s.model} aria-labelledby={id}>
    <figcaption id={id}><strong>{title}</strong><span>{instruction??"选择分支查看示例"}</span></figcaption>
    <div className={iq.generalFactor+" "+s.root}><b>{root[0]}</b><span>{root[1]}</span></div>
    <ol className={iq.branches+" "+s.branches} aria-label={title}>
      {branches.map(([code,name,detail],i)=><li key={name}><button type="button" aria-pressed={active===i}
        aria-controls={id+"-example"} onClick={()=>pick(i)}><b>{code}</b><strong>{name}</strong><span>{detail}</span></button></li>)}
    </ol>
    <div id={id+"-example"} aria-live="polite" aria-atomic="true"><div><strong>{task}</strong><b>{example}</b></div><p>{note}</p></div>
    <p>{caption}</p>
  </figure>;
}
