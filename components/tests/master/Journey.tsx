import type {ReactNode} from "react";
import {ArrowRight,Check} from "lucide-react";
import Link from "next/link";
import iq from "../trio/iq-an-landing.module.css";
import s from "./journey.module.css";
import {PracticeChoice,type Practice} from "./PracticeChoice";

type JourneyProps={
  label?:string;
  titles:[string,string,string]; paragraphs:[string,string,string]; practice:Practice; handoff:string;examples?:ReactNode;
  calculation:{title:string; rows:[string,string][];note:string;link:[string,string]};
  sample:{title:string;detail:string;min?:number;rows:[string,number,number][];precision?:number;note:string;link:ReactNode};
  action:ReactNode;facts:string[];
};
export function Journey({label,titles,paragraphs,practice,handoff,examples,calculation,sample,action,facts}:JourneyProps){
  return <>
    <ol aria-label={label} className={iq.iqJourney+" "+s.steps}>
      <li><h3><span>1</span>{titles[0]}</h3><p>{paragraphs[0]}</p>
        <PracticeChoice {...practice}/><small>{handoff}</small>{examples}
      </li>
      <li><h3><span>2</span>{titles[1]}</h3><p>{paragraphs[1]}</p>
        <div className={iq.scoreExample}><strong>{calculation.title}</strong>
          {calculation.rows.map(([label,result])=><div key={label}>{label}<ArrowRight size={16} aria-hidden/><b>{result}</b></div>)}
          <small>{calculation.note}</small>
        </div>
        <a href={calculation.link[1]}>{calculation.link[0]}<ArrowRight size={16} aria-hidden/></a>
      </li>
      <li><h3><span>3</span>{titles[2]}</h3><p>{paragraphs[2]}</p>
        <div className={iq.reportExample}><strong>{sample.title}</strong><small>{sample.detail}</small>
          {sample.rows.map(([label,score,max])=><div key={label}>{label}<i aria-hidden><i style={{width:(score-(sample.min??0))/(max-(sample.min??0))*100+"%"}}/></i><b>{sample.precision===undefined?score:score.toFixed(sample.precision)}</b></div>)}
          <small>{sample.note}</small>
        </div>
        {sample.link}
      </li>
    </ol>
    <div className={iq.journeyEnd+" "+s.end}>{action}
      <div data-start-note>{facts.map(f=><span key={f}><Check size={16} aria-hidden/>{f}</span>)}</div>
    </div>
  </>;
}
export function SampleLink({href,label="查看完整报告样张"}:{href:string;label?:string}){
  return <Link href={href} prefetch={false}>{label}<ArrowRight size={16} aria-hidden/></Link>;
}
