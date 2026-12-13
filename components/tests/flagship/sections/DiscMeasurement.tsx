import { ArrowRight, Info } from "lucide-react";
import type { DiscChapter, DiscFlagshipContent } from "@/content/tests/flagship/schema";
import base from "../../holland-flagship.module.css";
import model from "../big5.module.css";
import { DiscCombinationMap } from "./DiscCombinationMap";
import s from "./disc-measurement.module.css";

const links = {
  zh: ["了解 DISC 的起源", "对照四个维度的日常表现", "哪些来自行为模型，哪些由费马设计？", "查看研究与适用范围", "看一道题怎样计分", "了解 6.25 分的界线", "对照三份 DISC 报告"],
  "zh-TW": ["認識 DISC 的起源", "對照四個向度的日常表現", "哪些來自行為模型，哪些由費馬設計？", "查看研究與適用範圍", "看一道題如何計分", "了解 6.25 分的界線", "比較三份 DISC 報告"],
  en: ["Where DISC began", "Compare the four dimensions in daily life", "What comes from DISC and what did FermatMind design?", "Explore the evidence and its limits", "See how an answer is scored", "Explore the 6.25-point window", "Compare three DISC reports"],
};

export function DiscMeasurement({ chapter, locale }: { chapter: DiscChapter; locale: DiscFlagshipContent["locale"] }) {
  const funnel = chapter.blocks.find(block => block.type === "funnel");
  const note = chapter.blocks.find(block => block.type === "note");
  if (!funnel || !note || funnel.sources.length !== 2) throw new Error("Incomplete DISC measurement chapter");
  const [example, insight, rule] = funnel.items;
  const [history, everyday, sources, framework, scoring, threshold, next] = links[locale];
  return <div className={model.landing}>
    <div className={base.zhEditorialBody + " " + model.measurement + " " + s.body}>
      <p>{chapter.lead} <a className={base.zhInlineLink} href="#questionnaire-purpose">{history}</a></p>
      <h3>{example.title}</h3>
      <p>{example.text}</p>
      <aside className={base.zhEditorialCallout}>
        <h4><Info size={19} aria-hidden/>{insight.title}</h4>
        <p>{insight.text}</p>
        <a className={base.zhInlineLink} href="#disc-directions">{everyday}</a>
      </aside>
      <h3>{rule.title}</h3>
      <p>{rule.text}</p>
      <DiscCombinationMap locale={locale}/>
      <h3>{sources}</h3>
      <div className={base.pool} data-method-sources="">
        {funnel.sources.map(({title,text}, index) => <div key={title}>
          <h4>{title}</h4><p>{text}</p>
          <a href={index ? "#questionnaire-method" : "#disc-evidence"}>{index ? scoring : framework}<ArrowRight size={16} aria-hidden/></a>
        </div>)}
      </div>
      <h4>{note.title}</h4>
      <p>{note.text} <a className={base.zhInlineLink} href="#questionnaire-reading-scope">{threshold}</a></p>
      <a className={base.zhInlineLink} href="#disc-examples">{next} <ArrowRight size={16} aria-hidden/></a>
    </div>
  </div>;
}
