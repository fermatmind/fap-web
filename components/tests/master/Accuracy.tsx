import type {ReactNode} from "react";
import iq from "../trio/iq-an-landing.module.css";
import s from "./accuracy.module.css";

type Topic={title:string;content:ReactNode;chart:ReactNode};
type Evidence={title:string;intro:ReactNode;rows:readonly [string,ReactNode][];limits:ReactNode};
type Repeat={container?:"article";title:string;intro:ReactNode;checks:[[string,ReactNode],[string,ReactNode]]};
type Props={reading:Topic;contrast:Topic;evidence:Evidence;repeat:Repeat;decision:[string,ReactNode];action:ReactNode};

export function Accuracy({reading,contrast,evidence,repeat,decision,action}:Props){
  const Check=repeat.container??"div";
  return <div className={iq.accuracyGuide+" "+s.guide}>
    {[reading,contrast].map(({title,content,chart})=><div key={title} className={iq.accuracyPair}>
      <div><h3>{title}</h3>{content}</div>{chart}
    </div>)}
    <div className={iq.accuracyEvidence}>
      <h3>{evidence.title}</h3><p>{evidence.intro}</p>
      <dl>{evidence.rows.map(([name,text])=><div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
      <p>{evidence.limits}</p>
    </div>
    <div className={iq.accuracyRepeat}>
      <h3>{repeat.title}</h3><p>{repeat.intro}</p>
      <div>{repeat.checks.map(([title,body])=><Check key={title}><h4>{title}</h4><p>{body}</p></Check>)}</div>
    </div>
    <aside><div><strong>{decision[0]}</strong><p>{decision[1]}</p></div>
      <div className={iq.cta+" "+s.action}>{action}</div>
    </aside>
  </div>;
}
