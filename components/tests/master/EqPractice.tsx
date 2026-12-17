import type {ReactNode} from "react";
import {Application} from "./Application";

export function EqPractice({children,locale="zh"}:{children:ReactNode;locale?:"zh"|"zh-TW"|"en"}){
 if(locale==="en")return <Application
   intro={["Why do I get defensive even when I know I’m nervous?","The sample report shows 109 for self-awareness and 87 for emotion regulation. This person says they notice shifts in their mood easily, yet still struggle to slow down when someone questions their work. Think of two moments in a meeting, when you hear a challenge and when you start to reply.","Select a score in the first chart and a response in the second. What might help you get from one to the other?"]}
   charts={[
    {title:"What can you notice as someone questions a figure?",scope:"Simulated report · Standard scores, reference point 100, maximum 145",max:145,rows:[
      ["Self-awareness",109,"Notice when you start talking faster","Finish this thought silently. “I’m afraid everyone will think…” Naming the worry can help you separate it from the question about the figures."],
      ["Emotion regulation",87,"Check before defending yourself","Say, “Let me note the page number.” Give yourself time to open the original spreadsheet before deciding whether to make a correction."],
      ["Empathy",101,"Find out what concerns your colleague","They may be worried about placing an order at the wrong price. Ask, “Is your concern the total cost or the unit price for this shipment?”"],
      ["Relationship management",89,"Agree on how to update the group","Ask everyone to hold off on forwarding the slide. Say when and where you’ll post the checked figures so the old version stops circulating."]
    ],source:<a href="#eq-scoring">How the four scores are calculated</a>},
    {title:"What can you say before the meeting ends?",scope:"One-minute practice · Adjust the time for each step as needed",max:60,unit:" s",rows:[
      ["Restate",10,"Pinpoint the question","“You mean the unit price on slide three, right?” Focus on the figure to check before discussing who made a mistake."],
      ["Check",30,"Verify one thing on the spot","Does the price on screen include tax? If you still need a supplier’s quote, tell the group which one is missing."],
      ["Agree",20,"Clarify which figures people can use","“Please hold off on using this slide. I’ll send an update by 3 p.m. If the amount changes, I’ll flag the affected orders.”"]
    ],source:<a href="#eq-practice">Try the seven-day exercise</a>}
   ]}
   note="The standard scores reflect self-ratings. The seconds in the exercise are suggestions for dividing up a minute. You can’t calculate them from an EQ score. After the meeting, ask a colleague which version they’re expecting to use."
   topics={[
     ["What if you gave the wrong answer?","Send a correction to everyone who heard the original answer. List the old and new figures and explain which step needs repeating.","If you reply privately to the person who asked, others may keep using the old figures."],
     ["Why ask a different question at home?","At work you often need to decide who will check something. When your partner says they’re exhausted, they might just want you to listen.","Offer a choice. “Would you like me to listen, or would it help to work out a plan together?”"]
   ]}
   extra={children}
   exercise={["Try saying it again without rushing to explain","Recall the last time you said, “I was only trying to help.”",[
     ["Recall the request.","What had the other person actually asked for?"],
     ["Check your understanding.","Say what you heard in a way that invites a correction."],
     ["Wait.","Listen to the answer before deciding who will act next."]
   ],"What if they say, “I’ll do it myself”?","Try saying, “Okay, I won’t contact them. Just let me know if you’d like a hand.”","Later, check whether you followed through and left the choice to them."]}
   resources={["Practice with another conversation","Start with the step that felt hardest.",[
     ["Practice emotional awareness in relationships","Separate what you noticed from what you inferred.","/en/articles/emotional-awareness-regulation-and-relationship-practice"],
     ["Compare the four scores","Trace the steps from noticing an emotion to responding.","#trio-insight"],
     ["Explore the 12 Jungian archetypes","Look at the roles you often take on.","/en/tests/jung-test"]
   ],"Choose a line that sounds like you. After your next conversation, ask what the other person took away from it."]}
 />;
 if(locale==="zh-TW")return <Application
   intro={["明明知道自己在緊張，為什麼還是急著反駁？","模擬報告範例裡，自我覺察是 109 分，情緒調節是 87 分。這位作答者覺得自己很容易察覺情緒變化，但被質疑時，要放慢說話速度還是得費點力氣。把會議中的一小段對話分成兩個時刻，先看聽到質疑時的反應，再看開口時說了什麼。","在第一張圖選一個向度，再到第二張圖選一句回應。中間還缺哪一步？"]}
   charts={[
    {title:"聽到質疑時，能留意到什麼？",scope:"模擬報告範例 · 標準分以 100 為參考中心，最高 145 分",max:145,rows:[
      ["自我覺察",109,"聽見自己越說越快","在心裡接著說完「我最怕大家以為……」。說出自己擔心的事，再回頭看數字本身有沒有問題。"],
      ["情緒調節",87,"先查過再解釋","先說「我記一下頁碼」。給自己一點時間打開原始表格，再決定要不要更正。"],
      ["共情理解",101,"聽清楚對方在問什麼","同事也許擔心數字有誤會影響採購。可以問：「你擔心的是總金額，還是這批貨的單價？」"],
      ["關係管理",89,"跟在場的人約好下一步","請大家先別轉寄這一頁，說好幾點會核對完、在哪裡看更新，避免舊版繼續流傳。"]
    ],source:<a href="#eq-scoring">核對四個向度的計分方式</a>},
    {title:"散會前，怎麼把話說清楚？",scope:"一分鐘示範練習 · 各步驟的秒數可自行調整",max:60,unit:"秒",rows:[
      ["重述",10,"找出需要核對的地方","「你指的是第三頁的單價，對嗎？」先確認是哪個欄位，稍後再釐清誰算錯了。"],
      ["核對",30,"查一項當場能確認的資訊","看看螢幕上的單價是否含稅。若手邊還少一份報價單，說明少的是哪一份。"],
      ["約定",20,"說清楚哪些資料可以用","「這一頁先別用，我下午三點前會傳核對結果。如果金額有變，我會一起標出哪些訂單受到影響。」"]
    ],source:<a href="#eq-practice">繼續做七天練習</a>}
   ]}
   note="標準分來自作答者的自我評估。練習中的秒數只是分配時間的例子，無法從標準分推算。事後可以問同事，知不知道該等哪一版資料。"
   topics={[
     ["如果當場就答錯了呢？","把更正通知寄給聽過原先說法的人。列出原本和更正後的數字，告訴大家哪一步要重做。","如果只私下跟提問的人說明，其他人可能還在用原來的數字。"],
     ["回到家，為什麼要換個問法？","工作上常要約好由誰核對。另一半說累了，可能只希望你聽他說說話。","先問「想跟我聊聊，還是一起想辦法？」讓對方選擇需要的幫忙。"]
   ]}
   extra={children}
   exercise={["換個方式說出那句急著解釋的話","回想上一次你說「我明明是為你好」的情況。",[
     ["回想。","對方原本說自己需要什麼？"],
     ["確認。","用自己的話說一次，讓對方有機會更正。"],
     ["等一等。","聽完回答，再商量接下來由誰處理。"]
   ],"如果對方說「我自己來」","可以回應：「好，那我先不跟他們聯絡。需要我幫忙的話，跟我說一聲就好。」","事後看看自己有沒有照約定把選擇權留給對方。"]}
   resources={["選一段對話再練一次","想想當時最難做到的是哪一步。",[
     ["情緒覺察與人際關係練習","練習分清楚觀察和推測。","/zh-TW/articles/emotional-awareness-regulation-and-relationship-practice"],
     ["對照四個向度的報告範例","看看從察覺到回應還有哪些步驟。","#trio-insight"],
     ["榮格十二原型測驗","如果想了解自己常扮演的角色，可以換個角度觀察。","/zh-TW/tests/jung-test"]
   ],"挑一句你說得出口的話。下次談完，再問對方聽到的意思。"]}
 />;
 return <Application
   intro={["已经知道自己紧张，为什么还会急着反驳？","公开样张中，自我觉察为 109 分，情绪调节为 87 分。答题者觉得自己容易发现情绪变化，可是被质疑时，想把话放慢一点仍要费些力气。试试把一场会议拆成听到质疑和开口回应两个时刻。","先选一项分数，再选一句回应，想想中间缺了哪一步。"]}
   charts={[
    {title:"听到质疑时，能留意到什么？",scope:"公开模拟样张 · 标准分，参考中心 100，最高 145",max:145,rows:[
      ["自我觉察",109,"听见自己语速变快","在心里补完这句话「我最怕大家以为……」。说出担心的事，就有机会把它同数字本身分开。"],
      ["情绪调节",87,"把辩解留到核查之后","先说「我记一下页码」。给自己留出打开原表的时间，再决定是否需要更正。"],
      ["共情理解",101,"听清对方在问什么","同事也许担心报错数字会影响采购。可以问「你担心的是总金额，还是这批货的单价？」"],
      ["关系管理",89,"给在场的人一个约定","请大家暂时别转发这页，约好核对时间和更新渠道，避免旧版继续流传。"]
    ],source:<a href="#eq-scoring">核对四维分数的计算</a>},
    {title:"散会前，怎样给出明确回应？",scope:"示范练习 · 自定 60 秒，各步用时可调整",max:60,unit:"秒",rows:[
      ["复述",10,"先定位分歧","「你指的是第三页的单价，对吗？」把注意力从谁算错了移到需要核对的地方。"],
      ["核实",30,"查一项能当场确认的信息","看看屏幕上的单价含不含税。若还差一份报价单，指出缺的是哪份。"],
      ["约定",20,"说清能用的范围","「这页先别用，我三点前发核对结果。如果金额有变化，我会同时标明影响哪几笔订单。」"]
    ],source:<a href="#eq-practice">继续做七天练习</a>}
   ]}
   note="标准分来自答题者对自己的评价。练习里的秒数只是方便分配时间，不能从标准分推算。复盘时，问问同事是否知道该等哪一版数据。"
   topics={[
     ["如果当时就答错了呢？","把更正发给听过原说法的人。写出原值和新值，告诉大家哪一步要重做。","只在私聊里向提问人解释，其他人仍可能沿用原来的数字。"],
     ["为什么在家里要换一种问法？","工作中常要约定谁来核实。伴侣说累了，可能只想让你听一听。","先问「想跟我说说，还是一起想办法？」给对方选择的机会。"]
   ]}
   extra={children}
   exercise={["把一句急着解释的话重说一遍","想起最近一次你说「我明明是为你好」的场合。",[
     ["还原。","对方原先提出了什么需要？"],
     ["确认。","把你的理解说成一句能让对方纠正的话。"],
     ["等待。","听完回答，再商量谁来做下一步。"]
   ],"如果对方说「我自己来」","可以回应「好，那我先不联系他们。要是你想让我帮忙，告诉我就好」。","回头看自己有没有按约定把选择留给对方。"]}
   resources={["选一段对话再练一次","根据当时卡住的地方选择。",[
     ["情绪觉察与关系练习","练习分开观察和推测。","/zh/articles/emotional-awareness-regulation-and-relationship-practice"],
     ["对照四维样张","看觉察和回应之间的差别。","#trio-insight"],
     ["荣格十二原型测试","若关心自己常扮演的角色，可换个角度观察。","/zh/tests/jung-test"]
   ],"选一句你说得出口的话，下次谈完再问对方听到了什么。"]}
 />;
}
