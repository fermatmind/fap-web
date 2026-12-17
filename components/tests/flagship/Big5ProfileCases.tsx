import {ReportGuide,SampleLink} from "../master/ReportGuide";
import r from "../master/reading.module.css";
import iq from "../trio/iq-an-landing.module.css";
import {copy,type Big5Locale} from "@/content/tests/flagship/big5/copy";
import { Fragment } from "react";
import { editions } from "@/content/tests/flagship/big5";
import { ProfileColumns } from "./sections/EditorialSvg";

export function Big5ProfileCases({locale="zh"}:{locale?:Big5Locale}) {
const words=copy[locale];
const { more, slots }=editions[locale];

  const { cases } = slots[5];
  const guide = more[5][0];
  const [social] = cases;
  const [group, voice, thrill] = social.facets;
  const en=locale==="en";
    const tw=locale==="zh-TW";
    function panel(c:typeof social){
      const {baseline,facets}=c;
      return {label:baseline.label,question:c.title,custom:<figure className={r.case}>
        <figcaption>{baseline.label} {baseline.value}<span>{en?"Percentiles · Dashed line = overall trait":tw?"參考百分等級 · 虛線代表特質總分":"参考百分位 · 虚线为维度总分"}</span></figcaption>
        <div data-flagship-chart="profile">
          <ProfileColumns baseline={baseline} points={facets.map(p=>({...p,tone:p.value>baseline.value?"forest":"mist"}))}/>
          {baseline.label===social.baseline.label&&<aside>{en?"The bars show how much this person enjoys company, speaks up and seeks excitement.":tw?"三根柱子依序代表合群、自信主張和刺激追求。":"三根柱子分别表示参与群体、表达主张和寻求刺激的倾向。"}</aside>}<dl>{facets.map(p=><Fragment key={p.axis}><dt>{p.axis} {p.label}</dt><dd>{p.value}</dd></Fragment>)}</dl>
        </div>
        <div className={iq.pairNote}><p>{en?c.misconception+" ":tw&&c.misconception}{c.truth}{en&&" "}{c.scene}{en&&" "}{(tw||en)&&(c===cases[1]?words.orderlinessAndSelfDisciplineFall:c===cases[2]?words.allThreeOpennessBarsSit:null)}</p><strong>{c.question}</strong></div>
      </figure>};
    }
    if(en)return <ReportGuide locale={locale} controlTag="div" summary={[
      ["Five traits","Why speak up with a low Extraversion score?","Extraversion "+social.baseline.value,voice.label+" "+voice.value,<>In this report, Extraversion ranks at the 28th percentile and Assertiveness at the 88th. Each score compares the same trait or facet across the <a href="#big5-standardization">reference group</a> of 120,000 IPIP-NEO responses from adults aged 18–60.</>],
      ["Full report","Can I calculate the overall score from these bars?",group.label+" "+group.value,thrill.label+" "+thrill.value,<>Only three facets appear here. The test averages all six raw facet means before <a href="#big5-scoring">converting the trait score to a percentile</a>. Averaging the six percentiles would give a different measure.</>]
    ]} title="How do these scores play out in daily life?" hint="Choose a scenario to compare three facets of one trait. Each bar shows the person’s relative standing on that facet." scale="Reference percentiles"
     pairs={[panel(cases[0]),panel(cases[1]),panel(cases[2])]}
     end={["Does the pattern sound familiar?",<>Choose a surprising result. Think of one moment last month that fits and one that doesn’t. Who was there, and what changed? If it happened just once, watch for another example. Before comparing reports, check <a href={guide.href}>how each model defines its facets</a>.</>]}
     sample={<SampleLink href="/en/reports/samples/big5">Explore the Big Five sample report</SampleLink>}/>;
    if(tw)return <ReportGuide locale={locale} controlTag="div" summary={[
      ["五項特質","外向性偏低，為什麼還會主動發言？","外向性 "+social.baseline.value,voice.label+" "+voice.value,<>這份範例的外向性是 PR {social.baseline.value}，自信主張卻有 PR {voice.value}。兩者分別和<a href="#big5-standardization">參照群體</a>的同一項指標比較。範例採用 26,000 份中國大陸成人的中文作答，不能當作臺灣常模。</>],
      ["完整報告","能用三根柱子算出外向性總分嗎？",group.label+" "+group.value,thrill.label+" "+thrill.value,<>圖中只選了三個面向。系統會先將六個面向的原始平均分數取平均，再<a href="#big5-scoring">換算成特質的百分等級</a>。就算知道六個面向的 PR 值，直接取平均也算不出總分。</>]
    ]} title="從日常生活看懂分數落差" hint="選一個情境，對照同一項特質下的三個面向。情境用來示範如何解讀分數。" scale="參考百分等級"
     pairs={[panel(cases[0]),panel(cases[1]),panel(cases[2])]}
     end={["你也有這樣的反差嗎？",<>挑一個讓你意外的結果，回想最近一個月，找一次符合描述的經驗，再找一次相反的例子。當時跟誰在一起？環境有什麼不同？只遇過一次的情況，可以再觀察幾次。如果手邊還有另一份報告，先確認<a href={guide.href}>兩套模型對面向的定義</a>是否一致。</>]}
     sample={<SampleLink href="/zh-TW/reports/samples/big5">查看五大人格報告範例</SampleLink>}/>;
    return <ReportGuide controlTag="div" summary={[
      ["五维概览","外向性偏低，为什么常主动发言？","外向性 30","主张表达 88",<>这两项各自与<a href="#big5-standardization">参照组</a>中相同的指标比较。样张的外向性处在第 30 百分位，主张表达却在第 88 百分位。只看总分，容易低估他提出意见的意愿。</>],
      ["完整报告","总分能从三根柱子算出来吗？","群体参与 72","刺激寻求 11",<>图中只选了三个侧面。系统先合并六个侧面的原始均分，再<a href="#big5-scoring">换算维度百分位</a>。即便拿到六个侧面的百分位，也不能把它们直接平均来还原总分。</>]
    ]} title="把分数放回日常生活" hint="选择一个场景，比较同一维度下的三项倾向。" scale="参考百分位"
     pairs={[panel(cases[0]),panel(cases[1]),panel(cases[2])]}
     end={["报告里的反差，在你身上也能找到吗？",<>挑一个意外的结果，各找一次符合和不符合描述的经历，记下当时的环境和同伴。手头还有另一份报告时，先确认<a href={guide.href}>两套模型的侧面定义</a>是否一致。</>]}
     sample={<SampleLink href="/zh/reports/samples/big5">查看大五人格报告样张</SampleLink>}/>;
}
