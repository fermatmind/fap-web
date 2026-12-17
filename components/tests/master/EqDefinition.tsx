import { eqEditions } from "@/content/tests/flagship/eq60";
import { HistoryLine, ConceptPair } from "./ConceptFigures";
import { ReadingNote } from "./Opening";
import s from "./opening.module.css";
import c from "./concept.module.css";

function Scale({label,value}:{label:string;value:number}) {
  return <div className={c.response}>
    <span>{label}</span>
    <span aria-hidden="true">{[1,2,3,4,5].map(n=><i data-active={n===value} key={n}/>)}</span>
  </div>;
}

const traditional = {
  timeline:"情緒智力研究的六個里程碑",
  title:"自認擅長察言觀色，和當場辨認情緒有什麼差別？",
  scene:"同事說完「沒關係」，低下頭，嘴角也垂了下來。你猜他有點難過。如果有人問你平常會不會注意到這些變化，你得回想過去的經驗。如果對方請你判斷眼前這張臉流露出多強的悲傷，你會看哪些線索？",
  method:"填自評問卷時，一次成功安慰朋友的經驗，可能讓你忘了好幾次沒發現對方臉色變了。能力測驗則讓大家看同一份材料，再依照相同的評分規則比較表現。下圖示範兩種作答方式。至於同事心裡怎麼想，還得向他確認。",
  label:"自評問卷與情緒辨識作業的作答範例",
  hint:"教學範例，圓點代表一次選擇，兩題都經過改寫",source:"MSCEIT 能力測驗研究",
  agreement:"同意程度",response:"非常不同意 → 非常同意 · 選「同意」",
  feelings:["悲傷 · 偏強","憤怒 · 偏弱","喜悅 · 沒有"],intensity:"沒有 → 很強 · 分別評估三種情緒",
  before:"在",sample:"公開報告範例",after:"裡，共情理解是 101 分，關係管理是 89 分。前者反映你覺得自己多能理解對方，後者還牽涉到你會怎麼回應。朋友說「我現在不想談」時，你能先停下來，等對方想說再聊嗎？回想一次實際的對話，比單看兩項分數差了幾分更有幫助。你也可以",end:"。",
};

const english = {
  timeline:"Six milestones in emotional intelligence research",
  title:"How does rating your own empathy differ from reading a facial expression?",
  scene:"A colleague says “It’s fine,” then looks down. The corners of their mouth turn down, too. You wonder if they’re sad. How often do you pick up on changes like these? How much sadness do you see in this particular expression?",
  method:"The first question draws on memory. One time you comforted a friend might stand out more than several times you missed a cue. An ability test gives everyone the same material and applies a common scoring rule. The examples below show how to respond. You would still need to ask your colleague how they felt.",
  label:"Self-report and emotion recognition tasks",
  hint:"Illustrative items. Each highlighted dot marks one response.",source:"Study of the MSCEIT ability test",
  agreement:"Agreement",response:"Strongly disagree → Strongly agree · Selected response: Agree",
  feelings:["Sadness · High","Anger · Low","Joy · None"],intensity:"None → Very strong · Rate each emotion separately",
  before:"In the ",sample:"sample report",after:", Empathy is 101 and Relationship Management is 89. The first reflects how well you think you understand others. The second also covers how you respond. When a friend says “I don’t want to talk right now,” can you pause and let them choose when to pick up the conversation? Recalling what you actually did tells you more than subtracting one score from the other. ",end:".",
};

export function EqDefinition({locale="zh"}:{locale?:"zh"|"zh-TW"|"en"}){
  const chapter=eqEditions[locale].chapters[1];
  const d=locale==="zh" ? undefined : locale==="en" ? english : traditional;
  const [data,note]=chapter.blocks;
  if(data.type!=="timeline" || note.type!=="note") throw new Error("Missing EQ definition");
  return <div className={s.definition}>
    <p>{chapter.lead}</p>
    <div className={s.topic}>
      <h3>{data.question}</h3>
      <p>{data.context[0]}</p><p>{data.context[1]}</p>
    </div>
    <div data-evidence-timeline="">
      <HistoryLine label={d?.timeline ?? "情绪智力研究的六个节点"} events={data.nodes.map(({year,title,text,source})=>[
        String(year),<a key={year} href={source.href}>{source.label}</a>,title+" · "+text
      ] as const)}>{data.caption}</HistoryLine>
    </div>
    <div className={s.topic}>
      <h3>{d?.title ?? "觉得自己善于察言观色，和当场认出情绪有什么区别？"}</h3>
      <p>{d?.scene ?? "同事说完“没关系”，低下头，嘴角也垂了下来。你觉得他有些难过。回想自己平时能不能注意到这些变化，和判断眼前这张脸表达了多强的悲伤，回答问题时用到的材料不同。"}</p>
      <p>{d?.method ?? "自评问卷需要你从记忆中选出有代表性的经历。一次印象很深的安慰经历，可能盖过好几次没注意到对方表情的时刻。能力测验则让不同的人判断相同的材料，再按这套任务的评分规则比较表现。下图只演示如何作答，不给同事的心情设定标准答案。"}</p>
    </div>
    <ConceptPair label={d?.label ?? "自评与情绪识别任务的作答示例"} caption={<><span>{d?.hint ?? "教学示例 · 圆点标出一次选择，均非原题"}</span><a href={data.nodes[3].source.href}>{d?.source ?? "MSCEIT 能力测验研究"}</a></>}>
      <article><h4>{data.measures.title}</h4><p>{data.measures.text}</p>
        <Scale label={d?.agreement ?? "认同程度"} value={4}/><footer>{d?.response ?? "非常不同意 → 非常同意 · 选“同意”"}</footer>
      </article>
      <article><h4>{data.limits.title}</h4><p>{data.limits.text}</p>
        <Scale label={d?.feelings[0] ?? "悲伤 · 较强"} value={4}/><Scale label={d?.feelings[1] ?? "愤怒 · 较弱"} value={2}/><Scale label={d?.feelings[2] ?? "喜悦 · 无"} value={1}/>
        <footer>{d?.intensity ?? "没有 → 很强 · 分别评价三种情绪"}</footer>
      </article>
    </ConceptPair>
    <ReadingNote lines={[note.title,note.text]}/>
    <div className={s.topic}>
      <h3>{data.design.title}</h3>
      <p>{data.design.text}</p>
      <p>{d?.before ?? "在"}<a href="#trio-insight">{d?.sample ?? "公开样张"}</a>{d?.after ?? "中，共情理解是 101 分，关系管理是 89 分。前者反映自己觉得能否理解对方，后者还涉及怎样回应。假如朋友说“我现在不想谈”，你能不能先停下来，等他愿意说时再聊？回到一次真实的交谈，比把两个分数相减来判断自己做得好不好更有用。也可以"}<a href={data.scoring.href}>{data.scoring.label}</a>{d?.end ?? "。"}</p>
    </div>
  </div>;
}
