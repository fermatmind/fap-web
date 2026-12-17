import {ArrowRight} from "lucide-react";
import {Accuracy} from "@/components/tests/master/Accuracy";
import {Sensitivity} from "@/components/tests/master/Sensitivity";
import s from "@/components/tests/master/accuracy.module.css";
import {JobExampleLink} from "./Job45";

export function JobAccuracy({locale="zh"}:{locale?:"zh"|"zh-TW"|"en"}={}){
  if(locale==="en")return <Accuracy reading={{
    title:"Does an AI support score of 83 mean I could save 83% of my time?",
    content:<>
      <p>No. In the <JobExampleLink label="accounting example" href="#try"/>, matching receipts to bank transactions takes about 7 hours out of every 10. A tool could flag unmatched payments, but you still have to wait for a customer to confirm which invoice a payment covers.</p>
      <p>To measure time saved, pick two batches of receipts of similar size and difficulty. Process one as usual and the other with an approved tool. Bring both up to the same standard for delivery, then compare total time, including preparation, review and corrections.</p>
      <a href="#mix">Check how you divide your time</a>
    </>,chart:<figure>
      <strong>Where do 10 hours go in the accounting example?</strong>
      <div className={s.jobTime} aria-hidden>{Array.from({length:10},(_,i)=><i key={i}/>)}</div>
      <p>Each block represents one hour. Read from left to right.</p>
      <p><b>7 hours</b> matching records · <b>2 hours</b> drafting · <b>1 hour</b> coordinating with others</p>
      <figcaption>The blocks show estimated hours by task. During a trial, track how long exceptions take to resolve and how many revisions each draft needs.</figcaption>
    </figure>
  }} contrast={{
    title:"Why would my score drop if I still do the same work?",
    content:<>
      <p>You used to import spreadsheets. Now you receive scans and have to check each line for recognition errors. You still reconcile accounts, but the file format changes how much a tool can do.</p>
      <p>Keep your hours and other answers fixed. Lower the combined score for repetition, machine readability and clear acceptance criteria from 8 to 7. Under the <a href="#basis">scoring rules for the two measures</a>, AI support drops from about 82.87 to 78.73, which rounds to 79.</p>
      <p><strong>The four-point drop reflects a change in your inputs.</strong> This exercise cannot measure the margin of error or show that your risk of losing your job fell by four percentage points.</p>
    </>,chart:<Sensitivity title="Working conditions out of 9 points" names={["AI support","Human input"]} cases={[
      {label:"Original 8",values:[83,33],explanation:"The task score starts at 83. After adjusting for working conditions, it still rounds to 83. Human input is scored separately."},
      {label:"Try 7",values:[79,33],explanation:"With one point less, AI support falls to 79. The need to be on site and responsibility for decisions stay the same."},
      {label:"Try 6",values:[75,33],explanation:"83 × 60% + 93 × 6 ÷ 9 × 40% gives 74.6, which rounds to 75."}
    ]}/>
  }} evidence={{
    title:"What evidence would make a job risk estimate credible?",
    intro:<>A <a href="https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure">2025 study by the International Labour Organization</a> combined task data, expert judgments and model predictions to estimate occupational exposure to generative AI. Whether a change in tasks leads to job loss depends in part on how employers adopt tools and reorganize work.</>,
    rows:[
      ["Consistency","Estimate your hours again a few days later using the same work log. If the totals differ, first look for tasks you assigned to different categories."],
      ["Practical value","To check whether tools help more on high-scoring tasks, track total time, errors and rework. Timing just the first draft misses the cost of review."],
      ["Predictive limits","Employment forecasts also need evidence on adoption, demand and staffing changes. The scores cannot predict layoff numbers or the year a job might disappear."]
    ],limits:"FermatMind uses weights to explore how people and tools might share work. The ILO study did not validate those weights. We have no accuracy rate for predicting individual job loss."
  }} repeat={{
    title:"What might I have left out the first time?",
    intro:"One accountant enters transactions in bulk. Another handles disputed audit findings. Check the last four weeks of your calendar and completed work to see which tasks you actually handled.",
    checks:[
      ["Hidden work","Include time spent clarifying requests, reassuring clients and handling exceptions. A calendar entry like “reply to email” can hide all three."],
      ["Permission to use tools",<>Even when a tool can draft a reply, access rights, confidentiality and approval rules still apply. Check <a href="#review">which steps require human review</a>.</>]
    ]
  }} decision={["How can I use this when changing jobs?","Take your most time-consuming task to the prospective team. Ask what their tools already handle and who fixes mistakes. Use the answers to choose a skill to practice next. If you share your results, the summary card omits company names, salary figures and individual answers."]} action={<a href="#job-find">Start the free test<ArrowRight size={18} aria-hidden/></a>}/>;
  if(locale==="zh-TW")return <Accuracy reading={{
    title:"「AI 能幫多少」得了 83 分，就能省下八成工時嗎？",
    content:<>
      <p>不能這樣換算。在<JobExampleLink label="會計範例" href="#try"/>裡，每工作 10 小時，約有 7 小時在比對憑證和銀行交易明細。工具能列出對不上的款項，但要確認客戶匯款的用途，仍得等對方回覆。</p>
      <p>想知道實際能省多少時間，可以找兩批數量和難度相近的憑證。一批照平常的方式對帳，另一批用公司核准的工具協助。兩批都做到能交件，再比較總工時，連整理資料、複核和改錯的時間都算進去。</p>
      <a href="#mix">核對自己的工時分配</a>
    </>,chart:<figure>
      <strong>會計範例裡的 10 小時怎麼分配？</strong>
      <div className={s.jobTime} aria-hidden>{Array.from({length:10},(_,i)=><i key={i}/>)}</div>
      <p>由左至右，每格代表 1 小時</p>
      <p><b>7 小時</b> 整理比對　<b>2 小時</b> 撰寫初稿　<b>1 小時</b> 溝通協調</p>
      <figcaption>圖中是各項任務占用的工時。試用時，記得另外記下查明異常花了多久、初稿改了幾次。</figcaption>
    </figure>
  }} contrast={{
    title:"工作內容沒變，為什麼分數會降低？",
    content:<>
      <p>以往對帳時可以直接匯入試算表，現在只收到掃描檔，得逐行檢查文字辨識有沒有出錯。即使一樣是對帳，工具能不能直接讀取資料，也會影響它能幫上多少忙。</p>
      <p>工時和其他回答維持不變，只把重複程度、資料可讀性與驗收標準三項的總分從 8 分調成 7 分。依照<a href="#basis">兩項指標的計算方式</a>，「AI 能幫多少」會從約 82.87 分降到 78.73 分，四捨五入後顯示 79 分。</p>
      <p><strong>少了 4 分，反映的是填答內容改變。</strong>這次試算無法估計測量誤差，也無法推論被取代的機率降低了四個百分點。</p>
    </>,chart:<Sensitivity title="工作條件總分，滿分 9 分" names={["AI 能幫多少（分）","人工依賴（分）"]} cases={[
      {label:"原本 8 分",values:[83,33],explanation:"任務基礎分為 83 分，納入工作條件後四捨五入仍是 83 分。人工依賴另計。"},
      {label:"改為 7 分",values:[79,33],explanation:"工作條件少 1 分，AI 協助程度降到 79 分。到場需求與判斷責任都沒變。"},
      {label:"改為 6 分",values:[75,33],explanation:"83 × 60% + 93 × 6 ÷ 9 × 40% 會得到 74.6，四捨五入為 75 分。"}
    ]}/>
  }} evidence={{
    title:"怎麼判斷一份 AI 職業替代評估是否可信？",
    intro:<><a href="https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure">國際勞工組織 2025 年的研究</a>綜合任務資料、專家意見與模型預測，估算不同職業受生成式 AI 影響的程度。從任務可能改變到個人失去工作，還牽涉雇主如何採用工具與調整人力。</>,
    rows:[
      ["穩定性","隔幾天再用同一份工作紀錄估算工時。若差異很大，先核對哪些工作在兩次填答時被歸到不同類別。"],
      ["實際效益","想知道高分任務是否適合交給工具，要追蹤試用後的總耗時、錯誤和重做次數。只看產出初稿的速度，很容易漏掉複核成本。"],
      ["預測範圍","要預測職缺增減，還得掌握企業採用率、業務需求和人力調整紀錄。光看這兩項分數，無法推算裁員人數或職位消失的年份。"]
    ],limits:"費馬用這套權重試算分工。上述研究並未驗證這些權重，目前也沒有足夠證據說明測驗能多準確地預測個人失業。"
  }} repeat={{
    title:"重測前，有哪些工作容易漏算？",
    intro:"同樣做會計，有人負責大量登錄資料，有人專門處理查核爭議。翻看近四週的行事曆和交件紀錄，確認清單上的任務確實由你負責。",
    checks:[
      ["補上看不見的工時","把釐清需求、安撫客戶和處理例外的時間算回來。只記下「回信」兩個字，很容易漏掉這些工作。"],
      ["確認使用條件",<>即使工具能寫初稿，仍要考慮存取權限、保密規定和簽核流程。先問清楚<a href="#review">哪些步驟必須由人複核</a>。</>]
    ]
  }} decision={["考慮轉職時，怎麼用這份結果？","挑一項最花時間的任務，問新團隊目前用工具做到哪一步、出錯由誰修正，再把想補強的技能列入下次試做計畫。若要分享結果，分享卡不含公司名稱、薪資或逐題答案。"]} action={<a href="#job-find">免費開始測驗<ArrowRight size={18} aria-hidden/></a>}/>;

  return <Accuracy reading={{
    title:"AI 能帮多少得了 83 分，就能省下八成时间吗？",
    content:<>
      <p>不能。<JobExampleLink label="会计示例" href="#try"/>里，每工作 10 小时，约有 7 小时在匹配凭证和核对银行流水。工具可以列出没配上的交易，但要找客户确认付款用途，仍得等对方答复。</p>
      <p>想知道能省多少时间，可以找两批数量和难度相近的凭证。一批照常处理，一批用获准的工具辅助。都做到可以交付，再把整理资料、核对和返工的时间加起来比较。</p>
      <a href="#mix">核对自己的工时分配</a>
    </>,chart:<figure>
      <strong>会计示例 · 每 10 小时花在哪里？</strong>
      <div className={s.jobTime} aria-hidden>{Array.from({length:10},(_,i)=><i key={i}/>)}</div>
      <p>从左到右，每格 1 小时</p>
      <p><b>7 小时</b> 整理匹配　<b>2 小时</b> 起草制作　<b>1 小时</b> 沟通协商</p>
      <figcaption>工时按任务分配。例外要查多久、草稿要改几次，需要在试用时另外记录。</figcaption>
    </figure>
  }} contrast={{
    title:"做的工作没变，为什么估分会降低？",
    content:<>
      <p>假设原先能直接导入电子表格，现在只收到扫描件，常要逐行检查识别结果。同样是对账，资料能否直接读取会影响工具能接手多少工作。</p>
      <p>保持工时和其他回答不变，把重复程度、资料可读性、验收标准这三项的合计从 8 降到 7。按<a href="#basis">两项指标的计算方法</a>，AI 能帮多少从约 82.87 变成 78.73，报告取整显示 79 分。</p>
      <p><strong>相差 4 分，反映的是输入变化。</strong>这次试算没有测出实际误差，也没有证据说明岗位风险下降了四个百分点。</p>
    </>,chart:<Sensitivity title="工作条件合计 · 满分 9 分" names={["AI 能帮多少（分）","人工依赖（分）"]} cases={[
      {label:"原答卷 8 分",values:[83,33],explanation:"任务基础分 83，结合工作条件后取整也为 83。人工依赖另算。"},
      {label:"改为 7 分",values:[79,33],explanation:"工作条件少一分，AI 协助估计降至 79。现场要求和判断责任没有变化。"},
      {label:"改为 6 分",values:[75,33],explanation:"按 83 × 60% + 93 × 6 ÷ 9 × 40% 得到 74.6，取整后为 75。"}
    ]}/>
  }} evidence={{
    title:"怎样判断一份职业替代评估是否可信？",
    intro:<><a href="https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure">国际劳工组织 2025 年研究</a>结合任务资料、专家意见和模型预测，估计职业接触生成式 AI 的程度。从任务可能受影响，到个人真的失去工作，中间还有一系列决策。</>,
    rows:[
      ["稳定性","对照同一份工作记录，隔几天再估一次工时。如果差别很大，先查看两次把哪些任务归到了不同类别。"],
      ["实际效用","要检验高分任务是否更适合用工具，需要跟踪试用后的净耗时、错误和返工。只看生成草稿的速度会漏掉复核成本。"],
      ["预测范围","要预测岗位数量变化，还需要企业采用率、业务需求和人员调整记录。两项任务分数都无法单独提供这些信息。"]
    ],limits:"费马的权重用于试算分工。上述研究没有验证这套权重，当前也没有可据此报告的个人失业预测准确率。"
  }} repeat={{
    title:"再测一次之前，先核对哪些遗漏？",
    intro:"同叫会计，有人负责批量录入，有人专门处理审计争议。对照最近四周的日程和交付记录，先确认清单里的工作确实由你承担。",
    checks:[
      ["补上隐形工作","把追问需求、安抚客户、处理例外的时间记回来。这些环节很容易被一条“写邮件”盖住。"],
      ["核实使用条件",<>即使工具能生成草稿，权限、保密和审批要求也会限制实际使用。问清<a href="#review">哪些步骤必须由人复核</a>。</>]
    ]
  }} decision={["准备换岗时，怎样用这份结果？","带着最耗时的一项任务去问目标团队，工具目前能处理到哪一步，出错时谁负责修正。再把需要补的技能写进下一次试做计划。"]} action={<a href="#job-find">免费开始测试<ArrowRight size={18} aria-hidden/></a>}/>;
}
