"use client";

import { useId, useState } from "react";
import styles from "./scoring.module.css";

export function RawScale({count, label, instruction}: {count:number; label:string; instruction?:string}) {
  const [total,setTotal]=useState(3*count);
  const score=100*(total-count)/(4*count);
  const x=48+4*score, y=214-1.8*score;
  const id=useId();
  return <figure className={styles.ruler}>
    <figcaption id={id}>{label}</figcaption>
    <svg viewBox="0 0 484 255" role="img" aria-labelledby={id}>
      {[0,25,50,75,100].map((v,i)=><g key={v}>
        <path d={`M48 ${214-v*1.8}h400 M${48+4*v} 34v180`} stroke="var(--line)" />
        <text x="36" textAnchor="end" y={220-v*1.8}>{v}</text>
        <text x={48+4*v} y="243" textAnchor="middle">{count*(i+1)}</text>
      </g>)}
      <path d="M48 214L448 34" stroke="var(--rust)" strokeWidth="4" />
      <path d={`M48 ${y}H${x}V214`} stroke="var(--rust)" strokeDasharray="5 4" fill="none"/>
      <circle cx={x} cy={y} r="8" fill="var(--rust)" stroke="white" strokeWidth="3"/>
      <text x={x+(score>50?-15:15)} y={y-12} textAnchor={score>50?"end":"start"}>{total} → {score}</text>
    </svg>
    <label>{instruction ?? "横轴为原始分，纵轴为报告分。拖动滑块试算原始分"} <b>{total}</b>
      <input type="range" min={count} max={count*5} value={total} onChange={e=>setTotal(+e.target.value)} />
    </label>
    <strong aria-live="polite">({total} − {count}) ÷ {4*count} × 100 = {score}</strong>
  </figure>;
}
