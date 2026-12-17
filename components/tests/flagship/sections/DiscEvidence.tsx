import type {ReactNode} from "react";
import {Accuracy} from "../../master/Accuracy";
import {Sensitivity} from "../../master/Sensitivity";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { DiscChapter, DiscFlagshipContent } from "@/content/tests/flagship/schema";
import { evidenceGuide } from "@/content/tests/flagship/disc/evidenceGuide";
import { Plot } from "./EditorialSvg";


function StudyDesign({ labels, caption }: { labels: readonly string[]; caption: string }) {
  const [group, first, second] = labels;
  return <figure data-flagship-chart="evidence-scope">
    <Plot width={320} height={88} label={group + " · " + first + " / " + second}>
      <path d="M160 28V42H78V55M160 42H242V55" fill="none" stroke="#709488" strokeWidth="1.5"/>
      <rect x="80" y="1" width="160" height="30" rx="8" fill="#164537"/>
      <text x="160" y="21" textAnchor="middle" style={{fill:"#fff"}}>{group}</text>
      {[first, second].map((name, i) => <g key={name} transform={`translate(${i*164} 55)`}>
        <rect width="154" x="1" height="31" rx="7" fill={i ? "#f8e4c4" : "#cbe5da"}/>
        <text x="78" y="20" textAnchor="middle">{name}</text>
      </g>)}
    </Plot>
    <figcaption>{caption}</figcaption>
  </figure>;
}

export function DiscEvidence({ chapter, copy, action }: { action: ReactNode; chapter: DiscChapter; copy: DiscFlagshipContent }) {
  const { locale, hero } = copy;
  const words = evidenceGuide[locale];
  const studies = chapter.blocks.find(b => b.type === "evidenceScope");
  const note = chapter.blocks.find(b => b.type === "note");
  const references = chapter.blocks.find(b => b.type === "readingList");
  if (!studies || !note || !references) throw new Error("Incomplete DISC evidence chapter");

  if(locale==="zh-TW")return <Accuracy reading={{
    title:"兩份 DISC 報告的分數能直接比較嗎？",
    content:<>
      <p>假設你常主動提案，也常邀請別人發表意見。兩個選項只能選一個時，你得挑出比較像自己的做法。逐題評估頻率時，兩題都能選「經常」。前者看你更傾向哪一種，後者允許兩項同時得高分。</p>
      <p><a id="disc-reference-2" href={studies.items[0].source.href}>{studies.items[0].source.label}<ArrowUpRight size={15} className="inline" aria-hidden/></a>請同一群大學生完成兩種版本的 DISCUS，發現結果並不等同。以前做過成對選擇題的人，不能把當時的選擇次數和這次的頻率分數相減來衡量進步幅度。</p>
      <a href="#questionnaire-method">看費馬 DISC 60 題怎麼計分</a>
    </>,chart:<StudyDesign labels={words.diagrams[0]} caption="103 名大學生各自完成自比式和常模式兩種 DISCUS 問卷。兩次作答的人相同，作答方式不同。"/>
  }} contrast={{
    title:"只改一題，為什麼報告的解讀就變了？",
    content:<>
      <p><Link prefetch={false} href={hero.secondaryCta.href}>公開報告範例</Link>中，D 是 83.3 分，I 是 78.3 分，兩項差 5 分，報告會<a href="#disc-examples">一起解讀這兩種行為</a>。例如，開會時你既會提出交件期限，也會問大家能不能如期完成。</p>
      <p>保持 I 不變，把一道 D 正向題的答案提高一級，D 的原始分數就從 65 變成 66，換算後是 85 分。兩項差距擴大到約 6.7 分，超過了<a href="#questionnaire-reading-scope">一起解讀的範圍</a>。</p>
      <p><strong>6.25 分是報告決定怎麼解讀的分界。</strong>單靠這條線無法估計測量誤差，也無法證明你的溝通習慣突然改變了。</p>
    </>,chart:<Sensitivity title="D 和 I 的頻率分數 · 改答示範（0–100 分）" names={["D · 推進處理","I · 表達帶動"]} cases={[
      {label:"原始範例",values:[83.3,78.3],explanation:"相差 5 分，報告會一起解讀 D 和 I。"},
      {label:"D 降低一級",values:[81.7,78.3],explanation:"用四捨五入前的分數計算，相差約 3.3 分，兩項仍一起解讀。"},
      {label:"D 提高一級",values:[85,78.3],explanation:"相差約 6.7 分，報告單獨解讀最高分的 D。I 的分數沒有變。"}
    ]}/>
  }} evidence={{
    title:"反過來問，測驗就會更準嗎？",
    intro:<><a href={studies.items[1].source.href}>{studies.items[1].source.label}<ArrowUpRight size={15} className="inline" aria-hidden/></a>分析了 700 人填寫的疲勞問卷。20 題中，一半問疲勞，一半問精力。研究沒有發現反向措辭能防止作答偏誤。評估行為問卷時，可以分開看三種證據。</>,
    rows:[
      ["信度","同一群人在相似的團隊情境下重測，四項分數有多穩定？要估計誤差，還需要知道兩次相隔多久，以及參與者的背景。"],
      ["效度","想知道 D 能不能反映誰比較常提案，可以對照會議紀錄。要預測能否如期交件，還得另外追蹤任務完成情況。"],
      ["常模","想知道自己比多少人更常主動發起討論，得先了解參照族群和分數分布。83.3 分不能當成百分等級。"]
    ],limits:<><span id="questionnaire-references">兩項研究分別使用 DISCUS 和 MFI-20。</span><a id="disc-reference-1" href={references.references[0].href}>Wiley 的產品研究</a>與<a id="disc-reference-3" href={references.references[2].href}>四種動物的課堂活動</a>也無法證明費馬 DISC60 的準確性。這份測驗目前沒有可公開報告的代表性常模、信度係數或工作績效預測資料。</>
  }} repeat={{
    title:"重測時，怎麼分辨是習慣變了，還是作答情境不同？",
    intro:"先回想兩次答題時想到的經驗。帶新同事時，你可能每天都要安排進度。換到熟悉業務的團隊後，大家各自負責一部分，你主動分工的機會也少了。",
    checks:[
      ["看清楚題目問的是哪個行為",studies.items[1].limit],
      ["找兩次相似的交接",<span key="handoff" id="disc-practice-heading">花 3 分鐘讀範例，5 分鐘回想兩次交接，8 分鐘改寫一句指示，最後用 4 分鐘請接手的人說明誰負責、要交什麼、何時交件、怎樣才算完成。</span>]
    ]
  }} decision={["怎麼知道交接有沒有改善？",<>用一週試一種問法。想聽到顧慮，就問「哪一步最可能要重做？」記下提前發現的風險。想減少遺漏，就問「週五的清單會包含哪些內容？」比較難度相近的任務，記錄缺項和追問次數，另外註明需求變更或材料延誤。<a href="#disc-cooperation">對照團隊溝通情境</a></>]} action={action}/>;
  if(locale==="zh")return <Accuracy reading={{
    title:"两份 DISC 报告的分数能直接比较吗？",
    content:<>
      <p>假如你既常提方案，也常邀请别人发表意见，成对选择时只能选一个更像自己的做法。逐项回答频率题时，两项都可以选“经常”。前一种问你更倾向哪一个，后一种允许两项同时得高分。</p>
      <p><a href={studies.items[0].source.href}>Martinussen 等（2001）<ArrowUpRight size={15} className="inline" aria-hidden/></a>让同一批大学生完成两种版本的 DISCUS，发现结果并不等价。如果你以前做过成对选择题，用当时的选择次数和这次的频率分相减，算不出自己进步了多少。</p>
      <a href="#questionnaire-method">核对费马 60 题的计分方式</a>
    </>,chart:<StudyDesign labels={words.diagrams[0]} caption="103 名大学生分别完成自比式和常模式 DISCUS。两份答卷来自同一批人，作答方式不同。"/>
  }} contrast={{
    title:"只改一题，报告为什么换了一种说法？",
    content:<>
      <p><Link prefetch={false} href={hero.secondaryCta.href}>公开样张</Link>里，D 为 83.3 分，I 为 78.3 分。两项相差 5 分，报告会一起解读。比如开会时，你既会提出截止时间，也会询问大家能否按时完成。</p>
      <p>保持 I 不变，把一道 D 正向题的答案提高一档，D 从 65 个原始分升至 66，换算后为 85 分。两项差距扩大到约 6.7 分，跨过了<a href="#questionnaire-reading-scope">一起解读的界线</a>。</p>
      <p><strong>6.25 分是报告的写法分界。</strong>它没有告诉你分数可能偏离多少，也不能证明你突然改变了沟通习惯。</p>
    </>,chart:<Sensitivity title="D 与 I 的频率分 · 改答演示（0–100）" names={["D · 推进处理","I · 表达带动"]} cases={[
      {label:"原样张",values:[83.3,78.3],explanation:"相差 5 分，两项一起解读。"},
      {label:"D 降一档",values:[81.7,78.3],explanation:"按未取整分数计算，相差约 3.3 分，两项仍一起解读。"},
      {label:"D 升一档",values:[85,78.3],explanation:"相差约 6.7 分，报告单独解读最高项 D，I 的读数保持不变。"}
    ]}/>
  }} evidence={{
    title:"反向提问能让测试更准吗？",
    intro:<><a href={studies.items[1].source.href}>van Sonderen 等（2013）<ArrowUpRight size={15} className="inline" aria-hidden/></a>分析了 700 人的疲劳问卷。20 题里一半问疲劳，一半问精力。研究没有发现反向措辞能防止作答偏差。判断一份行为问卷的质量，还要分别看三类证据。</>,
    rows:[
      ["信度",<>同一批人在相近的团队情境中再次作答，四项分数有多稳定？要估计误差，还需要知道复测间隔和样本特征。</>],
      ["效度",<>想用 D 解释谁更常提出方案，可以对照会议记录。要预测交付表现，还得另看任务完成情况。</>],
      ["常模",<>要说自己比多少人更常主动发起讨论，需要知道参照人群和他们的分数分布。83.3 分不能当作百分位。</>]
    ],limits:"两项研究分别使用 DISCUS 和 MFI-20。费马 DISC60 目前没有可公开报告的代表性人群常模、信度系数或工作绩效预测数据。"
  }} repeat={{
    title:"复测时，怎样分清习惯变化和答题差异？",
    intro:"先核对两次想的是哪段经历。带新同事时，你可能每天安排进度。加入熟悉业务的团队后，大家各自负责一段，你主动分工的机会也随之减少。",
    checks:[
      ["读清行为方向",<>看到“计划突然改变时，我会等别人指明下一步”，按自己等待指示的频率作答。系统会处理反向计分。</>],
      ["找两次相似的交接",<>用 3 分钟读样张，5 分钟回想两次交接，8 分钟改写一句指令，最后用 4 分钟请接手人复述谁来做、交什么、何时交、怎样算完成。</>]
    ]
  }} decision={["怎样知道交接真的改进了？",<>用一周试一种问法。想听到顾虑，就问“哪一步最可能返工”，记下提前发现的风险。想减少遗漏，就问“周五的清单会包含哪些内容”，比较相似任务的缺项和追问次数。<a href="#disc-cooperation">对照团队沟通场景</a></>]} action={action}/>;

  return <Accuracy reading={{
    title:"Can you compare scores from two different DISC tests?",
    content:<>
      <p>You might often put forward a plan and often invite others to challenge it. A paired choice asks which sounds more like you. With separate frequency ratings you can choose “Often” for both. The first format asks you to prioritize one behavior, while the second allows two high scores.</p>
      <p><a id="disc-reference-2" href={studies.items[0].source.href}>{studies.items[0].source.label}<ArrowUpRight size={15} className="inline" aria-hidden/></a> found that two versions of DISCUS gave different results for the same students. {studies.items[0].limit}</p>
      <a href="#questionnaire-method">How FermatMind scores the 60 questions</a>
    </>,chart:<StudyDesign labels={words.diagrams[0]} caption="The same 103 undergraduates completed both versions of DISCUS. The ipsative version compared tendencies within each person. The normative version rated each tendency separately."/>
  }} contrast={{
    title:"Why can changing one answer change the wording of my report?",
    content:<>
      <p>In the <Link prefetch={false} href={hero.secondaryCta.href}>sample report</Link>, Drive (D) scores 83.3 and Influence (I) scores 78.3. With a five-point gap, the report <a href="#disc-examples">describes the two together</a>. You might propose a deadline and ask whether everyone can meet it.</p>
      <p>Keep I fixed and raise one directly scored D answer by one step. The raw total for D goes from 65 to 66, giving a score of 85. The gap grows to about 6.7 points, just beyond the <a href="#questionnaire-reading-scope">cutoff for a joint interpretation</a>.</p>
      <p><strong>The 6.25-point rule determines how the report describes your scores.</strong> It cannot estimate measurement error or show that your communication habits suddenly changed.</p>
    </>,chart:<Sensitivity title="D and I · Change one rating (0–100)" names={["D · Drive","I · Influence"]} cases={[
      {label:"Sample",values:[83.3,78.3],explanation:"The scores are five points apart, so the report describes D and I together."},
      {label:"Lower D",values:[81.7,78.3],explanation:"The gap before rounding is about 3.3 points. The report still describes both behaviors together."},
      {label:"Raise D",values:[85,78.3],explanation:"At a gap of about 6.7 points, the report describes D on its own. The I score stays the same."}
    ]}/>
  }} evidence={{
    title:"Does reversing the wording of a question prevent bias?",
    intro:<><a href={studies.items[1].source.href}>{studies.items[1].source.label}<ArrowUpRight size={15} className="inline" aria-hidden/></a> analyzed responses from 700 people to a 20-item questionnaire. Ten items asked about fatigue and ten about energy. {studies.items[1].finding} Three kinds of evidence help you judge a behavioral questionnaire.</>,
    rows:[
      ["Reliability","How stable are the four scores when the same people retake the test in similar team settings? To estimate error, check the time between tests and who took part."],
      ["Validity","To see if D captures how often someone proposes a plan, check meeting notes. To predict on-time delivery, you’d also need records of completed work."],
      ["Norms","To know how often you start discussions compared with others, you need a comparison group and its score distribution. A score of 83.3 is a frequency score, not a percentile."]
    ],limits:<><span id="questionnaire-references">The studies used DISCUS and the MFI-20.</span> Neither <a id="disc-reference-1" href={references.references[0].href}>Wiley’s product research</a> nor a <a id="disc-reference-3" href={references.references[2].href}>classroom activity using four animals</a> validates FermatMind DISC60. This questionnaire has no published representative norms, reliability estimates or data on predicting job performance.</>
  }} repeat={{
    title:"Did your habits change between tests, or did the situation change?",
    intro:"Think about the team you pictured each time. When training a new colleague, you might assign work every morning. In an experienced team, people may already know what they own, giving you fewer opportunities to divide up tasks.",
    checks:[
      ["Check which behavior the question describes",studies.items[1].limit],
      ["Compare two similar handoffs",<span key="handoff" id="disc-practice-heading">Spend 3 minutes reading the sample, 5 recalling two handoffs and 8 rewriting one request. Use the last 4 minutes to have the recipient recap who owns the task, what’s due, when it’s due and what counts as complete. Working alone? Cover your request and rewrite it from memory.</span>]
    ]
  }} decision={["Did the next handoff go better?",<>Try one question for a week. Ask “Which step might need rework?” and record risks raised before work starts. Or ask “What will Friday’s list include?” Compare missing items and follow-up questions on similar tasks. Record late materials and changed requirements separately. <a href="#disc-cooperation">Explore team situations</a>.</>]} action={action}/>;
}
