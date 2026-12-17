"use client";
import {useState} from "react";
import s from "./accuracy.module.css";

type Scenario={label:string;values:number[];explanation:string};
type Props={title:string;names:string[];cases:Scenario[];min?:number;max?:number;unit?:string};
export function Sensitivity({title,names,cases,min=0,max=100,unit=""}:Props){
  const [index,pick]=useState(0);
  const selected=cases[index];
  return <figure className={s.chart}>
    <strong>{title}</strong>
    <div role="group" aria-label={title} className={s.controls}>
      {cases.map(({label},i)=><button type="button" key={label} aria-pressed={index===i} onClick={()=>pick(i)}>{label}</button>)}
    </div>
    {names.map((name,i)=><div className={s.metric} key={name}>
      <span>{name}</span><b>{selected.values[i]}{unit}</b>
      <div aria-hidden><i style={{width:(selected.values[i]-min)/(max-min)*100+"%"}}/></div>
    </div>)}
    <div className={s.axis} aria-hidden><span>{min}{unit}</span><span>{(min+max)/2}{unit}</span><span>{max}{unit}</span></div>
    <figcaption aria-live="polite">{selected.explanation}</figcaption>
  </figure>;
}
