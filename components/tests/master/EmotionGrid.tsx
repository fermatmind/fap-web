"use client";
import {useState} from "react";
import s from "./science.module.css";

type Row={name:string;reverse:number;items:readonly {title:string;text:string}[]};
export function EmotionGrid({rows,title,caption,locale="zh"}:{locale?:"zh"|"zh-TW"|"en";rows:Row[];title:string;caption:string}){
  const [active,pick]=useState(0);
  return <figure className={s.emotion}>
    <strong>{title}</strong>
    <div>
      {rows.map(({name,reverse},n)=><button key={name} type="button" aria-pressed={n===active} aria-controls="eq-example" onClick={()=>pick(n)}>
        <b>{name}</b> · {locale==="en"?`Direct ${15-reverse} / Reverse ${reverse}`:<>正向 {15-reverse} {locale==="zh"?"题":"題"} / 反向 {reverse} {locale==="zh"?"题":"題"}</>}
        <svg aria-hidden viewBox="0 0 300 25">{Array.from({length:15},(_,i)=>
          <rect key={i} x={i*20} y={4} width={16} height={15} rx={3} fill={i<15-reverse?"#1d6250":"#c47721"}/>)}</svg>
      </button>)}
    </div>
    <figcaption>{caption} <a href="#eq-scoring">{locale==="en"?"How reverse scoring works":locale==="zh"?"看反向题如何计分":"看反向題如何計分"}</a></figcaption>
    <strong>{locale==="en"?"Choose a dimension to explore three examples":locale==="zh"?"点选维度，查看题意和日常例子":"點選向度，查看題意和日常例子"}</strong>
    <div aria-live="polite" id="eq-example">
      {rows.map(({name,items},index)=><div key={name} hidden={index!==active}>
        {items.map(item=><p key={item.title}><b>{item.title}{locale==="en"?(/[.!?]$/.test(item.title)?" ":". "):locale==="zh-TW"&&item.title.endsWith("？")?"":"。"}</b>{item.text}</p>)}
      </div>)}
    </div>
  </figure>;
}
