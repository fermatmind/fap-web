import type { ReactNode } from "react";
import { ClipboardList, Search, MessagesSquare } from "lucide-react";
import iq from "../trio/iq-an-landing.module.css";
import styles from "./decisionGuide.module.css";

type Card = [string,ReactNode,ReactNode,string];
type Column = [string,string];
type Row = [string,ReactNode,ReactNode,ReactNode];

export function DecisionGuide({intro,cards,children,choice,reason,columns,rows,source,question,answer,action,career,examples,heading="对照项"}:{
  heading?: string; intro: ReactNode; cards:[Card,Card,Card];children:ReactNode;choice:string;reason:ReactNode;
  columns:[Column,Column,Column];rows:Row[];source:ReactNode;question:string;answer:ReactNode;action:ReactNode;career?:boolean;examples?:ReactNode;
}) {
  const icons=[Search,ClipboardList,MessagesSquare];
  return <div className={styles.decision}>
    <p>{intro}</p>
    <div className={iq.mensaGuide}>
      <div className={iq.thresholdGrid}>
        {cards.map(([value,title,body,note])=><article key={typeof title === "string" ? title : value}>
          <strong>{value}</strong><h3>{title}</h3><p>{body}</p><span>{note}</span>
        </article>)}
      </div>
      {children}
      <div className={iq.routeChoice}>
        <h3 id="decision-choice">{choice}</h3>
        <p>{reason}</p>
        <table className={iq.routeTable} aria-labelledby="decision-choice" data-career-scroll={career||undefined}>
          <thead><tr><th scope="col">{heading}</th>{columns.map(([label,detail],i)=>{
            const Icon=icons[i];
            return <th key={label} scope="col"><Icon size={23} aria-hidden/><strong>{label}</strong><span>{detail}</span></th>;
          })}</tr></thead>
          <tbody>{rows.map(([name,...values])=><tr key={name}><th scope="row">{name}</th>
            {values.map((value,i)=><td key={columns[i][0]} data-label={columns[i][0]}>{value}</td>)}
          </tr>)}</tbody>
        </table>
        <p className={iq.routeNote}>{source}</p>
      </div>
      <div className={iq.mensaDecision}><h3>{question}</h3><p>{answer}</p><p>{action}</p>{examples}</div>
    </div>
  </div>;
}
