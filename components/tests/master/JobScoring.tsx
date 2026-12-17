import { JobExampleLink } from "@/components/ai-suite/job45/Job45";
import { Scoring } from "./Scoring";
import layout from "./scoring.module.css";

const contributions = [
  ["整理匹配",70,0.9],
  ["起草制作",20,0.85],
  ["分析复核",0,0.65],
  ["沟通协商",10,0.3],
  ["现场操作",0,0],
  ["决定签字",0,0],
] as const;

function JobAxes({copy}:{copy?:typeof twScoring}){
  return <figure className={layout.ruler}>
    <figcaption>{copy?.caption ?? "会计示例 · 同一份答卷的两项读数"}</figcaption>
    <svg viewBox={copy ? "0 -10 420 249" : "0 0 420 225"} role="img" aria-label={copy?.label ?? "横轴 AI 能帮多少 83 分，纵轴人工依赖 33 分"}>
      <rect x="65" y="24" width="320" height="150" fill="white" stroke="var(--line)" />
      <rect x="225" y="99" width="160" height="75" fill="var(--tint)"/>
      <path d="M225 24v150M65 99h320" fill="none" stroke="var(--rust)" strokeDasharray="5 4"/>
      {[0,50,100].map(v=><g key={v}><text x="55" y={180-v*1.5} textAnchor="end">{v}</text>
        <text x={65+3.2*v} y="196" textAnchor="middle">{v}</text></g>)}
      <text x="65" y="17">{copy?.vertical ?? "人工依赖"}</text><text x="225" y="220" textAnchor="middle">{copy?.horizontal ?? "AI 能帮多少"}</text>
      <path d="M65 124.5H330.6V174" stroke="var(--rust)" fill="none"/>
      <circle cx="330.6" cy="124.5" r="7" fill="var(--rust)"/>
      <text x="320" y="118" textAnchor="end">{copy?.point ?? "83，33"}</text>
    </svg>
    <p>{copy?.note ?? "虚线是两项试测指标的参考分界。任一项落在 45–55 分时，报告会提示接近分界。83 分无法直接换算成节省的工时或个人失业概率。"}</p>
  </figure>;
}

export function JobScoring({locale="zh"}:{locale?:"zh"|"zh-TW"|"en"}){
  const copy=locale==="zh-TW" ? twScoring : locale==="en" ? enScoring : undefined;
  return <Scoring title={copy?.title ?? "同样做会计，为什么两个人的结果不同？"}
    intro={copy?.intro ?? <>从 1,046 个职业中选出会计，系统会列出常见任务。一个人主要核对凭证，另一个人常要找客户确认异常，两人的<a href="#mix">工时分配</a>不同。即使任务相同，资料能否直接读取也会改变结果。</>}
    rules={copy?.rules ?? [
      ["任务基础分","把六类任务的工时百分数分别乘以对应系数，再把各项贡献相加。"],
      ["AI 能帮多少","任务基础分占 60%，结合重复程度、资料可读性和验收标准算出的分数占 40%。"],
      ["人工依赖","分别评估现场要求和判断责任，取较高分加上较低分的 20%，最高 100 分。"],
    ]}
    explanation={copy?.explanation ?? <>
      <p><JobExampleLink href="#try" label="会计示例"/>里，现场要求为 0 分。经验、例外、协商、最终决定和差错后果五项合计 5 分，满分 15 分。折算后人工依赖约为 33 分。两项指标各自计算，可以同时很高。</p>
      <p>任务和回答互相矛盾时，先核对分工。未分配工时不超过 20% 且回答一致时，遇到不确定项可显示估计区间。<a href="#method">最多 16 道题</a>里，还有一些用于解释团队变化和使用条件。</p>
    </>}
    chart={<JobAxes copy={copy}/>} example={copy?.example ?? "AI 能帮多少，为什么是 83 分？"}
    steps={copy?.steps ?? [
      ["合并同类任务","发票与凭证匹配占 40%，银行对账占 30%，都算整理匹配。六类任务加权后得到 83 分。"],
      ["计入工作条件","整理、起草和分析的工时全计，沟通计三成，合计 93。前三题得 8 分，满分 9 分。93 × 8 ÷ 9 ≈ 82.67。"],
      ["按比例合并","83 × 60% + 82.67 × 40% ≈ 82.87。报告取整后恰好和任务基础分相同。"],
    ]} calculation={copy?.calculation ?? "82.87 取整"} result="83">
    <div className={layout.eqTable} lang={locale==="en" ? "en" : undefined}>
      <table><caption>{copy?.table ?? "会计示例的任务基础分"}</caption>
        <thead><tr><th scope="col">{copy?.columns[0] ?? "任务类别"}</th><th scope="col">{copy?.columns[1] ?? "工时"}</th><th scope="col">{copy?.columns[2] ?? "系数"}</th><th scope="col">{copy?.columns[3] ?? "贡献"}</th></tr></thead>
        <tbody>{contributions.map(([task,time,factor],i)=><tr key={task} data-example={time===70||undefined}>
          <th scope="row">{copy?.tasks[i] ?? task}</th><td>{time}%</td><td>{factor}</td><td>{time*factor}</td>
        </tr>)}</tbody>
      </table>
      <p>{copy?.end ?? <>现场操作和签字在这项计算里的系数为 0。即使可以用工具整理资料，也需要单独判断<a href="#review">谁负责复核和批准</a>。</>}</p>
    </div>
  </Scoring>;
}

const twScoring = {
  title:"同樣做會計，為什麼兩個人的結果不同？",
  intro:<>從 1,046 種職業中選出會計人員，系統就會列出常見任務。有人主要核對憑證，有人經常要向客戶確認異常交易。兩人的<a href="#mix">工時分配</a>不同。即使任務相同，工具能不能直接讀取資料也會影響結果。</>,
  rules:[
    ["任務基礎分數","把六類任務的工時百分比分別乘上對應的係數，再加總各類任務的得分。"],
    ["AI 能幫多少","任務基礎分數占 60%。另外 40% 取決於工作有多重複、資料是否容易讀取，以及驗收標準是否明確。"],
    ["人工依賴","分別計算現場作業需求和判斷責任的分數。取較高分，加上較低分的 20%，最高為 100 分。"],
  ] as [string,string][],
  explanation:<>
    <p>在<JobExampleLink href="#try" label="會計範例"/>中，現場作業需求是 0 分。經驗、例外處理、協商、最終決定與出錯後果五項合計 5 分，滿分 15 分。換算後，人工依賴約為 33 分。兩項指標分開計算，也可能同時偏高。</p>
    <p>如果工時分配和回答互相矛盾，請先核對工作內容。未分配的工時不超過 20%，而且回答一致時，遇到不確定的選項可以顯示估計區間。<a href="#method">最多 16 題</a>中，還有部分題目用來說明團隊分工的變化和使用條件。</p>
  </>,
  caption:"會計範例 · 同一份答卷的兩項分數",label:"橫軸 AI 能幫多少 83 分，縱軸人工依賴 33 分",vertical:"人工依賴",horizontal:"AI 能幫多少",point:"83，33",
  note:"虛線標出兩項指標的參考分界。任一項落在 45 到 55 分時，報告會提醒你接近分界。83 分無法直接換算成節省的工時或個人失業機率。",
  example:"「AI 能幫多少」為什麼是 83 分？",
  steps:[
    ["合併同類任務","核對發票與憑證占 40%，銀行對帳占 30%，兩者都屬於整理與比對。六類任務加權後，基礎分數為 83 分。"],
    ["計入工作條件","整理、起草和分析的工時全數列入，溝通只算三成，合計 93。前三題得 8 分，滿分 9 分。93 × 8 ÷ 9 ≈ 82.67。"],
    ["按比例加總","83 × 60% + 82.67 × 40% ≈ 82.87。四捨五入後，剛好與任務基礎分數相同。"],
  ] as [string,string][],
  calculation:"82.87 四捨五入",table:"會計範例的任務基礎分數",columns:["任務類別","工時","係數","得分"],
  tasks:["整理與比對","起草與製作","分析與複核","溝通與協商","現場操作","決策與簽核"],
  end:<>現場操作與簽核在這項計算的係數都是 0。即使工具能幫忙整理資料，仍要確認<a href="#review">誰負責複核與批准</a>。</>,
};

const enScoring = {
  title:"Why might two accountants get different scores?",
  intro:<>Choose accounting from the list of 1,046 occupations to see typical tasks. One accountant might spend most of the week matching invoices to receipts. Another might spend hours asking clients about unusual transactions. Their <a href="#mix">time breakdowns</a> differ. Even for identical tasks, it matters whether the tool can read the records directly.</>,
  rules:[
    ["Task score","Multiply the percentage of time spent in each of six task categories by its weight. Add the six contributions."],
    ["AI support","The task score counts for 60%. The other 40% depends on how repetitive the work is, how easily a tool can read the data and how clearly you can define an acceptable result."],
    ["Human input","The test scores the need for physical presence and human judgment separately. It takes the higher score, adds 20% of the lower one and caps the result at 100."],
  ] as [string,string][],
  explanation:<>
    <p>In the <JobExampleLink href="#try" label="accounting example"/>, physical presence scores 0. Experience, exceptions, negotiation, final decisions and the consequences of mistakes add up to 5 out of 15. That puts human input at about 33. AI support and human input can both be high.</p>
    <p>If your answers conflict with your time estimates, check the tasks first. With consistent answers and no more than 20% of time unassigned, an uncertain answer can produce a range. The test asks <a href="#method">up to 16 questions</a>, including some about changes in teamwork and when you can use AI.</p>
  </>,
  caption:"Accounting example · Two scores for one job",label:"AI support 83 on the horizontal axis and human input 33 on the vertical axis",vertical:"Human input",horizontal:"AI support",point:"83, 33",
  note:"The dashed lines mark the cutoffs for these two exploratory measures. The report flags scores from 45 to 55 as close to a cutoff. A score of 83 tells you neither how much time you’ll save nor how likely you are to lose your job.",
  example:"How does AI support come to 83?",
  steps:[
    ["Group related tasks","Matching invoices and receipts takes 40% of the time and reconciling bank statements takes 30%. Both count toward sorting and matching. The weighted task score is 83."],
    ["Factor in working conditions","Count all the time spent sorting, drafting and analyzing, plus 30% of communication time. That gives 93. The first three answers earn 8 out of 9 points, so this part scores 93 × 8 ÷ 9 ≈ 82.67."],
    ["Combine the scores","83 × 60% + 82.67 × 40% ≈ 82.87. Here, rounding happens to give the same number as the original task score."],
  ] as [string,string][],
  calculation:"82.87 rounds to",table:"Accounting example · Task score",columns:["Task","Time","Weight","Points"],
  tasks:["Sorting and matching","Drafting and creating","Analysis and review","Communication and negotiation","Hands-on work","Decisions and sign-off"],
  end:<>Hands-on work and sign-off carry zero weight in this calculation. Even when a tool can organize records, you still need to establish <a href="#review">who reviews and approves the work</a>.</>,
};
