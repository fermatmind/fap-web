import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import {Reasons} from "./Reasons";

export function DiscReasons({locale="zh"}:{locale?:"zh"|"zh-TW"|"en"}={}){
  if(locale==="en")return <Reasons points={[
    ["You have ten slides of data. What do you say first?","Your manager asks, “Can we deliver tomorrow?” You open the first table and explain how you checked the figures. By slide three, your manager asks again. You want to lay out the evidence. They need a decision.","Write down your first sentence. Pointing out two figures that don’t match is an example of careful checking. Proposing a one-day delay is an example of drive.","Compare four responses to one situation","#disc-directions"],
    ["Why does the report pair D with I?",<>In the <a href="#scored-report-example">team scenario</a>, Drive (D) scores 83.3 and Influence (I) scores 78.3. The five-point gap puts both within the range the report interprets together.</>,"Try the two approaches in sequence. Start with “I recommend a one-day delay for two reasons.” Then ask, “If tomorrow is a firm deadline, which part would you need first?” You’ve proposed a plan and invited input.","Check the 6.25-point rule","#questionnaire-reading-scope"],
    ["Did changing the order help?","Next time, put the recommendation on the first slide. Keep the checks ready for questions. Afterwards, see if you both agree on what comes first, who will review it and when everything is due.","Ask your manager what evidence was missing. If they want to know which conclusions the discrepancies affect, put that in the next summary.","Practice a team conversation","#disc-cooperation"]
  ]} profile={{locale:"en",title:"Four ways to start the same update",source:"Simulated report",instruction:"Choose a behavior to try a different opening line. Scores reflect self-reported frequency on a 0–100 scale.",columns:["Behavior","Style","Score"],digits:1,rows:[
    ["Drive","D",83.3,"Propose a plan","“I suggest sending the conclusions today and the two tables tomorrow. Can we deliver in two stages?”"],
    ["Influence","I",78.3,"Invite input","“Which slide do you most need for tomorrow’s meeting? Let’s check that one first.”"],
    ["Steadiness","S",46.7,"Help a teammate","“Sam is waiting for two confirmations. I’ll follow up so Sam can finish checking the figures we have.”"],
    ["Careful checking","C",60,"Clarify the comparison","“The tables use different cutoff dates. Let’s use Friday for both and see how much of the gap remains.”"]
  ]}} footer={["How might D and I work together?","Compare all four scores, their distance from the highest score and the team suggestions in the public sample.",<Link key="sample" prefetch={false} href="/en/reports/samples/disc?version=2">View the 60-question sample report<ArrowUpRight size={17} aria-hidden/></Link>]}/>;
  if(locale==="zh-TW")return <Reasons points={[
    ["準備了十頁資料，簡報第一句要說什麼？","主管問「明天能交嗎？」你打開第一張表，從頭說明核對過程。講到第三頁，主管又問了一次時間。你想把依據講清楚，對方卻還在等你說能不能交。","寫下你說的第一句話。先指出兩筆數字對不起來，可以對照「規範核對」。先建議延後一天交件，則可以對照「推進處理」。","比較四種風格怎麼處理同一件事","#disc-directions"],
    ["為什麼報告把 D 和 I 放在一起？",<>在<a href="#scored-report-example">合作情境範例</a>裡，推進處理（D）得 83.3 分，表達帶動（I）得 78.3 分。兩項只差 5 分，符合一起解讀的條件。</>,"回到這場簡報，你可以先說「我建議延後一天交件，原因有兩點」，再問「如果明天一定要交，哪部分可以先給您？」前一句提出方案，後一句請對方補充需求。","了解 6.25 分的解讀規則","#questionnaire-reading-scope"],
    ["換個順序，怎麼知道溝通有沒有改善？","下次把建議放在第一頁，有人追問時再說明核對細節。會後確認雙方能不能說清楚先交什麼、由誰複核、最晚什麼時候交齊。","再請主管指出還缺哪些依據。如果他最想知道的是兩筆錯誤會影響哪些結論，下次就把影響範圍寫進摘要。","試試團隊合作的溝通練習","#disc-cooperation"]
  ]} profile={{title:"同一份簡報的四種開場白",source:"模擬作答範例",instruction:"點選一種行為，換一句話開場。分數介於 0 到 100 分，反映自評的行為頻率。",columns:["行為","向度","分數"],digits:1,rows:[
    ["推進處理","D",83.3,"先提可行的方案","「我建議今天交結論，明天補兩張表。可以分兩次交嗎？」"],
    ["表達帶動","I",78.3,"邀請對方參與","「明天開會最需要哪一頁？我們先核對那一頁。」"],
    ["穩定支援","S",46.7,"分擔同事的工作","「小陳還在等兩份回條。我來追蹤進度，讓他先核對手邊的資料。」"],
    ["規範核對","C",60,"說清楚核對條件","「兩張表的截止日期不同。都算到週五再比，才能確認還差多少。」"]
  ]}} footer={["想看 D 和 I 怎麼搭配嗎？","公開範例列出四項分數、各項與最高分的差距，以及團隊合作建議。",<Link key="sample" prefetch={false} href="/zh-TW/reports/samples/disc?version=2">查看 60 題報告範例<ArrowUpRight size={17} aria-hidden/></Link>]}/>;

  return <Reasons points={[
    ["准备了十页数据，汇报先说哪一句？","主管问“明天能交吗？”你打开第一张表，从头解释核验过程。讲到第三页，对方又问了一遍时间。你想把依据交代清楚，对方却还在等一个决定。","写下你第一句说了什么。先指出两处数字不一致，可以对照规范核对；先建议把交付推迟一天，可以对照推进处理。","看四种风格怎样处理同一件事","#disc-directions"],
    ["为什么报告把 D 和 I 放在一起？","公开样张中，推进处理 D 得了 83.3 分，表达带动 I 得了 78.3 分。两项相差 5 分，落在一起解读的范围内。","放进这次汇报，可以先说“建议延期一天，原因有两点”，再问“如果明天必须交，哪部分可以先给你？”一句提出方案，一句请对方补充条件。","了解 6.25 分的解读规则","#questionnaire-reading-scope"],
    ["换个顺序，怎么知道沟通有没有改善？","下次把建议放在第一页，把核验明细留给追问。会后看看双方是否说得清先交什么、由谁复核、最迟什么时候交齐。","再请主管指出还缺哪条依据。如果他关心的是两处差错会影响哪些结论，下次就把影响范围也写进摘要。","对照团队协作中的沟通练习","#disc-cooperation"]
  ]} profile={{title:"同一份汇报的四种开场",source:"合成样张",instruction:"点选四项行为，试着换一句开场白。分数表示自报行为频率，范围为 0–100。",columns:["行为","方向","分数"],digits:1,rows:[
    ["推进处理","D",83.3,"先提可执行的方案","“建议今天交结论，明天补齐两张表。现在需要确定能不能分两次交。”"],
    ["表达带动","I",78.3,"先请对方参与","“明天的会上，大家最需要用到哪一页？我们先把那一页核完。”"],
    ["稳定支持","S",46.7,"先接住同事的困难","“小陈还在等两份回执。我来跟进回执，让他先把能核的部分做完。”"],
    ["规范核对","C",60,"先讲清核验条件","“两张表的截止日期不同。统一到周五再比，才能确认差额还剩多少。”"]
  ]}} footer={["想看 D 和 I 怎样配合？","公开样张把四项分数、与最高项的差距和协作建议放在一起。",<Link key="sample" prefetch={false} href="/zh/reports/samples/disc?version=2">查看 60 题报告样张<ArrowUpRight size={17} aria-hidden/></Link>]}/>;
}
