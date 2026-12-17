import type {ReactNode} from "react";
import {Application} from "./Application";

export function CareerPracticeTw({days}:{days:ReactNode}){
  return <Application intro={["喜歡分析資料，為什麼還要問清楚班表？",
    "兩份工作都要找出訂單延誤的原因。一份讓你每天上午專心分析資料，另一份要輪班接倉庫的電話，隨時調度人力。興趣能幫你挑出這兩份工作。要決定先應徵哪一份，還得看你能不能接受這樣的安排。",
    "點選圖中的數字，看看左圖的信賴區間怎麼讀，以及右圖用哪兩種方式估計興趣和工作表現的關聯。"]}
    charts={[
      {title:"興趣契合程度與整體工作滿意度",scope:"同一個校正相關係數 ρ 的點估計與 95% 信賴區間",max:.5,digits:2,initial:1,
       rows:[
        ["區間下限",.16,"區間反映估計的不確定性","0.16 是整體相關估計的信賴區間下限。這個數字無法告訴你個人的工作滿意度最低會有幾分。"],
        ["整體估計",.19,"105 項研究，共 39,602 人","興趣和工作環境越契合，整體工作滿意度平均略高。相關係數 0.19 無法換算成你有 19% 的機會喜歡這份工作。"],
        ["區間上限",.21,"三列描述同一個研究結果","0.21 是信賴區間上限。三列合起來讀作 ρ = 0.19，95% 信賴區間為 0.16–0.21。"]],
       legend:["105 項研究 · 39,602 人"],source:<a href="https://www.sciencedirect.com/science/article/pii/S0001879120301287">Hoff 等人（2020）興趣契合與滿意度</a>},
      {title:"興趣與工作表現",scope:"在職者樣本的後設迴歸分析。前兩列為校正相關，第三列為兩者的差。",max:.5,digits:2,initial:1,
       rows:[
        ["興趣分數",.20,"先看一個人喜歡什麼","直接用興趣量表分數探討興趣和工作表現的關係，後設迴歸模型的基準估計值是 0.20。"],
        ["人職契合",.36,"把工作環境一起納入考量","研究者同時考量個人興趣和職業環境，得到的相關估計值是 0.36。假如你喜歡查錯，這份工作真的會讓你追查原因嗎？"],
        ["兩者相差",.16,"0.36 − 0.20 = 0.16","兩個估計值相差 0.16。這個差距無法表示轉調後績效會進步多少。研究也沒有單獨檢驗費馬的工作條件題。"]],
       legend:["直接採用興趣量表分數 0.20","採用興趣與職業環境契合指標 0.36"],source:<a href="https://pubmed.ncbi.nlm.nih.gov/26168474/">Nye 等人（2012）興趣、表現與持續投入</a>}
    ]} note="兩張圖只顯示 0 到 0.50。工作表現研究校正了間接範圍限制與結果指標的測量誤差。兩項研究衡量的結果不同，無法用 0.36 和 0.19 的差距判斷工作表現比滿意度容易預測多少。"
    topics={[
      ["試做時很投入，就該投履歷嗎？","你可能很享受替倉庫排班，把每個人的需求排進同一張表。實際上班還要處理臨時請假、解釋調班原因。試做完，先列出草稿沒涵蓋的工作。",
        <>帶著班表請教職涯顧問，還漏了哪些日常任務？再問問在職的人，上次有人請假時，誰負責找人代班、誰得留下來？<a href="https://doi.org/10.1111/j.1744-6570.2005.00672.x">工作契合度研究</a>也分開探討人與職務、人與團隊的契合程度。</>],
      ["兩個方向都喜歡，怎麼選？","先寫下最晚幾點能下班、每個月最多能出差幾天。職缺沒寫清楚的條件，留到面試時問。也可以找另一個團隊確認，看看情況是否相同。",
        "如果你喜歡這份工作，只是無法配合這家公司的輪班制度，可以保留方向，換個團隊看看。若連最常做的任務都不想再試，就用同樣的方法檢視第二個方向。"]
    ]} extra={days}
    exercise={["用 15 分鐘找出一處排班衝突","倉庫在 14:00 到 16:00 需要兩人同時值班。小林和小周都在值班，小林 15:00 下班，小周 16:00 下班，小許 16:00 才到。請提出一個調整方案。",
      [["畫時間軸","每半小時一格，標出誰在值班。"],["圈出缺口","寫清楚哪段時間少了幾個人。"],["請人複核","請同伴看過調整方案，問他還需要確認哪些事。"]],
      "查看排班範例與複核方法","15:00 到 16:00 只有小周值班，少一人。可以先問小許能否提早一小時上班，再確認調整後晚班的人力是否足夠。",
      "你比較想繼續調整班表，還是去了解同事的時間限制？把試做心得和一項實際職務要求記在一起，作為下一步的依據。"]}
    resources={["根據手邊的資料決定下一步","帶一頁資料去諮詢。寫下兩個方向、兩項不能讓步的條件和一次試做結果，留一欄記錄待確認的問題。",
      [["職涯探索工作表","記錄兩次嘗試","/zh-TW/career/interest-worksheet"],["完整報告範例","比較候選方向","/zh-TW/reports/samples/career94"],["內部轉調前的試做","挑一項任務","/zh-TW/articles/internal-transfer-try-one-task"],["工作條件對照","比較差異","#career-tradeoffs"]],
      "一週後決定要投履歷、再問另一個團隊，或先擱置這個選項。寫下什麼新資訊會讓你改變決定。"]}/>;
}

export function CareerPracticeEn({days}:{days:ReactNode}){
  return <Application intro={["If you enjoy data analysis, why ask about shifts?",
    "Two jobs involve finding out why orders arrive late. One gives you an uninterrupted morning to analyze the data. In the other, you take calls from the warehouse on a rotating shift and move staff around at short notice. Both might appeal to you, but the schedule could decide where you apply first.",
    "Select a value to explore the confidence interval for job satisfaction or compare two ways of studying job performance."]}
    charts={[
      {title:"Interest fit and job satisfaction",scope:"One corrected correlation (ρ) and its 95% confidence interval",max:.5,digits:2,initial:1,
       rows:[
        ["Lower limit",.16,"How precise is the estimate?","The lower confidence limit is 0.16. It describes uncertainty in the pooled estimate and tells you nothing about your own minimum level of satisfaction."],
        ["Estimate",.19,"105 studies with 39,602 people","On average, people whose interests fit their work environment reported slightly higher overall job satisfaction. A correlation of 0.19 doesn’t give you a 19% chance of liking a job."],
        ["Upper limit",.21,"All three rows describe one result","The upper confidence limit is 0.21. Read the rows together as ρ = 0.19 with a 95% confidence interval of 0.16–0.21."]],
       legend:["105 studies · 39,602 participants"],source:<a href="https://www.sciencedirect.com/science/article/pii/S0001879120301287">Hoff et al. (2020) on interest fit and satisfaction</a>},
      {title:"Interests and job performance",scope:"Meta-regression for employed participants. The first two values are corrected correlations. The third is their difference.",max:.5,digits:2,initial:1,
       rows:[
        ["Interest",.20,"Start with what someone enjoys","When researchers used interest inventory scores directly, the model estimated a baseline correlation of 0.20 with job performance."],
        ["Fit",.36,"Consider what the job involves","The estimate was 0.36 when researchers considered how well a person’s interests matched the work environment. If you enjoy tracing errors, how often will the job let you investigate one?"],
        ["Gap",.16,"0.36 − 0.20 = 0.16","The two estimates differ by 0.16. That gap can’t tell you how much your performance would improve after a transfer. The analysis didn’t evaluate FermatMind’s questions about working conditions."]],
       legend:["Interest score alone 0.20","Fit between interests and work environment 0.36"],source:<a href="https://pubmed.ncbi.nlm.nih.gov/26168474/">Nye et al. (2012) on interests, performance and persistence</a>}
    ]} note="Both charts show values from 0 to 0.50. The performance study adjusted for indirect range restriction and measurement error in outcomes. The studies measured different outcomes, so subtracting 0.19 from 0.36 won’t tell you how much easier it is to predict performance than satisfaction."
    topics={[
      ["I enjoyed the work sample. Should I apply?","You might love fitting everyone’s requests into a warehouse schedule. On the job, you’d also handle last-minute absences and explain shift changes. List the duties your trial left out.",
        <>Show a mentor your schedule and ask what you missed. Ask an employee who found cover the last time someone called in sick and who had to stay late. <a href="https://doi.org/10.1111/j.1744-6570.2005.00672.x">Research on fit at work</a> also distinguishes fit with a job from fit with a team.</>],
      ["How do I choose between two roles I like?","Write down how late you can work and how many days a month you can travel. Turn anything the posting leaves unclear into an interview question. Check what you hear against the experience of another team.",
        "If you like the work but can’t manage the shift pattern, keep the role on your list and try another team. If you’d rather never repeat the most common task, give the second role the same trial."]
    ]} extra={days}
    exercise={["Find a staffing gap in 15 minutes","A warehouse needs two people on duty from 2 to 4 p.m. Alex and Sam start together at 2 p.m. Alex finishes at 3 p.m. and Sam at 4 p.m. Jo starts at 4 p.m. What change would you suggest?",
      [["Draw a timeline","Mark who’s on duty in each half-hour slot."],["Circle the gap","Note when the team is short and by how many people."],["Ask for a review","Show someone your proposal. What else would they check?"]],
      "See a possible fix and how to check it","From 3 p.m. to 4 p.m., only Sam is on duty. The team is one person short. Ask whether Jo could start an hour earlier, then check whether the evening shift would still have enough people.",
      "Would you rather refine the schedule or ask colleagues about their availability? Record what you enjoyed alongside a requirement from a real job posting."]}
    resources={["Choose your next step","Bring one page to a career advisor with two possible roles, two nonnegotiable conditions and one work sample. Leave space for questions you still need to check.",
      [["Career exploration worksheet","Record both trials","/en/career/interest-worksheet"],["Full sample report","Compare options","/en/reports/samples/career94"],["Try an internal move","Test one task","/en/articles/internal-transfer-try-one-task"],["Working conditions","Check trade-offs","#career-tradeoffs"]],
      "After a week, decide whether to apply, talk to another team or drop the role. Write down one piece of evidence that would change your mind."]}/>;
}
