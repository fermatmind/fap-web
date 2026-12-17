import type {ReactNode} from "react";
import {Application} from "./Application";

export function ArchetypePractice({children,locale="zh"}:{children:ReactNode;locale?:"zh"|"zh-TW"|"en"}){
 if(locale==="en")return <div data-role-practice="en"><Application
  intro={["A colleague misses a deadline. Why do you want to take over?","Once you open the draft, you realize what interests you most is figuring out why two sets of figures don’t match. If your colleague finds the discrepancy, do you still want to finish the draft? Pick a familiar motive from the sample report and look for a reason to question it.","Choose an archetype. Compare what draws you in with what keeps you going."]}
  charts={[
   {title:"Start with the three highest scores",scope:"48-question sample · Self-ratings out of 100",max:100,digits:1,rows:[
    ["Sage",87.5,"Understanding the discrepancy","The totals match once you use the same cutoff date for both files. Are you ready to hand the draft back?"],
    ["Explorer",75,"Trying a different route","The usual check is already quick. Do you still want to start with customer records and trace the orders backward?"],
    ["Creator",62.5,"Making the result easier to understand","Now that the numbers agree, do you still want to turn two pages of figures into one clear chart?"]
   ],source:<a href="#profiles">See all twelve scores</a>},
   {title:"Consider three other reasons to step in",scope:"Same sample · Three more scores out of 100",max:100,digits:2,rows:[
    ["Caregiver",50,"Giving someone a break","If you learn that your colleague already has help, do you feel relieved or do you still want to take over?"],
    ["Ruler",56.25,"Getting the schedule under control","If you’ve agreed on who will check the draft and when it’s due, do you still need to edit it yourself?"],
    ["Hero",6.25,"Tackling the hardest part","Even with a low score here, the challenge itself might appeal to you this time. Would you still be interested if only the formatting remained?"]
   ],source:<a href="#trio-method">How four answers give each archetype its score</a>}
  ]}
  note="All six explanations fit the same handoff. A high score can tell you where to start looking. Before stepping in, ask your colleague what help they actually want."
  topics={[
    ["How can I describe my contribution on a résumé?","Replace “I’m a Creator” with something you did. “I combined three guides into one page, watched two new hires use it and revised it twice where they got stuck.”","Distinguish your contribution from the team’s. If you didn’t measure how long the task took, leave out estimates of hours saved."],
    ["What should I check before changing jobs?","Pick a routine task from a job posting that interests you. Try it for half an hour. Where did you want to keep going? Where did you need help?","Check pay, working hours and entry requirements separately. Archetype scores can’t choose a career for you, screen applicants or establish compatibility with a partner."]
  ]}
  extra={children}
  exercise={["Turn a role into an offer someone can answer","Next time you feel like taking over, offer to help with one part first.",[
    ["Ask what’s needed.","Is the sticking point the data or how to explain them?"],
    ["Set a limit.","Name the part you can help with."],
    ["Wait for a reply.","Listen before deciding who will revise the draft."]
  ],"What if your colleague just wants a check on the conclusion?","Try saying, “I’ll read the last paragraph and flag any claims that need more evidence. I’ll leave the revisions to you.”","Afterward, ask which comment helped. Keep one specific piece of feedback for next time."]}
  resources={["What would you like to check next?","These questionnaires use different scales. You can’t convert scores directly between them.",[
   ["Read the twelve-archetype sample report","See how several roles can influence a single choice.","/en/reports/samples/archetypes"],
   ["Explore the Holland career interest test","Find an activity you’d enjoy doing repeatedly.","/en/tests/holland-career-interest-test-riasec"],
   ["Try the career planning test","Compare work styles and working conditions too.","/en/tests/career-planning-and-work-style-test"]
  ],"Note one experience that surprised you given your first explanation."]}
 /></div>;
 if(locale==="zh-TW")return <div data-role-practice="zh-TW"><Application
  intro={["同事沒準時交稿，你為什麼想接手？","你接過稿子才發現，自己最想做的是查清楚兩份資料的數字為什麼對不上。假如同事已經找到原因，你還想幫他寫完嗎？先從公開的報告範例挑一個熟悉的理由，再試著找出反例。","點選原型，比較讓你想接手和讓你願意繼續做下去的理由。"]}
  charts={[
   {title:"先看範例中分數最高的三項",scope:"48 題報告範例 · 自評分數，每項滿分 100 分",max:100,digits:1,rows:[
    ["智者",87.5,"想弄清楚原因","把兩份資料的統計截止日調成同一天，差額就消失了。這時你願意把稿子還給同事嗎？"],
    ["探索者",75,"想試試新方法","原本的核對方式已經夠快了，你還想從客戶紀錄反過來查訂單嗎？"],
    ["創造者",62.5,"想做出更清楚的版本","兩份資料的數字已經一致了，你還想把兩頁明細整理成一張容易看懂的圖嗎？"]
   ],source:<a href="#profiles">查看十二項分數</a>},
   {title:"換三個理由想想看",scope:"同一份範例 · 另選三項，每項滿分 100 分",max:100,digits:2,rows:[
    ["照顧者",50,"想讓同事喘口氣","知道同事已經找到幫手，你會鬆一口氣，還是依然很想接手這份稿子？"],
    ["統治者",56.25,"想把進度安排好","如果誰來複核、幾點交稿都已經談妥了，你還需要親自改稿嗎？"],
    ["英雄",6.25,"想挑戰最難的部分","即使這一項分數較低，這次也可能是難題本身吸引了你。如果只剩排版，你還有興趣嗎？"]
   ],source:<a href="#trio-method">了解每個原型的四題怎麼計分</a>}
  ]}
  note="這六種解釋都在談同一次交接。你可以先從分數較高的原型讀起。真的要接手之前，記得先問同事希望你幫什麼忙。"
  topics={[
    ["寫履歷時，怎麼說清楚自己的貢獻？","試著把「我是創造者」換成做過的事。例如「我把三份操作說明整合成一頁，請兩位新人試用，針對他們卡住的地方改了兩次」。","分清楚哪些是自己做的，哪些是團隊一起完成的。沒計時，就別猜省了幾個小時。"],
    ["想換工作，先確認什麼？","從感興趣的職缺裡挑一項日常工作，試做半小時。記下哪一步想繼續，哪一步得找人幫忙。","再確認薪資、工時和入行條件。原型分數不能替你選職業、篩選求職者或判斷伴侶合不合適。"]
  ]}
  extra={children}
  exercise={["把角色名稱換成一句對方能回應的話","下次想接手時，先縮小幫忙的範圍。",[
    ["問需求。","對方卡在核對資料，還是想不到怎麼寫？"],
    ["說範圍。","說清楚你能幫忙哪一步。"],
    ["等回答。","聽完再決定由誰修改。"]
  ],"如果同事只想請你核對結論呢？","可以說：「我看一下最後一段，標出還缺證據的地方，內文留給你改。」","事後問同事哪一則意見有幫助，替自己留下一筆具體的回饋。"]}
  resources={["下一步想確認什麼？","各份問卷採用的量尺不同，分數不能直接換算。",[
   ["查看十二原型報告範例","看看不同角色如何一起影響一次選擇。","/zh-TW/reports/samples/archetypes"],
   ["了解霍蘭德職業興趣測驗","挑一項自己願意反覆做的活動。","/zh-TW/tests/holland-career-interest-test-riasec"],
   ["職涯規劃測驗","把工作方式和工作條件也納入比較。","/zh-TW/tests/career-planning-and-work-style-test"]
  ],"記下一次跟你原先猜想不同的經驗。"]}
 /></div>;
 return <div data-role-practice=""><Application
  intro={["同事没按时交稿，你为什么想接手？","假设你接过稿子才发现，自己最想做的是弄清两份数据为何不一致。等同事找到了差异，你还想替他写完吗？从公开样张里选一个熟悉的理由，再试着推翻它。","点选原型，比较令你想开始和让你愿意继续的理由。"]}
  charts={[
   {title:"从样张前三项开始想",scope:"48 题固定样张 · 自评分，满分 100",max:100,digits:1,rows:[
    ["智者",87.5,"想弄明白","把两份材料的截止日对齐，差额消失了。这时你愿意把稿子交还给同事吗？"],
    ["探索者",75,"想试一条新路","如果原有核对办法已经足够快，你还想试着从客户记录反查订单吗？"],
    ["创造者",62.5,"想做出更清楚的版本","即便数据已经对上，你还想把两页明细改成一张容易读懂的图吗？"]
   ],source:<a href="#profiles">查看十二项得分</a>},
   {title:"换三种接手的理由",scope:"同一份样张 · 另选三项，满分 100",max:100,digits:2,rows:[
    ["照顾者",50,"想让人喘口气","得知同事已经找到帮手，你会松一口气，还是依然很想接过这份稿子？"],
    ["统治者",56.25,"想把进度理顺","如果谁来复核、几点交稿都已谈妥，你还需要亲自改稿吗？"],
    ["英雄",6.25,"想攻克最难的部分","即使这项分数靠后，这一次也可能是难题本身吸引了你。若只剩排版，你还有兴趣吗？"]
   ],source:<a href="#trio-method">了解每种原型的四题计分</a>}
  ]}
  note="六种说法针对同一次交接。哪项分数高，可以从哪项读起。真正开口前，先问同事想请你做什么。"
  topics={[
    ["写进简历时，怎样讲清自己的贡献？","把「我是创造者」换成做过的事。比如「我把三份说明合成一页，找两位新人试用，按他们卡住的地方改了两次」。","分清自己和团队各做了什么。没有计时，就别估算节省了几小时。"],
    ["想换工作，先验证什么？","从感兴趣的岗位挑一项日常任务，试半小时。记录哪一步想继续，哪一步得找人帮忙。","再核实收入、工时和入行要求。原型分数不能替人挑职业、筛选求职者或判断伴侣是否合适。"]
  ]}
  extra={children}
  exercise={["把角色名换成一句可以回应的话","下次想接手时，先把帮忙的范围说小一点。",[
    ["问需求。","确认对方卡在数据还是表达。"],
    ["说范围。","讲清你能帮哪一步。"],
    ["等回答。","听完再定由谁修改。"]
  ],"同事只想核对结论呢？","可以说「我读一下最后一段，标出还缺证据的地方，正文留给你改」。","事后问他哪条意见有用，给自己留一条具体的反馈。"]}
  resources={["下一步想核对什么？","不同问卷使用各自的量尺，分数不能直接换算。",[
   ["查看十二原型样张","对照不同角色怎样一起影响一次选择。","/zh/reports/samples/archetypes"],
   ["了解霍兰德职业兴趣测试","挑一项自己愿意反复做的活动。","/zh/tests/holland-career-interest-test-riasec"],
   ["职业规划测试","把工作方式和条件也列入比较。","/zh/tests/career-planning-and-work-style-test"]
  ],"记下哪一次经历和你最初的猜想不一样。"]}
 /></div>;
}
