import {Application} from "@/components/tests/master/Application";
import {JobExampleLink} from "./Job45";

export function JobPracticeTw(){
 return <Application
  intro={["AI 幾秒就能列出差異，怎麼還是沒辦法早點下班？","假設你要核對一批發票。工具很快就列出金額不符的紀錄，卻也把幾筆分期付款標成異常。你得逐筆查合約、找經辦人確認，還要回頭檢查有沒有漏掉的問題。只看產生清單的速度，就會漏算這些時間。","點選一項任務，看看可以從哪裡開始試，再看一次試做的時間分配。"]}
  charts={[
   {title:"會計人員把時間花在哪裡？",scope:"費馬會計範例 · 四項任務各占總工時的比例",max:100,unit:"%",rows:[
    ["憑證比對",40,"先找重複的操作","發票與憑證比對占了四成工時。可以先按編號列出配對不上的項目，再回頭核對原始憑證。"],
    ["銀行對帳",30,"查清楚差額從哪裡來","工具可以先彙整交易明細。發現差額時，還要確認付款批次，以及誰核准了變更。"],
    ["月結初稿",20,"保留每個數字的出處","撰寫報表初稿時，註明數字取自哪張表、統計到哪一天。"],
    ["異常溝通",10,"把等待確認的時間算進去","異常複核與溝通占比最低。但關鍵憑證遲遲沒收到，整份報表都可能延後交件。"]
   ],source:<a href="#mix">核對範例的工時占比</a>},
   {title:"試做一批憑證，要花幾分鐘？",scope:"假設情境 · 各步驟花費的分鐘數",max:30,rows:[
    ["準備資料",8,"先整理好資料","確認獲准使用的範圍、整理欄位、移除重複列。準備的 8 分鐘也要算進去。"],
    ["產生清單",2,"工具執行了 2 分鐘","現在拿到的是一份可能有差異的清單，還沒逐筆確認。到這裡共花了 10 分鐘。"],
    ["複核修正",24,"人工複查花了 24 分鐘","逐筆核對原件，排除分期付款造成的誤報，再補上漏掉的項目。整批共花 8 + 2 + 24 = 34 分鐘。"]
   ],source:<a href="#review">哪些結果需要人工複核？</a>}
  ]}
  note="第一張圖看整份工作，第二張圖只計算一批憑證。假設同一批由人工處理要 40 分鐘，用工具協助後花了 34 分鐘，這次省了 6 分鐘。決定要不要繼續試之前，還要確認兩份結果是否一樣完整。"
  topics={[
   ["會計人員怎麼查出工具沒標記的問題？","挑幾筆金額和日期都相同的交易，逐筆核對原始編號。可能是兩張發票剛好同額，也可能是同一張發票登錄了兩次。","把誤報和漏報分開記。誤報太多會拉長複核時間，漏掉一筆重複付款則可能影響後續作業。"],
   ["律師審閱條款時，怎麼做同樣的比較？","拿一份公開的合約範本，試著列出日期和義務。找出一句含有「除非」的條款，檢查摘要有沒有保留例外。","分別記下找出原文、確認適用條件和修正摘要花了多久。即使日期都對，少了一個例外也值得回頭查。"]
  ]}
  exercise={["用自己的工作做一次比較","先確認哪些資料可以使用、由誰查核結果。尚未取得授權時，只用虛構資料。",[
   ["訂標準。","準備一份已知答案，列出絕對不能漏掉的項目。"],
   ["記全程。","分別記錄兩種做法從整理資料到確認交件的時間。"],
   ["查差異。","對照答案，統計漏報和誤報，再換一份難度相近的資料重試。"]
  ],"如果省了 6 分鐘，卻漏掉一項呢？","把補查、修正和重新交件的時間加回去。如果又花了 8 分鐘，總共就是 42 分鐘，比原本還多 2 分鐘。","下次縮小工具的工作範圍，只請它整理編號，再由經辦人核對重複紀錄。"]}
  resources={["想先試哪一項任務？","閱讀職業資料時，挑出跟實際分工相符的步驟。",[
   ["會計與審計","比較對帳、查證和解釋差異的工作。","/zh-TW/career/jobs/accountants-and-auditors#career-content-ai-impact"],
   ["律師","分辨整理資料和專業判斷的差別。","/zh-TW/career/jobs/lawyers#career-content-ai-impact"],
   ["測驗方式","依最近四週的實際工時填答。","#method"]
  ],<>開啟<JobExampleLink href="#try" label="會計範例"/>，對照任務分工。報告分數無法換算成個人失業機率。</>]}
 />;
}

export function JobPracticeEn(){
 return <Application
  intro={["If AI flags discrepancies in seconds, why am I still working late?","Suppose you’re checking a batch of invoices. The tool quickly lists mismatched amounts, but it also flags several scheduled installments as errors. You have to read the contracts, check with the people who handled the payments and look for problems the tool missed. Timing the list alone leaves out all that work.","Select a task to see where to start. Then explore how long each step took in a trial run."]}
  charts={[
   {title:"Where does an accountant’s time go?",scope:"FermatMind example · Share of total working time",max:100,unit:"%",rows:[
    ["Invoices",40,"Look for repetitive steps","Checking invoices and matching records takes 40% of the time. Try listing unmatched items by reference number, then check them against the source records."],
    ["Bank reconciliation",30,"Trace a difference","A tool can group transactions. When the totals differ, you still need to identify the payment batch and find out who approved any changes."],
    ["Month-end reports",20,"Keep a source for each figure","As you draft a month-end report, note which table each figure came from and the cutoff date it uses."],
    ["Exceptions",10,"Count the wait for confirmation","Reviewing and discussing exceptions takes the smallest share. One missing receipt can still delay the whole report."]
   ],source:<a href="#mix">Check the time breakdown in the sample</a>},
   {title:"How long does one batch take?",scope:"Illustrative trial · Minutes spent on each step",max:30,rows:[
    ["Prepare",8,"Get the records ready","Check which records you have permission to use, align the columns and remove duplicate rows. Count all 8 minutes of preparation."],
    ["Run",2,"Generate a list in 2 minutes","You now have a list of possible discrepancies. None have been verified yet. Total time so far is 10 minutes."],
    ["Review",24,"Spend 24 minutes checking the results","Check the originals, rule out false alarms from installment payments and add missing items. The total is 8 + 2 + 24 = 34 minutes."]
   ],source:<a href="#review">Which results need human review?</a>}
  ]}
  note="The first chart covers the whole job. The second covers just one batch. If the same batch took 40 minutes by hand and 34 minutes with AI, you saved 6 minutes this time. Before repeating the trial, check that both sets of results are equally complete."
  topics={[
   ["How can an accountant check what the tool missed?","Pick several transactions with identical amounts and dates. Compare their original reference numbers. Two invoices could have the same total, or one invoice could have been entered twice.","Record false alarms and missed items separately. False alarms add review time. Missing a duplicate payment could affect later work."],
   ["How could a lawyer compare two ways of reviewing a clause?","Use a public sample contract to try extracting dates and obligations. Find a clause with “unless” in it and check whether the summary preserves the exception.","Time how long it takes to find the original wording, verify when the clause applies and correct the summary. A missing exception warrants another look even if every date is right."]
  ]}
  exercise={["Compare two ways of doing your own task","Check what material you may use and who can verify the result. Without permission, use fictional records only.",[
   ["Define success.","Prepare an answer key and list the items you can’t afford to miss."],
   ["Time both runs.","Start with preparation and stop when you’ve checked the finished work."],
   ["Compare errors.","Count omissions and false alarms against the key. Repeat with material of similar difficulty."]
  ],"What if you saved 6 minutes but missed an item?","Add the time spent investigating, correcting and resending the work. Another 8 minutes brings the total to 42 minutes, 2 minutes longer than doing it by hand.","Next time, ask the tool only to organize the reference numbers. Have the person handling the records check for duplicates."]}
  resources={["Which task would you try first?","Look for steps in the job profiles that match your own responsibilities.",[
   ["Accountants and auditors","Compare reconciling records, checking sources and explaining differences.","/en/career/jobs/accountants-and-auditors#career-content-ai-impact"],
   ["Lawyers","Distinguish extracting information from exercising professional judgment.","/en/career/jobs/lawyers#career-content-ai-impact"],
   ["How to take the test","Use your actual hours over the past four weeks.","#method"]
  ],<>Open the <JobExampleLink href="#try" label="accounting example"/> to compare tasks. Report scores can’t tell you your personal odds of losing a job.</>]}
 />;
}
