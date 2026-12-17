"use client";

import {useState} from "react";
import s from "./dimensions.module.css";

export function BigFiveScale({points,bands,caption="公开样张 · 五项参考百分位"}:{caption?:string;points:readonly {label:string;value:number}[];bands:readonly {label:string;end:number;meaning:string}[]}){
  const [index,select]=useState(2);
  const {label,value}=points[index];
  const current=bands.find(b=>value<=b.end)!;
  return <figure className={s.bigScale}>
    <figcaption>{caption}</figcaption>
    <div className={s.tabs}>
      {points.map((item,i)=><button key={item.label} type="button" aria-pressed={index===i} onClick={()=>select(i)}>
        {item.label} · {item.value}
      </button>)}
    </div>
    <div aria-live="polite">
      <strong>{label}　{value} · {current.label}</strong>
      <div className={s.scale} aria-hidden="true">
        {bands.map(b=><span key={b.label} data-current={b===current}>{b.label.split(" · ")[1]}</span>)}
        <i style={{left:value+"%"}}/>
      </div>
      <div className={s.ticks} aria-hidden="true"><span>0</span><span>30</span><span>70</span><span>100</span></div>
      <p>{current.meaning}</p>
    </div>
  </figure>;
}
