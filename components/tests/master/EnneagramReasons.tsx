import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import {Reasons} from "./Reasons";

export function EnneagramReasons({locale="zh"}:{locale?:"zh"|"zh-TW"|"en"}={}){
  if(locale==="en")return <Reasons points={[
    ["Why do I keep finishing other people’s work?","You’ve helped a colleague revise a presentation. They thank you and say they can take it from here. Just as you close the file, you remember that two slides use different units. Do you reopen it?","If you’re happy to hand it back, your main concern may have been whether your colleague had enough support. If you want to finish the edits, the slides may still fall short of your standards. Keep both possibilities open.","Compare all nine motives","#trio-exploration"],
    ["How do I compare two types just 1.45 points apart?",<>In the <a href="#profiles">sample report</a>, Type Five (Insight) scores 58.30 and Type One (Standards) scores 56.85. These two candidates suggest a different question about the same presentation.</>,"Imagine the units now match, but nobody can explain the calculation. Are you uneasy because you still want to understand the numbers or because you wouldn’t consider the slides ready to send?","Check how the gap is calculated","#trio-method"],
    ["When did you leave the work to someone else?","Think of a time you had a few minutes to spare, noticed a problem and still felt comfortable letting your colleague finish. Write down what you already knew and what you had agreed to do.","Which motive explains both stepping in and stepping back? If neither account fits both occasions, try another candidate.","Learn what a small gap can tell you","#why-choose"]
  ]} profile={{locale:"en",title:"One presentation, nine concerns",source:"Sample report",instruction:"Each type has its own 0–100 scale. Pick a type and see how changing one detail affects your answer.",columns:["Type","Focus","Score"],digits:2,initial:4,rows:[
    ["Type 1","Standards",56.85,"Meeting a standard","If everyone understands the slides but the formatting breaks an agreed rule, would you still fix it?"],
    ["Type 2","Care",39.93,"Feeling needed","Could you step away comfortably if your colleague said someone else was already helping?"],
    ["Type 3","Success",39.57,"Securing a result","If the presentation has already won the client over, how long would you spend polishing it?"],
    ["Type 4","Identity",45.71,"Keeping your voice","If consistent wording meant losing the line that best expressed your point, what would you keep?"],
    ["Type 5","Insight",58.30,"Understanding the evidence","Someone assures you the figures are right but can’t show the calculation. Would you keep investigating?"],
    ["Type 6","Security",39.71,"Checking the risks","If the project lead checked the figures and agreed on a plan for handling mistakes, would you check again?"],
    ["Type 7","Options",52.15,"Keeping alternatives open","If you could submit only one proposal today, which untested idea would you miss most?"],
    ["Type 8","Agency",48.15,"Deciding who takes charge","If your colleague had full authority to make the changes, what would prompt you to take over?"],
    ["Type 9","Peace",54.17,"Avoiding friction","If pointing out the problem carried no risk of an argument, would you still quietly fix it yourself?"]
  ]}} footer={["Want to compare Five and One in other situations?","See how the same two motives might show up at work, in relationships and under stress.",<Link key="sample" prefetch={false} href="/en/reports/samples/enneagram">View the 105-question sample report<ArrowUpRight size={17} aria-hidden/></Link>]}/>;
  if(locale==="zh-TW")return <Reasons points={[
    ["常幫同事收尾，是因為喜歡幫忙嗎？","你幫同事改完簡報，對方道過謝，說剩下的自己來就好。關掉檔案的那一刻，你忽然想起有兩頁用的單位不一致。你會再打開檔案嗎？","如果你放心交回去，你在意的可能是同事有沒有得到支援。如果還想改完，也許是簡報還沒達到你心裡的標準。先留著這兩種解釋。","比較九種動機","#trio-exploration"],
    ["兩個候選類型只差 1.45 分，怎麼判斷？",<>在<a href="#profiles">公開範例</a>裡，第五型（理解）是 58.30 分，第一型（改進）是 56.85 分。換成這兩個候選類型，再看同一份簡報，值得追問的地方也跟著變了。</>,"假設單位已經統一，卻沒人說得清楚數字怎麼算出來。你放不下心，是因為自己還沒弄懂數字的來歷，還是覺得這份簡報還不能交出去？","核對範例的分數差距","#trio-method"],
    ["哪一次沒幫忙，最值得回想？","回想一次你明明有空，也發現了問題，卻放心讓同事自己收尾的經驗。寫下當時你已經弄懂了什麼，雙方又約好了哪些事。","比較兩次經驗。哪個動機既能解釋你為什麼接手，也能解釋你為什麼放手？如果兩個都說不通，可以再看看其他候選類型。","了解近分能說明什麼","#why-choose"]
  ]} profile={{title:"同一份簡報，九種顧慮",source:"公開報告範例",instruction:"每型各有 0 到 100 分。點選候選類型，換個條件再問問自己。",columns:["候選","關注點","分數"],digits:2,initial:4,rows:[
    ["第一型","改進",56.85,"標準","大家都看得懂，只剩格式不符合約定，你還會堅持改完嗎？"],
    ["第二型","支持",39.93,"需要","同事明確說已經有人幫忙，你會安心離開嗎？"],
    ["第三型","達成",39.57,"成果","簡報已經促成合作，你還願意花多少時間修改？"],
    ["第四型","真實",45.71,"表達","統一用詞會刪掉最能表達原意的一句話，你想保留什麼？"],
    ["第五型","理解",58.30,"依據","有人保證數字沒錯，卻拿不出計算過程。你還會繼續追查嗎？"],
    ["第六型","確認",39.71,"風險","負責人已經複核，也說清楚出錯時怎麼處理。你還會再查一次嗎？"],
    ["第七型","選擇",52.15,"其他可能","如果今天只能交一個方案，沒試到哪個點子會讓你最可惜？"],
    ["第八型","自主",48.15,"決定權","如果同事能自己決定怎麼改，你在什麼情況下才會接手？"],
    ["第九型","和諧",54.17,"分歧","假如當面指出問題也不會起爭執，你還會默默幫同事改好嗎？"]
  ]}} footer={["想繼續比較第五型和第一型嗎？","參考同一份報告，看看這兩種動機在工作、人際互動和壓力下可能有哪些表現。",<Link key="sample" prefetch={false} href="/zh-TW/reports/samples/enneagram">查看 105 題報告範例<ArrowUpRight size={17} aria-hidden/></Link>]}/>;

  return <Reasons points={[
    ["总替同事收尾，是因为喜欢帮忙吗？","你给同事改完一份简报，对方已经道谢，还说剩下的自己能处理。关掉文档前，你发现两处数字的单位没有统一。你会把文件再打开吗？","假如你放心交回去，可能更在意同事有没有得到支持。如果仍想改完，或许是自己的交付标准还没满足。可以先保留这两种解释。","对照九种动机的区别","#trio-exploration"],
    ["两个候选只差 1.45 分，怎么选？","公开样张中，五号理解得了 58.30 分，一号改进得了 56.85 分。换成这两个候选，再看那份简报，要问的问题也会变化。","试想单位已经统一，计算过程却没人说得清。让你放不下的是自己还没弄懂数字的来历，还是简报尚未达到可以交付的标准？","核对样张的分差计算","#trio-method"],
    ["哪一次没帮忙，最值得回想？","找一次你明明有时间，也看出了问题，却放心让同事自己收尾的经历。先写下那次你已经知道了什么，双方又约好了什么。","把两次经历放在一起。哪种解释能同时说明你为什么接手、又为什么放手？如果都说不通，可以换一个候选再看。","了解近分的解读边界","#why-choose"]
  ]} profile={{title:"同一份简报，九种顾虑",source:"公开报告样张",instruction:"选一个候选，换个条件问自己。九项各按 0–100 分计算。",columns:["候选","关注点","分数"],digits:2,initial:4,rows:[
    ["一号","改进",56.85,"先看标准","如果读者都能看懂，只有格式不符合约定，你还会坚持改完吗？"],
    ["二号","支持",39.93,"先看需要","同事明确说已经有人帮忙时，你会安心离开吗？"],
    ["三号","达成",39.57,"先看成果","如果简报已经促成合作，你还愿意花多久打磨它？"],
    ["四号","真实",45.71,"先看表达","如果统一措辞会删掉最能表达本意的一句，你想留下什么？"],
    ["五号","理解",58.30,"先看依据","有人保证数字没错，却拿不出计算过程。你还会继续追查吗？"],
    ["六号","确认",39.71,"先看风险","如果负责人已复核，并明确出了问题怎样处理，你还会再查一遍吗？"],
    ["七号","选择",52.15,"先看备选","如果今天只能交一个方案，最让你遗憾的是哪种可能没试过？"],
    ["八号","自主",48.15,"先看决定权","如果对方可以独立决定怎样修改，你在什么情况下才会接手？"],
    ["九号","和谐",54.17,"先看分歧","如果当面指出问题也不会引起争执，你还会默默替他改好吗？"]
  ]}} footer={["想继续比较五号和一号？","跟着样张看这两个候选在工作、关系和压力下分别有哪些表现。",<Link key="sample" prefetch={false} href="/zh/reports/samples/enneagram">查看 105 题报告样张<ArrowUpRight size={17} aria-hidden/></Link>]}/>;
}
