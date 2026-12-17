import Link from "next/link";
import copy from "@/content/tests/zh-reading.json";
import { PairedScores } from "./ChangeGuide";
import { DecisionGuide } from "./DecisionGuide";

export function HollandDecision(){
  const {lead,items:[s,c,again]}=copy.holland;
  return <DecisionGuide
    intro={<>不一定。霍兰德三字代码只记下得分靠前的三类兴趣。第三、第四名本来就接近时，末位字母换了，你愿意做的工作可能仍然很相似。{lead}</>}
    cards={[
      ["IAS",s[0],s[1],"看对方能不能说出调查发现"],
      ["IAC",c[0],c[1],"看同伴能不能按规则复核"],
      ["S 与 C",again[0],again[1],"记录你愿意主动改进的部分"],
    ]}
    choice="选实习时，怎么从招聘说明里找出 S 和 C？"
    reason="假设你看中两份用户研究实习，都写着“整理调研结果，协助团队沟通”。先问清上一位实习生交的是什么，再试着做其中最常见的一步。还没有实习经历，也可以用社团调查来练习。"
    columns={[["偏讲解","帮助别人读懂"],["偏核对","让资料可复查"],["两者结合","带同伴一起复核"]]}
    rows={[
      ["收到的任务","向社团成员讲清调查结论","把零散问卷合成一张表","让新成员能独立检查问卷"],
      ["先问什么","听众最想知道哪件事","不同批次用的单位相同吗","同伴在哪一步容易填错"],
      ["拿到空白项","解释为什么少算了一份","标出未作答，和零分区分","用一条空记录带同伴试填"],
      ["遇到质疑","听完疑问，再换一种说法","回到原表核对计算过程","一起重算，找出理解不同的地方"],
      ["交付结果","一页图文说明","带字段解释的明细表","一份可照做的检查示例"],
      ["怎样算做好","听众能说出结论和限制","换个人复核，结果也一致","新人能找到并修正错误"],
      ["面试追问","平时要向谁讲解结果？","每周有几批记录要核对？","谁负责培训和答疑？"],
      ["再做一遍","你想再找一位听众吗？","你想把规则补得更全吗？","你会主动观察新人怎么用吗？"],
    ]}
    source={<>表中是练习情境。也可以用<a href="#holland-workbench">借还台任务</a>再试一次，或从<a href="#holland-careers">六种兴趣的任务示例</a>中另选一项，把两次反馈放进<Link prefetch={false} href="/zh/career/interest-worksheet#my-worksheet">职业探索工作表</Link>。</>}
    question="招聘信息偏向 IAC，我测出 IAS，还值得投吗？"
    answer={<><b>值得先查清核对任务占多少时间。</b>如果每天只需整理一次记录，其余时间主要和人讨论调查结果，你可能愿意接受。若整周都在逐条复核，就先找一份相近的表格，连续做几轮再决定。</>}
    action={<>查看<a href="#holland-comparison">职业资料和岗位条件</a>时，把你愿意做的任务和已经能做好的任务分开列。最后核对任职要求，准备一份能展示技能的作品。</>}>
    <p>假设社团想知道，借还台排队到底要等多久。你查明放学后最拥挤，又把每个时段画成折线图。查原因用到研究型兴趣，设计图表用到艺术型兴趣。到了交接这一步，同一份材料还可以有两种不同的做法。</p>
    <div>
      <h3>为什么 C 多了 5 分，IAS 就成了 IAC？</h3>
      <p>看下面两份教学答卷。甲的社会型 S 得了 65 分，常规型 C 为 62.5 分。乙的 S 也是 65 分，但在两道关于整理和核对的题上，乙选择的喜欢程度都比甲高一档。按<a href="#holland-method">60 题计分规则</a>，C 的原始分从 35 升到 37，换算后就是 67.5 分。</p>
      <p>这样一来，C 从落后 S 2.5 分变成领先 2.5 分。只看末位字母，你可能以为乙不喜欢给人讲解。把六项分数摆在一起就会发现，两人对社会型活动的评分完全相同，研究型和艺术型也都排在前两位。</p>
    </div>
    <PairedScores title="两份答卷，只有常规型分数不同" labels={["甲 · IAS","乙 · IAC"]} values={[
      ["I 研究型",80,80],["A 艺术型",75,75],["S 社会型",65,65],["C 常规型",62.5,67.5],["R 现实型",45,45],["E 企业型",35,35],
    ]} note="每项满分 100，按甲的分数排列，两列保持同一行序方便比较。两份答卷仅用来演示排序，不能根据 5 分差距推算录用机会。"/>
    <p>如果你的结果也在第三名附近挤得很紧，先把<a href="#faq-riasec-code">分数接近的两类活动</a>一起留下。<a href="#holland-measurement-evidence">一题一档的换算步长</a>只能解释分数怎么来。要知道自己更愿意长期做哪件事，最好找一个能收到真实反馈的小任务。</p>
  </DecisionGuide>;
}

export function HollandDecisionTw(){
  return <DecisionGuide heading="比較項目"
    intro="不一定要換方向。何倫碼只列出分數最高的三型興趣。第三、第四名的分數很接近時，就算最後一個字母換了，你喜歡的工作內容也可能差不多。假設研究型 I 和藝術型 A 排在前兩名，接下來是社會型 S 和事務型 C。試著用同一份問卷資料做兩件事。"
    cards={[
      ["IAS","S・說明調查結果","找一位沒看過問卷的同學，說明你發現了什麼。聽聽他哪裡不懂，再換個方式解釋。","請同學用自己的話說出調查結果"],
      ["IAC","C・整理成表格","把同一批資料整理成表格，統一單位，標出漏填的欄位，寫下核對步驟。","請同學照著步驟核對一次"],
      ["S 和 C","兩天後再選一次","你想繼續幫人弄懂調查結果，還是想讓表格更好用？第一次做得比較順手，可能只是比較熟悉。","記下你想主動改進的地方"],
    ]}
    choice="找實習時，怎麼從職缺說明看出 S 和 C？"
    reason="兩個使用者研究實習職缺都寫著「整理調查結果，協助團隊溝通」。面試時可以問上一位實習生交了哪些成果，再挑最常做的一步試試看。還沒實習過，也可以拿社團問卷來練習。"
    columns={[["偏重說明","幫別人看懂"],["偏重核對","讓資料能複查"],["兩者兼顧","帶同學一起核對"]]}
    rows={[
      ["收到的任務","向社員說明調查結論","把零散問卷合併成一張表","讓新社員能自己檢查問卷"],
      ["先問什麼","大家最想知道什麼？","每批資料用的單位一致嗎？","哪一步最容易填錯？"],
      ["遇到空白欄位","解釋為什麼少算了一份","註明未填，和零分區分開來","用一筆空白紀錄帶同學試填"],
      ["有人質疑結果","聽完疑問，再換個方式解釋","回到原始資料核對算法","一起重算，找出理解不同的地方"],
      ["交付成果","一頁圖文說明","附欄位說明的明細表","一份能照著做的檢查範例"],
      ["怎樣算做好","聽眾能說出結論和限制","換人核對也得到相同結果","新社員能找出並修正錯誤"],
      ["面試時問","平常要向誰說明結果？","每週要核對幾批資料？","誰負責教新人、回答問題？"],
      ["再做一次","你想再找一位聽眾嗎？","你會想補齊核對規則嗎？","你會主動觀察新人怎麼用嗎？"],
    ]}
    source={<>表格是練習範例。可以用<a href="#holland-workbench">借還台任務</a>再試一次，或從<a href="#holland-careers">六型興趣的工作範例</a>另挑一項，把兩次回饋記在<Link prefetch={false} href="/zh-TW/career/interest-worksheet#my-worksheet">職涯探索工作表</Link>。</>}
    question="職缺看起來偏 IAC，我測出 IAS，還值得投履歷嗎？"
    answer={<><b>先問清楚核對資料占多少工時。</b>若每天只整理一次紀錄，其他時間多半和同事討論調查發現，這樣的分工也許就適合你。若整週都要逐筆核對，不妨找一份類似的表格，連續試做幾次再決定。</>}
    action={<>比較<a href="#holland-comparison">職業資料和職缺條件</a>時，把喜歡做的任務和已經做得好的任務分開列。最後核對應徵資格，準備一份能展示技能的作品。</>}>
    <p>社團想知道，在借還台排隊要等多久。你查出放學後人最多，又把各時段的等候時間畫成折線圖。追查原因用到研究型興趣，設計圖表用到藝術型興趣。接下來要把結果交給同學，你比較想怎麼做？</p>
    <div>
      <h3 id="holland-close-scores-heading">為什麼 C 多了 5 分，IAS 就變成 IAC？</h3>
      <p>甲的社會型 S 是 65 分，事務型 C 是 62.5 分。乙的 S 也是 65 分，但在兩題關於整理和核對的題目上，喜歡程度都比甲高一級。依照<a href="#holland-method">60 題計分方式</a>，C 的原始分數從 35 分增加到 37 分，換算後是 67.5 分。</p>
      <p>C 原本比 S 低 2.5 分，現在高出 2.5 分。單看最後一個字母，可能以為乙比較不喜歡向人說明。對照六型分數就會發現，兩人對社會型活動的喜好相同，研究型和藝術型也都排在前兩名。</p>
    </div>
    <PairedScores title="兩份模擬答卷，只有事務型分數不同" labels={["甲・IAS","乙・IAC"]} values={[
      ["I 研究型",80,80],["A 藝術型",75,75],["S 社會型",65,65],["C 事務型",62.5,67.5],["R 實作型",45,45],["E 企業型",35,35],
    ]} note="各型滿分 100 分。兩欄都按甲的分數排序，方便逐項比較。這個例子只示範排名變化，不能用 5 分的差距推算錄取機率。"/>
    <p>第三、第四名接近時，可以把<a href="#faq-riasec-code">兩類活動都留下來試做</a>。符合提示條件時，前三名內相鄰兩項差不到 5 分，報告會提醒你一起解讀。六型分數的母體標準差小於 10 時，報告只提供參考範例，不做個人化排序。這些門檻和<a href="#holland-measurement-evidence">一題差一級的換算分數</a>都無法估計測量誤差。</p>
  </DecisionGuide>;
}

export function HollandDecisionEn(){
  return <DecisionGuide heading="What to compare"
    intro="A change in the last letter of your Holland Code may make little difference to the work you enjoy. The code shows only your three highest interests. If Investigative and Artistic lead and Social and Conventional are close behind, try two things with the same survey data."
    cards={[
      ["IAS","S · Explain a finding","Share a result with a classmate who hasn’t seen the survey. Listen to their questions and try another explanation.","Can they describe what you found?"],
      ["IAC","C · Organize the data","Put the responses in a table, standardize the units and flag missing answers. Write down how to check the entries.","Can a classmate follow your checks?"],
      ["S and C","Choose again in two days","Would you rather help someone understand the findings or improve the spreadsheet? An easier first attempt might just reflect practice.","Notice what you want to improve"],
    ]}
    choice="How can I spot Social and Conventional tasks in an internship posting?"
    reason="Two user research internships both mention organizing findings and helping the team communicate. Ask what the last intern produced, then try the step they did most often. A student club survey works if you’re new to research."
    columns={[["Explain","Help people understand"],["Check","Make records verifiable"],["Combine","Teach someone to check"]]}
    rows={[
      ["Assignment","Explain findings to club members","Merge surveys into one table","Show new members how to check responses"],
      ["First question","What do members want to know?","Do all batches use the same units?","Where do people make mistakes?"],
      ["Missing answer","Explain why the count fell by one","Distinguish a blank from a zero","Walk through an incomplete entry together"],
      ["A challenge","Listen, then rephrase the explanation","Recheck the calculation against the source","Recalculate together and compare assumptions"],
      ["Deliverable","A one-page visual summary","A spreadsheet with column definitions","A worked example others can follow"],
      ["Success","Listeners can state the finding and its limits","A second reviewer gets the same result","A newcomer can find and fix a mistake"],
      ["Interview question","Who sees my presentations?","How many batches do I check each week?","Who trains people and answers questions?"],
      ["Another round","Would you seek out another listener?","Would you refine the rules?","Would you watch a newcomer try the example?"],
    ]}
    source={<>These are practice scenarios. Try the <a href="#holland-workbench">campus lending desk brief</a> or pick another task from the <a href="#holland-careers">six interest areas</a>. Record feedback from both attempts in the <Link prefetch={false} href="/en/career/interest-worksheet#my-worksheet">career exploration worksheet</Link>.</>}
    question="Should I apply for an IAC role if my code is IAS?"
    answer={<><b>Find out how much time goes into checking records.</b> A daily update may be fine if you spend the rest of the day discussing findings. If checking entries takes up most of the week, try a few rounds with a similar spreadsheet before you decide.</>}
    action={<>As you <a href="#holland-comparison">compare occupation profiles with job postings</a>, list what you enjoy separately from what you already do well. Check the requirements and prepare a work sample that shows your skills.</>}>
    <p>Your club wants to know how long students wait at the equipment lending desk. You investigate why lines peak after class and design a chart of wait times by hour. That draws on Investigative and Artistic interests. What would you like to do next with the results?</p>
    <div>
      <h3 id="holland-close-scores-heading">How can five more points on C turn IAS into IAC?</h3>
      <p>In sample A, Social scores 65 and Conventional scores 62.5. In sample B, Social stays at 65. Only two answers change. The second respondent rates organizing and checking tasks one step higher on each item. Under the <a href="#holland-method">60-item scoring rules</a>, the raw total for C goes from 35 to 37, giving a score of 67.5.</p>
      <p>C goes from 2.5 points behind S to 2.5 points ahead. The last letter alone might suggest the second person enjoys explaining things less. Both people actually rate Social activities equally, and both rank Investigative and Artistic first and second.</p>
    </div>
    <PairedScores title="Two sample profiles with only one score different" kind="holland-code-en" labels={["Sample A · IAS","Sample B · IAC"]} values={[
      ["I Investigative",80,80],["A Artistic",75,75],["S Social",65,65],["C Conventional",62.5,67.5],["R Realistic",45,45],["E Enterprising",35,35],
    ]} note="Each scale runs from 0 to 100. Both columns follow sample A’s order so you can compare rows. The five-point difference illustrates ranking and tells you nothing about hiring odds."/>
    <p>When third and fourth are close, <a href="#faq-riasec-code">try activities from both areas</a>. Eligible reports flag gaps under five points between adjacent scores within the top three. If the population standard deviation of all six scores is below 10, the report gives examples without a personalized ranking. Neither rule nor the <a href="#holland-measurement-evidence">points per response step</a> measures uncertainty in your score.</p>
  </DecisionGuide>;
}
