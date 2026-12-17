import {JobExampleLink} from "./Job45";
import {Science} from "@/components/tests/master/Science";

export function JobScienceTw(){
  return <Science intro={["會計人員用工具自動對帳，職缺就會減少嗎？",
    "月底對帳時，工具把金額和日期相同的交易列在一起。會計人員省下翻找表格的時間，還得查清楚一筆貨款為什麼分成兩次支付。",
    <>研究<strong>職業暴露程度</strong>時，要把工作拆成任務，逐一判斷技術可能影響哪些步驟。想知道就業人數會怎麼變，還得考慮服務需求。客戶增加時，即使每筆帳花的時間縮短，團隊也可能比以前更忙。</>,
    "比較下列數字時，先看各自統計的是哪些人、哪段期間，或哪一項工作。",
    <a key="scope" href="#scope">為什麼先看任務，再看職稱？</a>
  ]} model={{title:"這三個比例的分母各是什麼？",instruction:"點選比例查看範例",root:["職業研究與個人工時紀錄","三種比例無法直接相加或相減"],branches:[
    ["約¼","職業暴露","全球","ILO · 2025","全球就業人口","全球每四名就業者中，約有一人從事的職業可能受到生成式 AI 影響。這項估計按職業分類，無法看出個人每天使用 AI 多久。"],
    ["5%","就業成長率","美國","BLS · 會計師與稽核人員","2025 至 2035 年","以美國 2025 年這類職業的就業人數為基準，預估十年間的淨變化。這個比例沒有單獨估算 AI 造成的影響。"],
    ["30%","工時占比","會計範例","費馬 · 虛構答卷","每 10 小時有 3 小時","這位會計人員有 30% 的工時用在銀行對帳。即使工具能比對部分交易，還是得留時間追查例外狀況、複核結果。"]
  ],caption:"第一項是職業暴露估計，第二項是就業預測，第三項來自會計範例。三者都無法告訴你個人失業的機率。"}}
  comparison={[
    ["怎麼從職業資料找出自己的任務？","找出和自己工作相近的職業，寫下上次完成一件工作經過哪些步驟。比對交易、詢問款項用途、簽名確認，可以分開記錄。",
      "如果例行比對已經交給同事，你只處理例外狀況，就依自己負責的部分分配工時。",<a key="mix" href="#mix">對照會計範例的工時分配</a>],
    ["怎麼判斷工具能接手哪一步？","即使工具能讀取交易日期和金額，也要確認公司是否允許使用這些資料，以及發生錯誤時由誰確認和更正。",
      "拿最近四週或一個完整工作週期的紀錄來核對。碰到季底結帳，平時少見的人工複核也可能花上一整天。",<a key="review" href="#review">哪些任務需要人工複核？</a>]
  ]} heading="兩份職業研究各自衡量了什麼？" studies={[
    ["暴露程度最高的職業占多少？","3.3%","最高暴露組占全球就業人口的比例","國際勞工組織等研究團隊依任務評估生成式 AI 的影響，再將職業按暴露程度分組。最高的這一組已經包含在前面約四分之一的估計中。許多工作仍需要人參與，任務分工可能跟著改變。",
      <a key="ilo" href="https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure">ILO（2025）職業暴露指數</a>],
    ["就業人數增加，日常工作還會改變嗎？","成長 5%","美國會計師與稽核人員 · 2025 至 2035 年預測","美國勞工統計局預估這類職業的就業人數會增加。同時，自動化可以減少部分例行工作，讓會計人員有更多時間做分析。想知道在地企業是否徵才，仍要查實際職缺。",
      <a key="bls" href="https://www.bls.gov/ooh/business-and-financial/accountants-and-auditors.htm">BLS 會計師與稽核人員就業展望</a>]
  ]} note={["這兩份研究會直接改變我的測驗結果嗎？",<>費馬依你填寫的任務、工時和工作條件<a href="#basis">計算兩項指標</a>。打開<JobExampleLink label="會計範例" href="#try"/>，挑一項常做的任務，記下使用工具前後各花多少時間，連複核和重做的時間也算進去。</>]}/>;
}

export function JobScienceEn(){
  return <Science intro={["Does automated reconciliation mean fewer jobs for accountants?",
    "At month-end, a tool groups transactions with matching dates and amounts. The accountant spends less time searching spreadsheets but still has to find out why a customer split one invoice across two payments.",
    <>To estimate <strong>occupational exposure</strong>, researchers break work into tasks and ask which steps a technology could affect. Employment also depends on demand. If the firm takes on more clients, the team could be busier even as each invoice takes less time.</>,
    "Before comparing the figures below, check whose jobs, which years or how many hours each one covers.",
    <a key="scope" href="#scope">Why start with tasks rather than job titles?</a>
  ]} model={{title:"What does each percentage measure?",instruction:"Select a figure to see what it counts",root:["Job research and personal records","These figures have different denominators"],branches:[
    ["≈¼","AI exposure","Worldwide","ILO · 2025","Workers worldwide","About one in four workers is in an occupation with some exposure to generative AI. Grouping workers by occupation doesn’t tell us how much time any one person spends using AI."],
    ["5%","Job growth","United States","BLS · Accountants and auditors","2025 to 2035","The projection measures net change over ten years relative to the number of US accountants and auditors employed in 2025. It doesn’t isolate the effect of AI."],
    ["30%","Time spent","Example","FermatMind · Fictional example","3 out of 10 hours","This accountant spends 30% of working hours on bank reconciliation. Even if a tool matches some transactions, the accountant needs time to investigate exceptions and check the results."]
  ],caption:"The first figure estimates exposure, the second projects job growth and the third describes one schedule. None gives your probability of losing a job."}}
  comparison={[
    ["Which tasks in the research do you actually do?","Find an occupation close to yours. Think back to the last time you completed a piece of work. Matching transactions, asking what a payment was for and signing off on the accounts are separate steps.",
      "If a colleague handles routine matches and you only investigate exceptions, allocate your hours to the part you do.",<a key="mix" href="#mix">Compare the accountant’s time breakdown</a>],
    ["Which step could a tool take over?","A tool might read transaction dates and amounts. Check whether company policy allows you to share those records with it and who would spot and correct mistakes.",
      "Review the past four weeks or a full work cycle. A manual check you rarely do might take a whole day at the end of a quarter.",<a key="review" href="#review">Which tasks need human review?</a>]
  ]} heading="What do the two labor market sources tell us?" studies={[
    ["How many workers are in the highest exposure group?","3.3%","Share of global employment in the highest category","The International Labour Organization and its partners assessed tasks and grouped occupations by exposure to generative AI. The highest category is already part of the one-in-four estimate. Many tasks still require people, so the division of work may change.",
      <a key="ilo" href="https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure">ILO occupational exposure index (2025)</a>],
    ["Can employment grow while the work changes?","5% growth","US accountants and auditors · 2025–2035 projection","The US Bureau of Labor Statistics projects an increase in employment. Automation could also reduce routine work and leave accountants more time for analysis. Check local openings to see which firms are hiring near you.",
      <a key="bls" href="https://www.bls.gov/ooh/business-and-financial/accountants-and-auditors.htm">BLS outlook for accountants and auditors</a>]
  ]} note={["Do these figures directly change my result?",<>FermatMind uses the tasks, hours and working conditions you report to <a href="#basis">calculate two indicators</a>. Open the <JobExampleLink label="accounting example" href="#try"/> and pick a frequent task. Time it with and without the tool, including any checks and rework.</>]}/>;
}
