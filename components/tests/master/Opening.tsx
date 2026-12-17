import type {ReactNode} from "react";
import {Check} from "lucide-react";
import s from "./opening.module.css";

type ValueCopy = {intro:string[]; points:string[][]};
export function Value({copy,children,lastLink}:{copy:ValueCopy;children:ReactNode;lastLink?:ReactNode}) {
  return <div className={s.value}>
    <div>{copy.intro.map(p=><p key={p}>{p}</p>)}
      <ul>{copy.points.map(([name,body,label,href],index)=><li key={name}>
        <Check size={20} aria-hidden/><span><strong>{name}</strong>{body} {lastLink && index === copy.points.length - 1 ? lastLink : <a href={href}>{label}</a>}</span>
      </li>)}</ul>
    </div>
    {children}
  </div>;
}

export function Topic({lines}:{lines:string[]}) {
  const [title,...paragraphs]=lines;
  return <div className={s.topic}><h3>{title}</h3>{paragraphs.map(p=><p key={p}>{p}</p>)}</div>;
}
export function Definition({copy,children,comparison,links}:{copy:{lead:string;topics:string[][];note:string[]};children:ReactNode;comparison:ReactNode;links:ReactNode}) {
  return <div className={s.definition}>
    <p>{copy.lead}</p>
    <Topic lines={copy.topics[0]}/>
    {children}
    <Topic lines={copy.topics[1]}/>
    {comparison}
    <ReadingNote lines={copy.note}/>
    <Topic lines={copy.topics[2]}/>
    {links}
  </div>;
}
export function ReadingLinks({items}:{items:string[][]}){
  return <div className={s.links}>{items.map(([label,href])=><a href={href} key={href}>{label} →</a>)}</div>;
}

export function ReadingNote({lines}:{lines:string[]}){
  return <aside className={s.note}><h4>{lines[0]}</h4><p>{lines[1]}</p></aside>;
}
