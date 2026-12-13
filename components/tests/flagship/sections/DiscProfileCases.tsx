import { Fragment } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Info } from "lucide-react";
import { samples } from "@/components/disc60/samples";
import { discCaseGuide } from "@/content/tests/flagship/disc/caseGuide";
import type { DiscChapter, DiscFlagshipContent } from "@/content/tests/flagship/schema";
import { ProfileColumns } from "./EditorialSvg";
import base from "../../holland-flagship.module.css";
import styles from "../big5.module.css";
import s from "./disc-cases.module.css";

const axes = ["D", "I", "S", "C"] as const;

export function DiscProfileCases({ chapter, copy }: { chapter: DiscChapter; copy: DiscFlagshipContent }) {
  const cases = chapter.blocks.find(b => b.type === "profileCases");
  const legacy = chapter.blocks.find(b => b.type === "note");
  const guides = chapter.blocks.find(b => b.type === "links");
  if (!cases || !legacy || !guides) throw new Error("Incomplete DISC report examples");
  const { locale } = copy;
  const words = discCaseGuide[locale];
  const [highest, reading] = locale === "en" ? ["Highest", "Reading"] : locale === "zh-TW" ? ["最高項", "解讀組合"] : ["最高项", "解读组合"];
  const space = locale === "en" ? " " : "";
  return <div className={styles.landing}>
    <div className={base.zhEditorialBody + " " + s.body}>
      <p><strong>{words.hook}</strong>{space}{chapter.lead}</p>
      <p>{words.intro}{space}<a className={base.zhInlineLink} href={copy.hero.secondaryCta.href}>{words.report}</a>{locale === "en" ? "." : "。"}</p>
      <figure className={base.zhLifeProfile}>
        <strong>{words.chart}</strong>
        <div className={base.zhLifeProfileGrid + " " + styles.caseGrid}>
          {cases.items.map(({sample}, index) => {
            const { scores_100: scores, interpretation_leaders: group } = samples[sample];
            return <div key={sample} className={base.zhLifeSnapshot} data-disc-example={sample} data-flagship-chart="profile">
              <a className={s.jump} href={"#disc-case-" + sample}>
                {words.captions[index]}<ArrowDown size={16} aria-hidden/>
              </a>
              <div className={styles.casePlot} role="img" aria-label={axes.map(k => k+" "+scores[k].toFixed(1)).join(", ")}>
                <ProfileColumns baseline={{label:highest+" D", value:Number(scores.D.toFixed(1))}}
                  points={axes.slice(1).map(axis => ({axis, value:Number(scores[axis].toFixed(1)), tone:group.includes(axis) ? "forest" : "mist"}))}/>
              </div>
              <div className={styles.caseLegend}><span>{reading} · {group.join(" / ")}</span></div>
            </div>;
          })}
        </div>
        <figcaption className={styles.caseCaption}>{words.legend} <a className={base.zhInlineLink} href="#questionnaire-reading-scope">{words.threshold}</a></figcaption>
      </figure>
      <aside className={base.zhEditorialCallout}>
        <h4><Info size={19} aria-hidden/>{words.explain}</h4>
        <p>{words.reason}</p>
        <ul className={base.zhCalloutLinks}><li><a href="#questionnaire-method">{words.scoring}<ArrowUpRight size={15} aria-hidden/></a></li></ul>
      </aside>
      {words.scenes.map(({title, observation, key, story}, i) => <Fragment key={title}>
        <h3 id={"disc-case-" + cases.items[i].sample}>{title}</h3>
        <p>{observation}{space}<strong>{key}</strong>{space}{story}</p>
      </Fragment>)}
      <div className={base.zhEditorialCards}>
        {words.tips.map(([title, text]) => <article key={title}><h4>{title}</h4><p>{text}</p></article>)}
      </div>
      <h3>{words.review}</h3>
      <p>{words.prompt} <a href="#disc-context" className={base.zhInlineLink}>{words.context} <ArrowRight aria-hidden size={16}/></a></p>
      <ul className={base.zhEditorialChecks}>
        {words.scenes.map(({question}) => <li key={question}><Check size={17} aria-hidden/><span>{question}</span></li>)}
      </ul>
      <details className={s.legacy}>
        <summary>{legacy.title}</summary>
        <p>{legacy.text}</p>
        {words.groups.map((title, i) => <div key={title}>
          <strong>{title}</strong>
          {guides.items.filter(item => item.href.split("/").pop()?.split("-").slice(1).length === i+2).map(item =>
            <a key={item.href} href={item.href}>{item.label}</a>)}
        </div>)}
      </details>
    </div>
  </div>;
}
