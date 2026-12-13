import type { DiscChapter, DiscFlagshipContent } from "@/content/tests/flagship/schema";
import { discApplication } from "@/content/tests/flagship/disc/applicationGuide";
import { Fragment } from "react";
import Link from "next/link";
import { ArrowRight, ClipboardCheck, FlaskConical, MessageCircleQuestion } from "lucide-react";
import { HollandScrollRegion } from "../../HollandScrollRegion";
import base from "../../holland-flagship.module.css";

const icons = [FlaskConical, MessageCircleQuestion, ClipboardCheck] as const;
const ids = ["disc-decision", "disc-handoff", "disc-delegation"] as const;

export function DiscApplication({chapter, locale}: {chapter: DiscChapter; locale: DiscFlagshipContent["locale"]}) {
  const words = discApplication[locale];
  const tools = chapter.blocks.find(block => block.type === "table");
  const links = chapter.blocks.find(block => block.type === "links");
  if (!tools || !links || links.items.length !== words.scenes.length) {
    throw new Error("Incomplete DISC application chapter");
  }
  const choices = words.choices.map(([condition,title,detail],i) => [icons[i],condition,title,detail] as const);
  const comparisons = words.scenes.map((scene,i) => ({...scene,id:ids[i],...links.items[i]}));

  return <div className={base.zhEditorialBody}>
    <p><strong>{words.opening}</strong>{chapter.lead}</p>
    <h3 id="disc-scenario-heading">{words.choose}</h3>
    <figure className={base.zhCareerDecision}>
      <figcaption id="disc-decision-caption">{words.prompt}</figcaption>
      <HollandScrollRegion labelId="disc-decision-caption" locale={locale}>
        <ul className={base.zhCareerDecisionList}>
          {choices.map(([Icon,condition,title,detail])=><li key={title}>
            <span className={base.zhCareerDecisionIcon}><Icon size={21} aria-hidden/></span>
            <span className={base.zhCareerDecisionCondition}>{condition}</span>
            <h4>{title}</h4><p>{detail}</p>
          </li>)}
        </ul>
      </HollandScrollRegion>
    </figure>
    {comparisons.map(({id,title,intro,caption,pair,note,href,label})=><Fragment key={id}>
      <h3>{title}</h3>
      <p>{intro}</p>
      <figure className={base.zhCareerRoleExample}>
        <HollandScrollRegion labelId={id} locale={locale} kind="table">
          <table className={base.zhCareerRoleTable}>
            <caption id={id}>{caption}</caption>
            <thead><tr><th scope="col">{words.focus}</th>{pair.map((scene,i)=><th scope="col" key={scene[0]}><span>{i ? words.situationB : words.situationA}</span>{scene[0]}</th>)}</tr></thead>
            <tbody>{words.labels.map((label,key)=><tr key={key}><th scope="row">{label}</th>{pair.map(scene=><td key={scene[0]}>{scene[key+1]}</td>)}</tr>)}</tbody>
          </table>
        </HollandScrollRegion>
        <figcaption>{note} <Link prefetch={false} className={base.zhInlineLink} href={href}>{label}<span aria-hidden> ↗</span></Link></figcaption>
      </figure>
    </Fragment>)}
    <h3 className={base.zhCareerToolHeading} id="disc-choice-heading">{words.toolsTitle}</h3>
    <p>{words.toolsIntro}</p>
    <div className={base.zhCareerToolWrap}>
      <HollandScrollRegion labelId="disc-tools-caption" locale={locale} kind="table">
        <table className={base.table}>
          <caption id="disc-tools-caption">{tools.title}</caption>
          <thead><tr>{tools.columns.map(key=><th scope="col" key={key}>{key}</th>)}</tr></thead>
          <tbody>{tools.rows.map((row,i)=><tr key={i} data-current={i===0 || undefined}>
            {row.map((cell,j)=>{
              const Cell = j === 0 ? "th" : "td";
              return <Cell key={tools.columns[j]} scope={j === 0 ? "row" : undefined}>
                {typeof cell === "string" ? cell : <Link href={cell.href} prefetch={false}>{cell.label}</Link>}
              </Cell>;
            })}
          </tr>)}</tbody>
        </table>
      </HollandScrollRegion>
    </div>
    <a className={base.textLink} href="#disc-steps">{words.cta}<ArrowRight size={16} aria-hidden/></a>
  </div>;
}
