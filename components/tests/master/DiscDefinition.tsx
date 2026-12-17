import type { DiscChapter } from "@/content/tests/flagship/schema";
import { HistoryLine, ConceptPair } from "./ConceptFigures";
import s from "./opening.module.css";
import c from "./concept.module.css";

function Profile({influence,drive,english}:{influence:number;drive:number;english:boolean}) {
  const scores=[drive,influence,46.7,60];
  return <div className={c.profile}>
    {scores.map((value,index)=><div key={index}>
      <b>{"DISC"[index]}</b>
      <span aria-hidden="true"><i style={{width:value+"%"}}/></span>
      <strong>{value.toFixed(1)}</strong>
    </div>)}
    <div aria-hidden="true"><small>0</small><small>50</small><small>100</small></div>
    <footer>{english ? "Gap between D and I · " : "D 和 I 相差 "}{Number((drive-influence).toFixed(1))}{english ? " points" : " 分"}</footer>
  </div>;
}

const traditional = {
  scene:"想像一下，快要交件時，客戶突然改了需求。你會先敲定新方案，還是把新舊需求逐條比對？同樣在處理變動，兩個人著手的地方可能完全不同。",
  timeline:"DISC 理論與商業測驗的發展",
  rule:"費馬先找出最高分，再看其他三個向度各自與最高分相差多少。差距在 6.25 分以內的向度會一起解讀，計算時採用尚未四捨五入的分數。這項規則用來決定報告優先說明哪些行為。要比較兩個人的工作表現，還得看他們實際做過什麼。",
  comparison:"推進處理分數相同，帶動討論的頻率不同",
  sceneEnd:"回到客戶更改需求的那場會議。有人訂出試行日期，有人請同事提出風險，有人協調換班，也有人更新驗收清單。對照",
  link:"同一件事的四種回應",end:"，你最常主動做哪一步？如果一直由同事負責核對，下次試著跟他交換工作，看看自己拿到清單後會怎麼做。"
};

const english = {
  scene:" Imagine a client changes the brief just before delivery. Do you propose a new plan on the spot or go through the old and new requirements line by line? Both responses address the same problem, but they start in different places.",
  timeline:"From Marston’s theory to commercial DISC assessments",
  rule:"FermatMind compares each of the other three scores with your highest score before rounding. The report discusses any scores within 6.25 points of the highest one together. This rule sets the focus of the report. To compare how two people perform at work, you’d need examples of what each actually did.",
  comparison:"Same Drive score, different Influence scores",
  sceneEnd:"Think back to the change in the client’s brief. One teammate sets a trial date, another asks about risks, a third rearranges shifts and a fourth updates the checklist. Compare these ",
  link:"four responses to the same situation",end:". Which task do you usually volunteer for? If a colleague always handles the final checks, try swapping roles and see what you do when the checklist is yours."
};

export function DiscDefinition({chapter,locale="zh"}:{chapter:DiscChapter;locale?:"zh"|"zh-TW"|"en"}){
  const d=locale==="zh" ? undefined : locale==="en" ? english : traditional;
  const data=chapter.blocks[0];
  if(data.type!=="timeline" || !data.reading) throw new Error("Missing DISC definition");
  const {historyLink,interpretation,comparison,takeaway}=data.reading;
  if(comparison.peer == null) throw new Error("Missing DISC comparison score");
  return <div className={s.definition}>
    <p>{chapter.lead}</p>
    <div className={s.topic}>
      <h3>{data.question}</h3>
      <p>{data.context[0]}{d?.scene ?? "想一想，临近交付，客户忽然换了要求。你会马上定一个新方案，还是先把新旧需求逐条比一遍？这两种反应都在处理同一次变化，入手的地方却不同。"}</p>
      <p>{data.context[1]}<a href={historyLink.href}>{historyLink.label}</a></p>
    </div>
    <div data-evidence-timeline="">
      <HistoryLine label={d?.timeline ?? "DISC 理论与商业测评沿革"} events={data.nodes.map(({year,source,text})=>[
        String(year),<a key={year} href={source.href}>{source.label}</a>,text
      ] as const)}>{data.caption}</HistoryLine>
    </div>
    <div className={s.topic}>
      <h3>{interpretation.title}</h3>
      <p>{interpretation.text}</p>
      <p>{d?.rule ?? "费马会先找出最高分，再比较其余三项各自离它有多远。相差不超过 6.25 分的方向会一起解读，比较时使用未四舍五入的分数。这条规则决定报告先讲哪些行为。要判断两个人在工作中的表现是否真有差异，还要看实际经历。"}</p>
    </div>
    <div data-reading-comparison="">
      <ConceptPair label={d?.comparison ?? "同样的推进分数，两种讨论方式"} caption={comparison.caption}>
        <article><small>{comparison.labels[0]}</small><h4>{data.measures.title}</h4><p>{data.measures.text}</p>
          <Profile english={locale==="en"} drive={comparison.point.value} influence={63.3}/>
        </article>
        <article><small>{comparison.labels[1]}</small><h4>{data.limits.title}</h4><p>{data.limits.text}</p>
          <Profile english={locale==="en"} drive={comparison.point.value} influence={comparison.peer}/>
        </article>
      </ConceptPair>
    </div>
    <aside className={s.note}><h4>{data.design.title}</h4><p>{data.design.text} <a href={data.scoring.href}>{data.scoring.label}</a></p></aside>
    <div className={s.topic}>
      <h3>{takeaway.title}</h3>
      <p>{takeaway.text}</p>
      <p>{d?.sceneEnd ?? "再回到客户改需求那次会议。有人定下试行日期，有人请同事提出风险，有人协调换班，有人更新验收清单。对照"}<a href="#disc-directions">{d?.link ?? "同一件事的四种回应"}</a>{d?.end ?? "，你经常主动做哪一步？如果每次都是同事负责核对，下一次可以和他交换分工，再观察自己拿到清单后会怎样做。"}</p>
    </div>
  </div>;
}
