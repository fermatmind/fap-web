import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import {Reasons} from "./Reasons";

export function ArchetypeReasons({locale="zh"}:{locale?:"zh"|"zh-TW"|"en"}={}){
  if(locale==="en")return <Reasons points={[
    ["What draws you to photography?","You compare test results for several lenses and borrow two cameras to photograph the same street. You could happily spend an afternoon researching equipment or trying it out.","If you want to understand why the background blurs, start with the Sage. If you’re eager to wander down an unfamiliar alley and see what you find, read about the Explorer, too. Both motives can shape one outing.","Compare the twelve motives","#trio-exploration"],
    ["If the Sage comes first, why read about the other roles?",<>In the <a href="#profiles">sample report</a>, the Sage scores 87.5 and the Explorer scores 75. The 12.5-point gap reflects how strongly the person endorsed each set of statements. Each scale has a midpoint of 50. The scores don’t have to add up to 100.</>,"The Creator ranks third at 62.5. Once you’ve taken the photos, would you enjoy arranging them into a booklet? What gets you started may differ from what keeps you going.","Check how four ratings produce each score","#trio-method"],
    ["When is it time to put down the reviews and go outside?","Think of a time in the past three months when you had enough information but still hesitated. Write down the question you wanted to research next. Could a test shot answer it?","Next time, give yourself half an hour to read. Then photograph the same street from one spot at two aperture settings. Compare the pictures at home and note what you still want to understand.","Check the results against experience","#why-choose"]
  ]} profile={{locale:"en",title:"One street, twelve photo assignments",source:"Public sample",instruction:"Scores range from 0 to 100. Select a role and see which assignment makes you want to pick up a camera.",columns:["Role","Focus","Score"],rows:[
    ["Sage","Light",87.5,"Explain a change","Photograph the same window in the morning and at dusk. Which difference in light or shadow would you most like to explain?"],
    ["Explorer","Route",75,"Take a new path","Return to your starting point along an unfamiliar lane. Photograph three details you notice for the first time."],
    ["Creator","Story",62.5,"Build a sequence","Arrange five street scenes in a row. How does the story change when you swap two pictures?"],
    ["Ruler","Plan",56.25,"Organize a group outing","Several friends want to photograph the same street. Would you divide up the blocks and agree on a meeting time?"],
    ["Caregiver","Help",50,"Make a trip easier","A friend has trouble getting around with a stroller. Photograph ramps and elevator entrances to make a route guide."],
    ["Magician","Shift",43.75,"Change the view","Use a shop window reflection to layer two street scenes and give a familiar place a new appearance."],
    ["Lover","Bond",37.5,"Share a memory","Photograph a favorite café for an old friend. Tell them why you chose that angle."],
    ["Jester","Fun",31.25,"Look for a coincidence","Move until a streetlight and a distant sign form a smile in the frame."],
    ["Everyperson","Home",25,"Capture a familiar routine","Photograph the breakfast spot you pass every day. Which details would neighbors recognize immediately?"],
    ["Innocent","Joy",18.75,"Keep it simple","Find a corner that puts you at ease. Photograph it just as you found it."],
    ["Rebel","Rules",12.5,"Break a convention","Tilt the horizon on purpose. How does ignoring a familiar rule of composition change the mood?"],
    ["Hero","Skill",6.25,"Master a difficult shot","Pick a movement that always comes out blurry. Keep trying until you can see the details."]
  ]}} footer={["How do the top three roles fit together?","See where the Sage, Explorer and Creator each come into play in the same sample report.",<Link key="sample" prefetch={false} href="/en/reports/samples/archetypes">View the 48-question sample report<ArrowUpRight size={17} aria-hidden/></Link>]}/>;
  if(locale==="zh-TW")return <Reasons points={[
    ["學攝影時，你最想先弄懂什麼？","你比較了幾款鏡頭的測試數據，又借了兩台相機拍同一條街。查資料和出門試拍，都能讓你投入一整個下午。","想弄懂背景為什麼會模糊，可以從智者看起。如果你更期待走進陌生巷弄，看看能拍到什麼，也可以讀讀探索者。同一個決定可能有好幾個理由。","比較十二種角色的動機","#trio-exploration"],
    ["智者分數最高，其他角色還值得看嗎？",<>在<a href="#profiles">公開範例</a>中，智者得了 87.5 分，探索者得了 75 分。相差 12.5 分，表示這位作答者對兩組描述的認同程度不同。每項各自計分，中點是 50 分，總和不必等於 100。</>,"再看看排第三的創造者，得了 62.5 分。照片拍完了，你還想把它們編成一本小冊子嗎？讓你開始的理由，跟讓你願意繼續的理由可能不同。","核對各原型的四題得分","#trio-method"],
    ["什麼時候該放下資料，出門試拍？","回想近三個月，有沒有哪一次資料已經夠了，你卻遲遲沒動手？寫下你還想查的問題，看看能不能靠一次試拍找到答案。","下次先給自己半小時查資料，時間一到，就在同一個位置用兩種光圈拍同一處街景。回家比較照片，記下還有哪一點沒弄懂。","用實際經驗核對結果","#why-choose"]
  ]} profile={{title:"同一條街，十二種拍法",source:"公開報告範例",instruction:"各項分數介於 0 到 100 分。點選一個角色，看看哪種任務會讓你想拿起相機。",columns:["角色","重點","分數"],rows:[
    ["智者","原理",87.5,"觀察光線變化","對著同一扇窗，上午和傍晚各拍一張。你最想解釋哪一處光影差異？"],
    ["探索者","發現",75,"換一條路","沿著陌生小路走回起點，拍下三個第一次注意到的細節。"],
    ["創造者","表達",62.5,"編一段故事","把五張街景照排成一組。只對調兩張照片，故事有什麼變化？"],
    ["統治者","統籌",56.25,"安排一次外拍","幾位朋友要拍同一條街。你願意先分配路段、約好集合時間嗎？"],
    ["照顧者","幫忙",50,"替朋友多想一步","朋友推嬰兒車出門不方便。拍下沿路的斜坡和電梯入口，整理一份路線圖給他。"],
    ["魔術師","轉變",43.75,"換個角度看","利用櫥窗倒影，讓兩段街景疊在一起，看看熟悉的街道有什麼不同。"],
    ["情人","連結",37.5,"記錄共同回憶","拍下你和老朋友常去的那家店，告訴對方為什麼選這個角度。"],
    ["弄臣","趣味",31.25,"找巧合","調整拍攝位置，讓路燈和遠處的招牌在畫面裡湊成一張笑臉。"],
    ["凡人","歸屬",25,"留下日常","拍下每天經過的早餐店。哪些細節能讓鄰居一眼就認出來？"],
    ["天真者","美好",18.75,"留下簡單的快樂","找一個讓你一看就放鬆的角落，拍下它原來的樣子。"],
    ["反叛者","突破",12.5,"打破慣例","刻意打破一條構圖規則，看看傾斜的地平線帶來什麼感受。"],
    ["英雄","挑戰",6.25,"挑戰難拍的瞬間","選一個總是拍糊的動作，反覆試拍，直到看得清楚細節。"]
  ]}} footer={["想知道前三項怎麼一起解讀嗎？","打開報告範例，看看智者、探索者和創造者分別在哪一步發揮作用。",<Link key="sample" prefetch={false} href="/zh-TW/reports/samples/archetypes">查看 48 題報告範例<ArrowUpRight size={17} aria-hidden/></Link>]}/>;

  return <Reasons points={[
    ["学摄影时，你想先弄明白什么？","你比较了几款镜头的测试数据，又借来两台相机拍同一条街。查资料和出门试拍，两件事都能让你投入一个下午。","想弄懂为什么背景会模糊，可以从智者读起。更期待走进没去过的小巷，看看能拍到什么，可以再读探索者。一次选择可以有几种理由。","比较十二种角色的动机","#trio-exploration"],
    ["智者领先，其他角色还值得看吗？","公开样张里，智者得了 87.5 分，探索者得了 75 分。相差的 12.5 分说明这位答题者对两组描述的认同程度不同。各项独立计分，不必加到 100。","再看排在第三的创造者，得了 62.5 分。假如照片已经拍完，你还想把它们排成一本小册子吗？让你开始的理由，和愿意继续的理由可能不同。","核对每个原型的四题得分","#trio-method"],
    ["什么时候该停下查资料，出门试一次？","回想近三个月，有没有一次资料已经够用，你却迟迟没动手？写下还想查的那个问题，看看它能不能用一次试拍回答。","下次给查资料留半小时。时间一到，就在同一位置用两种光圈拍同一处街景。回家后比较照片，记下还有哪一点没弄懂。","看看怎样用经历核对结果","#why-choose"]
  ]} profile={{title:"同一条街，十二种拍法",source:"公开样张",instruction:"每项 0–100 分。选择一个角色，看看哪种拍摄任务会让你想举起相机。",columns:["角色","关注点","得分"],rows:[
    ["智者","原理",87.5,"看清光线的变化","同一个窗口，上午和傍晚各拍一张。你最想解释哪一处光影差异？"],
    ["探索者","发现",75,"换一条路线","沿一条陌生的小路走回起点，拍下三个第一次注意到的细节。"],
    ["创造者","表达",62.5,"编一段故事","把五张街景排成一组。只调换两张的位置，故事会有什么变化？"],
    ["统治者","统筹",56.25,"安排一次合拍","几位朋友要拍同一条街。你愿意先分配路段、约好集合时间吗？"],
    ["照顾者","帮助",50,"替别人想一步","朋友推童车出门不方便。拍下沿街的坡道和电梯入口，给他做一份路线提示。"],
    ["魔术师","转变",43.75,"改变观看方式","用橱窗倒影叠起两段街景，让熟悉的街道显出另一种样子。"],
    ["爱人","联结",37.5,"记录共同记忆","给老朋友拍下你们常去的那家店，告诉他你为什么选这个角度。"],
    ["小丑","趣味",31.25,"找巧合","试着让路灯和远处的招牌在画面里凑成一张笑脸。"],
    ["平凡人","归属",25,"留下日常","记录每天都会经过的早餐铺。哪些细节会让街坊一眼就认出这里？"],
    ["天真者","美好",18.75,"留住简单的快乐","找一个让你一看就放松的角落，保留它原来的样子。"],
    ["反叛者","突破",12.5,"挑战惯例","试着打破一条常用的构图规则，看看歪斜的地平线带来什么感受。"],
    ["英雄","挑战",6.25,"攻克一个难点","挑一个一直没拍清楚的运动瞬间，反复试到能看清细节。"]
  ]}} footer={["想知道三项高分怎样一起读？","打开固定样张，看看智者、探索者和创造者分别在哪一步发挥作用。",<Link key="sample" prefetch={false} href="/zh/reports/samples/archetypes">查看 48 题报告样张<ArrowUpRight size={17} aria-hidden/></Link>]}/>;
}
