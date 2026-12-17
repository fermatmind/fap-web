import {ArrowRight} from "lucide-react";
import {Journey} from "@/components/tests/master/Journey";
import {JobExampleLink} from "./Job45";

export function JobJourney({locale="zh"}:{locale?:"zh"|"zh-TW"|"en"}={}){
  if(locale==="en")return <Journey titles={["Choose tasks you do often","Estimate your time","Check who’s responsible"]}
    paragraphs={[
      "Search for your occupation or start with general tasks if no title fits. Select the work you do regularly. For a broad task like handling invoices, identify the step that takes most of your time.",
      "Group tasks by time spent over the last four weeks. The three levels use weights of 3:2:1. Adjust the shares if you have time records. The accountant lists matching receipts and reconciling bank statements separately.",
      "Follow-up questions depend on your answers. They cover access permissions, the consequences of errors and who checks the work. Your free report suggests one step where you could try a tool."
    ]}
    practice={{prompt:"Two payments have the same amount. Where does most of your time go?",hint:"Choose a step to see how it’s classified. This example doesn’t affect your scores.",choices:[
      ["Check each receipt","Pairing transactions with receipts counts as time spent matching records."],
      ["Contact the client","Asking what each payment covered counts as communication time."]
    ]}} handoff="If you do both, estimate the time for each step separately in the assessment."
    calculation={{title:"Accounting example · Matching",rows:[["Receipts and bank records","40% + 30%"],["Every 10 hours","About 7 hours"]],note:"This is time spent on these tasks. Try the tool to measure how much time you actually save.",link:["See how both scores work","#basis"]}}
    sample={{title:"One job, two estimates",detail:"Each score runs from 0 to 100.",rows:[["AI support",83,100],["Human input",33,100]],note:"AI can help match records. A person still checks unusual payments. The score of 83 doesn’t predict your odds of losing your job.",link:<JobExampleLink label="View the accounting example" href="#try"/>}}
    action={<a href="#job-find">Start the free test<ArrowRight size={18} aria-hidden/></a>} facts={["Up to 16 questions","Last four weeks","No sign-up"]}/>;
  if(locale==="zh-TW")return <Journey titles={["勾選常做的任務","分配近四週的工時","確認條件，查看分工建議"]}
    paragraphs={[
      "搜尋職業，勾選平常做的工作。找不到合適的職稱，也可以從通用任務開始。看到「處理帳單」這類描述，先想想自己主要負責哪個步驟。",
      "依花費的時間分成三級，系統會按 3∶2∶1 分配工時。有工時紀錄就手動微調。會計範例把比對憑證和銀行對帳分開填，兩項都歸在整理比對。",
      "接著回答資料存取權限、出錯的後果和複核責任等問題。題數會隨回答改變。免費報告會根據你的情況提出一項建議，幫你選擇先在哪個步驟試用工具。"
    ]}
    practice={{prompt:"兩筆付款金額相同，你花最多時間在哪一步？",hint:"試選一項，看看任務怎麼分。練習不計分。",choices:[
      ["逐筆比對憑證","把交易明細和憑證配對，這段工時歸在整理比對。"],
      ["聯絡客戶確認","向客戶確認兩筆款項的用途，這段時間算在溝通上。"]
    ]}} handoff="這裡只示範如何拆分任務。正式評估時，如果兩步都有做，請分別估算工時。"
    calculation={{title:"會計範例 · 整理比對",rows:[["比對憑證和銀行對帳","40% + 30%"],["每工作 10 小時","約 7 小時"]],note:"這是兩項任務所占的時間。實際能省下多少時間，還要試做才知道。",link:["查看兩項指標的算法","#basis"]}}
    sample={{title:"同一份會計工作的兩項估計",detail:"各自計分 · 每項 0–100 分",rows:[["AI 能幫多少",83,100],["人工依賴",33,100]],note:"工具能協助比對，異常付款仍需人工確認。83 分不代表被取代的機率。",link:<JobExampleLink label="查看完整會計範例" href="#try"/>}}
    action={<a href="#job-find">免費開始測試<ArrowRight size={18} aria-hidden/></a>} facts={["最多 16 題","依近四週估時","免註冊"]}/>;
  return <Journey titles={["选出常做的任务","分配最近四周的工时","核对条件，查看分工"]}
    paragraphs={[
      "搜索职业，勾选平时做的工作。找不到合适的职位，可以从通用任务开始。遇到“处理账单”这样的描述，先分清自己主要做哪一步。",
      "按耗时多少分三档，系统按 3∶2∶1 分配工时。有工时记录就手动微调。会计示例把匹配凭证和银行对账分开填，两项都算整理匹配。",
      "回答资料权限、出错后果和复核责任等问题，题数随回答变化。免费报告会给出一项建议，帮你决定先在哪一步试用工具。"
    ]}
    practice={{prompt:"两笔付款金额相同，你花时间最多的是哪一步？",choices:[
      ["逐笔对照凭证","把流水和凭证配对，这段时间归到整理匹配。"],
      ["联系客户确认","向客户问清两笔款项的用途，记下这部分沟通时间。"]
    ]}} handoff="这里只演示任务拆分，不计分。正式评估时，两步都做就分别估时。"
    calculation={{title:"会计示例 · 整理匹配",rows:[["匹配凭证加银行对账","40% + 30%"],["每工作 10 小时","约 7 小时"]],note:"这是任务占用的时间，能节省多少还要实际试做。",link:["查看两项指标的算法","#basis"]}}
    sample={{title:"这份会计工作的两项估计",detail:"独立计分 · 每项 0–100 分",rows:[["AI 能帮多少",83,100],["人工依赖",33,100]],note:"工具可以协助匹配，异常付款仍需人工确认。83 分不代表被替代的概率。",link:<JobExampleLink label="查看完整会计示例" href="#try"/>}}
    action={<a href="#job-find">免费开始测试<ArrowRight size={18} aria-hidden/></a>} facts={["最多 16 题","按近四周估时","免注册"]}/>;
}
