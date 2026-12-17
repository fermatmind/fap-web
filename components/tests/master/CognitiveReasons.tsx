import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import {Reasons} from "./Reasons";

export function CognitiveReasons({locale="zh"}:{locale?:"zh"|"zh-TW"|"en"}={}){
  if(locale==="en")return <Reasons points={[
    ["What catches your attention when you visit an apartment?","As you enter the living room, do you notice the traffic noise or remember living near a busy road? One approach starts with a sound you can hear now. The other draws on experience.","Either way, you might decide to come back after dark. Asking separately about gathering information and making a judgment helps you see how different clues can lead to the same decision.","Compare the eight functions","#functions"],
    ["Which score should I read first if two are tied at 50?","Read them together. In the sample, extraverted intuition (Ne) and extraverted feeling (Fe) both score 50. Ne might suggest several uses for a room. Fe might draw your attention to a roommate’s reaction.","Each function has eight items. A total of 24 converts to 50. Two totals can match even if you use those approaches in different situations.","See how frequency ratings become scores","#scoring"],
    ["How can I check my interpretation of a high score?","The sample shows 87.5 for introverted intuition (Ni). Someone who often anticipates trends might expect more noise as local shops stay open later. A visit at night would help test that prediction.","Now recall a time you went to the site before making a prediction. What information did you have? How much time was available? Look for the conditions that changed your approach.","Explore what the scores can tell you","#validity"]
  ]} profile={{locale:"en",title:"Eight ways to view an apartment",source:"Fictional sample",instruction:"Scores reflect self-reported frequency, highest first. Select a function to see it in action.",columns:["Function","Focus","Score"],rows:[
    ["Ni","Trend",87.5,"Introverted intuition","Several shops have extended their hours. What might this street sound like at night six months from now?"],
    ["Te","Plan",75,"Extraverted thinking","List the budget, travel time and move-in date. Agree on who will test the commute."],
    ["Ti","Terms",62.5,"Introverted thinking","Does the listing’s ten-minute walk to the station end at the entrance or on the platform?"],
    ["Ne","Ideas",50,"Extraverted intuition","Could the spare bedroom double as a study, a workshop or a space two people use at different times?"],
    ["Fe","Mood",50,"Extraverted feeling","Your roommate goes quiet when you discuss sharing the living room. Pause and ask what’s on their mind."],
    ["Fi","Values",37.5,"Introverted feeling","Which feature would you find hardest to give up? Write down why it matters to you."],
    ["Si","Recall",25,"Introverted sensing","Think back to a home with windows facing the same way. What did it feel like on hot summer afternoons?"],
    ["Se","Sound",12.5,"Extraverted sensing","Open the window and close it again. Listen for the difference as cars go by."]
  ]}} footer={["How do the eight scores fit together?","The public sample shows ties and three balance comparisons. A one-time purchase adds examples of habits under pressure, five job tasks, a conversation exercise and a downloadable PDF with a five-step plan.",<Link key="sample" prefetch={false} href="/en/reports/samples/cognitive">View the 64-question sample report<ArrowUpRight size={17} aria-hidden/></Link>]}/>;
  if(locale==="zh-TW")return <Reasons points={[
    ["租屋看房時，你先注意到什麼？","走進客廳，你先聽見窗外的車聲，還是先想起上次住在高架橋旁的經驗？前者留意當下的細節，後者拿過去的經驗來比對。","兩種情況下，你最後都可能決定晚上再來一趟。把接收資訊和做判斷分開問，就能看清楚，同一個決定背後有哪些不同的線索。","比較八種認知功能","#functions"],
    ["兩項都得 50 分，該先看哪一項？","範例裡，外向直覺（Ne）和外向情感（Fe）同為 50 分。你可以一起看。前者可能是想到好幾種房間用途，後者則是留意室友聽到提議時的反應。","每項功能各有八題。八題合計 24 分，換算後就是 50 分。即使總分相同，你用這兩種方法的時機也可能不同。","從作答頻率換算八維分數","#scoring"],
    ["怎麼確認自己讀懂了高分項目？","這位作答者的內向直覺（Ni）得了 87.5 分。看房時，他可能從沿街店家的營業時間推想，晚上會越來越吵。猜得準不準，還得晚上到現場聽聽看。","再找一次順序相反的經驗。那次為什麼先去現場，才做判斷？記下當時有哪些資訊、時間夠不夠，看看哪些條件讓你換了做法。","了解分數能說明什麼","#validity"]
  ]} profile={{title:"看房時的八種線索",source:"虛構報告範例",instruction:"依自評使用頻率由高到低排列。點選一項功能，了解看房時可能採取的做法。",columns:["功能","線索","分數"],rows:[
    ["內向直覺","趨勢",87.5,"Ni · 推想變化","街上好幾家店都延長了營業時間。半年後，這條街晚上會是什麼樣子？"],
    ["外向思考","安排",75,"Te · 分配任務","列出預算、到站時間和入住日期，約好誰去實際走一次通勤路線。"],
    ["內向思考","定義",62.5,"Ti · 釐清說法","租屋廣告寫「走路十分鐘到站」，是從大門走到捷運站入口，還是走到月台？"],
    ["外向直覺","可能性",50,"Ne · 想像不同用途","小房間除了擺床，還能當書房、工作室，或讓兩個人輪流用嗎？"],
    ["外向情感","反應",50,"Fe · 留意分歧","談到共用客廳，室友突然安靜下來。先停一下，問問對方在意什麼。"],
    ["內向情感","取捨",37.5,"Fi · 確認底線","如果只能保留一個條件，哪一個最難割捨？寫下自己的理由。"],
    ["內向感覺","經驗",25,"Si · 對照舊住處","想起以前住過、座向相同的房子，回想夏天下午最熱的時候，待在裡面是什麼感覺。"],
    ["外向感覺","現場",12.5,"Se · 觀察當下","打開窗戶再關上，聽聽車子經過時，聲音有什麼變化。"]
  ]}} footer={["想把八項分數放在一起看嗎？","公開範例列出並列項目與三組平衡。單次選購的完整報告還有壓力下的變化、五種職業任務、溝通情境，以及附五步行動計畫的 PDF 下載。",<Link key="sample" prefetch={false} href="/zh-TW/reports/samples/cognitive">查看 64 題報告範例<ArrowUpRight size={17} aria-hidden/></Link>]}/>;

  return <Reasons points={[
    ["选一套房，能看出几种思考习惯？","走进客厅，你先注意到窗外车流的声音，还是先想起上次住在高架旁的经历？前者留意眼前的细节，后者拿过去的体验作比较。","最后你都可能决定晚上再来看一次。把收集信息和作出判断分开问，才能看清同一个决定背后用了哪些线索。","对照八种认知功能","#functions"],
    ["两项都得 50 分，该先看哪项？","样张里，外倾直觉 Ne 和外倾情感 Fe 同为 50 分。前者可以表现为想出好几种房间用途，后者可以表现为留意合租人对安排的反应。","每项各有八道题。50 分对应八题合计 24 分，两项总分相同，具体做法和出现的场合仍可能不同。","从作答频率算到八维分数","#scoring"],
    ["怎样检验自己对高分项的理解？","这位答题者的内倾直觉 Ni 得了 87.5 分。看房时，他可能从沿街店铺的变化推想夜间噪声会增加。这个猜想还需要现场核实。","再找一次顺序相反的经历。那次你为什么先到现场，后来才作判断？记下当时有哪些资料、时间够不够，看看什么条件改变了做法。","了解分数能说明什么","#validity"]
  ]} profile={{title:"看房时的八种线索",source:"虚构报告样张",instruction:"选择一项，看它可能对应的看房动作。读数表示自报使用频率，按分数排列。",columns:["功能","看什么","得分"],rows:[
    ["内倾直觉","趋势",87.5,"Ni · 推想变化","沿街几家店都延长了营业时间。再过半年，晚上的街道可能是什么样？"],
    ["外倾思维","安排",75,"Te · 安排核查","列出预算、到站时间和入住日期，约好谁去走一趟通勤路线。"],
    ["内倾思维","定义",62.5,"Ti · 统一口径","房源写的十分钟到站，是从单元门到车站入口，还是到站台？"],
    ["外倾直觉","可能性",50,"Ne · 多想几种用途","小房间除了放床，还能做书房、工作间，或让两个人轮流使用吗？"],
    ["外倾情感","反应",50,"Fe · 留意分歧","谈到共用客厅，合租人突然不说话了。停下来问问他在担心什么。"],
    ["内倾情感","取舍",37.5,"Fi · 确认底线","如果只能保留一个条件，你最舍不得放弃什么？写下自己的理由。"],
    ["内倾感觉","经验",25,"Si · 对照旧住处","想起上次同样朝向的房子，回顾夏天下午最热时的感受。"],
    ["外倾感觉","现场",12.5,"Se · 观察此刻","开窗再关窗，听听车经过时声音有什么变化。"]
  ]}} footer={["想看八项分数怎样合起来读？","公开样张列出并列项和三组平衡，还能看到怎样把一个猜想变成核查步骤。",<Link key="sample" prefetch={false} href="/zh/reports/samples/cognitive">查看 64 题报告样张<ArrowUpRight size={17} aria-hidden/></Link>]}/>;
}
