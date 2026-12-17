import type { ReactNode } from "react";
import Link from "next/link";
import iq from "../trio/iq-an-landing.module.css";
import s from "./reading.module.css";

import { ReportPairs, type Pair } from "./ReportPairs";
export { EmbeddedSample } from "./ReportPairs";

type Summary=[string,string,ReactNode,ReactNode,ReactNode];
type Props={locale?:'zh'|'zh-TW'|'en';controlTag?:"div"|"article";summary:[Summary,Summary];title:string;hint:string;scale:string;pairs:[Pair,Pair,Pair];end:[ReactNode,ReactNode];sample:ReactNode;extra?:ReactNode};

export function SampleLink({href,children}:{href:string;children:ReactNode}){
 return <Link href={href} prefetch={false}>{children} ↗</Link>;
}
export function ReportGuide({locale='zh',controlTag="article",summary,title,hint,scale,pairs,end,sample,extra}:Props){
 return <div className={iq.reportGuide+" "+s.guide}>
   <div className={iq.reportSummary}>{summary.map(([label,question,a,b,note])=><article key={label}>
    <h3>{label}<span>{question}</span></h3><div><strong>{a}</strong><strong>{b}</strong></div><p>{note}</p>
   </article>)}</div>
   <ReportPairs locale={locale} controlTag={controlTag} title={title} hint={hint} scale={scale} pairs={pairs}/>
   {extra}
   <div className={iq.reportEnd}><div><h3>{end[0]}</h3><p>{end[1]}</p></div>{sample}</div>
 </div>;
}
