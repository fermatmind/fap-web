import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import {Reasons} from "./Reasons";

export function EqReasons({locale="zh"}:{locale?:"zh"|"zh-TW"|"en"}={}){
  if(locale==="en")return <Reasons points={[
    ["Why do I interrupt even when I can tell someone is anxious?","A customer asks for the delivery date for the third time. You hear yourself talking faster and feel a little hurt. Before they finish speaking, you start explaining what went wrong yesterday.","Noticing your impatience and pausing long enough to listen are different responses. FermatMind reports self-awareness and emotion regulation separately. Can you recall the moment you jumped in?","Compare the four areas","#trio-exploration"],
    ["How should I read 109 for self-awareness and 87 for emotion regulation?",<>The person in the <a href="#trio-insight">sample report</a> rates themselves higher on noticing emotions. The 22-point gap between standard scores can’t tell us how often they’ll stay calm in an argument.</>,"Consider their empathy score of 101. You heard the customer ask about delivery. Anger is one possible explanation. Give them a chance to clarify what they need.","See how standard scores are calculated","#eq-scoring"],
    ["What can I practice on the next call?","Ask “When do you need the delivery at the latest?” Then pause. Your customer may need a date so they can book a truck.","Before hanging up, say what you know and agree on a time to call back. Afterwards, note whether you listened to the end and whether you both wrote down the same time.","Compare your self-ratings with your reactions","#eq-standardization"]
  ]} profile={{locale:"en",title:"Four things to notice on a call",source:"Simulated report",instruction:"Choose an area to practice. The bars run from 55 to 145. The vertical line marks a standard score of 100.",min:55,max:145,columns:["Area","Band","Score"],rows:[
    ["Self-awareness","Relatively prominent",109,"Name the feeling","Notice physical cues such as tight shoulders or faster speech. Try to name what you felt in one word."],
    ["Emotion regulation","Developing",87,"Leave a pause","When you want to interrupt, wait for the sentence to end. Restate the question before deciding whether to explain."],
    ["Empathy","Relatively steady",101,"Check your interpretation","“Do you need a firm time so you can arrange for someone to receive the order?” Listen for what they add or correct."],
    ["Relationship management","Developing",89,"Agree on a next step","“I’ll check with the warehouse and call by three, even if the truck hasn’t left.” Put the call on your calendar."]
  ]}} footer={["How do all four scores work together?","The sample shows how to move from recognizing a feeling to practicing a response under pressure.",<Link key="sample" prefetch={false} href="/en/reports/samples/eq">View the 60-question sample report<ArrowUpRight size={17} aria-hidden/></Link>]}/>;
  if(locale==="zh-TW")return <Reasons points={[
    ["明明聽得出對方很急，為什麼還是會打斷他？","客戶第三次問你什麼時候能交貨。你發現自己越說越快，心裡也有點委屈。對方話還沒說完，你就急著解釋昨天出了什麼狀況。","察覺自己著急，和能停下來聽完，是兩種不同的反應。報告把自我覺察和情緒調節分開呈現。回想一下，你從哪一句話開始搶著解釋？","比較四個向度","#trio-exploration"],
    ["自我覺察 109 分、情緒調節 87 分，怎麼看？",<>在<a href="#trio-insight">模擬報告範例</a>裡，這位作答者覺得自己比較能察覺情緒。兩項標準分數相差 22 分，無法用來推算他在爭執時有幾成機會保持冷靜。</>,"再看共情理解的 101 分。客戶追問交貨時間，是你聽到的事實。認為對方在生氣，則是你的推測。想知道有沒有理解錯，不妨讓對方說明。","了解標準分數怎麼換算","#eq-scoring"],
    ["下次客戶打電話催交貨，先練習哪一句？","試著問「您最晚什麼時候需要收到貨？」問完先停一下。客戶也許在等你確認日期，才能安排下一班貨車。","掛電話前，先說明目前能確定的事，再約好回電時間。通話後記下自己有沒有聽完，以及雙方記下的時間是否一致。","比對自評和實際反應","#eq-standardization"]
  ]} profile={{title:"一通催貨電話，四個觀察重點",source:"模擬報告範例",instruction:"點選一個向度，練習通話時的回應。長條從 55 分開始，直線標示 100 分，最右端是 145 分。",min:55,max:145,columns:["向度","分級","標準分數"],rows:[
    ["自我覺察","較突出",109,"辨認自己的感受","先記下身體的反應，像是肩膀緊繃、語速變快。再用一個詞說出當時的感受。"],
    ["情緒調節","發展中",87,"留一點停頓","想插話時，先聽對方把這句話說完。用自己的話重述問題，再決定要不要解釋。"],
    ["共情理解","較穩定",101,"請對方確認","「您現在最需要的是確切的時間，方便安排收貨，對嗎？」留意對方補充或更正了什麼。"],
    ["關係管理","發展中",89,"約好下一步","「我會跟倉庫確認，三點前回電。就算車子還沒出發，我也會跟您說明進度。」把約定記在行事曆上。"]
  ]}} footer={["四項結果可以怎麼一起用？","這份模擬報告從辨認自己的情緒開始，帶你練習在壓力下回應對方。",<Link key="sample" prefetch={false} href="/zh-TW/reports/samples/eq">查看 60 題報告範例<ArrowUpRight size={17} aria-hidden/></Link>]}/>;

  return <Reasons points={[
    ["明明听出对方着急，为什么还是会打断他？","客户连续问了三次交付时间。你听到自己语速变快，心里也有点委屈。还没等他说完，你就开始解释前一天出了什么意外。","能察觉自己着急，和能停下来听完，是两种不同的反应。费马把自我觉察和情绪调节分开呈现，你可以回想自己在哪一句开始抢着解释。","分清四个维度各看什么","#trio-exploration"],
    ["自我觉察 109 分，情绪调节 87 分，怎么读？","模拟样张中，这位答题者对觉察自己情绪的评价更高。两项标准分相差 22 分，不能据此计算他有几成机会在争执中保持冷静。","再看共情理解的 101 分。听见对方追问交期是事实，猜他在生气是推测。想知道自己理解得对不对，还要给对方一个澄清的机会。","了解标准分的换算方法","#eq-scoring"],
    ["下一次接到催单电话，先练哪一句？","试着问“你最晚什么时候需要拿到？”说完停下来。对方也许正在等你确认日期，好让他安排下一班车。","挂断前说清自己能确认的部分，再约一个回复时间。通话结束后，记下你有没有听完，以及双方是否记住了同一个时间。","核对自评和实际反应","#eq-standardization"]
  ]} profile={{title:"一次催单，四个观察点",source:"模拟报告样张",instruction:"选择一行，查看通话中能练习的动作。条形从 55 分起，竖线标出 100 分，右端为 145 分。",min:55,max:145,columns:["维度","分档","标准分"],rows:[
    ["自我觉察","较突出",109,"辨认自己的感受","先记下身体反应，例如肩膀绷紧、语速变快。再试着用一个词说出当时的感受。"],
    ["情绪调节","发展中",87,"给自己留一次停顿","想插话时，先听到对方这一句结束。用一句话复述他的问题，再决定是否需要解释。"],
    ["共情理解","较稳定",101,"请对方核对","“你现在最需要的是一个确定的时间，好安排接货，对吗？”留意对方补充或纠正的部分。"],
    ["关系管理","发展中",89,"约定下一步","“我会向仓库确认，三点前回电话。如果还没发车，我也会告诉你进度。”把承诺记进日程。"]
  ]}} footer={["想看四项结果怎样一起用？","这份模拟报告展示了从觉察自己的情绪，到在压力下练习回应的过程。",<Link key="sample" prefetch={false} href="/zh/reports/samples/eq">查看 60 题报告样张<ArrowUpRight size={17} aria-hidden/></Link>]}/>;
}
