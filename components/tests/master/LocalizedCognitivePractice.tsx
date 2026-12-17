import Link from "next/link";
import {Application} from "./Application";

export function CognitivePracticeTw(){
 return <Application
  intro={["同事說「週五交不出來」，你會先問什麼？","你可能已經想到下週的簡報會受影響。接手的同事卻只想知道，週五交不出來的是整份簡報，還是其中一頁？前一個問題幫你預想後果，後一個問題讓雙方先釐清眼前的分歧。看看報告範例中的人可能會先問什麼。","在兩張圖中各選一種做法，為同一次交接多想兩個問題。"]}
  charts={[
   {title:"先蒐集哪些資訊？",scope:"虛構範例 · 感知功能的自評頻率分數，滿分 100 分",max:100,digits:1,rows:[
    ["Ni 直覺",87.5,"順著變化往後想","校稿已經延了兩次，還來得及進行簡報彩排嗎？把你擔心的後果寫成一個可以查證的問題。"],
    ["Ne 直覺",50,"想想其他可能性","能不能先交已經定稿的幾頁？問問同事，分批交件能否讓彩排照常進行。"],
    ["Si 感覺",25,"翻出類似的紀錄","上次延後交件時，校對花了多久？這回要核對的資料量有沒有增加？"],
    ["Se 感覺",12.5,"打開手上的檔案","請同事分享螢幕，指出哪一頁還缺數字。你們看到的是同一個版本嗎？"]
   ],source:<a href="#functions">比較八種認知功能的內外向差異</a>},
   {title:"怎麼決定下一步？",scope:"同一份範例 · 判斷功能的自評頻率分數，滿分 100 分",max:100,digits:1,rows:[
    ["Te 思考",75,"約好交接時間","週五上午由誰把已核對的頁碼寄給簡報者？請負責的人直接在交接單上確認。"],
    ["Ti 思考",62.5,"釐清交件標準","「可以交了」是指內容齊全，還是連數字也核對過了？如果雙方標準不同，先寫清楚驗收條件。"],
    ["Fe 情感",50,"確認誰會受到影響","先交一部分會不會讓簡報者得排兩次版？請接手的同事說說他能接受什麼安排。"],
    ["Fi 情感",37.5,"說明自己在意的原則","就算時間很趕，你願意用還沒核對的數字做簡報嗎？說清楚哪些地方你不能讓步。"]
   ],source:<Link prefetch={false} href="/zh-TW/reports/samples/cognitive#method">查看報告範例的計分依據</Link>}
  ]}
  note="範例中，內向直覺 Ni 是 87.5 分，外向思考 Te 是 75 分。可以先在交接單寫下最擔心延誤的環節、由誰確認，再試試自己較少用的做法，打開檔案直接核對。兩張圖依用途分組，談話時可以隨時換個角度。"
  topics={[
   ["怎麼知道交接有沒有說清楚？","把交接單交給同事，請他用自己的話說一遍下一步。如果他知道何時寄檔案，卻不知道哪一頁還不能寄，就表示時間說清楚了，交件範圍還不夠明確。","只改那一行，再聽他複述一次。下回交接時，留意雙方還需不需要追問同一件事。這樣比較容易找出哪一句話幫上了忙。"],
   ["從分數看得出誰適合帶專案嗎？",<>榮格用感知和判斷探討心理類型，後來的<a href="https://www.myersbriggs.org/unique-features-of-myers-briggs/type-dynamics-processes/">類型動力學</a>說明不同功能可能如何搭配。專案負責人能否發現疏漏、協調衝突、如期履行承諾，都要看實際紀錄。即使兩個人都習慣先看趨勢，也可以請他們各自說明看到了哪些具體風險。</>,"費馬 64 題記錄近三個月的自評頻率，沒有可用來比較個人排名的常模。想了解這次合作的成效，對照交件前後的修改和同事的回饋，會比單看兩人的八維排序更有幫助。"]
  ]}
  exercise={["意見不同時，怎麼向對方確認自己的推測？","同事又說「這次別再催了」。你擔心他不想繼續合作。先留個機會，讓他更正你的理解。",[
   ["記下原話。","把對方說的話寫下來，保留「這次」的時間範圍。"],
   ["分開寫。","另起一行寫下你的推測，圈出對方沒說的部分。"],
   ["請他更正。","複述你的理解，聽完對方補充後，只改第二行。"]
  ],"看看複述之後改了什麼","你問：「這次你希望我別催，想自己安排這週的進度嗎？」同事說：「我只是不想每小時回訊息。下午四點我會回報進度。」","把第二行改成「下午四點統一回報進度」。至於對方是否想退出合作，這段對話還沒有答案。"]}
  resources={["下次溝通前，想再確認哪一步？","帶著一段真實對話回頭看報告，先挑最容易混淆的地方。",[
   ["分辨觀察和推測","從人物紀錄找證據。","#scenario"],
   ["讀懂功能軸","分辨兩端分數與類型順序。","#balance"],
   ["查看報告範例","挑一項工作任務，換個方式提問。","#sample"]
  ],"一週後重讀交接單，記下哪些事不再需要追問，哪些資訊還沒說清楚。"]}
 />;
}

export function CognitivePracticeEn(){
 return <Application
  intro={["“I can’t get it to you by Friday.” What would you ask first?","You may already be thinking about next week’s presentation. The person taking over the slides wants to know whether the whole deck will be late or just one page. One question helps you anticipate consequences. The other pinpoints what’s still unclear. Consider how the person in the sample report might approach this handoff.","Choose one approach in each chart. What two questions would you add to the handoff?"]}
  charts={[
   {title:"What information would you gather first?",scope:"Fictional report · self-rated frequency of perceiving processes, out of 100",max:100,digits:1,rows:[
    ["Ni · Look ahead",87.5,"Follow the likely consequences","Proofreading has slipped twice. Will there still be time to rehearse? Turn the consequence you’re worried about into a question you can check."],
    ["Ne · Explore",50,"Consider another option","Could the team send the finished slides first? Ask whether splitting the handoff would keep the rehearsal on schedule."],
    ["Si · Recall",25,"Find a similar delay in your records","How long did proofreading take when the last deadline slipped? Check whether there are more figures to verify this time."],
    ["Se · Inspect",12.5,"Open the file","Ask your colleague to share their screen and point out the slide with missing figures. Are you both looking at the same version?"]
   ],source:<a href="#functions">Compare the eight introverted and extraverted functions</a>},
   {title:"How would you decide what to do next?",scope:"Same report · self-rated frequency of judging processes, out of 100",max:100,digits:1,rows:[
    ["Te · Plan",75,"Agree on a handoff time","Who will send the presenter a list of verified slides on Friday morning? Ask them to confirm the plan in the handoff note."],
    ["Ti · Define",62.5,"Agree on what counts as ready","Does “ready” mean that all the content is there or that someone has also checked every figure? Write down the criteria if you disagree."],
    ["Fe · Ask",50,"Find out who’s affected","Would a partial delivery mean the presenter has to format the deck twice? Ask which arrangement would work for them."],
    ["Fi · Weigh",37.5,"Name a principle that matters to you","Would you present unverified figures to meet a deadline? Explain where you draw the line."]
   ],source:<Link prefetch={false} href="/en/reports/samples/cognitive#method">Check how the sample scores were calculated</Link>}
  ]}
  note="The sample shows 87.5 for introverted intuition (Ni) and 75 for extraverted thinking (Te). Start with two lines about what might slip and who will check it. Then try a less frequently reported approach and open the file together. The charts group functions by purpose. In conversation, you can move between them."
  topics={[
   ["How can you tell whether the handoff is clearer?","Give a colleague your note and ask them to describe their next step. If they know when to send the file but can’t tell which slide to hold back, you’ve clarified the timing. The scope still needs work.","Revise just that line and listen to their summary again. At the next handoff, check whether the same question comes up. Changing one line at a time helps you see which words helped."],
   ["Can these scores identify a project leader?",<>Jung described perception and judgment in his account of psychological types. Later work on <a href="https://www.myersbriggs.org/unique-features-of-myers-briggs/type-dynamics-processes/">type dynamics</a> explores how processes might work together. Leading a project also means spotting omissions, resolving conflicts and keeping commitments. Look at actual examples. If two colleagues both look for patterns first, ask which specific risks each has spotted.</>,"FermatMind’s 64 items cover self-reported frequency over the past three months. There are no population norms for ranking people. To evaluate teamwork, compare revisions and feedback from colleagues before drawing conclusions from two function rankings."]
  ]}
  exercise={["How can you check an assumption during a disagreement?","Your colleague adds, “Please don’t chase me this time.” You worry they want to leave the project. Give them a chance to correct your interpretation.",[
   ["Quote them.","Write down their words, including the time limit implied by “this time.”"],
   ["Separate the inference.","Write your interpretation on a new line. Circle anything they didn’t actually say."],
   ["Invite a correction.","Say what you understood. Listen to their response and revise only the second line."]
  ],"See how a conversation changes the note","You ask, “I hear you’d like fewer reminders. Would you prefer to set your own schedule this week?” They reply, “I just don’t want to send a message every hour. I’ll update you at 4 p.m.”","Change the second line to “One update at 4 p.m.” You still don’t know whether your colleague wants to leave the project."]}
  resources={["What would you check before your next conversation?","Bring a real exchange to your report. Start with the part you found hardest to interpret.",[
   ["Observation or inference?","Look for evidence in a historical account.","#scenario"],
   ["Function pairs","Compare scores with type order.","#balance"],
   ["Sample report","Try a different question at work.","#sample"]
  ],"Revisit the handoff note in a week. Which questions came up less often? What information was still missing?"]}
 />;
}
