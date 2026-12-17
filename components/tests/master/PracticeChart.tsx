"use client";
import {useId,useState,type ReactNode} from "react";
import iq from "../trio/iq-an-landing.module.css";
import s from "./application.module.css";

export type PracticeData={
 title:string;scope:string;max:number;digits?:number;unit?:string;
 rows:[string,number,string,string][];
 initial?:number;legend?:string[];
};
export function PracticeChart({title,scope,max,digits=0,unit="",rows,initial=0,legend,children}:PracticeData & {children:ReactNode}){
  const id=useId(),[index,choose]=useState(initial);
  return <figure aria-labelledby={id} className={iq.careerChart+" "+s.chart} data-flagship-chart="bars">
    <figcaption id={id}><strong>{title}</strong><span>{scope}</span></figcaption>
    <div role="group" aria-label={title}>
      {rows.map(([label,value],i)=><button type="button" key={label} aria-controls={id+"-reading"} aria-pressed={index===i}
        onClick={()=>choose(i)}><span>{label}</span><i aria-hidden="true"><i style={{width:value/max*100+"%"}}/></i><b>{value.toFixed(digits)}{unit}</b></button>)}
      <div className={iq.careerTicks} aria-hidden="true"><div>{[0,.5,1].map(v=><span key={v}>{Number((v*max).toFixed(3))}</span>)}</div></div>
    </div>
    {legend&&<ul>{legend.map(label=><li key={label}>{label}</li>)}</ul>}
    <div aria-live="polite" aria-atomic="true" id={id+"-reading"}><strong>{rows[index][2]}</strong><p>{rows[index][3]}</p></div>
    {children}
  </figure>;
}
