import { Check } from "lucide-react";
import type { DiscChapter, DiscFlagshipContent } from "@/content/tests/flagship/schema";
import { gapGuide } from "@/content/tests/flagship/disc/gapGuide";
import { StepRuler } from "./DiscBlocks";
import { DiscGapDemo } from "./DiscGapDemo";
import base from "../../holland-flagship.module.css";
import s from "./disc-gaps.module.css";

export function DiscGaps({ chapter, locale }: { chapter: DiscChapter; locale: DiscFlagshipContent["locale"] }) {
  const words = gapGuide[locale];
  const ruler = chapter.blocks.find(block => block.type === "stepRuler");
  if (!ruler) throw new Error("Missing DISC gap scale");
  return <div className={base.zhEditorialBody + " " + base.zhAccuracy}>
    <p><strong>{chapter.lead}</strong></p>
    <h3>{words.rule}</h3>
    <p>{words.intro}</p>
    <ul className={base.zhEditorialChecks}>
      {words.checks.map(([title, detail]) => <li key={title}>
        <Check size={17} aria-hidden/><span><strong>{title}</strong>{detail}</span>
      </li>)}
    </ul>
    <p><a className={base.zhInlineLink} href="#questionnaire-method">{words.links[0]}</a> · <a className={base.zhInlineLink} href="#disc-examples">{words.links[1]}</a></p>
    <h3>{words.boundary}</h3>
    <p>{words.why}</p>
    <figure className={base.zhAccuracyFigure} data-flagship-chart="step-ruler">
      <strong>{ruler.title}</strong>
      <div className={s.scale}><StepRuler/></div>
      <div className={s.key}><span>{ruler.inside}</span><span>{ruler.outside}</span></div>
      <figcaption>{ruler.caption}</figcaption>
    </figure>
    <h3>{words.demo}</h3>
    <p>{words.instruction}</p>
    <DiscGapDemo options={words.options} columns={words.columns} status={words.status} readings={words.readings} label={words.demo}/>
    <div className={base.zhEditorialCards}>
      {chapter.blocks.map(block => block.type === "note" && <article key={block.title}><h4>{block.title}</h4><p>{block.text}</p></article>)}
    </div>
    <p><a className={base.zhInlineLink} href="#disc-context">{words.links[2]}</a> · <a className={base.zhInlineLink} href="#disc-evidence">{words.links[3]}</a></p>
    <h3>{words.question}</h3>
    <p>{words.answer}</p>
  </div>;
}
