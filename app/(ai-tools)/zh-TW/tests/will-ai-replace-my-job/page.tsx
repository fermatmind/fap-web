import { job, translations } from "@/content/tests/iq-master/entries/job.zh-TW";
import { Fragment } from "react";
import {JobScienceTw} from "@/components/ai-suite/job45/LocalizedJobScience";
import {JobReasons} from "@/components/ai-suite/job45/JobReasons";
import {JobAccuracy} from "@/components/ai-suite/job45/JobAccuracy";
import {JobJourney} from "@/components/ai-suite/job45/JobJourney";
import { JobDecisionTw } from "@/components/tests/master/JobDecision";
import { JobChange } from "@/components/tests/master/JobChange";
import { JobCases } from "@/components/ai-suite/job45/JobCases";
import { JobMix } from "@/components/tests/master/JobMix";
import { JobDefinition } from "@/components/tests/master/JobDefinition";
import { traditionalScope } from "@/components/ai-suite/job45/scope.zh-TW";
import { JobBenefits } from "@/components/ai-suite/job45/JobBenefits";
import { JobScoring } from "@/components/tests/master/JobScoring";
import { JobChoiceTw } from "@/components/ai-suite/job45/JobChoice";
import { aiRoute } from "@/components/ai-suite/route";
import { packs } from "@/components/ai-suite/packs";
import { LocalizedJobPage } from "@/components/ai-suite/job45/LocalizedJobPage";
import { JobPracticeTw } from "@/components/ai-suite/job45/LocalizedJobPractice";
import { ReportGuide } from "@/components/tests/master/ReportGuide";
import { JobExampleLink } from "@/components/ai-suite/job45/Job45";

const slug = "will-ai-replace-my-job";
export const { generateMetadata } = aiRoute("zh-TW",slug);

export default function Page(){
  const guide=packs["zh-TW"].guide.pages[slug];
  return <LocalizedJobPage locale="zh-TW" reportHeading={job.reportHeading} readHeading={job.readHeading} signalsHeading={job.signalsHeading} reasonHeading={job.reasonHeading} limitsHeading={job.limitsHeading} methodHeading={job.methodHeading} reviewHeading={job.reviewHeading} changeHeading={job.changeHeading} jobsHeading={job.jobsHeading} basisHeading={job.basisHeading} compareHeading={job.compareHeading} mixHeading={job.mixHeading} scopeHeading={job.scopeHeading} benefitsQuestion={job.benefitsQuestion} labels={job.labels} facts={job.facts} sampleLabel={job.sampleLabel}
    closing={job.closing}
    ending={job.ending}
    sections={{
      benefits:<JobBenefits translation={translations.JobBenefits}/>,
      scope:<JobDefinition copy={traditionalScope}/>,
      mix:<JobMix copy={{
        intro:"以會計人員的十小時為例，比對憑證用四小時、銀行對帳三小時、草擬報表兩小時，另有一小時用來溝通。前三項合計九小時。即使 AI 標出疑似重複的款項，仍需要人核對。這九小時是工作時間，不能直接算成省下的時間。",
        time:{
          caption:"會計範例 · 四項工作怎麼分成三組工時？",unit:"小時",
          labels:["整理與起草","分析與複核","溝通、現場與決定"],
          details:["發票與憑證比對 40% ＋ 銀行對帳 30% ＋ 報表初稿 20%","沒有把分析或複核單獨列為主要任務","異常複核與溝通 10%"],
          note:"切換總時數，看看同一組比例換算成幾小時。範例答卷和報告分數不會改變。",
        },
        label:"六類工作任務的分類範例",
        activities:[
          ["整理比對","哪些資料可以先配對？","發票與憑證比對占四成，銀行對帳占三成。這兩項都要核對不同來源的紀錄，所以十小時中有七小時歸在這一類。"],
          ["起草製作","寫初稿的時間算在哪裡？","月結和撰寫報表初稿用了兩小時。加上整理比對的七小時，就是圖中的九小時。定稿前仍要有人確認數字。"],
          ["分析複核","為什麼圖上是零小時？","每項任務依主要做法分類。對帳時也會查憑證，但這段時間已經算在對帳裡，不能重複計入複核。"],
          ["溝通協商","任務名稱有複核，為什麼歸在溝通？","最後一小時主要用來向其他部門確認異常原因，討論怎麼處理。若你主要靠自己查證，分類就可能不同。"],
          ["現場操作","哪些工作一定要到現場？","到倉庫清點存貨，和坐在電腦前核對庫存表，可以分開記錄。這份答卷沒有另外列出現場操作的時間。"],
          ["決定簽核","最後由誰拍板？","寫報告和核准報告的可能是不同人。如果你也要簽核，回想上次審查花了多久。花的時間短，責任仍可能很重。"],
        ],
        question:"整理與起草占 90%，就能省下九成工時嗎？",
        conclusion:"先把準備、檢查和重做的時間都算進去。",
        example:"假設手動對帳要三小時。改用工具後，準備資料和比對各花半小時，人工查證再花一小時，總共兩小時。這次省下一小時，占原本十小時工作量的一成。",
        overview:<>打開<JobExampleLink href="#try" label="完整會計範例"/>，對照「AI 能幫多少」83 分和「人工依賴」33 分。分數描述任務特性，實際節省多少時間要靠試做紀錄。兩次都用同一批資料，交付前也要按相同標準<a href="#review">核對差異</a>。</>,
        denominator:"報告上的「已選任務內部比例」以什麼為分母？",
        explanation:<>只算你選的任務。假設一週工作 40 小時，選出的任務合計 20 小時，其中 10 小時在整理資料，整理就占已選任務的 50%，占整週的 25%。<a href="#method">作答時</a>可以調整預設的 3∶2∶1 權重。若另外留出其他工時，報告會把那部分列為「尚未分類」。</>,
      }}/>,
      compare:<JobChoiceTw/>,
      basis:<JobScoring locale="zh-TW"/>,
      jobs:<JobCases locale="zh-TW" jobs={guide.jobs} caption="六種職業的 AI 協作範例"
        columns={["職業","AI 可以先做的事","你要核對的細節","由你做的決定"]}
        rows={{
          "computer-programmers":["程式設計師","依 API 規格列出測試案例","重現邊界條件下的錯誤，確認測試能找出問題","決定是否上線、何時還原舊版"],
          lawyers:["律師","按日期整理公開資料","逐一查核原文和適用條件","決定訴訟策略並向當事人說明"],
          "accountants-and-auditors":["會計師","依範本將已去識別化的憑證分類","比對原始憑證，追查金額差異","決定如何入帳並完成簽核"],
          "graphic-designers":["平面設計師","整理視覺風格，試排版面","核對品牌規範、字型授權和出血範圍","與客戶討論取捨，確認打樣後能否付印"],
          "high-school-teachers":["高中教師","依學習重點擬練習題","試做題目，核對答案和難度","依課堂反應調整教學，與家長溝通"],
          "advertising-promotions-and-marketing-managers":["行銷經理","試寫幾組標題，擬出週報大綱","查核數據來源和活動辦法","分配預算並說明廣告投放決策"],
        }}
        intro={<>
          <p>AI 可以幫老師出練習題，也能協助會計師將憑證分類。題目適合班上學生嗎？兩張憑證記的是同一筆交易嗎？這些細節仍得由熟悉情況的人確認。</p>
          <p>點選職稱可以查看日常工作。挑一列跟你做過的事比一比。上次哪個步驟最花時間？哪一步出了錯最難補救？</p>
        </>}
        title="換成你的一天，會怎麼分工？" topics={[
          ["哪一步最花時間？","寫測試案例只花半小時，重現錯誤卻花了一下午。試著分開記錄這兩段工時。",["估算工時占比","#mix"]],
          ["哪些資料可以用？","整理文件前，先分清楚哪些內容已經公開，哪些只能在指定環境中處理。",["查看複核條件","#review"]],
          ["檢查要花多久？","AI 很快就能出十題，但老師得逐題試做。估算省下的時間時，別漏掉查錯和改題的工時。",["了解任務分數","#basis"]],
          ["誰能決定是否付印？","設計初稿通過後，誰來核對打樣？如果顏色有落差，誰有權暫停印刷？",["了解評估範圍","#scope"]],
          ["職稱能說明多少？","兩個人都做行銷，一人負責寫週報，另一人分配預算。兩人能交給 AI 的工作有什麼不同？",["閱讀職業研究","#signals"]],
          ["下次還要這樣分工嗎？","下次做同一類工作時，分別記下起草、核對和重做的時間。比較兩次紀錄，再決定要保留哪些做法。",["選擇重測時機","#change"]],
        ]}/>,
      change:<JobChange locale="zh-TW"/>,
      review:<JobDecisionTw/>,
      method:<JobJourney locale="zh-TW"/>,
      limits:<JobAccuracy locale="zh-TW"/>,
      reason:<JobReasons locale="zh-TW"/>,
      signals:<JobScienceTw/>,
      read:<JobPracticeTw/>,
      try:<ReportGuide locale="zh-TW" summary={[
        ["任務分布","真的能省下九成工時嗎？","整理與起草 90%","溝通等 10%",<Fragment key="tasks">憑證比對、銀行對帳、月結報表初稿合計占了<a href="#mix">九成工時</a>。雖然「分析與複核」這一欄是 0%，對帳時仍得核對原始紀錄，不能把這段時間全部算成省下來的工時。</Fragment>],
        ["協助與複核","兩項分數加起來怎麼會超過 100？","AI 能幫多少 83","人工依賴 33",<Fragment key="review">兩項指標<a href="#basis">各自計分</a>。工具能快速列出疑似重複的付款紀錄，仍得有人確認兩筆紀錄是否來自同一筆交易。兩項都能得分，分數相減也算不出失業機率。</Fragment>]
      ]} title="先看單位，再讀數字" hint="前兩組取自會計範例。第三組換成會議紀錄，示範怎麼計算實際花費的時間。" scale="工時占比 · %"
      pairs={[
        {label:"兩項任務",question:"哪項工作花的時間比較多？",rows:[["憑證比對","每週工時","40%",40],["銀行對帳","每週工時","30%",30]],title:"工時占比告訴你時間花在哪裡",note:"另外三成用來起草月結報表和溝通異常狀況。試用工具時，挑一筆已查明原因的差額，看看工具能不能從交易明細中找出來。"},
        {label:"兩項指標",question:"找出異常就能直接改帳嗎？",scale:"各項 0–100 分",rows:[["AI 能幫多少","協助程度","83",83],["人工依賴","人工把關","33",33]],title:"初步篩選和核准更正是兩件事",note:"先請工具列出相關憑證，再由經辦人確認退款是否已入帳。光看分數，無法判斷哪筆帳該沖銷。"},
        {label:"試做紀錄",question:"初稿只花 5 分鐘，實際省了多久？",scale:"會議紀錄示例 · 0–30 分鐘",rows:[["人工整理","原本流程","30 分鐘",100],["AI 協助","含核對與補寫","27 分鐘",90]],title:"這次只省了 3 分鐘",note:"假設起草花 5 分鐘，核對原文花 18 分鐘，再花 4 分鐘補上遺漏的內容。逐項確認負責人、期限和待議事項。若漏了重要承諾，先調整核對步驟。"}
      ]} end={["下週先試哪一項工作？",<Fragment key="next">從報告的本週行動中挑一項有明確答案的任務。在獲准的環境中使用去識別化的資料，記下第一個錯誤出現在哪一步。下次換一份資料，用同樣的<a href="#read">核對方式</a>再試一次。</Fragment>]}
      sample={<JobExampleLink href="#try" label="開啟完整會計範例 ↗"/>}/>,
    }}/>;
}
