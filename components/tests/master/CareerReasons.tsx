import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import {Reasons} from "./Reasons";

export function CareerReasons({locale="zh"}:{locale?:"zh"|"zh-TW"|"en"}={}){
  if(locale==="en")return <Reasons points={[
    ["Would the same job suit you on a different team?","One operations associate interviews customers every day. Another maintains order records. Circle the verbs in two job postings and pick a task you’d happily repeat.","Now look at the pace. If you enjoy analyzing data but the phone rings every ten minutes, how would you investigate a missing order? Check how each team divides calls and analysis before ruling out the field.","Compare tasks and work styles","#career-matrix-title"],
    ["What does a score of 100 mean here?","In the sample, predictable hours and stable income each score 100. Both matter a great deal to this job seeker. Four questions contribute to each score independently.","To check whether an employer meets those needs, ask for a recent schedule and separate base pay from bonuses. A move might limit your time for training. The test records circumstances like that separately so they don’t change your interest scores.","See how the six conditions are scored","#career-scoring"],
    ["What should I ask before applying?","The job seeker in the sample can’t work permanent nights. If a posting promises flexible shifts, ask how shifts rotated over the past four weeks and whether anyone worked nights throughout.","If the hours fit, try analyzing a set of orders. Note where an interruption would cost you the most time. Ask who covers calls while the analyst works through that step.","Try the seven-day plan","#career-seven-days"]
  ]} profile={{locale:"en",title:"Six working conditions",source:"Sample in-depth report",instruction:"Select a priority to see a question you can ask in an interview.",columns:["Condition","Check","Score"],rows:[
    ["Predictable hours","Shifts",100,"Check for last-minute changes","Over the past four weeks, how far ahead did you post schedules? How often did shifts change at short notice?"],
    ["Stable income","Pay",100,"Separate fixed and variable pay","In a month with no commission, which parts of my pay would stay the same?"],
    ["Learning support","Coach",75,"Ask about the first review","Who would review the data and conclusions with me when I turn in my first analysis?"],
    ["Visible impact","Results",50,"Look for early signs of progress","After changing order alerts, how soon could we tell whether fewer orders slipped through?"],
    ["Advancement paths","Roles",50,"Ask for a recent example","What did the last operations associate who earned a promotion accomplish? Can I advance without managing a team?"],
    ["Location flexibility","Travel",50,"Plan the commute","How many days a week do I need to be on site? When do teams at different locations usually meet?"]
  ]}} footer={["How did this job seeker narrow the list?","The public sample brings together interests, working conditions and notes from a trial task.",<Link key="sample" prefetch={false} href="/en/reports/samples/career94">View the 94-question sample report<ArrowUpRight size={17} aria-hidden/></Link>]}/>;
  if(locale==="zh-TW")return <Reasons points={[
    ["同樣是營運專員，每天做的事有什麼不同？","一份工作要天天訪談使用者，另一份主要維護訂單明細。圈出兩則徵才資訊裡的動詞，挑一件你願意反覆做的事。","接著看團隊怎麼分工。你可能很喜歡分析資料，但如果每十分鐘就得接一次客服電話，還能專心查出訂單異常的原因嗎？","對照任務與工作方式","#career-matrix-title"],
    ["工作條件拿到 100 分，代表什麼？","報告範例中的求職者，最在意能不能事先掌握班表，以及每個月有多少固定收入。「工時可預期」和「收入穩定」都得到 100 分。","每項條件各有四題，分開計分。即使兩項都滿分，仍得核對公司的班表，問清楚底薪和獎金各占多少。照顧家人等現況另記，方便安排求職順序，不會改變興趣分數。","了解六項條件怎麼計分","#career-scoring"],
    ["投履歷前，先問哪個問題？","這位求職者沒辦法固定上大夜班。看到「彈性排班」時，可以先問最近四週怎麼輪班，有沒有人得長期值大夜班。","如果班別能配合，再試做一份訂單分析。記下哪個步驟最怕被打斷，面試時問清楚誰負責接電話、誰負責分析。","跟著七天計畫核對職缺","#career-seven-days"]
  ]} profile={{title:"六項工作條件",source:"深度報告範例",instruction:"點選你在意的條件，看看面試時可以怎麼問。",columns:["條件","先查什麼","分數"],rows:[
    ["工時可預期","班表",100,"確認臨時調班的頻率","過去四週，通常提前幾天公布班表？臨時調班幾次？"],
    ["收入穩定","底薪",100,"拆開每月收入","如果這個月沒有業績獎金，還有哪些固定給付？"],
    ["學習支援","帶新人",75,"第一次收到回饋","新人交出第一份分析報告後，誰會一起檢查資料和結論？"],
    ["看得見成效","回饋",50,"確認何時看得到成果","調整訂單提醒規則後，多久能知道漏單有沒有減少？"],
    ["升遷管道","發展",50,"了解實際升遷案例","最近升遷的營運專員做出了哪些成果？不轉任主管也能升遷嗎？"],
    ["工作地點彈性","通勤",50,"確認到班安排","每週有幾天得進辦公室？跨據點會議通常排在什麼時段？"]
  ]}} footer={["想看這位求職者怎麼篩選職缺？","公開範例把興趣、工作條件和試做紀錄放在一起，方便你逐項核對。",<Link key="sample" prefetch={false} href="/zh-TW/reports/samples/career94">查看 94 題報告範例<ArrowUpRight size={17} aria-hidden/></Link>]}/>;

  return <Reasons points={[
    ["两份都叫运营的工作，日常差在哪？","一份要天天访谈用户，另一份主要维护订单表。把两份招聘说明里的动词圈出来，挑一件你愿意反复做的事。","接着看一天怎样安排。你喜欢分析数据，可要是每隔十分钟就有电话打进来，你还有多少时间能专心查清一笔异常订单？","对照任务和工作方式","#career-matrix-title"],
    ["工作条件得了 100 分，说明什么？","样张里的求职者把工时可预期和收入稳定都选到了最高档。这两项各得 100 分，表示他特别看重这两件事。","每项条件有四道题，分开计分。两项都高也不能说明某家公司就能满足要求。先查班表，再把底薪和浮动收入分开看。","查看六项条件的计分方式","#career-scoring"],
    ["投简历前，先问哪一个问题？","这位求职者无法上固定夜班。看到“弹性排班”，他可以先问最近四周怎样轮班，有没有人需要长期值夜班。","如果班次合适，再试做一份订单分析。记下最怕被打断的步骤，面试时问清值班和分析任务由谁分担。","跟着七天计划核对岗位","#career-seven-days"]
  ]} profile={{title:"六项工作条件",source:"深度报告样张",instruction:"选择一行，把这项重视度换成一个面试问题。",columns:["条件","先查什么","分数"],rows:[
    ["工时可预期","班表",100,"查临时变动","过去四周，排班通常提前几天公布？临时换班有几次？"],
    ["收入稳定","底薪",100,"拆开月收入","如果这个月没有提成，到手收入里仍然固定的部分有哪些？"],
    ["学习支持","带教",75,"问第一次反馈","新人交出第一份分析后，谁会一起检查数据和结论？"],
    ["可见成效","反馈",50,"找阶段成果","改了订单提醒规则后，多久能看到漏单有没有减少？"],
    ["晋升空间","路径",50,"找实际先例","最近一位晋升的运营专员做出了哪些成果？有不带团队的发展路径吗？"],
    ["地点灵活","到岗",50,"核对通勤","一周有几天需要到现场？跨地点开会通常安排在什么时候？"]
  ]}} footer={["想看同一个人怎样筛选岗位？","公开样张把兴趣、工作条件和试做记录放在一起，方便你跟着核对。",<Link key="sample" prefetch={false} href="/zh/reports/samples/career94">查看 94 题报告样张<ArrowUpRight size={17} aria-hidden/></Link>]}/>;
}
