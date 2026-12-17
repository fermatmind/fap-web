import { eqEditions } from "@/content/tests/flagship/eq60";
import Link from "next/link";
import {chapters} from "@/content/tests/flagship/eq60/zh";
import {SelfReportBlocks} from "../flagship/sections/SelfReportBlocks";
import {DecisionGuide} from "./DecisionGuide";
import s from "./decisionGuide.module.css";

export function EqDecision(){
  const chapter=chapters[11];
  const [research,plot,note,workshop,links]=chapter.blocks;
  const [first,second]=research.items;
  const [practice]=links.items;
  return <DecisionGuide intro={chapter.lead}
    cards={[
      ["58 项研究","训练后有变化吗？","研究者汇总了不同课程的结果，既看同一批人的前后变化，也看训练组与对照组的差别。","2019 · 情绪智力训练"],
      ["27 项研究","和没参加的人比呢？","参加训练的一组平均表现更好。不同课程、不同人群的改善幅度有差异。","2024 · 组间比较"],
      ["50 项研究","和自己之前比呢？","同一批员工训练后平均有所改善。熟悉测量任务也可能影响第二次表现。","2024 · 组内比较"]
    ]}
    choice="遇到分歧时，先练觉察、共情还是调节？"
    reason={<>想想上一次对话从哪句话开始变得困难。要是直到对方说“你怎么这么凶”才发现自己急了，可以先练觉察。如果早就知道自己急，却忍不住打断对方，可以练习暂停和重新开口。也可以对照<a href="#trio-exploration">四个维度</a>选一个动作。</>}
    columns={[["觉察","及时发现反应"],["共情","核对理解"],["调节与沟通","暂停后再谈"]]}
    rows={[
      ["遇到的事","听到一句催促","同事说进度危险","家人质疑分工"],
      ["原来的反应","脱口而出“知道了”","立刻建议加班","抢着解释"],
      ["留意信号","肩膀绷紧，语速变快","对方说“我担心的不是这个”","两人说话声越来越大"],
      ["试一个动作","先给感受取个名字","复述后等对方确认","约好再谈的时间"],
      ["可以怎么说","我有点慌，怕赶不及。","你最担心时间不够吗？","我们八点继续，好吗？"],
      ["记下什么","哪句话让我紧张","对方纠正了什么","何时重新开口"],
      ["怎样比较","这次发现得更早吗？","建议有跟着改变吗？","按约回来后能轮流说吗？"],
      ["如果没用","从身体变化开始记","改问开放问题","另约双方都能遵守的时间"]
    ]}
    source={<>以上是练习示例。想多试几种说法，可以看<Link prefetch={false} href={practice.href}>{practice.label}</Link>。练习不要求向别人透露测试分数。</>}
    question="练了一周，是否应该马上重测情商？"
    answer={<><b>先看原来做不到的动作，现在能不能做出来。</b>比如听到同事说“来不及了”，这次你问清了他担心后续维护，才去找合适的负责人。即使分数没变，这次谈话也多得到了一条有用的信息。</>}
    action={<>把下一次类似谈话也记下来，看看换个人、换个时间还能不能做到。想了解<a href="#eq-retest">何时值得重测</a>，可先核对近期压力和作答条件。自评反映你如何看待自己的表现，也可以问问对方这次有没有被听懂。</>}>
    <p>练习前先把目标说具体。“我要更有情商”很难核对，换成“下次听到异议，我能不能等对方说完再给建议”，谈完就有机会知道自己做到了哪一步。</p>
    <div><h3>{research.title}</h3>
      <p><a href={first.link.href}>{first.link.label}</a>{first.text.slice(first.link.label.length)}</p>
      <p>{second.text} <a href={second.link.href}>查看研究方法与局限</a></p>
    </div>
    <SelfReportBlocks block={{...plot,caption:"2024 年综述涵盖情绪智力、共情和情绪调节训练。圆点表示平均效应量，横线表示 95% 置信区间。两项分析的研究有重叠，数量不能相加。区间反映平均效应估计的不确定性，无法预测个人提分。"}} locale="zh"/>
    <p><b>{note.title}</b> {note.text} 阅读<a href="#eq-scoring">费马参考分</a>时，还要看它是怎样从自评答案换算来的。</p>
    <div><h3>{workshop.title}</h3><p>{workshop.caption}</p>
      <div className={s.trials}>{workshop.items.map(item=><article key={item.title}><h4>{item.title}</h4>
        <blockquote>{item.text}</blockquote><dl>{item.fields.map(f=><div key={f.label}><dt>{f.label}</dt><dd>{f.text}</dd></div>)}</dl>
      </article>)}</div>
    </div>
  </DecisionGuide>;
}

function PracticeEvidence({locale,score}:{locale:"zh-TW"|"en";score:React.ReactNode}){
  const [research,plot,note,workshop]=eqEditions[locale].chapters[11].blocks;
  const [first,second]=research.items;
  return <>
    <div><h3>{research.title}</h3>
      <p><a href={first.link.href}>{first.link.label}</a>{first.text.slice(first.link.label.length)}</p>
      <p>{second.text} <a href={second.link.href}>{second.link.label}</a></p>
    </div>
    <SelfReportBlocks block={plot} locale={locale}/>
    <p><b>{note.title}</b> {note.text} {score}</p>
    <div><h3>{workshop.title}</h3><p>{workshop.caption}</p>
      <div className={s.trials}>{workshop.items.map(item=><article key={item.title}><h4>{item.title}</h4>
        <blockquote>{item.text}</blockquote><dl>{item.fields.map(f=><div key={f.label}><dt>{f.label}</dt><dd>{f.text}</dd></div>)}</dl>
      </article>)}</div>
    </div>
  </>;
}

export function EqDecisionTw(){
  const chapter=eqEditions["zh-TW"].chapters[11];
  const practice=chapter.blocks[4].items[0];
  return <DecisionGuide heading="練習重點" intro={chapter.lead}
    cards={[
      ["58 項研究","訓練後有改變嗎？","研究者彙整不同課程的結果，既比較同一批人訓練前後的變化，也看訓練組和對照組之間的差距。","2019 · 情緒智力訓練"],
      ["27 項研究","和沒參加的人相比呢？","參加訓練的員工平均表現較好。課程和參加者不同，改善的幅度也有差異。","2024 · 組間比較"],
      ["50 項研究","和自己之前相比呢？","同一批員工在訓練後平均有所改善。第二次接受測驗時，對題目的熟悉程度也可能影響表現。","2024 · 組內比較"]
    ]}
    choice="意見不合時，先練習覺察、同理，還是調節情緒？"
    reason={<>回想上次談話從哪一句開始變得不順。如果聽到對方說「你怎麼這麼兇」才發現自己急了，可以先練習覺察。如果早就知道自己很急，卻還是忍不住插話，可以練習暫停，稍後再談。也可以對照<a href="#trio-exploration">四個面向</a>，挑一個動作來練習。</>}
    columns={[["覺察","及早發現反應"],["同理","確認自己聽懂了"],["調節與溝通","暫停後再談"]]}
    rows={[
      ["遇到的事","有人催你快一點","同事說進度快跟不上了","家人對分工有意見"],
      ["原本的反應","脫口而出「知道了啦」","馬上建議加班","搶著解釋"],
      ["留意訊號","肩膀繃緊，說話變快","對方說「我擔心的不是這個」","兩個人越講越大聲"],
      ["試一個動作","先說出自己的感受","用自己的話重述，等對方確認","約好繼續談的時間"],
      ["可以怎麼說","我有點慌，怕趕不上。","你最擔心時間不夠嗎？","我們八點繼續談，好嗎？"],
      ["記下什麼","哪句話讓我緊張","對方更正了什麼","幾點重新開口"],
      ["怎麼比較","這次有早一點察覺嗎？","我有跟著調整建議嗎？","依約回來後，能輪流說話嗎？"],
      ["如果沒用","從身體的變化開始記","改問「你最在意什麼？」","另約雙方都能配合的時間"]
    ]}
    source={<>表中是練習範例。想多試幾種說法，可以參考<Link prefetch={false} href={practice.href}>{practice.label}</Link>。練習時不需要告訴別人你的測驗分數。</>}
    question="練了一週，要馬上重做情商測驗嗎？"
    answer={<><b>先看看以前做不到的事，現在能不能做到。</b>同事說「來不及了」，你多問了一句，才知道他擔心的是交件後沒有人維護。這時就能找人接手。即使分數沒變，這次談話也讓你多知道一件重要的事。</>}
    action={<>記下下一次類似的對話，看看換個人或換個時間還能不能做到。想知道<a href="#eq-retest">何時值得重測</a>，先比較最近的壓力和作答環境。自評反映你怎麼看自己的表現，也可以問對方，這次有沒有覺得你聽懂了。</>}>
    <p>練習前，先把目標說清楚。「我想提高情商」很難核對。換成「下次聽到不同意見，我能不能等對方說完再給建議」，談完就能回想自己做到了哪一步。</p>
    <PracticeEvidence locale="zh-TW" score={<>解讀<a href="#eq-scoring">費馬參考分數</a>時，也要看它是怎麼從自評答案換算出來的。</>}/>
  </DecisionGuide>;
}

export function EqDecisionEn(){
  const chapter=eqEditions.en.chapters[11];
  const practice=chapter.blocks[4].items[0];
  return <DecisionGuide heading="Practice guide" intro={chapter.lead}
    cards={[
      ["58 studies","Did skills improve after training?","Researchers reviewed a range of courses. Some studies tracked changes in the same people over time. Others compared trainees with a control group.","2019 · Emotional intelligence training"],
      ["27 studies","How did trainees compare with others?","Employees who received training did better on average than those in the control groups. The size of the difference varied across programs and participants.","2024 · Between groups"],
      ["50 studies","How did people do the second time?","On average, employees improved from their own starting point. Familiarity with the task can also affect a second attempt.","2024 · Within groups"]
    ]}
    choice="Which skill would help most in a disagreement?"
    reason={<>Think back to the moment the conversation got difficult. If it took someone asking “Why are you snapping at me?” for you to notice your frustration, start with awareness. If you noticed it but kept interrupting, try taking a break and coming back. You can also use the <a href="#trio-exploration">four EQ dimensions</a> to pick a skill.</>}
    columns={[["Awareness","Catch your reaction"],["Empathy","Check your understanding"],["Regulation","Pause and return"]]}
    rows={[
      ["Situation","Someone rushes you.","A colleague says the project is behind.","A family member questions the split of chores."],
      ["Usual response","You snap, “I know.”","You suggest working late.","You jump in to defend yourself."],
      ["Signal","Your shoulders tense and you speed up.","They say, “That’s not what worries me.”","You both get louder."],
      ["Try this","Name the feeling.","Restate the concern and wait for a reply.","Agree on a time to return."],
      ["What to say","I feel anxious we’ll run out of time.","Is the deadline your biggest worry?","Can we pick this up at eight?"],
      ["Record","What set off the tension?","What did they correct?","When did you resume?"],
      ["Compare","Did you notice sooner?","Did your advice change?","Could you take turns when you came back?"],
      ["If it didn’t help","Start with a physical cue.","Ask an open question.","Find a time you can both keep."]
    ]}
    source={<>For more ways to respond, see <Link prefetch={false} href={practice.href}>{practice.label}</Link>. You can try these exercises without sharing your test scores.</>}
    question="Should I retake the EQ test after a week of practice?"
    answer={<><b>First check whether you can do something you used to find difficult.</b> This time, when a colleague says the project will run late, you ask a follow-up question. You learn they’re worried about maintenance after launch, so you find someone to take it on. You’ve learned something useful even if your score stays the same.</>}
    action={<>Record the next similar conversation. Can you do it again at a different time or with a different person? Consider your stress level and the conditions you took the test in when deciding <a href="#eq-retest">when to retest</a>. A self-report captures your own perspective. You can also ask whether the other person felt heard.</>}>
    <p>Make the goal specific enough to check. “I want to improve my EQ” is hard to assess after a conversation. “When someone disagrees, can I let them finish before I offer advice?” gives you a moment to look back on.</p>
    <PracticeEvidence locale="en" score={<>Check <a href="#eq-scoring">how FermatMind calculates your reference score</a> from your own ratings.</>}/>
  </DecisionGuide>;
}
