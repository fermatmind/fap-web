import {Science} from "./Science";
export function CareerScience({locale="zh"}:{locale?:"zh"|"zh-TW"|"en"}={}){
  if(locale==="en")return <Science intro={["Same problem, different jobs. Which would you take?",
    "A production line keeps stopping at the same point. Would you pull the equipment logs to see if the breakdowns tend to happen after a shift change? That impulse is a clue to your interest in investigative work.",
    <>One plant gives you uninterrupted daytime hours to analyze the logs. Another expects you on site whenever the line stops. The <strong>Theory of Work Adjustment</strong> asks both whether your skills meet the job’s demands and whether the rewards and conditions meet your needs.</>,
    "You can enjoy troubleshooting, be good at it and still turn down the second job because overnight calls conflict with caring for a family member.",
    <a key="twa" href="https://vpr.psych.umn.edu/theory-work-adjustment">University of Minnesota · Theory of Work Adjustment</a>
  ]} model={{careerFunnel:true,instruction:"Select a step to see what to check.",title:"Three questions about one task",root:["Why did the line stop?","Compare two jobs that involve the same task"],branches:[
    ["01","Interest","Enjoy it?","Activities","42 items","Use your six interest scores to shortlist two or three roles. Would you enjoy testing a theory, logging the results and explaining a shutdown week after week?"],
    ["02","Schedule","Feasible?","Work style, conditions and context","20 + 24 + 8 items","Ask how often you’d cover nights, how quickly you’d have to get to the plant and what pay is guaranteed. Compare the rota with your care commitments."],
    ["03","Trial","Do it again?","Try the task","15 minutes","Look for a pattern in a few shutdown records. Mark unfamiliar fields. Show your notes to someone in the job and ask what they deliver, how often they get interrupted and what your example missed."]
  ],caption:"The test asks about your preferences and circumstances. Use a work sample, practice task or experience on the job to check your skills."}}
  comparison={[
    ["How do interests narrow your choices?","Holland’s RIASEC model uses six categories to describe people’s interests and work environments. Tracing a fault draws on Investigative interests. Checking the equipment yourself adds a Realistic element. One job can involve both.","The O*NET Interest Profiler starts with activities. For each role on your shortlist, write down a few daily tasks and check the job description to see how often you’d actually do them.",<a key="ip" href="https://www.onetcenter.org/reports/IP_Manual.html">O*NET Interest Profiler manual</a>],
    ["What can an occupational profile tell you?","The U.S. O*NET Work Context data describe demands such as physical activity and contact with other people. Use them to spot conditions you might overlook.","A profile describes an occupation. To find out who answers the phone at midnight at a particular plant, compare the job posting with what a team member says about shifts and handovers.",<a key="context" href="https://www.onetonline.org/find/descriptor/browse/4.C">Explore O*NET Work Context</a>]
  ]} heading="What does research tell us about fit at work?" studies={[
    ["Will a job that matches your interests be satisfying?","ρ = 0.19","Interest fit and overall job satisfaction","Hoff and colleagues combined 105 studies involving 39,602 people. Those whose interests matched their work tended to be slightly more satisfied. That small positive correlation can’t tell you whether you’ll be happy with a particular shift schedule.",<a key="hoff" href="https://doi.org/10.1016/j.jvb.2020.103503">Hoff et al. (2020) · Interest fit meta-analysis</a>],
    ["Can you like the work but dislike the team?","172 studies","Four kinds of fit","Kristof-Brown and colleagues analyzed 836 effect sizes covering fit with the job, organization, team and supervisor. Enjoying the challenge of fixing a fault is a separate question from liking how a supervisor assigns work.",<a key="fit" href="https://doi.org/10.1111/j.1744-6570.2005.00672.x">Kristof-Brown et al. (2005) · Fit at work</a>]
  ]} note={["How does FermatMind use these ideas?",<>The first 42 questions use activity interests to <a href="#career-scoring">shortlist occupations</a>. Another 20 cover work style, 24 cover working conditions and eight ask about your circumstances. These studies inform the questions we ask. They don’t establish that our 94 original items predict individual performance. <a href="#career-evidence">Read about reliability and validity</a></>]}/>;
  if(locale==="zh-TW")return <Science intro={["同樣是查停機原因，兩份工作差在哪裡？",
    "產線老是在同一個環節停機。看到設備紀錄，你會想查查故障是不是都發生在交班後嗎？這份好奇心能讓你看見自己對調查分析的興趣。",
    <>甲廠讓你白天專心分析，乙廠要求你一接到通知就到場。依照明尼蘇達大學的<strong>工作適應理論</strong>，要看你的能力能否符合職務要求，也要看工作提供的報酬和環境能否滿足你的需求。</>,
    "你可能既擅長排除故障，也喜歡追查原因，卻因為晚上要照顧家人，沒辦法隨時回廠支援。",
    <a key="twa" href="https://vpr.psych.umn.edu/theory-work-adjustment">明尼蘇達大學 · 工作適應理論</a>
  ]} model={{careerFunnel:true,instruction:"點選步驟，看如何比較兩份職缺",title:"從排除故障看三個選職問題",root:["查明停機原因","從感興趣的任務開始篩選職缺"],branches:[
    ["01","找方向","想做嗎？","活動興趣","42 題","從六類活動找出你願意反覆做的事。看到停機紀錄，會想追查原因嗎？先留下兩三個想了解的職務。"],
    ["02","看安排","能配合嗎？","工作環境","20＋24＋8 題","核對工作方式、條件和目前處境。問清楚每月要值幾次大夜班、臨時接到通知後多久要到場，再對照家人的照顧安排。"],
    ["03","試做","還想做嗎？","驗證想法","15 分鐘","試著找出幾次停機的共同點，記下看不懂的欄位。再請教在職者，新人負責哪部分、多久要交件、過程中多常被打斷。"]
  ],caption:"這三個問題可以分開查證。費馬詢問你的偏好與處境，至於技能是否符合要求，還得看作品、實作或工作表現。"}}
  comparison={[
    ["職業興趣如何幫你找方向？","霍蘭德用六類興趣描述人和工作環境。追查停機原因屬於研究型活動，動手檢查設備則屬於實作型活動。一份工作可能兩者都有。","O*NET 興趣量表從日常活動出發，協助探索職業。選兩三個職務，把職稱換成每天要做的幾件事，再讀職缺說明，看看這些任務占多少時間。",<a key="ip" href="https://www.onetcenter.org/reports/IP_Manual.html">O*NET 興趣量表手冊</a>],
    ["職業資料能告訴你什麼？","美國 O*NET 的工作情境資料列出與人接觸的頻率、身體活動等要求，能提醒你留意容易忽略的工作條件。","資料描述的是一類職業。想知道台灣某家工廠半夜由誰接電話，還是要看近期職缺，再向用人主管確認值班和交接方式。",<a key="context" href="https://www.onetonline.org/find/descriptor/browse/4.C">查閱 O*NET 工作情境資料</a>]
  ]} heading="人與工作環境是否契合，研究怎麼看？" studies={[
    ["工作符合興趣，就會做得滿意嗎？","ρ = 0.19","興趣契合與整體工作滿意度","Hoff 等人彙整 105 項研究，涵蓋 39,602 人。工作越符合興趣，整體滿意度平均稍高。這個微弱的正相關無法告訴你，眼前這張班表能不能讓你滿意。",<a key="hoff" href="https://doi.org/10.1016/j.jvb.2020.103503">Hoff 等人（2020）· 興趣契合後設分析</a>],
    ["喜歡工作內容，也會喜歡團隊嗎？","172 項","探討四種契合關係的研究","Kristof-Brown 等人整理了 836 個效果量，分別探討個人與職務、組織、團隊及主管的契合程度。喜不喜歡排除故障，和能否接受主管的分工方式，是兩個不同的問題。",<a key="fit" href="https://doi.org/10.1111/j.1744-6570.2005.00672.x">Kristof-Brown 等人（2005）· 工作契合後設分析</a>]
  ]} note={["費馬的 94 題怎麼運用這些觀點？",<>42 題活動興趣用來<a href="#career-scoring">篩選職業方向</a>。20 題工作方式、24 題工作條件和 8 題個人處境幫你核對實際安排。題目由費馬自編，不能用上述研究證明這套題目能預測個人績效。<a href="#career-evidence">了解信效度與使用限制</a></>]}/>;
  return <Science intro={["同样查停工原因，两份工作差在哪？",
    "一条生产线总在同一处停下来。你想翻一翻设备记录，看看故障是不是集中在换班后。这能帮你认出对调查分析的兴趣。",
    <>一家工厂让你白天集中分析，另一家要求随时到场处理异常。按明尼苏达的<strong>工作适应理论</strong>，既要看个人的能力能否满足岗位要求，也要看环境提供的回报能否满足个人需要。</>,
    "你可能有能力找出故障，也很喜欢做这件事，但夜间随叫随到会打乱照护安排。三个判断可以同时成立。",
    <a key="twa" href="https://vpr.psych.umn.edu/theory-work-adjustment">明尼苏达大学 · 工作适应理论</a>
  ]} model={{careerFunnel:true,title:"同一项排障任务的三种核对",root:["查明停工原因","从兴趣出发，逐步筛选岗位"],branches:[
    ["01","先找方向","想做吗","活动兴趣","42 题","从六类活动里找出愿意反复做的事。看到停工记录，想不想追查原因？先留下两三个方向。"],
    ["02","再查安排","能接受吗","工作环境","20＋24＋8 题","核对工作方式、条件和处境。问清每月夜班次数和临时到岗要求，把班表与照护安排放在一起比较。"],
    ["03","动手试做","还想做吗","检验判断","15 分钟","找出几次停工记录里的共同条件。哪些字段还需要学？再问从业者平时怎样交付、多久会被打断。"]
  ],caption:"图中是选岗时可以分别查证的三个问题。费马询问个人偏好和处境，技能要通过作品、试做或实际工作另行核实。"}}
    comparison={[
      ["兴趣怎样帮助你找方向？","霍兰德用六类兴趣描述人与职业环境。研究型活动包括追查原因，现实型活动包括动手排查设备。一个岗位可以同时有两类工作。",
        "O*NET 兴趣量表以活动为线索探索职业。可以先留下两三个方向，把职位名称换成每天会做的几件事，再去看岗位资料。",
        <a key="ip" href="https://www.onetcenter.org/reports/IP_Manual.html">O*NET 兴趣量表手册</a>],
      ["岗位资料能告诉你多少？","O*NET 的工作情境资料描述接触他人的频率、身体活动等工作要求。它能提醒你在比较岗位时留意哪些容易忽略的条件。",
        "职业资料概括一类工作。要知道这家工厂夜里谁接电话，仍得向具体团队核实值班安排和交接方式。",
        <a key="context" href="https://www.onetonline.org/find/descriptor/browse/4.C">查阅 O*NET 工作情境资料</a>]
    ]} heading="个人与工作环境的契合，研究能说明什么？" studies={[
      ["兴趣契合，工作就会满意吗？","ρ = 0.19","兴趣契合与总体工作满意度","Hoff 等汇总 105 项研究，涉及 39,602 人。兴趣越契合，工作满意度平均略高。这个小幅正相关不能告诉你，眼前的排班是否会让你满意。",
        <a key="hoff" href="https://doi.org/10.1016/j.jvb.2020.103503">Hoff 等（2020）· 兴趣契合元分析</a>],
      ["喜欢任务和喜欢团队是一回事吗？","172 项","涉及四类契合的研究","Kristof-Brown 等汇总了 836 个效应量，分别考察个人与岗位、组织、团队及主管的契合。问自己喜不喜欢排障，和问能否接受主管的分工，比较的对象不同。",
        <a key="fit" href="https://doi.org/10.1111/j.1744-6570.2005.00672.x">Kristof-Brown 等（2005）· 工作契合元分析</a>]
    ]} note={["费马 94 题怎样用这些线索？",<>42 题活动兴趣用于<a href="#career-scoring">筛选职业候选</a>，20 题工作方式、24 题工作条件和 8 题个人处境帮你核对具体安排。题目由费马自编，上述研究不能证明本题本能预测个人绩效。<a href="#career-evidence">了解信效度和使用边界</a></>]}/>;
}
