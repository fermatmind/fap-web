import {Reasons} from "@/components/tests/master/Reasons";
import {JobExampleLink} from "./Job45";

export function JobReasons({locale="zh"}:{locale?:"zh"|"zh-TW"|"en"}={}){
  if(locale==="en")return <Reasons points={[
    ["Can AI help two support agents equally?","One agent handles routine questions and can draft replies using an approved knowledge base. A colleague handles escalated complaints and often has to find out who can authorize a refund.","Both call the task “replying to customers.” How much AI can help depends on how long each spends checking policies, negotiating exceptions and writing replies.","Break down your hours by task","#mix"],
    ["Why do I get two scores?","In the accounting example, organizing records and drafting reports take up 90% of the workweek. Factoring in working conditions gives the accountant a score of 83 for AI support and 33 for human input.","A tool can flag two payments for the same amount. A person still has to check whether someone paid the same bill twice. The scores measure different things, so they can add up to more than 100.","See how both scores work","#basis"],
    ["Which task should I try first?","Pick something you do often and can check easily. For example, ask AI to draft a reply to a public customer question. Check each sentence against company policy and note what you had to fix.","If you’re weighing up daily phone calls or rotating shifts, you can also use the career test to compare the job with your work preferences.","Explore your preferences in 94 questions","/en/tests/career-planning-and-work-style-test"]
  ]} profile={{locale,title:"An accountant’s workweek",source:"Sample responses",instruction:"Bars show the share of time spent on each task. Select a row to see what AI can do first and who checks the work.",columns:["Task","First step","Time"],unit:"%",rows:[
    ["Invoices","Match",40,"Find likely matches","Match invoices by reference number and amount. When several payments point to one invoice, the accountant checks the records."],
    ["Bank entries","Filter",30,"Find unmatched transactions","List bank transactions missing from the ledger. The accountant checks posting dates to see if the payment cleared the following month."],
    ["Reports","Draft",20,"Separate figures from causes","Draft a summary of changes using approved totals. The preparer checks the figures and asks the team what caused the changes."],
    ["Exceptions","List",10,"Assign follow-up","List the questions each discrepancy raises. The person responsible contacts colleagues to agree on the next step and a deadline."]
  ]}} footer={["Want to see the full example?","Compare the hours, both scores and the first suggested trial for this accountant.",<JobExampleLink key="sample" label="View the sample report" href="#try"/>]}/>;
  if(locale==="zh-TW")return <Reasons points={[
    ["同樣是客服，AI 能接手的工作一樣多嗎？","一位客服每天回覆常見問題，可以請 AI 依公司核准的知識庫草擬回覆。另一位專門處理轉交上來的客訴，常得先確認誰有權核准退款。","兩人都把這段時間記成「回覆訊息」。拆開來看，查條款、討論能否破例、寫回信各花多久，才知道 AI 能在哪一步幫上忙。","拆解任務，對照工時","#mix"],
    ["為什麼同一份答卷會有兩個分數？","會計範例裡，整理資料和撰寫初稿占了九成工時。把工作條件也算進去，「AI 能幫多少」是 83 分，「人工依賴」是 33 分。","AI 能快速找出金額相同的付款紀錄，至於是不是重複付款，還得由人查證。兩項分數分開計算，加起來可以超過 100 分。","看兩項分數怎麼算","#basis"],
    ["知道 AI 能幫忙後，該從哪一步試起？","先選一件經常做、容易核對的事。例如挑一則公開的客服提問，請 AI 擬一封回信，再逐句對照公司規定，記下哪些地方需要修改。","如果你在意的是自己喜不喜歡每天接電話、能不能接受輪班，也可以用職涯規劃測驗比較這份工作和你的偏好。","用 94 題職涯測驗對照工作偏好","/zh-TW/tests/career-planning-and-work-style-test"]
  ]} profile={{locale,title:"會計的四項工作",source:"固定範例答卷",instruction:"長條代表工時占比。點選任務，看看 AI 能先做什麼，以及交件前由誰確認。",columns:["任務","第一步","工時"],unit:"%",rows:[
    ["核對憑證","配對",40,"依欄位找出可能相符的發票","先按單號和金額列出可能相符的發票。遇到一張發票對應多筆付款，再由會計核對憑證。"],
    ["銀行對帳","篩選",30,"找出未入帳的交易","先列出帳上找不到的交易。會計再查入帳日期，確認是否只是跨月入帳。"],
    ["報表初稿","起草",20,"分開核對數字和原因","用獲准使用的彙整資料草擬變動說明。承辦人核對數字，再向業務部門確認原因。"],
    ["追查異常","列問題",10,"確認由誰跟進","先整理出需要追問的事項。負責人再聯絡相關同事，確認處理方式和期限。"]
  ]}} footer={["想看完整的會計範例嗎？","打開同一份答卷，對照工時分配、兩項分數和第一個試用建議。",<JobExampleLink key="sample" label="查看會計範例報告" href="#try"/>]}/>;
  return <Reasons points={[
    ["都做客服，能交给 AI 的工作一样多吗？","两位客服每天都要整理客户问题。一位主要回答标准咨询，可以对照已批准的知识库起草答复。另一位专门接手升级投诉，经常要确认退款权限。","即使两个人都把这项工作叫作“回复消息”，查条款、商量例外和写答复各占多少时间，也会影响工具能帮到哪一步。","拆开任务再看工时","#mix"],
    ["同一份答卷，为什么给出两个分数？","会计示例中，整理和起草占了九成工时。结合工作条件，报告给出“AI 能帮多少”83 分，另有一项“人工依赖”33 分。","两项各自计算。工具可以很快找出金额相同的付款，是否真的付了两次，还要有人核实。两项相加超过 100 分也不矛盾。","核对两项分数的算法","#basis"],
    ["知道哪些步骤能交给工具之后，怎么办？","先挑一项反复做、结果容易核对的工作。比如给标准咨询写回复，用一条公开问题试写一版，再逐句对照规定，记下需要人工纠正的地方。","如果你更在意自己愿不愿意每天接电话、能不能接受轮班，可以把相同的岗位拿去做职业规划比较。","用 94 题职业测试对照工作偏好","/zh/tests/career-planning-and-work-style-test"]
  ]} profile={{title:"会计的四项工作",source:"固定示例答卷",instruction:"选择一项任务，看看工具可以先做哪一步、交付前谁来核实。条形表示工时占比。",columns:["任务","先做","工时"],unit:"%",rows:[
    ["匹配凭证","配对",40,"按字段找候选","先按单号和金额列出可能配对的发票。遇到一张发票对应多笔付款，交给会计核对凭证。"],
    ["银行对账","筛选",30,"找未匹配流水","先列出账上暂时找不到的流水。会计再查入账日期，看是否只是跨月到账。"],
    ["报表初稿","起草",20,"分清数字和原因","用获准使用的汇总数据起草变化说明。经办人核对数字，向业务部门确认变化原因。"],
    ["异常沟通","列问题",10,"确认处理责任","把异常整理成需要追问的清单，由负责人联系相关同事，确认下一步和处理期限。"]
  ]}} footer={["想看完整的会计示例？","打开同一份答卷，核对工时分配、两项读数和第一步试用建议。",<JobExampleLink key="sample" label="查看会计示例报告" href="#try"/>]}/>;
}
