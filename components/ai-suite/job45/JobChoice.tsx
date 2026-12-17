import { Clock3, Radar, CalendarCheck, GitCompareArrows } from "lucide-react";
import { ToolComparison } from "@/components/tests/master/ToolComparison";

export function JobChoice() {
  return <ToolComparison tools={[
    [Clock3,"任务","AI 职业替代测试","估算当前工作里哪些步骤可以调整",
      "每周都要做一份销售简报，整理表格、解释波动、向客户说明原因各花多久？按最近四周的实际分工填写，免费查看三类任务的工时分布和行动建议。",
      "查看工时拆分示例","#mix"],
    [Radar,"兴趣","霍兰德职业兴趣测试","找出愿意继续投入的工作活动",
      "假设以后整理数据只要几分钟，你愿意把空出来的时间用在调查销售下滑的原因，还是带新人读懂报表？完成 60 题可免费查看六维兴趣分数、三字代码和基础解读。",
      "了解霍兰德职业兴趣测试","/zh/tests/holland-career-interest-test-riasec"],
    [CalendarCheck,"规划","费马职业测试","比较喜欢的任务与现实条件",
      "同样喜欢分析数据，你能接受每天临时接单吗？94 题涵盖兴趣、工作方式、工作条件和当前处境。完整兴趣报告和初步职业建议免费，工作方式与条件对照可按次解锁。",
      "了解职业规划测试","/zh/tests/career-planning-and-work-style-test"],
    [GitCompareArrows,"对比","职业对比工具","核实转岗后实际要做的事",
      "已经在考虑两个职业，可以把工作任务、入行要求和薪资资料并排读。圈出新岗位会增加的职责，再找当地招聘说明，核实这些事到底要占一周里的多少时间。",
      "选择两个职业对比","/zh/career/compare"],
  ]} choices={[
    ["想知道自己的工作会不会消失，先查什么？",
      <><strong>先找一件经常做、又能检查结果的任务。</strong>例如销售简报里有一张按地区汇总的表。即使工具能很快算出合计数，也要有人确认退货记在哪个月、不同地区是不是用了同一套规则。</>,
      "把这些核对步骤写进工作记录，看看时间从哪里省下来，又花到了哪里。只知道报表初稿能自动生成，推算不出公司明年还需要多少人。"],
    ["想转行，需要先找一个 AI 影响小的职业吗？",
      "假如你喜欢分析波动，却不想每天解释投诉，先比较两个岗位分别要处理多少客户问题。即便它们都需要人作判断，一周的工作体验也可能差很多。",
      <>把值得尝试的岗位各挑一项任务，找从业者问清谁准备材料、<a href="#review">谁复核结果</a>、出现例外谁来决定。再选择一项你愿意练习的技能。</>],
  ]} closing="想从现在的工作开始，可以免注册选择职业，最多回答 16 题。找不到合适的职位名称时，可以从通用任务开始。完成后免费查看任务分布和下一步建议。"
    action="选择职业开始测试" href="#job-find" />;
}

export function JobChoiceTw() {
  return <ToolComparison tools={[
    [Clock3,"任務","AI 職業替代測驗","看看目前工作有哪些步驟可以調整",
      "每週做一份銷售簡報，整理表格、分析業績起伏、向客戶說明原因各花多久？依照近四週的實際分工填答，就能免費查看三類任務的工時分布和行動建議。",
      "看工時怎麼分配","#mix"],
    [Radar,"興趣","霍蘭德職業興趣測驗","找出願意繼續投入的工作活動",
      "如果以後整理資料只需要幾分鐘，你想把省下來的時間拿去追查業績下滑的原因，還是教新同事看懂報表？答完 60 題，可免費查看六型興趣分數、三字何倫碼和基本解讀。",
      "了解霍蘭德職業興趣測驗","/zh-TW/tests/holland-career-interest-test-riasec"],
    [CalendarCheck,"規劃","費馬職涯測驗","對照喜歡的任務和能接受的工作條件",
      "喜歡分析資料，也能接受每天臨時接到新任務嗎？94 題涵蓋興趣、工作方式、工作條件和目前處境。完整興趣報告和初步職涯建議免費，工作方式與條件的比較可另行單次購買。",
      "了解職涯規劃測驗","/zh-TW/tests/career-planning-and-work-style-test"],
    [GitCompareArrows,"比較","職業比較工具","確認轉職後實際要做的事",
      "已經鎖定兩種職業，可以並排比較日常任務、入行條件和薪資資料。圈出轉職後會多出的職責，再查當地的徵才資訊，確認這些工作每週大概要花多少時間。",
      "選兩種職業來比較","/zh-TW/career/compare"],
  ]} choices={[
    ["擔心自己的工作消失，該先查什麼？",
      <><strong>先找一件常做、又能核對結果的任務。</strong>例如銷售簡報裡有一張各區業績表。工具很快就能算出總額，仍然要有人確認退貨算在哪個月、各區有沒有採用相同的計算方式。</>,
      "把核對步驟也寫進工作紀錄，看看哪些地方省了時間，哪些地方又多花了時間。光憑工具能自動產出報表初稿，還推算不出公司明年需要多少人。"],
    ["想轉行，要先找比較不受 AI 影響的職業嗎？",
      "如果你喜歡分析業績起伏，卻不想天天處理客訴，先比較兩個職缺各要處理多少客戶問題。就算兩份工作都需要人做判斷，一週下來的感受也可能差很多。",
      <>從想嘗試的職務各挑一項任務，請教業內人士誰準備資料、<a href="#review">誰複核結果</a>、碰到例外由誰決定。再選一項你願意練習的技能。</>],
  ]} closing="想從目前的工作開始，可以免註冊選擇職業，最多回答 16 題。找不到合適的職稱，也能從通用任務開始。完成後可免費查看任務分布和下一步建議。"
    action="選擇職業，開始測驗" href="#job-find" />;
}

export function JobChoiceEn() {
  return <ToolComparison tools={[
    [Clock3,"Tasks","AI job risk test","Identify steps that could change in your current role",
      "Think about a weekly sales update. How much time goes into preparing tables, investigating changes and explaining them to clients? Use the past four weeks as your guide. You’ll get a free breakdown of your time across three task groups and suggestions for what to try next.",
      "See an example time breakdown","#mix"],
    [Radar,"Interests","Holland Code test","Find work you’d like to keep doing",
      "If preparing the data took just minutes, would you spend the extra time investigating a dip in sales or teaching new colleagues how to read the report? Answer 60 questions to get six RIASEC scores, a three-letter code and a basic interpretation for free.",
      "Explore the Holland Code test","/en/tests/holland-career-interest-test-riasec"],
    [CalendarCheck,"Planning","FermatMind career test","Match your interests with working conditions",
      "You enjoy analyzing data. Would daily last-minute requests suit you? The 94 questions cover interests, work style, working conditions and your current circumstances. The full interest report and initial career suggestions are free. A one-time purchase adds a comparison of work styles and conditions.",
      "Explore the career planning test","/en/tests/career-planning-and-work-style-test"],
    [GitCompareArrows,"Comparison","Career comparison tool","Check what a change of role would involve",
      "Already considering two occupations? Compare the tasks, entry requirements and pay information side by side. Mark the responsibilities you’d be taking on, then check local job listings and ask employers how much of your week those duties would take.",
      "Compare two careers","/en/career/compare"],
  ]} choices={[
    ["If I’m worried my job might disappear, where should I start?",
      <><strong>Pick a recurring task with a result you can verify.</strong> Take a table of sales by region. A tool can total the figures quickly. Someone still needs to check which month returns count toward and whether every region followed the same rules.</>,
      "Include those checks in your time log to see where you save time and where you spend more. Knowing that a tool can draft the report tells you little about how many people your employer will need next year."],
    ["Should I look for a career with less exposure to AI?",
      "If you love investigating sales trends but dread handling complaints, start by comparing how many customer issues each role involves. Two jobs can both call for human judgment and still make for very different working weeks.",
      <>Pick a task from each role. Ask someone who does the work who prepares the material, <a href="#review">who checks the results</a> and who decides what to do about exceptions. Then choose one skill you’d like to practice.</>],
  ]} closing="Select your occupation and answer up to 16 questions without creating an account. If your job title isn’t listed, start with general tasks. Your task breakdown and suggested next steps are free."
    action="Choose your occupation" href="#job-find" />;
}
