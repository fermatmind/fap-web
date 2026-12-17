import type {ReactNode} from "react";
import Link from "next/link";
import {enneagramLanding} from "@/content/tests/flagship/enneagram-personality-test-nine-types";
import {Accuracy} from "./Accuracy";
import {Sensitivity} from "./Sensitivity";

export function EnneagramAccuracyGuide({chart,action,locale}:{chart:ReactNode;action:ReactNode;locale:"zh"|"zh-TW"|"en"}){
  const chapter=enneagramLanding[locale].chapters[10];
  const [gap,explanation,limits,reading]=chapter.blocks;
  const guide=reading.items[0];
  const tw=locale==="zh-TW",en=locale==="en";
  const comparison=<Sensitivity title={en?"Score gaps · Detail from 0 to 10 points":tw?"原始強度差換算 · 放大顯示 0–10 分":"原始强度差换算 · 局部刻度 0–10 分"} names={en?["Sample score gap","Selected score gap"]:tw?["範例報告的分數差距","所選情境的分數差距"]:["样张显示分差","所选情境的显示分差"]} max={10} cases={[gap.marker,0.15,0.30].map((delta,i)=>({
      label:i===0?(en?"Sample":tw?"範例":"样张"):delta.toFixed(2),values:[Number((gap.marker*25).toFixed(2)),Number((delta*25).toFixed(2))],
      explanation:gap.bands[i].label+(en?". ":"。")+gap.bands[i].text
    }))}/>;
  if(en)return <div id={chapter.aliases[0]}><Accuracy reading={{
    title:"Types 5 and 1 are 1.45 points apart. Which should I read first?",
    content:<>
      <p>Read them together. In the <Link prefetch={false} href="/en/reports/samples/enneagram">sample report</Link>, Type 5 scores 58.30 and Type 1 scores 56.85. Think about the last time you held back a draft. Would more time to understand the details or a second pair of eyes to check for mistakes have helped you send it?</p>
      <p>Now look for a counterexample. Suppose an editor had already checked the whole draft, but you still wanted to work through one calculation from scratch. Wanting to avoid mistakes may only partly explain your decision.</p>
      <p>{limits.items[0].text}</p>
      <a href="#profiles">Compare three score profiles</a>
    </>,chart
  }} contrast={{
    title:"How do gaps of 3.75 and 7.50 points change the reading order?",
    content:<>
      <p>Try two hypothetical cases in the chart. Select a raw intensity margin of 0.15, then 0.30. See how the suggested reading order changes when the answers pass the quality checks.</p>
      <p><strong>Near a cutoff, use the unrounded values.</strong> {explanation.text}</p>
      <p>{limits.items[1].text} A wing has to be adjacent on the circle. Types 5 and 1 in this example aren’t neighbors. <a href="#trio-method">Work through the scoring formula</a>.</p>
    </>,chart:comparison
  }} evidence={{
    title:"What do reliability and validity tell us?",
    intro:<><a href="https://doi.org/10.1002/jclp.23097">Hook and colleagues (2021)</a> reviewed 104 independent samples and found mixed evidence for reliability and validity across Enneagram studies. Recognizing yourself in a description is a reason to explore it. To assess a questionnaire, look at how researchers tested it.</>,
    rows:gap.questions.map((q,i)=>[q.label,<><strong>{q.text}</strong> {["For instance, compare responses to several items about wanting to work things out alone.","Check how much all nine scores changed as well as which type came first.","If several scores always rise and fall together, researchers need to check whether the items can distinguish those motivations."][i]}</>]),
    limits:<>Check the questionnaire, sample and method before using a reliability estimate. Results from other versions cannot tell you the margin of error for an individual score on these 105 questions. <Link prefetch={false} href={guide.href}>{guide.label}</Link> · <a href="#enneagram-science">Read two Enneagram studies</a></>
  }} repeat={{
    title:"What if Type 1 comes first on a retest?",
    intro:<><strong>Pick a task you did both times.</strong> Suppose you’ve always written drafts but recently took over final approval. Checking for typos more often might reflect your new responsibilities. What were you waiting for before you hit send each time?</>,
    checks:[
      ["Who had the final say?","Nobody needs you to sign off on your private reading notes. Would you still check the formatting line by line, or just mark the passages you wanted to understand better tomorrow?"],
      ["Did you use real examples both times?",<>It’s hard to compare everyday reactions with how you wish you’d responded. <a href="#contexts">Compare the two results</a>, then find an example that challenges each interpretation.</>]
    ]
  }} decision={["What can’t a single report tell me?",<>{limits.items[2].text} When revisiting a disagreement, ask what the other person most wanted to resolve. Give them room to explain in their own words.</>]} action={action}/></div>;
  if(tw)return <div id={chapter.aliases[0]}><Accuracy reading={{
    title:"五號和一號只差 1.45 分，該先看哪一型？",
    content:<>
      <p>建議把兩型放在一起看。<Link prefetch={false} href="/zh-TW/reports/samples/enneagram">公開報告範例</Link>中，五號 58.30 分，一號 56.85 分。回想上次你遲遲沒交稿，多一點時間弄懂細節，還是有人幫忙確認內容無誤，更能讓你放心？</p>
      <p>再找一個反例。假設編輯已經核對過全文，你還是想把其中一個算式從頭推一遍，光靠「怕出錯」就很難解釋這次的選擇。</p>
      <p>{limits.items[0].text}</p>
      <a href="#profiles">比較三種分數分布</a>
    </>,chart
  }} contrast={{
    title:"差 3.75 分和差 7.50 分，讀法有什麼不同？",
    content:<>
      <p>圖中另外列出兩種假設情境。點選原始強度差 0.15 和 0.30，看看作答品質符合要求時，系統會建議你怎麼讀前兩型。</p>
      <p><strong>接近分界時，要看四捨五入前的數字。</strong>{explanation.text}</p>
      <p>{limits.items[1].text}例如，範例裡的五號和一號在圓周上並不相鄰。<a href="#trio-method">查看完整計分方式</a></p>
    </>,chart:comparison
  }} evidence={{
    title:"信度和效度，分別回答什麼問題？",
    intro:<><a href="https://doi.org/10.1002/jclp.23097">Hook 等人（2021）的系統性回顧</a>納入 104 個獨立樣本，各研究對九型人格問卷信度和效度的支持程度不一。覺得某段描述很像自己，值得繼續觀察。要評估一份問卷，還要看以下三點。</>,
    rows:gap.questions.map((q,i)=>[q.label,<><strong>{q.text}</strong>{["例如，可以把幾道描述想獨自弄懂問題的題目放在一起比較。","除了看第一名有沒有變，也要看九項分數各變動多少。","如果幾種動機的分數總是一起升降，還要檢驗問卷能否分辨這些動機。"][i]}</>]),
    limits:<>不同版本的題目和計分方式有差異，無法用其他問卷的研究數據估計費馬 105 題的個人分數誤差範圍。想了解<Link prefetch={false} href={guide.href}>{guide.label}</Link>，可以先<a href="#enneagram-science">比較兩項九型人格研究</a>。</>
  }} repeat={{
    title:"重測後一號排到前面，該從哪段經驗看起？",
    intro:<><strong>找一件兩次都做過的事。</strong>如果你一直負責寫稿，最近還要審核定稿，多檢查幾次錯字可能跟職責有關。回想兩次按下送出鍵之前，你還在等什麼？</>,
    checks:[
      ["這次由誰把關？","寫讀書筆記給自己看時，沒有人等你確認。你還會逐行檢查格式，還是只圈出沒想通的地方，留到隔天再讀？"],
      ["兩次都按照實際經驗回答嗎？",<>一次想到平常的做法，另一次想到理想中的自己，分數就很難直接比較。先<a href="#contexts">比較兩次結果</a>，再各找一個可能推翻原先判斷的例子。</>]
    ]
  }} decision={["哪些判斷不能只靠一份報告？",<>{limits.items[2].text}討論一次爭執時，可以問對方當時最想解決什麼，讓對方自己說明，別替他決定是哪一型。</>]} action={action}/></div>;
  return <div id={chapter.aliases[0]}><Accuracy reading={{
    title:"五号和一号只差 1.45 分，该先看哪一项？",
    content:<>
      <p>建议把两项放在一起读。<Link prefetch={false} href="/zh/reports/samples/enneagram">公开样张</Link>中五号 58.30 分，一号 56.85 分。回想你上次迟迟没有交稿时，给你更多时间弄懂细节，还是有人帮你确认没有错误，更能让你放心？</p>
      <p>再找一个相反的例子。假如编辑已经核对过全文，你还是想把一处推导从头算一遍，单靠“担心出错”就很难解释这次选择。</p>
      <p>{limits.items[0].text}</p>
      <a href="#profiles">对照三种分布</a>
    </>,chart
  }} contrast={{
    title:"差 3.75 分和差 7.50 分，读法有什么不同？",
    content:<>
      <p>图里另举两组假设分差。点一下原始强度差 0.15 和 0.30，看看在作答质量合格时，系统会建议你按什么顺序读前两项。</p>
      <p><strong>临界处要看舍入前的数。</strong>{explanation.text}</p>
      <p>{limits.items[1].text} 在这份样张里，五号和一号并不相邻。<a href="#trio-method">查看完整换算方法</a></p>
    </>,
    chart:comparison
  }} evidence={{
    title:"信度和效度，分别回答什么问题？",
    intro:<><a href="https://doi.org/10.1002/jclp.23097">Hook 等人（2021）的综述</a>纳入 104 个独立样本。不同研究对九型问卷信度和效度的支持程度不一。觉得一段描述很像自己，可以成为继续观察的理由，要评价题本还得看下面三项。</>,
    rows:gap.questions.map((q,i)=>[q.label,<><strong>{q.text}</strong>{["例如，把想独自弄懂问题的几道题放在一起看。","除了看第一名有没有变，也要看九项分数各自的变化。","如果几种动机总是一起升降，就要进一步检验问卷能否把它们区分开。"][i]}</>]),
    limits:<>不同问卷的题目和算法各有差异。其他版本的系数无法给出费马 105 题的个人误差范围。<Link prefetch={false} href={guide.href}>{guide.label}</Link>，也可以<a href="#enneagram-science">查看两项九型研究</a>。</>
  }} repeat={{
    title:"复测时一号排到了前面，先看哪次经历？",
    intro:<><strong>找一件两次都做过的事。</strong>如果你一直负责写稿，最近还兼任终审，多查几遍错字很可能和职责有关。可以分别回忆两次点击发送前，你还在等什么。</>,
    checks:[
      ["这次是谁把关？","给自己写读书笔记时，没有人等你签字。你还会逐句检查格式，还是只把没想通的地方圈出来，留到第二天再读？"],
      ["两次都按实际经历答了吗？",<>一次想到平时的做法，另一次想到自己希望成为的样子，分数就难以直接比较。先<a href="#contexts">比较两次结果</a>，再各找一条能推翻原判断的记录。</>]
    ]
  }} decision={["哪些判断不能只靠一份报告？",<>{limits.items[2].text}讨论一次争执时，可以问对方当时最想解决什么，让他自己解释，别替他挑一个类型。</>]} action={action}/></div>;
}
