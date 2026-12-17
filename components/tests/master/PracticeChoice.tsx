"use client";

import {useState} from "react";
import s from "./journey.module.css";

export type Practice = {hint?:string;prompt:string; choices:readonly (readonly [string,string])[]};
export function PracticeChoice({prompt,choices,hint="选一项看看区别。这里只演示，不计分。"}:Practice){
  const [index,select]=useState<number>();
  return <div className={s.practice}>
    <strong>{prompt}</strong>
    <div role="group" aria-label={prompt}>{choices.map(([label],i)=>
      <button key={label} type="button" aria-pressed={i===index} onClick={()=>select(i)}>{label}</button>
    )}</div>
    <small aria-live="polite">{index===undefined?hint:choices[index][1]}</small>
  </div>;
}
