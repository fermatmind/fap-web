import Link from "next/link";
import { CalendarRange, ChartNoAxesCombined, GitCompareArrows, Radar } from "lucide-react";
import { ToolComparison } from "./ToolComparison";

export function CareerChoice() {
  return <ToolComparison tools={[
    [Radar, "兴趣", "霍兰德职业兴趣测试", "60 题 · 比较六类工作活动",
      "回想一次你主动多花了半小时的任务。采访结束后，你还想多听一个人的经历，还是想把几次访谈里反复出现的线索找出来？六项兴趣分能帮你看清自己更愿意重复哪类活动。",
      "了解霍兰德三字代码", "/zh/tests/holland-career-interest-test-riasec"],
    [CalendarRange, "规划", "费马职业测试", "94 题 · 筛选值得了解的方向",
      "喜欢做访谈，却不能接受每周出差？把兴趣、工作方式、工作条件和当前处境分开看，你可以保留访谈这项任务，再去找以远程访谈为主的岗位。",
      "查看职业报告样张", "/zh/reports/samples/career94"],
    [GitCompareArrows, "岗位", "职业对比工具", "两个职业 · 对照日常职责",
      "已经想好了两个方向，就把它们并排列出来。比如，同样是帮一个人恢复独立生活，作业治疗师会观察他能否自己穿衣、扣上纽扣，物理治疗师会关注他能否站稳、转身和行走。",
      "对比作业治疗师和物理治疗师", "/zh/career-compare/occupational-therapists-vs-physical-therapists"],
    [ChartNoAxesCombined, "变化", "AI 职业替代测试", "按任务分析 · 了解工作可能怎样变化",
      "把上周做过的事按耗时列出来。整理访谈录音、核实矛盾之处、和客户商量改动，哪些环节可以借助 AI？看清耗时较长的环节，再决定先试用哪种工具。",
      "了解 AI 对工作任务的影响", "/zh/tests/will-ai-replace-my-job"],
  ]} choices={[
    ["做过霍兰德，还需要做职业规划测试吗？",
      <><strong>如果只想找几类感兴趣的活动，可以先用已有的六维结果。</strong>挑一项得分高的活动，在招聘信息里找出每周都会做它的岗位。</>,
      "如果两个岗位都符合兴趣，试着写下各自最忙的一天。一个岗位要求随时接听客户来电，另一个允许你集中半天分析记录。这时，比较工作方式能帮你进一步缩小范围。"],
    ["两份工作都喜欢，怎样核实实际条件？",
      "先把不能接受的条件写成可以核实的问题。比如招聘说明只写“偶尔出差”，可以追问过去一个月团队有几人出差、每次在外住几晚。",
      <>把答复放进<a href="#career-tradeoffs">岗位取舍示例</a>里对照。还没问到的条件先留空，等拿到排班或出差安排再做决定。</>],
  ]} closing="想从自己的经历开始，可以免注册完成费马职业测试。交卷后免费查看完整兴趣报告和初步职业建议。需要对照工作方式、六项工作条件和七天验证计划时，可按次选购深度报告。"
    href="/zh/career/assessment/take" action="免费开始 94 题测试" />;
}

export const careerChoiceTw = {
  tone: "warm" as const,
  question: "探索職涯時，哪些工具能幫上忙？",
  title: "想選科系或換工作，該做哪種測驗？",
  lead: "想知道自己喜歡哪些活動，可以先做霍蘭德職業興趣測驗。已經有幾個方向，想把工作步調和工時也考慮進來，可以做職涯測驗。若只剩兩個職業在選，直接比較工作內容會更具體。擔心 AI 帶來的變化，則從每天最花時間的任務看起。",
  leadId: "sample-comparison-4-hint",
  body: <ToolComparison gridId="sample-comparison-4" tools={[
    [Radar, "興趣", "霍蘭德職業興趣測驗", "60 題 · 比較六類工作活動",
      "訪談結束後，如果還有半小時，你會想再聽一個人的故事，還是回頭整理逐字稿，找出幾位受訪者都提到的問題？對照六項興趣分數，看看哪一種活動你願意一做再做。",
      "看懂霍蘭德三碼", "/zh-TW/tests/holland-career-interest-test-riasec"],
    [CalendarRange, "規劃", "費馬職涯測驗", "94 題 · 約 12–15 分鐘",
      "喜歡做訪談，卻沒辦法每週出差？把興趣、工作方式、工作條件和目前的處境分開看，就能保留喜歡的任務，改找以視訊訪談為主的職缺。",
      "查看職涯報告範例", "/zh-TW/reports/samples/career94"],
    [GitCompareArrows, "職務", "職業比較工具", "兩個職業 · 對照日常工作",
      "同樣是協助個案恢復獨立生活，職能治療師可能會觀察個案能不能自己穿衣、扣鈕扣，物理治療師則可能觀察站立、轉身和走路時是否穩定。你對哪一種工作更感興趣？",
      "比較職能治療師與物理治療師", "/zh-TW/career-compare/occupational-therapists-vs-physical-therapists"],
    [ChartNoAxesCombined, "變化", "AI 職業替代測驗", "從工作任務看 AI 的影響",
      "列出上週整理訪談錄音、查證說法不一致的地方、和客戶討論修改方向各花了多久。從最花時間的工作開始，挑出能讓 AI 協助的步驟，再決定要試哪種工具。",
      "了解 AI 對工作任務的影響", "/zh-TW/tests/will-ai-replace-my-job"],
  ]} choices={[
    ["做過霍蘭德，還需要做職涯測驗嗎？",
      <><strong>只想找出喜歡的活動，先用手上的六項興趣分數就夠了。</strong>挑一項高分活動，找找哪些職缺每週都會做這件事。</>,
      <>兩份工作都符合興趣時，想像一下各自最忙的一天。一份要隨時接客戶電話，另一份能專心用半天分析紀錄。想進一步釐清工作方式，也可以先<Link href="/zh-TW/career/tests#career-tests-comparison">比較職涯測驗工具</Link>。</>],
    ["兩份工作都喜歡，怎麼確認實際條件？",
      "把你在意的條件改寫成面試時能問的問題。職缺只寫「偶爾出差」，就問上個月團隊有幾位同事出差，每次在外面住幾晚。",
      <>參考<a href="#career-tradeoffs">職缺取捨範例</a>，把兩邊的答覆並排列出來。還沒確認的欄位先留白，等拿到班表或出差安排再決定。</>],
  ]} closing="免註冊就能做費馬職涯測驗。交卷後可免費查看完整的興趣報告和初步職涯建議。想對照工作方式、六項工作條件和七天驗證計畫，可以單次購買深度報告。"
    href="/zh-TW/career/assessment/take" action="免費開始 94 題測驗" />,
};

export const careerChoiceEn = {
  tone: "warm" as const,
  question: "Which career tool should I use?",
  title: "Which test can help me choose a major or a career?",
  lead: "Start with the Holland Code test to find activities you enjoy. If you have a shortlist, a career planning test can help you weigh the pace and schedule of each job. Down to two occupations? Compare their daily tasks. To see how AI could change your work, look at where your time goes.",
  leadId: "sample-comparison-4-hint",
  body: <ToolComparison gridId="sample-comparison-4" tools={[
    [Radar, "Interests", "Holland Code test", "60 questions · About 8 minutes",
      "You have half an hour left after an interview. Would you rather hear one more person’s story or look for patterns across the interviews you’ve done? Your six interest scores can help you name the activities you’d happily repeat.",
      "Read your three-letter Holland Code", "/en/tests/holland-career-interest-test-riasec"],
    [CalendarRange, "Fit", "FermatMind career test", "94 questions · 12–15 minutes",
      "Love interviewing people but can’t travel every week? Look at your interests, work style, working conditions and current commitments separately. You could still do interviews regularly in a role where most conversations happen by video.",
      "View a sample career report", "/en/reports/samples/career94"],
    [GitCompareArrows, "Roles", "Career comparison tool", "Two occupations · Daily responsibilities",
      "What does helping someone live independently look like in practice? An occupational therapist might watch someone put on a shirt and fasten the buttons. A physical therapist might check how steadily they stand, turn and walk. Which task would you like to try?",
      "Compare occupational and physical therapists", "/en/career-compare/occupational-therapists-vs-physical-therapists"],
    [ChartNoAxesCombined, "Change", "AI job risk test", "Task by task · How your work could change",
      "How long did you spend transcribing interviews, checking conflicting accounts and agreeing on revisions with clients last week? Start with the most time-consuming task. Identify a step where AI could help before choosing a tool to try.",
      "Explore how AI could affect your tasks", "/en/tests/will-ai-replace-my-job"],
  ]} choices={[
    ["Do I need another career test after the Holland Code test?",
      <><strong>Your six scores are enough to start exploring activities you enjoy.</strong> Pick one high-scoring activity and look for job postings where you’d do it every week.</>,
      <>If two roles interest you, picture a busy day in each one. You might take calls at a moment’s notice in one and spend half a day analyzing interview notes in the other. <Link href="/en/career/tests#career-tests-comparison">Compare career assessments</Link> to find one that covers work style.</>],
    ["I like both jobs. How do I check the working conditions?",
      "Turn a deal breaker into an interview question. If a posting says “occasional travel,” ask how many people on the team traveled last month and how many nights they spent away on each trip.",
      <>Use the <a href="#career-tradeoffs">job comparison example</a> to put the answers side by side. Leave unknowns blank until you can check a shift schedule or travel plan.</>],
  ]} closing="Take the career test without signing up. Your full interest report and initial career suggestions are free. An optional one-time purchase adds your work style, six working conditions and a seven-day plan to try out your options."
    href="/en/career/assessment/take" action="Start the free 94-question test" />,
};
