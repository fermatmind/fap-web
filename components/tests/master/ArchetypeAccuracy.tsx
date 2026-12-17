import Link from "next/link";
import type {ReactNode} from "react";
import {Accuracy} from "./Accuracy";
import {Sensitivity} from "./Sensitivity";
import h from "../holland-flagship.module.css";

const manual="https://assets.website-files.com/5fc7fbb375805cc285353295/65d8ffa286160b97014347f7_PMAI_Manual_2021-1.pdf#page=22";

export function ArchetypeAccuracy({action,locale}:{action:ReactNode;locale:"zh"|"zh-TW"|"en"}){
  const tw=locale==="zh-TW",en=locale==="en";
  const ruler=<figure className={h.zhAccuracyFigure}>
      <strong>{en?"What happens if you raise one Explorer rating?":tw?"一題提高一級，探索者的分數會怎麼變？":"一题提高一档，探索者分数怎样变？"}</strong>
      <div className={h.zhAccuracyPlot} aria-hidden="true">
        <div className={h.zhAccuracyChange}><span>{en?"One step adds 6.25 points":tw?"一題提高一級　+6.25 分":"一题提高一档　+6.25 分"}</span></div>
        <div className={h.zhAccuracyScale}>{[62.5,68.75,75,81.25,87.5].map(score=>
          <div key={score} data-point={score===75?"from":score===81.25?"to":undefined}><i/><span>{score}</span></div>)}</div>
      </div>
      <figcaption>{en?"With the other three ratings held steady, Explorer rises from 75 to 81.25. The 6.25-point step tells you how the scale works. It cannot tell you the margin of error or give you a confidence interval.":tw?"其餘三題不變，探索者從 75 分升至 81.25 分。6.25 分是一題提高一級的換算結果，無法用來估計測量誤差或推算信賴區間。":"局部刻度 · 从 75 到 81.25 相隔一档。6.25 分是换算步长，不能用来估计测量误差或划定置信区间。"}</figcaption>
    </figure>;
  if(en)return <Accuracy reading={{
    title:"How precise is an Explorer score of 75?",
    content:<>
      <p>Explorer scores 75 in the <Link prefetch={false} href="/en/reports/samples/archetypes">fictional sample report</Link>. Each archetype has four items worth 4 to 20 points in total. Under the <a href="#trio-method">scoring rules</a>, a total of 16 converts to 75.</p>
      <p>Suppose the four ratings were 4, 4, 3 and 5. Change the third rating from 3 to 4 and the total rises to 17. The report now shows 81.25. Those two decimal places come from dividing the 0–100 scale into 16 equal steps.</p>
    </>,chart:ruler
  }} contrast={{
    title:"What if Sage and Explorer are close?",
    content:<>
      <p>In the sample, Sage scores 87.5, a lead of 12.5 points. Raise one Explorer rating by one step and the gap narrows to 6.25. Raise another by one step and the two scores tie.</p>
      <p><strong>Compare both motives in the same situation.</strong> Imagine doing research before opening a shop in an unfamiliar neighborhood. Are you drawn to understanding why foot traffic varies or to trying a new location firsthand? Both can appeal to you.</p>
      <p>If the highest and lowest of all 12 scores are within one step of each other, the report leaves the primary archetype open. Read the <a href="#profiles">full profile</a> to see which other descriptions fit just as well.</p>
    </>,chart:<Sensitivity title="Change Explorer ratings while Sage stays fixed" names={["Sage","Explorer"]} cases={[
      {label:"Sample",values:[87.5,75],explanation:"Sage totals 18 and Explorer totals 16, two steps apart."},
      {label:"Change one",values:[87.5,81.25],explanation:"Explorer now totals 17, just one step behind Sage."},
      {label:"Change two",values:[87.5,87.5],explanation:"Both totals reach 18. The tie illustrates the scoring rule."}
    ]}/>
  }} evidence={{
    title:"Can four consistent answers reveal a motive?",
    intro:"Four questions about chairing meetings could yield very consistent answers. You might love coordinating a group, or your job might require you to chair every meeting. Reliability concerns consistency. Validity concerns the evidence for a particular interpretation.",
    rows:[
      ["Internal consistency","Across a group of people, do ratings on the four items for one archetype tend to vary together? One person giving four identical answers cannot establish that."],
      ["Test–retest reliability","How stable are all 12 scores when the same group takes the test again under similar conditions? The time between tests and changes in responsibilities matter."],
      ["Construct validity","Both Sage and Explorer may enjoy learning. Can the items distinguish wanting to understand how something works from wanting to try it firsthand?"]
    ],limits:<>The <a href={manual}>PMAI manual</a> reports findings for that instrument. FermatMind developed its 48 items independently and scores them differently. PMAI findings cannot establish reliability or validity here. See the <a href="https://www.testingstandards.net/open-access-files.html">Standards for Educational and Psychological Testing</a>.</>
  }} repeat={{
    title:"Why did a different archetype come out on top this time?",
    intro:"Check the gap between your previous top two scores. If they were only one step apart, a couple of answers could reverse their order. Identify what changed and compare the circumstances of both attempts.",
    checks:[
      ["Recent memories",<>If you just chaired a meeting, you may easily recall assigning tasks. Think back to two ordinary meetings. Did you volunteer to organize the work then, too?</>],
      ["New responsibilities",<>Mentoring a new hire in the past three months may have given you more chances to coordinate. Compare <a href="#contexts">different stages of your life</a> and recall a time you stepped in without being asked.</>]
    ]
  }} decision={["Would I make a good team lead?",<>Bring the report and a record of who did what on a project to a colleague. Ask what helped and which decisions left them out. A high Ruler score alone cannot establish leadership ability. Each score stands alone and represents neither a share of your personality nor a percentile. Use the report for reflection and communication practice. It cannot support clinical diagnosis, hiring decisions, job assignments or judgments about partner compatibility.</>]} action={action}/>;
  if(tw)return <Accuracy reading={{
    title:"探索者得 75 分，分數可以細分到什麼程度？",
    content:<>
      <p><Link prefetch={false} href="/zh-TW/reports/samples/archetypes">虛構的報告範例</Link>中，探索者得了 75 分。每個原型各有四題，合計最低 4 分、最高 20 分。依<a href="#trio-method">計分方式</a>換算，四題合計 16 分就會得到這個結果。</p>
      <p>假設四題分別選了 4、4、3、5，把第三題從 3 改成 4，合計就會變成 17 分，報告上顯示 81.25 分。之所以出現小數點後兩位，是因為 0 到 100 分之間等分成 16 格。</p>
    </>,chart:ruler
  }} contrast={{
    title:"智者和探索者分數接近，先看哪一個？",
    content:<>
      <p>範例中智者得了 87.5 分，比探索者多 12.5 分。把探索者的一題提高一級，差距就縮小到 6.25 分。再把另一題提高一級，兩項就會並列。</p>
      <p><strong>分數接近時，用同一件事比較兩種動機。</strong>例如，你打算去不熟悉的商圈開店，事前查了很多資料。你想弄懂人潮為什麼會變化，還是想親自到沒去過的街區試試？兩種期待可以同時存在。</p>
      <p>只有十二項的最高分和最低分相差不超過一級時，報告才不指定主原型。這時先看<a href="#profiles">整體分布</a>，只看第一名容易漏掉同樣符合你的描述。</p>
    </>,chart:<Sensitivity title="智者分數固定 · 試改探索者的答案" names={["智者","探索者"]} cases={[
      {label:"原始範例",values:[87.5,75],explanation:"智者四題合計 18 分，探索者合計 16 分，相差兩級。"},
      {label:"改一題",values:[87.5,81.25],explanation:"探索者四題合計提高到 17 分，兩項只差一級。"},
      {label:"改兩題",values:[87.5,87.5],explanation:"探索者四題合計也達到 18 分，兩項並列。這裡只示範分數換算。"}
    ]}/>
  }} evidence={{
    title:"四題的回答很一致，就能看出動機嗎？",
    intro:"假如四題都問你是否主持會議，答案可能很一致，卻很難分辨你喜歡統籌，還是工作要求你主持。信度關心測量結果是否一致，效度則關心有哪些證據支持你對分數的解讀。",
    rows:[
      ["內部一致性","比較一群受測者的作答時，同一原型的四題得分是否相關？單憑一個人的四個答案，即使全選同一項，也無法估算內部一致性。"],
      ["再測信度","同一群人在相近的情況下重測，十二項分數有多穩定？還要看兩次相隔多久、期間的生活角色有沒有改變。"],
      ["建構效度","智者和探索者都可能喜歡新知。要把分數解讀成兩種傾向，得檢驗題目能否區分追問原理和親身嘗試。"]
    ],limits:<><a href={manual}>PMAI 技術手冊</a>提供該量表的研究資料。費馬 48 題是獨立編寫的問卷，題目與計分方式不同，無法沿用 PMAI 的信效度結論。<a href="https://www.testingstandards.net/open-access-files.html">查閱教育與心理測驗標準</a></>
  }} repeat={{
    title:"為什麼重測後排在第一的原型變了？",
    intro:"先看上次分數最高的兩項。如果原本只差一級，一兩題的答案改變就可能讓名次對調。找出哪些答案變了，再比較兩次作答時想到的經驗。",
    checks:[
      ["回想了哪些場合？","剛主持完一場會議，很容易想起自己安排分工的片段。再回想兩次平常的例會，看看自己是不是也常主動分配工作。"],
      ["最近的角色有變嗎？",<>如果近三個月開始帶新人，統籌的機會可能跟著增加。對照<a href="#contexts">不同階段的經驗</a>，找一次沒有人要求、你卻主動接手的例子。</>]
    ]
  }} decision={["適合帶團隊嗎？",<>帶著報告和一次分工紀錄，請同事指出哪些安排有幫助、哪些決定讓他沒機會參與。統治者分數高，無法證明領導能力。各項分數獨立計算，不代表人格占比或百分等級。報告適合自我觀察和溝通練習，不能用於臨床診斷、招募篩選、職務分配或判斷伴侶是否適合。</>]} action={action}/>;
  return <Accuracy reading={{
    title:"探索者得 75 分，能精确到哪一步？",
    content:<>
      <p><Link prefetch={false} href="/zh/reports/samples/archetypes">虚构样张</Link>里的探索者得了 75 分。每个原型有四道题，合计最低 4 分，最高 20 分。按<a href="#trio-method">计分规则</a>，合计 16 分就能得到这个结果。</p>
      <p>假设四题选了 4、4、3、5，把第三题从 3 改到 4，合计变成 17 分，报告就会显示 81.25 分。小数点后有两位，是因为量尺从 0 到 100 分成了 16 个相等的间隔。</p>
    </>,chart:ruler
  }} contrast={{
    title:"智者和探索者分数接近，先看哪个？",
    content:<>
      <p>样张里，智者得 87.5 分，比探索者高 12.5 分。假如把探索者的一题提高一档，两者就只差 6.25 分。再提高另一题一档，两者就会并列。</p>
      <p><strong>分数靠近时，把两种动机放回同一件事里。</strong>比如去陌生街区开店，你查了很多资料。吸引你的是弄清客流为何变化，还是去一条没走过的街上试试？两种期待可以同时出现。</p>
      <p>如果十二项最高和最低只差一档或完全相同，先看<a href="#profiles">整张分布</a>。只凭排在第一位的名字，很容易漏掉同样符合你的描述。</p>
    </>,chart:<Sensitivity title="智者保持不变 · 探索者改答演示（分）" names={["智者","探索者"]} cases={[
      {label:"原样张",values:[87.5,75],explanation:"四题合计分别为 18 和 16，智者高两档。"},
      {label:"改一题",values:[87.5,81.25],explanation:"探索者合计升到 17，两项只差一档。"},
      {label:"改两题",values:[87.5,87.5],explanation:"探索者合计也达到 18，两项并列。这里只演示换算关系。"}
    ]}/>
  }} evidence={{
    title:"四道题回答得很一致，就能看清动机吗？",
    intro:"假如四道题都问你是否主持会议，答案可能很一致，却很难分清你喜欢统筹，还是工作要求你主持。信度关注测量结果的一致性，效度关注证据能支持哪些解释。",
    rows:[
      ["内部一致性","在一组受测者中，同一原型的四道题得分是否相关？一个人四题都选了同一档，算不出这个指标。"],
      ["重测信度","同一批人在相近条件下再次作答，十二项分数有多稳定？需要知道两次间隔多久，期间生活角色有没有改变。"],
      ["构念效度","智者和探索者都可能喜欢新知识。要把分数解释成两种倾向，需要检验题目能否区分追问原理和亲身尝试。"]
    ],limits:<><a href={manual}>PMAI 技术手册</a>提供了该量表的研究数据。费马 48 题独立编写，题目和计分规则不同，不能沿用 PMAI 的信效度结论。<a href="https://www.testingstandards.net/open-access-files.html">查阅《教育与心理测量标准》</a></>
  }} repeat={{
    title:"复测时，为什么换了一个领先原型？",
    intro:"回看上次得分靠前的两项。假如本来就只差一档，一两道题的变化就可能改变排序。先找出具体改变的回答，再比较两次作答的经历。",
    checks:[
      ["回忆的范围",<>刚主持完一次会议，你可能特别容易想起自己分配任务的片段。再想两次普通会议，看看平时是否也常主动安排分工。</>],
      ["角色的变化",<>如果近三个月刚开始带新人，统筹的机会也会增加。对照<a href="#contexts">不同阶段的经历</a>，找一次没有职责要求时自己主动接手的例子。</>]
    ]
  }} decision={["适合带团队吗？",<>带上报告和一次分工记录，请同事指出哪些安排帮到了他、哪些决定让他没机会参与。统治者高分不能证明带队能力。报告适合自我观察和沟通练习，不能用于临床诊断、招聘筛选、岗位分配或判定伴侣是否合适。</>]} action={action}/>;
}
