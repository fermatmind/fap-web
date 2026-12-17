import type { ReactNode } from "react";
import iq from "../trio/iq-an-landing.module.css";
import styles from "./changeGuide.module.css";

type Example = [string,ReactNode];

export function ChangeGuide({intro, chart, examples, question, children, caption, rows, note, variant}:{
  intro: ReactNode; chart: ReactNode; examples: [Example,Example]; question: string;
  children: ReactNode; caption: string; rows: Example[]; note: ReactNode; variant?: string;
}) {
  return <div className={styles.changeGuide}>
    <p>{intro}</p>
    <div className={iq.ageGuide}>
      {chart}
      <div className={iq.ageCases} data-variant={variant}>
        {examples.map(([title,example])=><article key={title}><h3>{title}</h3><p>{example}</p></article>)}
      </div>
      <div className={iq.ageResearch}>
        <div><h3>{question}</h3>{children}</div>
        <figure><figcaption>{caption}</figcaption>
          <dl>{rows.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          <p>{note}</p>
        </figure>
      </div>
    </div>
  </div>;
}

export function PairedScores({title, labels, values, note, kind}:{
  title:string;labels:[string,string];values:[string,number,number][];note:ReactNode;kind?:string;
}) {
  return <figure className={styles.pair} data-flagship-chart={kind}>
    <figcaption>{title}</figcaption>
    <div>{labels.map((name,i)=><div key={name}>
      <strong>{name}</strong>
      <dl>{values.map(([label,a,b])=>{
        const value=i===0?a:b;
        return <div key={label}><dt>{label}</dt><dd><span aria-hidden="true"><i style={{width:value+"%"}} /></span>{value}</dd></div>;
      })}</dl>
    </div>)}</div>
    <p>{note}</p>
  </figure>;
}
