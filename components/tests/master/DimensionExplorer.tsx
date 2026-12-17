"use client";

import {useState} from "react";
import s from "./dimensions.module.css";

export type Dimension = {
  label: string;
  score: number;
  title: string;
  text: string;
  example: string;
  code?: string;
  role?: {name:string; href:string; question:string};
};

export function DimensionExplorer({items, caption, initial = 0, rail, unit=" 分", prompt="看岗位时问："}: {
  items: Dimension[]; caption:string; initial?:number; rail?:string; unit?:string; prompt?:string;
}) {
  const [selected,select]=useState(initial);
  const current=items[selected];
  return <>
    <figure className={s.plot}>
      <figcaption>{caption}</figcaption>
      <div aria-live="polite"><strong>{current.label}　{current.score}{unit}</strong> {current.example}</div>
      <div className={s.bars} aria-hidden="true">
        {items.map((item,i)=><div key={item.label} data-letter={item.code} data-active={i===selected}>
          <span>{item.label}</span>
          <i><b style={{width:item.score+"%"}} /></i>
          <strong>{item.score}</strong>
        </div>)}
      </div>
    </figure>
    <ul className={s.cards} tabIndex={0} aria-label={caption} data-flagship-dimension-rail={rail}>
      {items.map((item,i)=><li key={item.label} data-letter={item.code} data-active={i===selected}
        onPointerEnter={e=>{if(e.pointerType==="mouse")select(i)}}>
        <button type="button" aria-pressed={i===selected} onClick={()=>select(i)}>
          {item.label} · {item.score}{unit}
        </button>
        <strong>{item.title}</strong>
        {item.role && <a href={item.role.href}>{item.role.name}</a>}
        <p>{item.text}</p>
        {item.role && <p>{prompt}{item.role.question}</p>}
      </li>)}
    </ul>
  </>;
}
