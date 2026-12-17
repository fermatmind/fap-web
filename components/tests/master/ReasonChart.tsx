"use client";
import {useId,useState} from "react";
import iq from "../trio/iq-an-landing.module.css";
import s from "./reasons.module.css";

export type Profile={locale?:"en"|"zh-TW"|"zh";title:string;source:string;instruction:string;columns:[string,string,string];rows:[string,string,number,string,string][];unit?:string;min?:number;max?:number;digits?:number;initial?:number};
export function ReasonChart({locale,title,source,instruction,columns,rows,digits,unit="",min=0,max=100,initial=0}:Profile){
  const [selected,select]=useState(initial);
  const id=useId();
  const format=(n:number)=>digits==null?String(n):n.toFixed(digits);
  const [name,,,task,tip]=rows[selected];
  return <figure className={iq.taskProfile+" "+s.profile} aria-labelledby={id}>
    <figcaption id={id}>{title}<span>{source}</span></figcaption>
    <p>{instruction}</p>
    <div className={iq.taskHead} aria-hidden>{columns.map(c=><span key={c}>{c}</span>)}</div>
    <div role="group" aria-label={title}>
      {rows.map(([label,context,value],i)=><button type="button" key={label}
        aria-pressed={selected===i} aria-controls={id+"-tip"} onClick={()=>select(i)}
        aria-label={[label,context,columns[2]+" "+format(value)+unit].join(locale==="en"?", ":"，")}>
        <span>{label}</span><span>{context}</span>
        <i aria-hidden className={min===55&&max===145?s.standard:undefined}><i style={{width:(value-min)/(max-min)*100+"%"}}/></i><b>{format(value)}{unit}</b>
      </button>)}
    </div>
    <div id={id+"-tip"} aria-live="polite" aria-atomic="true"><strong>{name} · {task}</strong><p>{tip}</p></div>
  </figure>;
}
