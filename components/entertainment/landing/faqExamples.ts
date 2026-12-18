import type { CollectionSlug } from "./collection";
type Localized = Readonly<
  Partial<Record<"en" | "zh" | "zh-TW", readonly [string, string]>>
>;
type Examples = Readonly<Partial<Record<CollectionSlug, Localized>>>;

// These examples describe hypothetical ratings. They never enter the scorer.
const scoring: Readonly<Partial<Record<string, Localized>>> = {
  "adult-age-preferences": {
    zh: [
      "改选生活阶段相近的人，会改变第一名吗？",
      "第一题问你更容易想象和谁一起商量安排。假设成年伴侣比你年长、与你年龄相近、比你年轻这三种情境原本是 8、6、4 票。把第一票从年长改到相近，就成了 7、7、4 票。前两项一起显示，18 次选择都算在内。",
    ],
    "zh-TW": [
      "改選生活階段相近的人，會改變第一名嗎？",
      "第一題問你更容易想像和誰一起商量安排。假設成年伴侶比你年長、與你年齡相近、比你年輕這三種情境原本是 8、6、4 票。把第一票從年長改到相近，就成了 7、7、4 票。前兩項一起顯示，18 次選擇都算在內。",
    ],
    en: [
      "Could changing one choice give me two top matches?",
      "The first choice is about making plans with another adult. Suppose older, similar and younger partner contexts have 8, 6 and 4 picks. Switching that first pick from older to similar gives 7, 7 and 4. Both leaders appear, with all 18 choices accounted for.",
    ],
  },
  "apology-language": {
    zh: [
      "很看重对方承认让我失望，为什么这一项只有 3 分？",
      "第一题里，对方没通知你就改变了约定。如果你给承认失望这件事打 5 分，表达歉意组另外三题分别打 4、2、1 分，均分就是 12 ÷ 4 = 3。和对方谈这次改约时，第一题的 5 分更能说明你需要什么。",
    ],
    "zh-TW": [
      "很看重對方承認讓我失望，為什麼這一項只有 3 分？",
      "第一題裡，對方沒通知你就改變了約定。如果你給承認失望這件事打 5 分，表達歉意組另外三題分別打 4、2、1 分，平均分數就是 12 ÷ 4 = 3。和對方談這次改約時，第一題的 5 分更能說明你需要什麼。",
    ],
    en: [
      "Why is my regret score 3 if acknowledging my disappointment matters so much?",
      "Imagine someone changes your plans without telling you. You give the first item a 5 because you want them to acknowledge your disappointment. With ratings of 4, 2 and 1 on the other regret items, the mean is 12 ÷ 4 = 3. That first 5 is still a useful clue for this particular conversation.",
    ],
  },
  "character-strengths": {
    zh: [
      "很重视美，却很少留意身边的风景，怎么算？",
      "第 1 题说美的世界很重要，选 5 就记 5。第 25 题说自己很少留意自然美，同样选 5 要换成 6 − 5 = 1。另两题换算后各得 3 分，这项优势就是 12 ÷ 4 = 3。可以回想一下，重视美和日常注意到美，哪一件更常发生？",
    ],
    "zh-TW": [
      "很重視美，卻很少留意身邊的風景，怎麼算？",
      "第 1 題說美的世界很重要，選 5 就記 5。第 25 題說自己很少留意自然美，同樣選 5 要換成 6 − 5 = 1。另兩題換算後各得 3 分，這項優勢就是 12 ÷ 4 = 3。可以回想一下，重視美和日常注意到美，哪一件更常發生？",
    ],
    en: [
      "How can two ratings of 5 pull my appreciation of beauty in opposite directions?",
      "Item 1 asks how much beauty matters to you. A 5 stays 5. Item 25 describes rarely noticing beauty in nature, so a 5 becomes 6 − 5 = 1. With two other scored values of 3, the mean is 12 ÷ 4 = 3. Valuing beauty and noticing it in daily life can differ.",
    ],
  },
  "communication-style": {
    zh: [
      "只答了四个沟通场景，坚定表达怎么算？",
      "改约时说明自己能做到什么，再问对方有哪些选择，这一题计入坚定表达。如果六题中有四题记为 5、4、4、3，另两题没有相关经历，均分是 16 ÷ 4 = 4。再少一个有效回答，这一组就暂时没有分数。",
    ],
    "zh-TW": [
      "只答了四個溝通場景，堅定表達怎麼算？",
      "改約時說明自己能做到什麼，再問對方有哪些選擇，這一題計入堅定表達。如果六題中有四題記為 5、4、4、3，另兩題沒有相關經歷，平均分數是 16 ÷ 4 = 4。再少一個有效回答，這一組就暫時沒有分數。",
    ],
    en: [
      "Can I get an assertiveness score from four situations?",
      "Explaining what you can manage when plans change and asking about alternatives counts toward assertiveness. With scores of 5, 4, 4 and 3 and two situations you couldn’t rate, the mean is 16 ÷ 4 = 4. Three ratings would fall below this scale’s minimum.",
    ],
  },
  "conflict-styles": {
    zh: [
      "坚持自己的分配方案一次，会把整组分数拉高多少？",
      "分配共同资源时争取按自己的办法执行，属于推动自己的方案。若另外三题各得 2 分，这一题从 2 改为 4，均分就从 8 ÷ 4 = 2 变成 10 ÷ 4 = 2.5。回看分歧时，可以再问自己当时特别想保住哪项资源。",
    ],
    "zh-TW": [
      "堅持自己的分配方案一次，會把整組分數拉高多少？",
      "分配共同資源時爭取按自己的辦法執行，屬於推動自己的方案。若另外三題各得 2 分，這一題從 2 改為 4，平均分數就從 8 ÷ 4 = 2 變成 10 ÷ 4 = 2.5。回看分歧時，可以再問自己當時特別想保住哪項資源。",
    ],
    en: [
      "How much does one disagreement over resources affect my score?",
      "Pressing for your own way of dividing shared resources is one of four items on this scale. If the other three score 2 each, changing this rating from 2 to 4 moves the mean from 8 ÷ 4 = 2 to 10 ÷ 4 = 2.5. What made that particular resource worth pressing for?",
    ],
  },
  "freudian-personality": {
    zh: [
      "常等别人示范第一步，就说明我总需要支持吗？",
      "任务不清楚时等人示范，属于寻求支持。若这一题得 5 分，另外五题各得 2 分，平均是 15 ÷ 6 = 2.5。可以比较一下，自己是只在起步时需要提示，还是做熟之后也常想找人帮忙。",
    ],
    "zh-TW": [
      "常等別人示範第一步，就說明我總需要支持嗎？",
      "任務不清楚時等人示範，屬於尋求支持。若這一題得 5 分，另外五題各得 2 分，平均是 15 ÷ 6 = 2.5。可以比較一下，自己是隻在起步時需要提示，還是做熟之後也常想找人幫忙。",
    ],
    en: [
      "Does waiting for a demonstration mean I usually seek support?",
      "Waiting for someone to show the first step of an unclear task is one example of seeking support. A 5 there and five ratings of 2 give 15 ÷ 6 = 2.5. Think about whether you mainly want help getting started or also look for it once you know the task.",
    ],
  },
  "friendship-compatibility": {
    zh: [
      "一起定计划时总会确认彼此的重点，为什么这组没有均分？",
      "确认各自最在意的安排只占一题。假设这一题是 5，另两题是 4 和 3，最后一题选了不适用。虽然已经答完，约定与在意的事这一组还缺一个有效评分。可以先聊聊上次出游时各自最想保留的安排。",
    ],
    "zh-TW": [
      "一起定計畫時總會確認彼此的重點，為什麼這組沒有平均分數？",
      "確認各自最在意的安排只佔一題。假設這一題是 5，另兩題是 4 和 3，最後一題選了不適用。雖然已經答完，約定與在意的事這一組還缺一個有效評分。可以先聊聊上次出遊時各自最想保留的安排。",
    ],
    en: [
      "Why is the score missing when we always check each other’s priorities?",
      "Checking what matters to each of you when making plans is one of four ratings. With a 5 there, a 4, a 3 and one N/A, the questionnaire is complete but this group lacks its fourth rating. Try comparing what each of you most wanted to keep on your last outing.",
    ],
  },
  "humor-style-test": {
    zh: [
      "冷面幽默有一题没经历过，还能算吗？",
      "用平静的语气回应一件离谱的小事，是冷面表达的一个例子。四题里若有一题没经历过，其余三题得 5、4、3，均分就是 12 ÷ 3 = 4。回想朋友笑起来的那一刻，是话本身好笑，还是你的语气带来了反差？",
    ],
    "zh-TW": [
      "冷面幽默有一題沒經歷過，還能算嗎？",
      "用平靜的語氣回應一件離譜的小事，是冷面表達的一個例子。四題裡若有一題沒經歷過，其餘三題得 5、4、3，平均分數就是 12 ÷ 3 = 4。回想朋友笑起來的那一刻，是話本身好笑，還是你的語氣帶來了反差？",
    ],
    en: [
      "Can I get a deadpan score if one situation never came up?",
      "Reacting to something absurd in a perfectly calm voice is one example. If three of the four items score 5, 4 and 3, the mean is 12 ÷ 3 = 4. Think of the last time a friend laughed. Was it the line itself or how seriously you delivered it?",
    ],
  },
  "intimacy-values": {
    zh: [
      "我很在意谁能知道私事，分数会说明伴侣也这样想吗？",
      "关于共同决定谁可以知道私事的题目，计入隐私与个人空间。若你给它 5 分，另三题各得 3 分，一题没评分，均分是 14 ÷ 4 = 3.5。这个数字只来自你的回答。下次想向朋友提起两人的事，可以先问对方愿意分享哪些细节。",
    ],
    "zh-TW": [
      "我很在意誰能知道私事，分數會說明伴侶也這樣想嗎？",
      "關於共同決定誰可以知道私事的題目，計入隱私與個人空間。若你給它 5 分，另三題各得 3 分，一題沒評分，平均分數是 14 ÷ 4 = 3.5。這個數字只來自你的回答。下次想向朋友提起兩人的事，可以先問對方願意分享哪些細節。",
    ],
    en: [
      "Does my privacy score tell me what my partner wants to share?",
      "Deciding together who can hear private information is one item. A 5 there, three ratings of 3 and one unrated item give 14 ÷ 4 = 3.5 for privacy and personal space. Only your ratings went into that number. Ask which details your partner is comfortable sharing before telling a friend.",
    ],
  },
  "likable-person-test": {
    zh: [
      "留意朋友的情绪和记住自己的承诺，能同时排第一吗？",
      "第一题选留意情绪，温暖与留意他人加一票。选记住承诺，可靠与兑现约定加一票。假设五项最终为 6、6、4、3、1，前两项就并列第一。你可以分别想一件听出朋友心情和兑现约定的小事。",
    ],
    "zh-TW": [
      "留意朋友的情緒和記住自己的承諾，能同時排第一嗎？",
      "第一題選留意情緒，溫暖與留意他人加一票。選記住承諾，可靠與兌現約定加一票。假設五項最終為 6、6、4、3、1，前兩項就並列第一。你可以分別想一件聽出朋友心情和兌現約定的小事。",
    ],
    en: [
      "Can being attentive and keeping promises tie for first?",
      "In the opening choice, noticing a friend’s mood adds one pick to warmth, while remembering what you promised adds one to reliability. If these finish on 6 each and the other counts are 4, 3 and 1, both lead. Think of one moment when your friend could see each quality.",
    ],
  },
  "love-fight-style": {
    zh: [
      "只有一次说得又快又大声，会怎样影响结果？",
      "第一题问音量或语速是否超出原本的打算，评分看这段时间里出现的频率。假设该题记 2 分，言语升温组其余四题各 1 分，均分就是 6 ÷ 5 = 1.2。若想复盘那一次争执，可以从语速开始变快的那句话想起。",
    ],
    "zh-TW": [
      "只有一次說得又快又大聲，會怎樣影響結果？",
      "第一題問音量或語速是否超出原本的打算，評分看這段時間裡出現的頻率。假設該題記 2 分，言語升溫組其餘四題各 1 分，平均分數就是 6 ÷ 5 = 1.2。若想復盤那一次爭執，可以從語速開始變快的那句話想起。",
    ],
    en: [
      "How does speaking faster or louder than I meant to affect the result?",
      "The first item asks how often that happens. If it scores 2 and the other four verbal escalation items score 1 each, the mean is 6 ÷ 5 = 1.2. To understand one particular disagreement, think back to the sentence where your pace first changed.",
    ],
  },
  "love-personality": {
    zh: [
      "说清自己的感受和先看对方反应，差一票时会怎样？",
      "第一题在清楚表达和留意回应之间选一个。先看其余 23 次选择，假设两项各有 7 票，另外两项是 5 和 4 票。再计入第一题，选中的一项会以 8 票领先。",
    ],
    "zh-TW": [
      "說清自己的感受和先看對方反應，差一票時會怎樣？",
      "第一題在清楚表達和留意回應之間選一個。先看其餘 23 次選擇，假設兩項各有 7 票，另外兩項是 5 和 4 票。再計入第一題，選中的一項會以 8 票領先。",
    ],
    en: [
      "How can one choice separate two ways of showing affection?",
      "The opening pair contrasts saying how you feel with checking whether the other person is ready to respond. Imagine the other 23 answers give these two approaches 7 picks each and the others 5 and 4. Your choice in the opening pair puts one approach ahead with 8.",
    ],
  },
  "morality-6": {
    zh: [
      "很认同关心受苦的人，关怀这一项就是满分吗？",
      "关怀组有六个陈述。即使第一条给了 5 分，若其余五条各为 2 分，均分仍是 15 ÷ 6 = 2.5。可以对照自己最认同和最犹豫的两句话，看具体措辞怎样影响判断。",
    ],
    "zh-TW": [
      "很認同關心受苦的人，關懷這一項就是滿分嗎？",
      "關懷組有六個陳述。即使第一條給了 5 分，若其餘五條各為 2 分，平均分數仍是 15 ÷ 6 = 2.5。可以對照自己最認同和最猶豫的兩句話，看具體措辭怎樣影響判斷。",
    ],
    en: [
      "Does strongly valuing care for people who suffer give me the highest care score?",
      "That statement is one of six. A 5 on it and five ratings of 2 give a mean of 15 ÷ 6 = 2.5. Compare the statement you endorsed most strongly with the one that gave you pause. Which words changed your judgment?",
    ],
  },
  "people-pleaser": {
    zh: [
      "为什么少答一项，有的分数还在，有的却空着？",
      "忘记自己的需要属于搁置自身需要。该组四题中有三题记为 5、3、4，就能算出 12 ÷ 3 = 4。责任感只有三题，少一个有效回答就只剩两题，无法计算那一项。",
    ],
    "zh-TW": [
      "為什麼少答一項，有的分數還在，有的卻空著？",
      "忘記自己的需要屬於擱置自身需要。該組四題中有三題記為 5、3、4，就能算出 12 ÷ 3 = 4。責任感只有三題，少一個有效回答就只剩兩題，無法計算那一項。",
    ],
    en: [
      "Why can I miss one rating on one scale but not another?",
      "Forgetting your own needs is part of the four-item needs scale. Three ratings of 5, 3 and 4 are enough for a mean of 4. The responsibility scale has only three items and needs all three, so one missing rating leaves it blank.",
    ],
  },
  "relationship-commitment": {
    zh: [
      "愿意把对方放进未来计划，也想过结束关系，怎么算？",
      "第 1 题问未来几个月的安排，选 4 记 4。第 9 题问是否更倾向结束关系，选 4 记 2。继续意愿组其余四题换算后若各得 3 分，均分为 18 ÷ 6 = 3。可以分别想想，是哪些计划让你想继续，哪些事让你犹豫。",
    ],
    "zh-TW": [
      "願意把對方放進未來計畫，也想過結束關係，怎麼算？",
      "第 1 題問未來幾個月的安排，選 4 記 4。第 9 題問是否更傾向結束關係，選 4 記 2。繼續意願組其餘四題換算後若各得 3 分，平均分數為 18 ÷ 6 = 3。可以分別想想，是哪些計畫讓你想繼續，哪些事讓你猶豫。",
    ],
    en: [
      "What if I include my partner in future plans but also think about leaving?",
      "A 4 on item 1 about future plans counts as 4. A 4 on item 9 about leaning toward ending the relationship counts as 2. With four other scored values of 3, continuing intention averages 18 ÷ 6 = 3. Which plans draw you in, and what makes you hesitate?",
    ],
  },
  "relationship-values": {
    zh: [
      "想把纪念日过得特别，也在意一起做实事，两项会互相抵消吗？",
      "第一题选纪念安排，浪漫表达加一票。选一起完成有用的事，务实协作加一票。两项在其他题里都能继续累积。比如最后分别为 8 票和 7 票，另外两项为 5 票和 4 票，24 票里有 15 票落在这两种期待上。",
    ],
    "zh-TW": [
      "想把紀念日過得特別，也在意一起做實事，兩項會互相抵消嗎？",
      "第一題選紀念安排，浪漫表達加一票。選一起完成有用的事，務實協作加一票。兩項在其他題裡都能繼續累積。比如最後分別為 8 票和 7 票，另外兩項為 5 票和 4 票，24 票裡有 15 票落在這兩種期待上。",
    ],
    en: [
      "Can I value a special occasion and a practical project together?",
      "For an anniversary, planning something memorable adds a pick to romantic expression. Doing something useful together adds one to practical partnership. Both counts can grow on later questions. With final counts of 8, 7, 5 and 4, those first two priorities account for 15 of your 24 choices.",
    ],
  },
  "response-color": {
    zh: [
      "周末突然有空，先行动还是多想几个点子，会差几票？",
      "马上动手给红色加一票，先想几种过法给黄色加一票。如果原来红 8、黄 6、另外两色各 5，把这道题从红改成黄，就变成 7、7、5、5。红黄一起排第一，总数仍是 24。",
    ],
    "zh-TW": [
      "週末突然有空，先行動還是多想幾個點子，會差幾票？",
      "馬上動手給紅色加一票，先想幾種過法給黃色加一票。如果原來紅 8、黃 6、另外兩色各 5，把這道題從紅改成黃，就變成 7、7、5、5。紅黃一起排第一，總數仍是 24。",
    ],
    en: [
      "How can one free afternoon change my two leading colors?",
      "Starting something right away adds a red pick. Imagining several ways to spend the time adds a yellow one. If red has 8, yellow 6 and the other colors 5 each, switching that answer to yellow gives 7, 7, 5 and 5. Red and yellow now share first place.",
    ],
  },
  "rizz-test": {
    zh: [
      "没遇到所有聊天场景，还能看出我怎样表达兴趣吗？",
      "说出自己喜欢这次聊天的哪个细节，计入说明兴趣。五题中有三题能评分就可以计算。比如 4、2、3 的均分是 3。这个数描述你怎样表达兴趣，对方是否也想继续聊，要听对方怎么说。",
    ],
    "zh-TW": [
      "沒遇到所有聊天場景，還能看出我怎樣表達興趣嗎？",
      "說出自己喜歡這次聊天的哪個細節，計入說明興趣。五題中有三題能評分就可以計算。比如 4、2、3 的平均分數是 3。這個數描述你怎樣表達興趣，對方是否也想繼續聊，要聽對方怎麼說。",
    ],
    en: [
      "Can I get a score if only three conversation situations came up?",
      "Naming a detail you enjoyed about a conversation counts toward showing interest. Three of the five ratings are enough. Scores of 4, 2 and 3 average 3. That tells you how you express interest. Only the other person can tell you whether they want to keep talking.",
    ],
  },
  "social-battery-test": {
    zh: [
      "聚会后想安静和还能接着聊，为什么得分方向相反？",
      "第 1 题问聚会后想留一段安静时间，选 4 记 4。第 9 题问是否还有精神继续聊，选 4 记 2。若这一组还有一题换算后得 3 分，其余两题未评分，交流后的负担均分就是 9 ÷ 3 = 3。",
    ],
    "zh-TW": [
      "聚會後想安靜和還能接著聊，為什麼分數方向相反？",
      "第 1 題問聚會後想留一段安靜時間，選 4 記 4。第 9 題問是否還有精神繼續聊，選 4 記 2。若這一組還有一題換算後得 3 分，其餘兩題未評分，交流後的負擔平均分數就是 9 ÷ 3 = 3。",
    ],
    en: [
      "Why do two ratings of 4 count differently after a party?",
      "Wanting quiet time after the gathering scores 4 on item 1. Still having energy for another conversation scores 6 − 4 = 2 on item 9. With one more scored value of 3 and two unrated items, the average for interaction load is 9 ÷ 3 = 3.",
    ],
  },
  "wholesome-partner": {
    zh: [
      "答应前先看时间和明知做不到还答应，分数怎么合在一起？",
      "第 1 题先核对时间或精力，选 5 记 5。第 9 题为了缓和气氛而答应很难做到的事，选 5 记 1。另两题换算后各得 3 分，这一组平均是 3。可以想想自己在哪些场合最难说出「我得先看一下安排」。",
    ],
    "zh-TW": [
      "答應前先看時間和明知做不到還答應，分數怎麼合在一起？",
      "第 1 題先核對時間或精力，選 5 記 5。第 9 題為了緩和氣氛而答應很難做到的事，選 5 記 1。另兩題換算後各得 3 分，這一組平均是 3。可以想想自己在哪些場合最難說出「我得先看一下安排」。",
    ],
    en: [
      "How do checking my schedule and overpromising affect the same score?",
      "A 5 for checking your time and energy before agreeing counts as 5 on item 1. A 5 for promising too much to ease tension counts as 1 on item 9. If both other items score 3, the mean is 3. When is it hardest to say “Let me check my schedule first”?",
    ],
  },
} satisfies Examples;
const followUps: Readonly<Partial<Record<string, Localized>>> = {
  "moral-dilemma-test": {
    zh: [
      "有没有正确选项？",
      "读书活动的展位有限，你可能先核对答应留位的承诺，也可能先考虑能展示多少种作品。题目记录你想先弄清哪一点，最后怎么分展位仍然可以另作决定。",
    ],
    "zh-TW": [
      "有唯一正確答案嗎？",
      "讀書活動的展位有限，你可能先核對答應留位的承諾，也可能先考慮能展示多少種作品。題目記錄你想先弄清哪一點，最後怎麼分展位仍然可以另作決定。",
    ],
    en: [
      "Is there a correct option?",
      "When display space runs out, you might first check a promise to reserve a place or ask how many different works visitors could see. Your first question can differ from your final decision.",
    ],
  },
  temperament: {
    zh: [
      "分数一样怎么办？",
      "比如聚会取消后，你有时会临时约人，有时会趁空完成一件事。若这两种风格各有 8 次，另外两种各有 4 次，就可以把前两份解读放在一起看。",
    ],
    "zh-TW": [
      "最高同分時怎麼讀？",
      "比如聚會取消後，你有時會臨時約人，有時會趁空完成一件事。若這兩種風格各有 8 次，另外兩種各有 4 次，就可以把前兩份解讀放在一起看。",
    ],
  },
  "apology-language": {
    zh: [
      "没法判断怎么办？",
      "先分清「我知道这对我不重要」和「我还不能判断」。前者可以给低分，后者留空时，这组就少了一个计算均分所需的回答。",
    ],
    "zh-TW": [
      "無法評一題呢？",
      "先分清「我知道這對我不重要」和「我還不能判斷」。前者可以給低分，後者留空時，這組就少了一個計算平均分數所需的回答。",
    ],
  },
  "freudian-personality": {
    zh: [
      "能从分数判断童年经历吗？",
      "同样是等人示范，有时是因为工具没用过，有时是想先确认团队要求。这些当下的差异，光看一个分数分不出来。",
    ],
    "zh-TW": [
      "能回推出幼年經驗嗎？",
      "同樣是等人示範，有時是因為工具沒用過，有時是想先確認團隊的要求。這些當下的差異，光看一個分數分不出來。",
    ],
  },
  hexaco: {
    "zh-TW": [
      "反向題怎麼算？",
      "例如第 7 題提到用奉承爭取優勢。若選 2，這一題在誠實與謙遜領域記 4 分。其餘 39 題也都有效時，才把換算後的總分除以 40。",
    ],
  },
  "love-personality": {
    "zh-TW": [
      "最高同分怎麼看？",
      "例如四項分別有 8、8、5、3 票，清楚表達和留意回應若各佔 8 票，就可以對照兩份解讀，想想你通常先開口，還是先等對方回應。",
    ],
  },
  "music-taste-test": {
    "zh-TW": [
      "哪種情況用NA？",
      "例如你聽過兩種流行音樂的描述所對應的聲音，分別給了 5 分和 3 分，另一種沒聽過就選 NA。這個組用兩題計算，平均是 4 分。",
    ],
  },
  "relationship-commitment": {
    "zh-TW": [
      "四項平均如何算？",
      "比如你可能很想繼續這段關係，同時對最近一個月的相處感到失望。把繼續意願和近期滿意度分開讀，就能同時看見這兩種感受。",
    ],
  },
  "response-color": {
    zh: [
      "会测出固定人格吗？",
      "同样是周末多出一小时，有现成计划时你可能马上开始，没计划时却想先试几个点子。对照这两种情况，比单看颜色名称更容易理解自己的选择。",
    ],
    "zh-TW": [
      "會得出固定性格嗎？",
      "同樣是週末多出一小時，有現成計畫時你可能馬上開始，沒計畫時卻想先試幾個點子。對照這兩種情況，比單看顏色名稱更容易理解自己的選擇。",
    ],
  },
  "social-battery-test": {
    "zh-TW": [
      "沒有遇到時怎麼選？",
      "過去兩週沒有參加聚會，和參加了三次卻幾乎沒覺得累，是兩種不同情況。只有後一種經歷能告訴你，聚會後的疲憊出現得多不多。",
    ],
    en: [
      "What if a situation was unfamiliar?",
      "Going to no gatherings in two weeks is different from going to three and rarely feeling tired. Only the second gives you a chance to judge how often fatigue followed a gathering.",
    ],
  },
  "abstract-reasoning": {
    zh: [
      "图形答案真的只有一个吗？",
      "试着把 ABC 左移一位得到 BCA，再左移一位会得到 CAB。如果某个规则只解释了第一步，就继续核对第二步。每一步都符合题目限定的规则，才能用它预测下一项。",
    ],
    "zh-TW": [
      "為什麼規則的範圍有限？",
      "試著把 ABC 左移一位得到 BCA，再左移一位會得到 CAB。如果某個規則只解釋了第一步，就繼續核對第二步。每一步都符合題目限定的規則，才能用它預測下一項。",
    ],
    en: [
      "Why are the possible rules limited?",
      "For example, moving the first letter to the end changes ABC to BCA, then BCA to CAB. A rule that explains only the first step may fail on the next one. Check each transition before predicting the missing term.",
    ],
  },
  "aptitude-test": {
    zh: [
      "每题怎么计分？",
      "比如数值题和查错题各答对 4 题，对总分的贡献相同。复盘时可以分开看，百分比题先找计算基数，查错题先确认允许忽略哪些差异。",
    ],
    "zh-TW": [
      "答對一題幾分？",
      "比如數值題和查錯題各答對 4 題，對總分的貢獻相同。復盤時可以分開看，百分比題先找計算基數，查錯題先確認允許忽略哪些差異。",
    ],
  },
  "computer-literacy": {
    zh: [
      "会操作我的文件或邮箱吗？",
      "例如两份同名文件分别放在练习目录和归档目录里，你要看完整路径来区分它们。所有信息都在题面上，无需打开本机文件。",
    ],
    "zh-TW": [
      "會需要操作電腦上的資料嗎？",
      "例如兩份同名檔案分別放在練習資料夾和歸檔資料夾裡，你要看完整路徑來區分它們。所有資訊都在題面上，無需打開本機檔案。",
    ],
  },
  "english-proficiency": {
    zh: [
      "答对几题算过级？",
      "同样答对 18 道，有人六道错题都集中在一组，有人分散在四组。比较各组错题，才能决定先复习一个语法点，还是回头检查几类句子。",
    ],
    "zh-TW": [
      "能換成檢定級別嗎？",
      "同樣答對 18 道，有人六道錯題都集中在一組，有人分散在四組。比較各組錯題，才能決定先複習一個語法點，還是回頭檢查幾類句子。",
    ],
    en: [
      "Can I convert this to a language level?",
      "Two people can both get 18 out of 24. One might miss all six items in a single section while the other misses items across all four. Use that pattern to decide whether to focus on one topic or review several.",
    ],
  },
  "german-proficiency": {
    zh: [
      "题目使用什么德语？",
      "例如 der Tisch 和 auf dem Tisch 里的名词相同，冠词却会变化。遇到类似题目时，先看名词在句中的作用，再核对性、数和格。",
    ],
    "zh-TW": [
      "題目採用哪種德語？",
      "例如 der Tisch 和 auf dem Tisch 裡的名詞相同，冠詞卻會變化。遇到類似題目時，先看名詞在句中的作用，再核對性、數和格。",
    ],
  },
  "logical-reasoning": {
    zh: [
      "虚构规则需要符合现实吗？",
      "例如题面说所有圆卡都盖了章，你拿到一张盖章的卡，还不能断定它是圆的。方卡也可能盖章。检查推理时，先看自己有没有把条件的方向倒过来。",
    ],
    "zh-TW": [
      "虛構前提怎麼用？",
      "例如題面說所有圓卡都蓋了章，你拿到一張蓋章的卡，還不能斷定它是圓的。方卡也可能蓋章。檢查推理時，先看自己有沒有把條件的方向倒過來。",
    ],
  },
  "number-series": {
    zh: [
      "为什么先限定规则？",
      "例如 2、4、6，若规定相邻两项都加同一个数，下一项就是 8。若只看前三项，不指定可以使用的规则，就可能构造出其他接法。",
    ],
    "zh-TW": [
      "為什麼先說明規則類型？",
      "例如 2、4、6，若規定相鄰兩項都加同一個數，下一項就是 8。若只看前三項，不指定可以使用的規則，就可能構造出其他接法。",
    ],
  },
  "numerical-reasoning": {
    zh: [
      "能用计算器吗？",
      "比如 3 盒、每盒 12 张，用掉 5 张，先写成 3 × 12 − 5，得到 31 张。列式时把「盒」和「张」标出来，能避免把 5 错当成盒数。",
    ],
    "zh-TW": [
      "可以拿紙或計算機嗎？",
      "比如 3 盒、每盒 12 張，用掉 5 張，先寫成 3 × 12 − 5，得到 31 張。列式時把「盒」和「張」標出來，能避免把 5 錯當成盒數。",
    ],
  },
  "problem-solving-critical-thinking": {
    zh: [
      "怎么计分？",
      "例如两版海报的报名人数不同，先核对它们各展示了多少次。若只知道报名人数，就能比较人数，却还不能判断哪一版的报名比例更高。",
    ],
    "zh-TW": [
      "怎麼給分？",
      "例如兩版海報的報名人數不同，先核對它們各展示了多少次。若只知道報名人數，就能比較人數，卻還不能判斷哪一版的報名比例更高。",
    ],
    en: [
      "How are answers counted?",
      "Suppose two posters bring in different numbers of registrations. You can compare those counts, but you also need to know how often each poster was seen before comparing registration rates.",
    ],
  },
  "situational-judgement": {
    zh: [
      "有标准答案吗？",
      "例如两件事同时到达，题面规定先处理最早到期的一件，就要比较截止时间。即使你平常会先处理耗时较短的事，这道题仍以给出的优先规则为准。",
    ],
    "zh-TW": [
      "如何判斷哪一項對？",
      "例如兩件事同時到達，題面規定先處理最早到期的一件，就要比較截止時間。即使你平常會先處理耗時較短的事，這道題仍以給出的優先規則為準。",
    ],
  },
  "attachment-styles": {
    zh: [
      "会归类成四种之一吗？",
      "例如消息迟迟没回复时反复猜测，和见面时想保持距离，是两个不同的问题。你可以很在意对方的回复，同时也愿意在见面时谈自己的感受。",
    ],
    "zh-TW": [
      "會分出四種依附類型嗎？",
      "例如消息遲遲沒回復時反覆猜測，和見面時想保持距離，是兩個不同的問題。你可以很在意對方的回覆，同時也願意在見面時談自己的感受。",
    ],
  },
  conservatism: {
    zh: [
      "某项有NA会怎样？",
      "例如社会议题里有一个词不熟悉，选 NA 后这一组没有均分。经济议题的五个词如果都已评分，仍然可以单独查看。",
    ],
    "zh-TW": [
      "選NA會使兩組都沒分數嗎？",
      "例如社會議題裡有一個詞不熟悉，選 NA 後這一組沒有平均分數。經濟議題的五個詞如果都已評分，仍然可以單獨查看。",
    ],
  },
} satisfies Examples;

export function scoringExample(slug: string, lang: string) {
  if (lang === "en" || lang === "zh" || lang === "zh-TW")
    return scoring[slug]?.[lang];
}

// Match the authored question so a reordered FAQ cannot inherit another answer.
export function clarifyAnswer(
  slug: string,
  lang: string,
  question: string,
  answer: string,
) {
  if (lang !== "en" && lang !== "zh" && lang !== "zh-TW") return answer;
  const detail = followUps[slug]?.[lang];
  return detail && detail[0] === question
    ? answer + (lang === "en" ? " " : "") + detail[1]
    : answer;
}
