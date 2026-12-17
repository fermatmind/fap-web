import type {ReactNode} from "react";
import iq from "../trio/iq-an-landing.module.css";
import {ConceptBranches,type Model} from "./ConceptBranches";
import s from "./science.module.css";
type Question=[string,ReactNode,ReactNode,ReactNode];
type Study=[string,string,string,ReactNode,ReactNode];
type Props={
  intro:[string,ReactNode,ReactNode,ReactNode,ReactNode];
  supplement?:ReactNode;
  comparison:[Question,Question];
  heading:string;
  studies:[Study,Study];
  note:[string,ReactNode];
} & ({model:Model;diagram?:never}|{diagram:ReactNode;model?:never});
export function Science({intro,model,diagram,supplement,comparison,heading,studies,note}:Props){
  return <div className={iq.scienceGuide+" "+s.guide}>
    <div className={iq.scienceIntro}>
    <div><h3>{intro[0]}</h3><p>{intro[1]}</p><p>{intro[2]}</p><p>{intro[3]}</p>{intro[4]}</div>
      {model?<ConceptBranches {...model}/>:diagram}
    </div>
    <div className={iq.sciencePair}>{comparison.map(([title,a,b,link])=>
      <article key={title}><h3>{title}</h3><p>{a}</p><p>{b}</p>{link}</article>)}</div>
    {supplement}
    <div><h3>{heading}</h3><div className={iq.scienceStudies+" "+s.studies}>
      {studies.map(([title,metric,scope,text,link])=><article key={title}>
        <h4>{title}</h4><strong>{metric}</strong><span>{scope}</span><p>{text}</p>{link}
      </article>)}
    </div></div>
    <aside><h3>{note[0]}</h3><p>{note[1]}</p></aside>
  </div>;
}
