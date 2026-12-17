import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import {Reasons} from "./Reasons";

export function BigFiveReasons({locale="zh"}:{locale?:"zh"|"zh-TW"|"en"}={}){
  if(locale==="en")return <Reasons points={[
    ["Can I meet every deadline and still have a messy desk?","Yes. Handing in work when you promised and keeping your notes in order are separate habits. You might care deeply about a commitment to classmates and barely notice the papers piling up on your desk.","Both habits relate to conscientiousness. Looking at dutifulness and order separately can explain why they don’t always go together.","Explore the five traits","#trio-exploration"],
    ["How can conscientiousness rank at the 43rd percentile and order at the 77th?",<>In the <a href="#scored-report-example">English sample profile</a>, order ranks at the 77th percentile and persistence without immediate feedback at the 5th. The reference group comes from 120,000 IPIP-NEO responses worldwide.</>,"FermatMind averages the six facet means to get the trait mean. Each mean is then compared with its own reference distribution. Averaging the six percentiles won’t give you the overall percentile.","Compare means and percentiles","#big5-scoring"],
    ["How can I check my first impression?","If you think you always stick to a plan, find something on last week’s calendar that had no deadline and nobody waiting. Did you start when you intended to?",<>Now pick a project where a classmate needed your draft. Compare when you actually started each task. What helped you get going? You can also <a href="#trio-insight">compare facets of extraversion</a> to see what a single score leaves out.</>,"Compare self-ratings with observations by others","#big5-standardization"]
  ]} profile={{locale:"en",title:"Six facets of conscientiousness",source:"Sample full report",instruction:"Values are estimated percentiles. Choose a facet and recall a recent example.",columns:["Facet","Cue","Rank"],rows:[
    ["Self-efficacy","Trust",99,"Start an unfamiliar task","How confident were you that you could figure out the assignment? Record that separately from the grade you earned."],
    ["Order","Files",77,"Open your assignments folder","Find a draft from last month. Did you name files systematically or rely on searching for them later?"],
    ["Dutifulness","Due",55,"A deadline approaches","When you realize you may be late, do you alert the person waiting for your work or try to finish first?"],
    ["Achievement striving","Goal",6,"Go beyond the assignment","When did you last set a harder goal for yourself after meeting the requirements?"],
    ["Persistence","Effort",5,"Keep going without immediate feedback","When proofreading gets tedious and feedback is days away, what helps you finish the last few pages?"],
    ["Deliberation","Time",10,"Choose a topic","How many options did you compare before choosing your last project topic? What would make you take another day to decide?"]
  ]}} footer={["How do the 30 facets relate to the five traits?","Find conscientiousness in the sample and compare it with another trait. Which details would you miss if you read only the overall scores?",<Link key="sample" prefetch={false} href="/en/reports/samples/big5">View the 90-question sample report<ArrowUpRight size={17} aria-hidden/></Link>]}/>;
  if(locale==="zh-TW")return <Reasons points={[
    ["作業準時交，書桌卻很亂，矛盾嗎？","如期交作業和把資料整理好，是兩種可以分開觀察的習慣。你可能很在意對同學的承諾，卻不太介意桌上堆著一疊講義。","兩種習慣都跟盡責性有關。分開看「責任遵循」和「秩序感」，就比較容易了解為什麼一個人能準時交件，卻不一定愛整理。","了解五項人格特質","#trio-exploration"],
    ["盡責性是第 39 百分等級，秩序感怎麼會是 77？",<>在<a href="#scored-report-example">繁中報告範例</a>裡，秩序感是第 77 百分等級，自律續航是第 5 百分等級。這些數字以中國大陸的 26,000 份中文作答為參照，並非臺灣常模。</>,"費馬先把六個面向的平均分數再取平均，算出盡責性的分數，再和參照組比較。每個面向也各自比較，所以直接平均六個百分等級，算不出盡責性的百分等級。","比較平均分數與百分等級","#big5-scoring"],
    ["怎麼找出跟自己印象不同的例子？","如果你覺得自己總能照計畫做事，翻翻上週的行事曆，找一件沒有期限、也沒人催的事。你有在預定的那天開始嗎？",<>再找一件有同學等你交稿的作業。把兩次真正動手的時間記下來，看看哪些條件讓你提早開始。你也可以用同樣的方法核對<a href="#trio-insight">外向性各面向的差異</a>。</>,"比較自評與他人的觀察","#big5-standardization"]
  ]} profile={{title:"盡責性的六個面向",source:"完整報告範例",instruction:"數字是參考百分等級。點選一個面向，想想最近有沒有類似的經驗。",columns:["面向","觀察點","百分等級"],rows:[
    ["勝任感","信心",99,"遇到陌生任務","接到從沒做過的專題時，你有多少把握能找到做法？把當時的信心和最後的成績分開記錄。"],
    ["秩序感","整理",77,"打開作業資料夾","找一份上個月的草稿。你習慣先訂好檔名規則，還是要用時再搜尋？"],
    ["責任遵循","承諾",55,"快到交件時間","發現來不及完成時，你會先通知等你交稿的人，還是先想辦法趕完？"],
    ["成就推進","目標",6,"達到要求以後","上一次做完老師要求的部分後，你有沒有再給自己訂一個更難的目標？"],
    ["自律續航","堅持",5,"做到一半想停下來","校對到一半覺得很無聊時，什麼能幫你把剩下幾頁看完？"],
    ["審慎決策","權衡",10,"決定專題題目","上次選題之前，你比較了幾個選項？什麼情況下你會多花一天考慮？"]
  ]}} footer={["想看五項特質和 30 個面向怎麼對照嗎？","在公開範例中找到盡責性，再換一項特質，看看整體分數漏掉了哪些細節。",<Link key="sample" prefetch={false} href="/zh-TW/reports/samples/big5">查看 90 題報告範例<ArrowUpRight size={17} aria-hidden/></Link>]}/>;

  return <Reasons points={[
    ["按时交作业，书桌却很乱，矛盾吗？","按约定把作业交出去，和把资料按顺序收好，是两种可以分开观察的习惯。一个人可能很在意对同学的承诺，却不太介意桌面乱。","在五维报告里，两种习惯都与尽责性有关。想解释它们为何不总是同时出现，可以再看责任遵循和秩序感这两个侧面。","查看五个维度分别描述什么","#trio-exploration"],
    ["尽责性在第 39 百分位，秩序感怎么会到 77？","公开样张中，这位答题者的秩序感处在第 77 百分位，自律续航处在第 5 百分位。只看尽责性的整体位置，就会漏掉这处差别。","费马先用六个侧面的均分算出维度均分，再分别对照参照样本。把表里六个百分位直接相加除以六，算不出尽责性的百分位。","对照均分和参考百分位","#big5-scoring"],
    ["怎样找一个能验证自己判断的反例？","假如你认为自己总能按计划推进，翻翻上周的记录，找一件没有截止日期、也没人催的事。你在计划的那天开始了吗？","再找一件有同伴等你交稿的任务。把两次真正动手的时间记下来，看看提前开始和哪些条件有关。","了解自评和他人观察的差异","#big5-standardization"]
  ]} profile={{title:"尽责性的六个侧面",source:"完整报告样张",instruction:"选择一个侧面，试着用最近的经历核对。数值是参考百分位。",columns:["侧面","观察点","百分位"],rows:[
    ["胜任感","信心",99,"遇到陌生任务","接到从没做过的课题，你有多大把握能摸清做法？这种信心和最后成绩可以分开记录。"],
    ["秩序感","整理",77,"打开作业文件夹","找一份上个月的草稿。你习惯先定好命名规则，还是需要时再搜索？"],
    ["责任遵循","承诺",55,"快到交稿时间","发现来不及完成时，你会先告诉等你交稿的人，还是先设法赶完？"],
    ["成就推进","目标",6,"达到要求以后","完成老师要求的部分后，最近哪一次你又主动给自己加了一个更难的目标？"],
    ["自律续航","坚持",5,"做到一半想停下","遇到枯燥的校对工作时，你靠什么把剩下的几页做完？"],
    ["审慎决策","权衡",10,"准备定选题","上次确定题目前，你比较过几种方案？什么情况下你会多花一天考虑？"]
  ]}} footer={["想看五维和 30 个侧面怎样对应？","在公开样张中展开尽责性，再换一个维度，看看哪些细节被总分略过了。",<Link key="sample" prefetch={false} href="/zh/reports/samples/big5">查看 90 题报告样张<ArrowUpRight size={17} aria-hidden/></Link>]}/>;
}
