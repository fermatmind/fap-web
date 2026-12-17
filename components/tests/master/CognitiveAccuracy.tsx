import Link from "next/link";
import type {ReactNode} from "react";
import {Accuracy} from "./Accuracy";
import s from "./accuracy.module.css";

function FrequencyScores({title,labels,caption}:{title:string;labels:[string,string,string];caption:string}){
  return <figure className={s.chart}>
      <strong>{title}</strong>
      {([87.5,75,62.5] as const).map((value,index)=>
        <div className={s.metric} key={value}><span>{labels[index]}</span><b>{value}</b><div aria-hidden className={s.frequencyCells}>
          {Array.from({length:32},(_,i)=><i key={i} data-filled={i<value/3.125}/>)}
        </div></div>)}
      <div className={s.axis}><span>0</span><span>50</span><span>100</span></div>
      <figcaption>{caption}</figcaption>
    </figure>;
}

export function CognitiveAccuracy({ruler,action,locale}:{ruler:ReactNode;action:ReactNode;locale:string}){
  if(locale==="en")return <Accuracy reading={{
    title:"Does an 87.5 for introverted intuition mean my hunches are usually right?",
    content:<>
      <p>The person in the <Link href="/en/reports/samples/cognitive" prefetch={false}>sample report</Link> often connects several clues to form a single explanation. Imagine a client postpones an order twice and asks for an itemized quote. The salesperson suspects the client plans to order less.</p>
      <p>Was the hunch right? You’d have to check the final order. Even if the quantity stayed the same, the salesperson still used that way of thinking. The score reflects how often they recall doing it.</p>
      <p>Two other high scores fit the same conversation. The salesperson could set a deadline for confirmation, then check that the pricing rules apply consistently. All three actions can happen in sequence. Each gets a separate frequency score.</p>
      <a href="#functions">See all eight functions in everyday situations</a>
    </>,chart:<FrequencyScores title="Sample report · Self-reported frequency (0–100)"
      labels={["Ni · Introverted intuition · Anticipate a change","Te · Extraverted thinking · Set a deadline","Ti · Introverted thinking · Check the pricing logic"]}
      caption="Each of the 32 cells represents one step on one question. Ni is four cells (12.5 points) above Te. The scores come from a fictional report. The sales example illustrates the process without counting correct predictions."/>
  }} contrast={{
    title:"Is a 3.125-point lead for Ni over Ne meaningful?",
    content:<>
      <p>In a separate example, introverted intuition (Ni) and extraverted intuition (Ne) both start at 50. Change one Ni answer from “Sometimes” to “Often” and Ni moves ahead. Select each of the three numbers to compare the gaps.</p>
      <p><strong>One answer moved one step and the ranking changed.</strong> You might see one likely explanation and still consider alternatives. Perhaps the person who approves the order is traveling.</p>
      <p>The report flags no clear lead when the highest and lowest of all eight scores are within 3.125 points. Comparing just two scores won’t tell you that. <a href="#scoring">See how one step translates into points</a>.</p>
    </>,chart:ruler
  }} evidence={{
    title:"How can I judge the quality of a self-report test?",
    intro:<><a href="https://doi.org/10.1037/0003-066X.54.2.93">Schwarz’s 1999 review</a> explains how wording, response options and context shape answers. When asked how often they propose new ideas, one person might count only suggestions made in meetings. Another might include ideas they wrote down privately.</>,
    rows:[
      ["Reliability",<><strong>Do eight questions consistently describe one habit?</strong> Look at how answers for the same function relate to one another. Then check whether the same people get similar scores when they repeat the test under similar conditions.</>],
      ["Validity",<><strong>Do answers match everyday behavior?</strong> Compare a record of how often people volunteered alternatives with their answers for the same period. Judging the quality of those ideas requires separate criteria.</>],
      ["Norms",<><strong>Is 50 the population average?</strong> It means your eight ratings averaged the middle option. To compare yourself with others, you’d need scores from a relevant group who took the same questionnaire.</>]
    ],
    limits:<>FermatMind publishes its scoring method. The 3.125-point step follows from that formula. There is insufficient evidence to estimate a personal margin of error for this test. <a href="https://www.testingstandards.net/open-access-files.html">Read the testing standards</a>.</>
  }} repeat={{
    title:"Why did my suggested type change on a retest?",
    intro:<><strong>Compare all eight scores first.</strong> Two closely ranked functions can swap places and change the suggested type. Even a clear lead for one function can leave several types in contention. Write down the decisions you recalled both times and check how you understood each question.</>,
    checks:[
      ["Did you recall the same period?",<>Retest a few days later and the two three-month periods overlap almost entirely. If the same argument comes to mind twice, similar answers make sense. <a href="#retest">When to retake the test</a></>],
      ["Did you have more chances to use that approach?","As a project coordinator you may set deadlines every week. Think about meetings where someone else managed the schedule. Did you still suggest a deadline or did you prefer to explore options first?"]
    ]
  }} decision={["Can a high score tell you who should lead a project?",<>Start with the demands of the role. Ask each candidate about a missed deadline, the first warning sign, how they reassigned work and what happened next. The report can suggest follow-up questions. To judge leadership, look at what the person actually did.</>]} action={action}/>;
  if(locale==="zh-TW")return <Accuracy reading={{
    title:"內向直覺有 87.5 分，代表預感很準嗎？",
    content:<>
      <p><Link href="/zh-TW/reports/samples/cognitive" prefetch={false}>報告範例</Link>中的人常把幾個線索串起來，推想接下來的發展。比方說，客戶兩度延後確認訂單，又要求分項報價，他就猜對方可能想減少訂購量。</p>
      <p>猜得準不準，要看客戶最後訂了多少。就算訂購量沒變，他還是用過一次這種推想方式。頻率分數記錄的是他自認多常這麼做。</p>
      <p>另外兩項高分也能放回同一個情境來看。他可以接著訂出回覆期限，再核對各項報價的計算方式是否一致。三種做法可以接連出現，頻率分開計算。</p>
      <a href="#functions">對照八種認知功能的生活例子</a>
    </>,chart:<FrequencyScores title="虛構範例 · 三項自評頻率（0–100 分）"
      labels={["Ni 內向直覺 · 推想訂單變化","Te 外向思考 · 訂出回覆期限","Ti 內向思考 · 核對計算邏輯"]}
      caption="每項有 32 格，每格相當於一題提高一級。Ni 比 Te 多四格，相差 12.5 分。分數取自報告範例，訂單情境用來說明做法，圖中沒有統計猜對的次數。"/>
  }} contrast={{
    title:"Ni 比 Ne 多 3.125 分，算明顯領先嗎？",
    content:<>
      <p>換個例子。假設內向直覺 Ni 和外向直覺 Ne 原本都是 50 分。把一題 Ni 的答案從「有時」改成「經常」，Ni 就會排到 Ne 前面。點選圖中的數字，看看分數怎麼變。</p>
      <p><strong>排名變了，答案只差一級。</strong>你可以從線索推想一個方向，也可以同時列出其他可能。客戶延後確認，也許只是負責簽核的人出差了。</p>
      <p>要判斷整份報告有沒有明顯領先的項目，得看全部八項。最高分和最低分相差不超過 3.125 分，報告才會標示沒有明顯領先項目。<a href="#scoring">看一級怎麼換算成分數</a></p>
    </>,chart:ruler
  }} evidence={{
    title:"怎麼判斷榮格八維的自評結果是否可靠？",
    intro:<><a href="https://doi.org/10.1037/0003-066X.54.2.93">Schwarz（1999）的文獻回顧</a>討論題目措辭、選項與前後文怎麼影響作答。以「經常提出新方案」為例，有人只算開會發言的次數，有人也會算進自己私下寫下的構想。</>,
    rows:[
      ["信度",<><strong>八道題能一致反映同一種習慣嗎？</strong>可以看同一項功能的各題答案有什麼關聯，再請同一群人在相近的情況下重測，看各項分數有多穩定。</>],
      ["效度",<><strong>自評和日常行為吻合嗎？</strong>可以記錄一段時間內主動提出替代方案的次數，再跟作答內容對照。要評估方案好不好，還需要另外訂定標準。</>],
      ["常模",<><strong>50 分是一般人的平均嗎？</strong>50 分表示八題的平均落在選項中間。想知道有多少人比你更常這麼做，還要有合適的對照族群作答同一份測驗的資料。</>]
    ],
    limits:<>費馬公開了計分方式。3.125 分是單題改一級的分數差距，目前缺少能用來估計這份測驗個人分數誤差範圍的研究資料。<a href="https://www.testingstandards.net/open-access-files.html">查閱測驗標準</a></>
  }} repeat={{
    title:"重測後參考類型變了，先看什麼？",
    intro:<><strong>先比對八項分數各自變動多少。</strong>分數接近的兩項只要對調，就可能影響參考類型。寫下兩次答題時想到的決策經驗，再看看自己怎麼理解那道題。</>,
    checks:[
      ["兩次回想的時間有重疊嗎？",<>只隔幾天重測，兩次回顧的三個月大多重疊。如果都想到同一次爭執，答案相近也很自然。<a href="#retest">什麼時候適合重測？</a></>],
      ["最近有多少機會這麼做？","改做專案協調後，每週都要排時程。回想幾次不用負責進度的討論，你還會主動訂期限，還是想先列出幾種做法？"]
    ]
  }} decision={["可以看最高分決定誰來帶專案嗎？",<>先看專案需要什麼。請候選人分享一次交件延誤的經驗，說明最早察覺的風險、怎麼調整分工，以及最後的結果。八維報告能幫你想出追問的方向，能不能帶好專案還要看實際表現。</>]} action={action}/>;
  return <Accuracy reading={{
    title:"内倾直觉得了 87.5 分，预感有多准？",
    content:<>
      <p><Link href="/zh/reports/samples/cognitive" prefetch={false}>公开样张</Link>里的答题人常把几条线索归到同一个解释里。比如客户连续两次推迟确认，又要求拆开报价，他就想到对方可能要缩小订单。</p>
      <p>这次推想后来证实了吗？要回答这个问题，得查客户最后签了多少。即使这笔订单完全没变，答题人也确实做过一次这样的推想。</p>
      <p>把另外两项高分放回同一件事里。先定确认期限，再看报价的算法是否前后一致。三种做法可以接着发生，各项频率也各自计算。</p>
      <a href="#functions">对照八项功能的日常例子</a>
    </>,chart:<FrequencyScores title="虚构样张 · 三项自报频率（0–100 分）" labels={["Ni 内倾直觉 · 推想订单变化","Te 外倾思维 · 定下确认期限","Ti 内倾思维 · 核对计算逻辑"]} caption="每格代表一道题的一档，共 32 格。Ni 比 Te 多四格，差 12.5 分。订单是举例，分数来自样张，图里没有记录预测成功的次数。"/>
  }} contrast={{
    title:"Ni 比 Ne 多 3.125 分，算明显领先吗？",
    content:<>
      <p>换一份假设答卷，内倾直觉 Ni 和外倾直觉 Ne 最初都是 50 分。把一道 Ni 题从“有时”改成“经常”，它就排到 Ne 前面。试着点选图中三个数字。</p>
      <p><strong>排序变了，答案只差一档。</strong>你可能既会从迹象里推想一个方向，也会同时列出别的可能。比如客户推迟确认，还可能是审批人出差了。</p>
      <p>要说整份报告没有明显领先项，要看八项的最高分和最低分是否相差不超过 3.125 分。只比较两项还不够。<a href="#scoring">查看一档的换算过程</a></p>
    </>,chart:ruler
  }} evidence={{
    title:"怎样判断八维自评是否可靠？",
    intro:<><a href="https://doi.org/10.1037/0003-066X.54.2.93">Schwarz（1999）对自我报告的综述</a>讨论了问题措辞、选项和上下文怎样影响回答。想想“经常提出新方案”这句话，有人会数开会发言的次数，有人还会算上独自写下的想法。</>,
    rows:[
      ["信度",<><strong>八道题能否一致地描述同一种习惯？</strong>要看同一项里的回答彼此有什么联系。还要让同一批人在相近条件下再答，检查各项分数有多稳定。</>],
      ["效度",<><strong>自评和日常行为对得上吗？</strong>可以把一段时间内主动提出备选方案的记录与相关回答对照。要进一步评价方案质量，则需要独立的评价标准。</>],
      ["常模",<><strong>50 分代表一般人的水平吗？</strong>它对应八题的平均回答落在中间一档。想知道有多少人比你更常这么做，还得有同一题本和合适的参照样本。</>]
    ],
    limits:<>费马公开了分数的换算方法。前面的 3.125 分是计分步长，目前缺少能为本题本给出个人测量误差范围的证据。<a href="https://www.testingstandards.net/open-access-files.html">查阅测验标准</a></>
  }} repeat={{
    title:"第二次测出的参考类型变了，先查什么？",
    intro:<><strong>先看八项分数移动了多少。</strong>两项原来很接近时，交换位置就可能影响参考类型。把两次做决定时想起的事写下来，再核对自己怎样理解那道题。</>,
    checks:[
      ["两次回想的是同一段时间吗？",<>隔几天再答，两次回顾的三个月大多重叠。都想起同一场争论，回答接近也很自然。<a href="#retest">看看什么时候值得重测</a>。</>],
      ["有多少机会用上这种做法？","调到项目协调岗后，你每周都要排工期。试着回想不用负责进度的那几次讨论，你还会主动定期限，还是更想先列出几种做法？"]
    ]
  }} decision={["能用最高分决定谁来带项目吗？",<>选负责人要看任务需要。可以请候选人拿一次交付延期的经历，讲清最早发现的风险、怎样重新分工和最后的结果。八维报告能帮你想出追问，判断一个人能否带好项目还得看实际表现。</>]} action={action}/>;
}
