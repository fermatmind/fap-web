import type {ReactNode} from "react";
import Link from "next/link";
import iq from "../trio/iq-an-landing.module.css";
import s from "./application.module.css";
import {PracticeChart,type PracticeData} from "./PracticeChart";

type Props={
 intro:[string,ReactNode,string]; charts:[PracticeData & {source:ReactNode},PracticeData & {source:ReactNode}];
 note:ReactNode; topics:[[string,ReactNode,ReactNode],[string,ReactNode,ReactNode]];
 extra?:ReactNode;
 exercise:[string,ReactNode,[string,ReactNode][],string,ReactNode,ReactNode];
 resources:[string,ReactNode,[string,string,string][],ReactNode];
}
export function Application({intro,charts,note,topics,extra,exercise,resources}:Props){
  return <div className={iq.careerGuide+" "+s.application}>
    <div><h3>{intro[0]}</h3><p>{intro[1]}</p><p className={iq.careerHint}>{intro[2]}</p>
      <div className={iq.careerGrid}>{charts.map(({source,...chart})=><PracticeChart key={chart.title} {...chart}>{source}</PracticeChart>)}</div>
      <p className={iq.careerNote}>{note}</p>
    </div>
    <div className={iq.careerGrid}>{topics.map(([title,first,second])=><article key={title}>
      <h3>{title}</h3><p>{first}</p><p>{second}</p>
    </article>)}</div>
    {extra}
    <div className={iq.careerAction}>
      <div><h3>{exercise[0]}</h3><p>{exercise[1]}</p>
        <ol>{exercise[2].map(([verb,task])=><li key={verb}><strong>{verb}</strong>{task}</li>)}</ol>
        <details><summary>{exercise[3]}</summary><p>{exercise[4]}</p><p>{exercise[5]}</p></details>
      </div>
      <aside><h3>{resources[0]}</h3><p>{resources[1]}</p>
        <ul className={iq.iqPracticeLinks}>{resources[2].map(([name,hint,url])=><li key={url}>
          {url.startsWith("/")?<Link prefetch={false} href={url}>{name}</Link>:<a href={url}>{name}</a>}<span>{hint}</span>
        </li>)}</ul><p>{resources[3]}</p>
      </aside>
    </div>
  </div>;
}
