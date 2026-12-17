import { editions } from "@/content/tests/flagship/big5";
import { HistoryLine, ConceptPair } from "./ConceptFigures";
import s from "./opening.module.css";

const traditional = {
  analysis:"假如常被形容為健談的人也常被說很合群，這兩個詞可能反映同一種更廣泛的傾向。研究者用因素分析找出這樣的組合。",
  scale:"「五大」指五條分開描述一個人的量尺。第一次參加讀書會，有人會主動跟整桌的人打招呼，有人喜歡先和隔壁的人聊幾句。你大概也想得到自己介於兩者之間的時候。外向性量尺能呈現這些程度上的差別。",
  axis:["假設以第 50 百分等級為界，49 和 51 分屬兩邊","兩人各距中點一個百分等級","內向","外向"],
  label:"同一組外向性分數的兩種讀法",
  facets:"在費馬的報告範例裡，可以對照「秩序感」和「自律續航」。每個維度都涵蓋幾種相關的傾向，只看總分，很容易錯過其中的落差。",
  example:"回到讀書會的例子。主動約新朋友下次再來，和討論陷入僵局時提出不同意見，都可能跟外向性有關。想知道自己為什麼喜歡聊天，卻不愛帶頭發言，可以先讀",
  glossary:"OCEAN 裡的外向性",join:"，再對照",link:"各面向的行為例子",end:"，想想最近一次聚會時你做了什麼。"
};

const english = {
  analysis:"If people described as talkative also tend to be rated as sociable, the two words may capture a broader trait. Researchers use factor analysis to identify clusters like these. ",
  scale:"Think about your first visit to a book club. You might introduce yourself to the whole table, chat with the person next to you or do a bit of both. A scale can capture how far you tend to go in starting conversations.",
  axis:["A cutoff at the 50th percentile puts 49 and 51 in separate categories","Both ranks are one percentile point from the midpoint","Introvert","Extrovert"],
  label:"Two ways to read the same Extraversion scores",
  facets:" In the sample report, look for Order and Delayed-Feedback Persistence. A single score can hide the gap between enjoying a clear plan and following it when progress is hard to see.",
  example:"Back at the book club, you might enjoy meeting new people but hesitate to lead a debate. Read about ",
  glossary:"Extraversion in the OCEAN model",join:" and compare the ",link:"examples for each facet",end:". Which sounds most like what you did at your last meeting?"
};

function PercentileAxis({split,axis,values}: {split:boolean;axis?:string[];values:number[]}) {
  return <svg viewBox="0 0 300 156" width="100%" role="img"
    aria-label={axis?.[split?0:1] ?? (split?"把第 50 百分位作为分界，49 与 51 分在两侧":"两人距离中点各一个百分位点")}>
    <rect x="20" y="62" width="260" height="34" rx="6" fill="#cfebe3"/>
    {split && <rect x="150" y="62" width="130" height="34" fill="#f8dfb6"/>}
    <path d="M150 52V108" stroke="#355955" strokeDasharray="3 3"/>
    {values.map((value,i)=>{
      const x=20+value*2.6, label=i?208:92;
      return <g key={value}>
        <path d={`M${label} 35L${x} 60V79`} stroke="#224e47" fill="none"/>
        <circle cx={x} cy="79" r="2.4" fill="#10332c"/>
        <text x={label} y="28" textAnchor="middle" fill="#163e34" fontSize="18" fontWeight="700">{value}</text>
      </g>;
    })}
    {split && <g textAnchor="middle" fontSize="15" fill="#173b32"><text x="76" y="84">{axis?.[2] ?? "内向"}</text><text x="224" y="84">{axis?.[3] ?? "外向"}</text></g>}
    {[0,25,50,75,100].map(n=><text key={n} x={20+2.6*n} y="127" fontSize="14" textAnchor="middle" fill="#26483e">{n}</text>)}
  </svg>;
}

export function BigFiveDefinition({locale="zh"}:{locale?:"zh"|"zh-TW"|"en"}) {
  const {slots,measurementLeads}=editions[locale];
  const data=slots[2];
  const { historyLink, interpretation, comparison, takeaway, glossary } = data.reading;
  const values=[comparison.peer,comparison.point.value];
  const d=locale==="zh" ? undefined : locale==="en" ? english : traditional;
  return <div className={s.definition}>
    <p>{measurementLeads[2]}</p>
    <div className={s.topic}>
      <h3>{data.question}</h3>
      <p>{data.context[0]}</p>
      <p>{d?.analysis ?? "如果被评价为健谈的人往往也被评价为合群，这两个词就可能反映一种更宽泛的倾向。研究者用因素分析寻找这样的组合。"}{data.context[1]}<a href={historyLink.href}>{historyLink.label}</a></p>
    </div>
    <div data-evidence-timeline="">
      <HistoryLine label={data.caption} events={data.nodes.map(({year,title,source,text})=>[
        String(year),<a key={year} data-milestone="" title={title} href={source.href}>{source.label}</a>,text
      ] as const)}>{d ? data.caption : "从人格词汇研究到五因素问卷，1936–2014 年。点选作者名查阅来源。"}</HistoryLine>
    </div>
    <div className={s.topic}>
      <h3>{interpretation.title}</h3>
      <p>{d?.scale ?? "这里的“五”指五条可以分别描述一个人的刻度。以外向性为例，第一次参加读书会时，有人会主动和全桌人打招呼，有人喜欢先和旁边的人聊几句。多数人也能想起自己介于两者之间的场合。一条刻度可以容纳这些程度上的区别。"}</p>
      <p>{interpretation.text}</p>
    </div>
    <div data-reading-comparison="">
      <ConceptPair label={d?.label ?? "同一对外向性分数的两种读法"} caption={comparison.caption}>
        <article><h4>{data.measures.title}</h4><p>{data.measures.text}</p><PercentileAxis values={values} axis={d?.axis} split/><footer>{comparison.labels[0]} · {comparison.example}</footer></article>
        <article data-ruler=""><h4>{data.limits.title}</h4><p>{data.limits.text}</p><PercentileAxis values={values} axis={d?.axis} split={false}/><footer>{comparison.point.label} · {comparison.unit} {comparison.peer}{"peerJoiner" in comparison ? comparison.peerJoiner : " 与 "}{comparison.point.value}</footer></article>
      </ConceptPair>
    </div>
    <aside className={s.note}><h4>{data.design.title}</h4><p>{data.design.text} <a href={data.scoring.href}>{data.scoring.label}</a></p></aside>
    <div className={s.topic}>
      <h3>{takeaway.title}</h3>
      <p>{takeaway.text}{d?.facets ?? "在费马报告中，这两个侧面分别叫作条理性和自律。一个维度概括几种相关的倾向，加总后，强弱不一的地方就不容易看出来了。"}</p>
      <p>{d?.example ?? "拿读书会来说，主动约新朋友下次再来，和在讨论陷入僵局时提出不同意见，都可能和外向性有关。想弄清自己为什么爱和人交谈、却不爱带头发言，可以先看"}<a href={glossary.href}>{d?.glossary ?? "OCEAN 里的外向性"}</a>{d?.join ?? "，再对照"}<a href="#trio-exploration">{d?.link ?? "各个侧面的行为例子"}</a>{d?.end ?? "，找一件最近真正发生过的事来核对。"}</p>
    </div>
  </div>;
}
