import Link from "next/link";
import type {ReactNode} from "react";
import {editions} from "@/content/tests/flagship/big5";
import {Accuracy} from "./Accuracy";
import {PercentileBoundary} from "./PercentileBoundary";
import {BandRuler} from "../flagship/sections/EditorialSlot";

export function BigFiveAccuracy({action,locale}:{action:ReactNode;locale:"zh"|"zh-TW"|"en"}){
  const {slots,more}=editions[locale];
  const data=slots[11];
  const [bias,validity]=more[11];
  if(locale==="en")return <Accuracy reading={{
    title:"Who do the 120,000 responses represent?",
    content:<>
      <p>Extraversion falls at the 28th percentile in the <Link href="/en/reports/samples/big5" prefetch={false}>public sample report</Link>. The model estimates that this score exceeds about 28% of scores in the reference group. The same answers could give a different rank in another group.</p>
      <p>{data.sample.text}</p>
      <p>Each dot compares one trait with that same trait in the reference group. Openness ranks at 38 and Conscientiousness at 43. Subtracting them won’t tell you that someone is five points more organized than curious.</p>
      <a href="#big5-scoring">Compare percentile ranks with linear scores</a>
    </>,chart:<BandRuler data={data}/>
  }} contrast={{
    title:"How different are the 30th and 31st percentiles?",
    content:<>
      <p>The lower band ends at 30 and the middle band starts at 31. Start with the sample score of 28, then select 30 and 31. Which move takes you farther along the scale?</p>
      <p><strong>From 28 to 30 you move two percentile points within one band.</strong> From 30 to 31 you move just one point and the label changes. The boundary makes the report easier to scan. It can’t tell you whether a difference exceeds measurement error.</p>
      <p>For a better picture of Extraversion, compare situations. You might happily lead a weekly meeting with familiar colleagues yet rarely strike up a conversation at a party where you know nobody.</p>
    </>,chart:<PercentileBoundary locale={locale}/>
  }} evidence={{
    title:"What do reliability and validity tell you about Big Five scores?",
    intro:<>You might consistently describe yourself as organized. To judge whether you deliver under tight deadlines, check your track record. The <a href="https://www.testingstandards.net/open-access-files.html">Standards for Educational and Psychological Testing</a> discuss measurement precision and the evidence for interpreting scores separately.</>,
    rows:[
      ["Internal consistency",<><strong>Do questions about the same facet reflect a common tendency?</strong> For example, do responses to several questions about persisting with a task generally agree?</>],
      ["Test–retest reliability",<><strong>How similar are scores when the same people take the test again?</strong> When comparing studies, check the interval between tests and whether conditions were similar.</>],
      ["Validity",<><strong>What independent evidence supports a particular interpretation?</strong> For example, does your Conscientiousness score line up with habits that people close to you have observed over time?</>]
    ],
    limits:<>Research on the Big Five model and IPIP-NEO questionnaires cannot establish reliability or validity for FermatMind’s own English and Chinese items. A reference sample helps locate a score but cannot establish an individual margin of error on its own. <Link href={validity.href} prefetch={false}>{validity.label}</Link></>
  }} repeat={{container:"article",
    title:"If my scores barely change, is my self-assessment accurate?",
    intro:<><strong>The same bias can affect both attempts.</strong> Answer as the person you wish you were each time and your results may be stable even when they differ from your everyday behavior. <Link href={bias.href} prefetch={false}>{bias.label}</Link>.</>,
    checks:[
      ["Were you picturing similar situations?",<>Check that both reports use the same scoring method and reference group. Then compare similar events. Chairing a meeting is different from talking with friends. Did someone ask you to speak? <a href="#big5-retest">When to retake the test</a></>],
      ["What do your colleagues remember?","Ask about recent discussions without an assigned chair. Who proposed an idea first? Who brought the suggestions together? Comparing specific memories tells you more than asking whether you’re outgoing."]
    ]
  }} decision={[data.limits.title,<>{data.limits.items.join(" ")} To choose someone for a task, look at how they planned the work and handled past delays.</>]} action={action}/>;
  if(locale==="zh-TW")return <Accuracy reading={{
    title:data.sample.title,
    content:<>
      <p><Link href="/zh-TW/reports/samples/big5" prefetch={false}>公開報告範例</Link>的外向性在第 30 百分等級。依參照模型估算，這次得分比參考組中約三成的人高。換一組人來比較，同樣的回答也可能落在不同位置。</p>
      <p>{data.sample.text}</p>
      <p>圖上的每個點都跟參考組的同一項特質比較。開放性 42、盡責性 39，不能把兩個數字相減，就說這個人的好奇心比按計畫做事的傾向多了三分。</p>
      <a href="#big5-scoring">比較百分等級和線性分數</a>
    </>,chart:<BandRuler data={data}/>
  }} contrast={{
    title:"第 30 和第 31 百分等級，個性差很多嗎？",
    content:<>
      <p>外向性在第 30 百分等級時，報告會顯示「偏低」，到了第 31 百分等級就會顯示「中間」。在圖上輪流點選 30、31，再點 28。哪兩個位置離得更遠？</p>
      <p><strong>從 30 到 28 差了兩個百分等級，仍在同一區間。</strong>從 30 到 31 只差一級，標籤卻變了。這條分界方便你查閱，光看有沒有跨過分界，無法判斷差距是否超出測量誤差。</p>
      <p>想了解自己的外向性，可以從場合看起。你可能很樂意主持熟悉團隊的例會，到了陌生的聚會卻很少主動找人聊天。兩種經驗都值得放進來看。</p>
    </>,chart:<PercentileBoundary locale={locale}/>
  }} evidence={{
    title:"五大人格測驗的信度和效度，分別看什麼？",
    intro:<>你每次都覺得自己做事很有條理，但要判斷時間緊迫時能不能按時交件，還得看實際紀錄。<a href="https://www.testingstandards.net/open-access-files.html">《教育與心理測驗標準》</a>分別討論測量的精確度和解讀分數所需的證據。</>,
    rows:[
      ["內部一致性",<><strong>同一面向的題目能共同反映一種傾向嗎？</strong>例如，幾題都在問能不能堅持完成任務，大家在這幾題的回答是否大致一致？</>],
      ["重測信度",<><strong>同一群人隔一段時間再答，前後結果有多接近？</strong>比較研究時，也要看兩次相隔多久、作答情況是否相近。</>],
      ["效度",<><strong>有哪些獨立證據支持這樣解讀分數？</strong>例如，盡責性分數和熟悉你的人長期觀察到的做事習慣是否相符？</>]
    ],
    limits:<>五大人格模型和 IPIP-NEO 問卷的研究無法直接證明費馬自編問卷的信效度。參照樣本能幫你了解相對位置，單靠這批資料還無法估計個人分數的誤差範圍。<Link href={validity.href} prefetch={false}>{validity.label}</Link></>
  }} repeat={{container:"article",
    title:"兩次分數接近，就表示自評很準嗎？",
    intro:<><strong>兩次回答也可能受到同一種偏誤影響。</strong>如果每次都想著「我應該怎麼做」，分數可能很穩定，卻跟日常表現有落差。<Link href={bias.href} prefetch={false}>了解自陳偏誤</Link></>,
    checks:[
      ["兩次想到的場合一樣嗎？",<>一次想到主持會議，另一次想到朋友聚會。比較兩份報告前，先確認計分方式和參照群體相同，再找幾次相似的場合，看看當時有沒有人指定你發言。<a href="#big5-retest">什麼時候適合重測？</a></>],
      ["同事看到的和你記得的一樣嗎？","請同事回想最近幾次沒指定主持人的討論。問問當時誰先提出想法、誰在整理意見，比請對方評價你「到底外不外向」更容易看出差異。"]
    ]
  }} decision={[data.limits.title,<>{data.limits.items.join("")}要找人負責一項任務，可以直接看對方過去怎麼安排進度、處理延期。</>]} action={action}/>;
  return <Accuracy reading={{
    title:data.sample.title,
    content:<>
      <p><Link href="/zh/reports/samples/big5" prefetch={false}>固定公开样张</Link>的外向性在第 30 百分位。按参照模型估算，这次得分高于参考组中约三成的人。换一组人作比较，同样的回答也可能落到别的位置。</p>
      <p>{data.sample.text}</p>
      <p>图里每个点都和参照组里的同一项比较。开放性 42、尽责性 39，不能把两数相减就说一个人比起按计划做事，多了三分好奇心。</p>
      <a href="#big5-scoring">核对参考百分位和线性分</a>
    </>,chart:<BandRuler data={data}/>
  }} contrast={{
    title:"第 30 和第 31 百分位，性格差别有多大？",
    content:<>
      <p>第 30 百分位落在偏低区，第 31 百分位进入中间区。请在图里来回点这两个刻度，再点 28。哪两个位置相隔更远？</p>
      <p><strong>从 30 到 28 相差两个百分点，分档没变。</strong>从 30 到 31 只差一个百分点，标签却变了。这条分档线方便查阅，单凭它无法判断差异是否超出测量误差。</p>
      <p>想了解外向性，可以再看具体场合。一个人愿意主持熟悉团队的例会，却很少主动和陌生人攀谈，这两件事都能帮你理解分数。</p>
    </>,chart:<PercentileBoundary locale={locale}/>
  }} evidence={{
    title:"大五人格测试的信度和效度，分别看什么？",
    intro:<>比如，你每次都把自己评为很有条理。要判断你在期限紧张时能否按时交付，还要看实际记录。<a href="https://www.testingstandards.net/open-access-files.html">《教育与心理测验标准》</a>把分数解释的依据和测量精度分开讨论。</>,
    rows:[["内部一致性",<><strong>同一侧面的题目能否共同反映一种倾向？</strong>比如，几道关于坚持完成任务的题，回答是否大体一致？</>],
      ["重测信度",<><strong>同一批人隔一段时间再答，前后结果有多一致？</strong>比较研究时还要看两次测量相隔多久，作答条件是否相近。</>],
      ["效度",<><strong>把分数解释为某种人格倾向，有哪些独立证据？</strong>例如，尽责性得分与熟悉你的人长期观察到的做事习惯是否相符？</>]],
    limits:<>大五模型和 IPIP-NEO 问卷的研究不能直接证明费马自编题本的信效度。参照样本能帮助定位得分，无法单独给出个人的误差范围。<Link href={validity.href} prefetch={false}>{validity.label}</Link></>
  }} repeat={{container:"article",
    title:"两次结果接近，就说明自评很准确吗？",
    intro:<><strong>一致的回答也可能带着同一种偏差。</strong>如果每次都按理想中的自己作答，分数可能很稳定，却和日常表现有距离。<Link href={bias.href} prefetch={false}>{bias.label}</Link></>,
    checks:[
      ["两次想的是同一种场合吗？",<>一次想到主持会议，另一次想到朋友聚会。先找几件相近的事，看看当时有没有人指定你发言，再决定<a href="#big5-retest">什么时候值得复测</a>。</>],
      ["同事看到的和你记得的一样吗？","请同事回想最近几次没有指定主持人的讨论。问问当时谁先提出方案、谁在整理意见，比请对方评价你“到底外不外向”更容易看清差别。"]
    ]
  }} decision={[data.limits.title,<>{data.limits.items.join("")}如果要选人负责一项任务，可以直接看对方以往怎样安排进度和处理延期。</>]} action={action}/>;
}
