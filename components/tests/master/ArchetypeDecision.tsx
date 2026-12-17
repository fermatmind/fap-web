import { archetypeContent } from "@/content/tests/flagship/jung-test";
import Link from "next/link";
import {jung,sample,sources} from "@/content/tests/flagship/jung-test/zh";
import {archetypeVisuals} from "../flagship/sections/ArchetypeVisuals";
import {DecisionGuide} from "./DecisionGuide";
import s from "./decisionGuide.module.css";

export function ArchetypeDecision(){
  const chapter=jung.chapters[3];

  return <DecisionGuide
    intro={<>十二原型按动机分为稳定与秩序、独立与探索、变革与突破、归属与联结四组，每组三个。一次决定可以同时满足几种需要。比如一位读者想让周末书屋晚上也开门，你答应留下来，是为了弄清需求、试试新时段，还是因为相信他会来？</>}
    cards={[
      ["87.5 分","智者 · 想弄清原因","同意先开一次夜场，看看读者来不了的原因究竟是时间太早，还是消息没传到。","公开样张 · 独立与探索"],
      ["75 分","探索者 · 想亲自试试","想到夜场可能遇见白天见不到的人，你就愿意留下来，看看会发生什么。","公开样张 · 独立与探索"],
      ["18.75 分","天真者 · 愿意先相信","读者说会来，你愿意相信他。哪怕最后只有两个人，也可以各带一本书赴约。","公开样张 · 独立与探索"]
    ]}
    choice="三个人都留下来开夜场，怎样听出动机的差别？"
    reason={<>先问“如果只来了一个读者，你还愿意再开一次吗？”再听对方讲原因。下面把同一晚的经历分别从三个角度读一遍。一个人也可能同时认同其中两列，甚至在活动结束后改变想法。</>}
    columns={[["智者","想弄懂原因"],["探索者","想接触新体验"],["天真者","愿意相信约定"]]}
    rows={[
      ["最先问","为什么想晚上来？","晚上会遇见谁？","周五见，好吗？"],
      ["准备什么","两条访谈问题","一条新的回家路线","答应带来的那本书"],
      ["期待","找到真正的障碍","碰到意料外的事","两个人都赴约"],
      ["只来一人","想问清他白天的作息","想听听他的夜班生活","庆幸没有让他白跑"],
      ["没人来","查通知是否送达","换一天再试","先问是不是临时有事"],
      ["最遗憾","没弄清原因","没有机会走访","没有守住承诺"],
      ["另一种解释","只是负责写总结","只是轮到值班","只是不方便拒绝"],
      ["再问一句","没人要总结还会查吗？","可以换班还会来吗？","可以婉拒还会答应吗？"]
    ]}
    source={<>这是虚构的书屋场景。对照<a href="#trio-exploration">十二种角色描述</a>时，先听当事人怎么说。仅凭一个行为，很难知道他在意什么。</>}
    question="同组的三个原型，分数要加起来吗？"
    answer={<><b>不用。费马 48 题分别计算十二项分数。</b>在<Link href={sample} prefetch={false}>公开样张</Link>里，智者和探索者都靠前，天真者却是 18.75 分。把三项合成一个总分，就看不出同组的这些差别。</>}
    action={<>回想一件自己主动做过的事，写下最希望保留的结果。再对照<a href="#profiles">样张里的分数和排序</a>，看看同组的另一种动机能不能解释它。每个角色怎样换算分数，可以看<a href="#trio-method">四题计分示例</a>。</>}>
    <p>这三个数字来自同一份虚构答卷，书屋里的选择用来说明角色之间的差别。分数低的人也可能赴约，只是促使他出门的原因更接近前两种。</p>
    <div><h3>为什么用两对问题来读四组动机？</h3>
      <p>{chapter.lead.slice(0,chapter.lead.indexOf("这两组"))}</p>
      <p>这里借用了<a href={sources[2].href}>{sources[2].label}</a>中的品牌叙事框架，方便比较不同愿望。图上的两端可以同时吸引你。关于这套框架能解释什么，可以看<a href="#jung-evidence">理论和测量证据的区别</a>。</p>
    </div>
    <Scenes locale="zh"/>
  </DecisionGuide>;
}

function Scenes({locale}:{locale:keyof typeof archetypeContent}){
  const chapter=archetypeContent[locale].jung.chapters[3];
  const {ArchetypeVisual}=archetypeVisuals(locale);
  return <>
    <ArchetypeVisual type="archetypePlot" view="classificationMatrix"/>
    {chapter.blocks.map(group=>group.type==="cards"&&<div key={group.title} className={s.bookshop} data-career-group="scene">
      <h3>{group.title}</h3>
      <ul>{group.items.map(item=><li key={item.title}><h3>{item.title}</h3><strong>{item.badge}</strong><p>{item.text}</p></li>)}</ul>
    </div>)}
  </>;
}

export function ArchetypeDecisionTw(){
  const {sample,sources}=archetypeContent["zh-TW"];
  return <DecisionGuide heading="觀察重點"
    intro={<>十二原型依動機分成穩定與秩序、獨立與探索、變革與突破、歸屬與聯結四組，每組三個。一次決定可能同時滿足幾種需要。假設有位讀者希望週末書屋晚上也開放，你答應留下來，是想弄清楚他的需求、試試新時段，還是相信他會赴約？</>}
    cards={[
      ["87.5 分","智者 · 想弄清楚原因","你提議先試辦一次夜間開放，了解讀者平常沒來，是因為關門太早，還是沒收到消息。","公開範例 · 獨立與探索"],
      ["75 分","探索者 · 想親自試試","想到晚上可能會遇見白天見不到的人，你就願意留下來，看看會發生什麼事。","公開範例 · 獨立與探索"],
      ["18.75 分","天真者 · 願意先相信","讀者說會來，你願意相信他。就算最後只有你們兩個，也可以各帶一本書來分享。","公開範例 · 獨立與探索"]
    ]}
    choice="三個人都願意留下來，怎麼聽出動機的差別？"
    reason="先問「如果只來了一位讀者，你還願意再開放一晚嗎？」再聽對方說理由。下面從三個角度看同一晚的經驗。你可能同時認同其中兩欄，也可能在活動結束後改變想法。"
    columns={[["智者","想了解原因"],["探索者","期待新體驗"],["天真者","相信對方會赴約"]]}
    rows={[
      ["最先問","為什麼想晚上來？","晚上會遇到誰？","週五見，好嗎？"],
      ["準備什麼","兩個訪談問題","一條新的回家路線","答應帶來的那本書"],
      ["期待的結果","找出真正的困難","遇到意料之外的事","兩個人都來赴約"],
      ["只來一人","想問他白天的作息","想聽聽他的夜班生活","慶幸沒讓他白跑一趟"],
      ["沒人來","確認通知有沒有送到","換一天再試","先問是不是臨時有事"],
      ["最可惜的事","沒弄清楚原因","沒機會認識新朋友","沒能守約"],
      ["另一種解釋","只是負責寫活動紀錄","只是剛好輪到我值班","只是不方便拒絕"],
      ["再問一句","不用寫紀錄還會追問嗎？","能換班的話還會來嗎？","可以婉拒還會答應嗎？"]
    ]}
    source={<>這是虛構的書屋情境。對照<a href="#trio-exploration">十二種角色描述</a>時，先聽當事人怎麼說。光看一個動作，很難知道他在意什麼。</>}
    question="同組的三個原型，分數要加起來嗎？"
    answer={<><b>不用。費馬 48 題分別計算十二項分數。</b>在<Link prefetch={false} href={sample}>公開範例</Link>裡，智者和探索者都排在前面，天真者卻只有 18.75 分。把三項加總，反而看不出同組裡的差異。</>}
    action={<>回想一件自己主動做過的事，寫下最希望保留的結果。再對照<a href="#profiles">範例報告的分數與排序</a>，看看同組的另一種動機能不能解釋這個決定。想知道各項分數怎麼換算，可以看<a href="#trio-method">四題計分範例</a>。</>}>
    <p>這三個分數來自同一份虛構答卷，書屋的例子用來說明角色之間的差別。天真者分數低的人也可能赴約，出門的理由或許更接近前兩種。</p>
    <div><h3>怎麼用兩組問題看懂四組動機？</h3>
      <p>假設你和鄰居把一間閒置教室改成週末書屋。遇到難題，你想讓書屋照常運作，還是改變原來的做法？你想自己摸索，還是讓大家都能參與？</p>
      <p>這裡借用<a href={sources[2].href}>{sources[2].label}</a>的品牌敘事架構來比較不同的期待。圖上的兩端可能同時吸引你。想了解這套架構能解釋什麼，可以看<a href="#jung-evidence">理論與測量證據的差別</a>。</p>
    </div>
    <Scenes locale="zh-TW"/>
  </DecisionGuide>;
}

export function ArchetypeDecisionEn(){
  const {sample,sources}=archetypeContent.en;
  return <DecisionGuide heading="What to notice"
    intro={<>The twelve archetypes fall into four groups of three by motivation. The groups are stability and order, independence and exploration, change and breakthrough, and belonging and connection. One choice can meet several needs. A reader asks if your weekend reading room could stay open later. Do you agree because you want to understand the need, try new hours or trust the reader to show up?</>}
    cards={[
      ["87.5","Sage · Find the reason","You agree to try one evening to find out what keeps readers away. Do you close too early, or did people miss the announcement?","Sample · Independence and exploration"],
      ["75","Explorer · Try it yourself","The chance to meet someone you’d never see during the day makes you curious enough to stay and see what happens.","Sample · Independence and exploration"],
      ["18.75","Innocent · Take someone at their word","The reader says they’ll come, and you believe them. Even if it’s just the two of you, you can each bring a book to share.","Sample · Independence and exploration"]
    ]}
    choice="Three volunteers agree to stay late. What would you listen for?"
    reason="Ask each person, “Would you open again if only one reader came?” Then listen to the reason. The columns below describe three ways of looking at the same evening. You might recognize yourself in two columns or change your mind after the event."
    columns={[["Sage","Understand why"],["Explorer","Try something new"],["Innocent","Trust a promise"]]}
    rows={[
      ["First question","Why do evenings work better?","Who might we meet?","See you Friday?"],
      ["Preparation","Two interview questions","A new route home","The book I promised to bring"],
      ["What I hope for","To find the real obstacle","A surprise","We both show up"],
      ["One reader comes","I ask about their daytime routine.","I’m curious about life on the night shift.","I’m glad they didn’t make the trip for nothing."],
      ["Nobody comes","I check if the notice got through.","I try another evening.","I ask if something came up."],
      ["Biggest regret","I never found out why.","I missed a chance to meet someone.","I didn’t keep my word."],
      ["Another explanation","I had to write the report.","It was my shift.","I found it hard to say no."],
      ["Follow-up","Would you still ask without a report to write?","Would you come if you could swap shifts?","Would you agree if it felt easy to decline?"]
    ]}
    source={<>This reading room is fictional. When comparing the <a href="#trio-exploration">twelve archetype descriptions</a>, listen to the person’s own account. A single action rarely tells you what mattered most to them.</>}
    question="Should I add the three scores in each group?"
    answer={<><b>No. FermatMind’s 48 items yield twelve separate scores.</b> In the <Link prefetch={false} href={sample}>sample report</Link>, Sage and Explorer rank near the top, while Innocent scores 18.75. A group total would hide the stronger pull of understanding the problem and trying something firsthand.</>}
    action={<>Recall something you volunteered to do. Write down the outcome you most wanted to keep. Look at the <a href="#profiles">sample scores and rankings</a> and ask whether another motive in the same group could explain your choice. The <a href="#trio-method">four-item scoring example</a> shows how each score is calculated.</>}>
    <p>All three scores come from one fictional profile. The reading room illustrates how the motives differ. Someone with a low Innocent score might still show up because one of the other two motives matters more to them.</p>
    <div><h3>How can two questions help you explore four groups of motives?</h3>
      <p>Imagine turning an unused classroom into a weekend reading room with your neighbors. When problems arise, would you keep things running as usual or change how they work? Would you explore on your own or bring everyone together?</p>
      <p>The diagram borrows a framework for brand storytelling from <a href={sources[2].href}>{sources[2].label}</a>. You may feel drawn to both ends of an axis. To see what the framework can explain, compare <a href="#jung-evidence">theory and measurement evidence</a>.</p>
    </div>
    <Scenes locale="en"/>
  </DecisionGuide>;
}
