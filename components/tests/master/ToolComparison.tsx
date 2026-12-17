import type { ReactNode } from "react";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import iq from "../trio/iq-an-landing.module.css";
import s from "./comparison.module.css";

type Tool = [LucideIcon, string, string, string, ReactNode, string, string];
type Choice = [string, ReactNode, ReactNode];

export function ToolComparison({ tools, choices, closing, href, action, gridId }: {
  gridId?: string;
  tools: Tool[];
  choices: Choice[];
  closing: ReactNode;
  href: string;
  action: string;
}) {
  return <>
    <ToolGrid tools={tools} id={gridId} />
    <div className={iq.scaleChoice+" "+s.choices}>
      {choices.map(([title, first, next]) =>
        <div key={title}><h3>{title}</h3><p>{first}</p><p>{next}</p></div>)}
      <div className={iq.scaleStart}><p>{closing}</p><a href={href}>{action}</a></div>
    </div>
  </>;
}

export function ToolGrid({tools,id}: {tools: Tool[];id?:string}) {
  return <div id={id} role={id ? "group" : undefined} aria-labelledby={id ? "reading-choice-heading" : undefined} aria-describedby={id ? id+"-hint" : undefined} className={iq.scales+" "+s.tools}>
      {tools.map(([Icon, tag, name, scope, text, link, url]) =>
        <article key={name}>
          <Icon className={s.icon} aria-hidden strokeWidth={1.3} />
          <h3><span>{tag}</span>{name}</h3>
          <p className={iq.scaleAge}>{scope}</p>
          <p>{text}</p>
          <a href={url}>{link} <ArrowUpRight size={15} aria-hidden /></a>
        </article>)}
    </div>;
}
