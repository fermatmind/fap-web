import Link from "next/link";
import type {ReactNode} from "react";
import {Puzzle,ChartNoAxesColumnIncreasing,BookOpenText} from "lucide-react";
import iq from "../trio/iq-an-landing.module.css";
import {ReasonChart,type Profile} from "./ReasonChart";
import s from "./reasons.module.css";

type Point=[string,ReactNode,ReactNode,string,string];
type Props={points:[Point,Point,Point];profile:Profile;footer:[string,string,ReactNode]};
export function Reasons({points,profile,footer}:Props){
  return <>
    <div className={iq.reasonLayout+" "+s.reasons}>
      <div>{points.map(([title,first,second,link,target],i)=>{
        const Icon=[Puzzle,ChartNoAxesColumnIncreasing,BookOpenText][i];
        return <article key={title}><Icon size={23} aria-hidden/>
          <div><h3>{title}</h3><p>{first}</p><p>{second}</p>{target.startsWith("/")?<Link href={target} prefetch={false}>{link}</Link>:<a href={target}>{link}</a>}</div>
        </article>;
      })}</div>
      <ReasonChart {...profile}/>
    </div>
    <div className={iq.reasonFoot+" "+s.foot}><p><strong>{footer[0]}</strong> {footer[1]}</p>{footer[2]}</div>
  </>;
}
