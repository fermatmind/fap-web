import type { CollectionSlug } from "./collection";

// Optional, localized reading notes for questions the result labels alone cannot answer.
// Omitted languages keep their authored copy. Never fall back across languages.
type Notes = Readonly<Record<string, string>>;
export const resultReading: Readonly<Partial<Record<string, Notes>>> = {
  "nana-character": {
    en: "Which NANA character are you most like when a creative project stalls? If your NANA test result shows a tie, compare how each character would get the project moving again.",
    "zh-TW":
      "想知道自己像哪個《NANA》角色？先看七位角色各被選中幾次。如果最高次數相同，可以把兩人的創作習慣放在一起讀。",
    zh: "你更像《NANA》里的谁？如果两位角色并列第一，可以对照各自的创作习惯，看看你在哪些场合更像其中一位。",
  },
  "avengers-character": {
    en: "Think back to the last project you worked on with friends. Which job did you volunteer for? This Avengers test compares those everyday choices with the six heroes from the 2012 film.",
    "zh-TW":
      "想找漫威影視測驗，看看自己像哪位復仇者？這裡用展台分工配對 2012 年電影的六位成員，不考電影情節。",
    zh: "这份漫威角色测试只匹配 2012 年《复仇者联盟》电影中的六位成员。按你在展台活动中愿意承担的任务来选，不需要记住电影剧情。",
  },
  "spirit-animal": {
    en: "Why did my spirit animal quiz give me two animals? When your choices tie, read both metaphors. Find one everyday decision that fits each and see how your habits change with the situation.",
  },
  chiikawa: {
    en: "What Chiikawa character are you most like around new friends? Before you share your Chiikawa test result, ask a friend to guess. If two characters tie, see which side of you they noticed first.",
    "zh-TW":
      "做吉伊卡哇測驗時，想像自己和朋友第一次參加新活動。若有兩位角色同分，先看他們各自怎麼加入，再想想哪個細節像你。",
  },
  bleach: {
    en: "What BLEACH character are you most like outside a fight? Ask a friend to predict your BLEACH test result from the seven characters. Which everyday habit gave them the best clue?",
  },
  "south-park": {
    en: "You can take this South Park personality test without knowing a single episode title. Think of a time you and a friend reacted differently to the same situation. Which choice would each of you make here?",
  },
  "cyberpunk-edgerunners": {
    en: "Which Cyberpunk character are you most like? This Cyberpunk test draws its seven matches from the original Edgerunners anime. If you only know the game, picture how you’d make a tough decision with your crew.",
  },
  "my-little-pony-character-quiz": {
    en: "A friend feels left out. Would you explain the game or join them for a practice round? Think of the last time you helped someone join in, then compare your My Little Pony quiz result with the six pony descriptions.",
    zh: "你是小马宝莉里的哪匹小马？做小马宝莉性格测试时，想想有新朋友加入时你会先介绍玩法，还是陪对方试一轮。把这种小习惯和角色对照会更有意思。",
  },
  "death-note": {
    en: "This Death Note quiz compares how you react to clues and uncertainty. Knowing the ending gives you no advantage. Think about what you would check first if two clues pointed in different directions.",
    zh: "你最像《死亡笔记》里的谁？做死亡笔记人格测试时，想想看到一条新线索，你会先查资料、追问条件，还是试着换一条思路？不用背剧情。",
  },
  dexter: {
    en: "Which Dexter character are you most like when the clues disagree? In this Dexter quiz, your approach to a fictional puzzle matters more than what you remember from the show.",
  },
  "space-marine-chapter": {
    en: "Planning your next model? This Warhammer Chapter quiz compares how you approach a paper build with six Space Marine Chapters. You can try it even if you’ve never played a tabletop game.",
    zh: "这份战锤测试从纸模型制作习惯出发，匹配六个星际战士战团。可以把结果当作下一次模型创作的灵感。",
  },
  "hello-kitty": {
    en: "Which Hello Kitty character are you most like? This Sanrio test looks at how you welcome people, join activities and spend time with friends across seven character matches.",
  },
  "twilight-character": {
    en: "Before you take this Twilight test, picture how you would react if a friend changed plans at the last minute. Which of the seven characters would handle it the same way?",
    zh: "我像《暮光之城》里的谁？做暮光之城人物测试时，想想计划突然变了，你会先确认答应朋友的事，还是准备一个大家都能享受的小惊喜？",
    "zh-TW":
      "你是哪個《暮光之城》角色？做暮光之城人物測驗時，試著把喜歡的配對先放一旁，想想朋友臨時改行程時，你最先在意的是什麼。",
  },
  "game-of-thrones": {
    en: "In this Game of Thrones character quiz, your friends are building a model village. Compare the role you choose in that group with the six character descriptions.",
    zh: "你最像《权力的游戏》里的谁？做权游角色测试时，想想一群人意见不同时你会先分配任务、缓和气氛，还是提出新方案。喜欢的角色和做事像你的人可能不同。",
    "zh-TW":
      "你像《權力遊戲》裡的哪個角色？做權力遊戲人物測驗時，回想大家意見分歧的時候，你會先接下工作，還是先想辦法讓每個人都願意開口？",
  },
  "barbie-character": {
    en: "What does my Barbie personality match mean? The Barbie test compares the part you choose at a neighborhood art event with six character descriptions.",
    zh: "我是哪种芭比？想想办活动时你最享受的环节。提出新点子和把手边材料做成道具，都能让创意成真，你更想亲自做哪一步？",
  },
  "hazbin-hotel-character-quiz": {
    en: "You can take this Hazbin Hotel test without knowing the story. Choose what you would do, then compare your match with the character you expected.",
  },
  "blue-lock": {
    "zh-TW":
      "這份藍色監獄測試把場景換成桌上足球。先看自己會觀察、嘗試還是調整戰術，再對照七位角色的選擇次數。",
  },
  "hogwarts-house-quiz": {
    "zh-TW":
      "這份哈利波特學院測驗由粉絲獨立創作。和朋友比一比，哪兩所學院的票數最接近？如果並列第一，兩所學院的解讀都能看。",
    zh: "这份哈利波特分院测试是独立创作的粉丝版。四所学院分别计次，若最高分相同，可以同时查看并列学院的解读。",
  },
  "harry-potter-character": {
    "zh-TW":
      "這份哈利波特測驗回答「我像哪個角色？」。想知道自己適合哪個學院，則要看分院測驗。角色配對和學院歸屬是兩個不同問題。",
    zh: "这份哈利波特测试回答「我像哪个角色」。如果更关心自己属于哪个学院，可以选择分院测试。",
  },
  "anime-character-archetype-test": {
    en: "This anime archetype quiz compares six story roles, from leading the group to guiding someone else. It covers how you move a story forward, without assigning a romance type.",
  },
  "gta-6-character-quiz": {
    en: "Which GTA 6 character am I? This GTA 6 quiz uses 12 party decisions to match you with one of eight entries. The result gives you a character and a co-op role, without assigning an MBTI type.",
    zh: "想知道自己像哪位 GTA 6 角色？12 次派对选择决定角色匹配。双人玩法可以对照两个人的分工，结果不换算成 MBTI 类型。",
    "zh-TW":
      "想知道自己像哪位 GTA 6 角色？用 12 次派對選擇找出配對角色，也可以和朋友比較雙人分工。結果不會換算成 MBTI 類型。",
  },
  "egen-teto": {
    en: "In the Teto Egen test, a 9–9 split means you picked a feelings-first response as often as an action-first one. Look at which situations prompted each response.",
    "zh-TW":
      "Teto Egen 測試出現 9 比 9 時，表示先回應感受和先採取行動各選了九次。可以回想在什麼場合，你會換一種開場方式。",
    zh: "Teto Egen 测试的 18 次选择如果是 9 比 9，表示你同样常选先回应感受和先采取行动。可以分别找一个最像你的场景。",
  },
  "philosopher-personality-test": {
    en: "This philosopher personality test looks at how you reason about everyday choices. You might ask the same questions as a philosopher and still disagree with every conclusion they reach.",
    "zh-TW":
      "我像哪位哲學家？先看看你怎麼問「公平」這個問題。有人從定義開始，有人先問誰有機會參與決定。即使結論不同，提問的方式也可能很接近。",
  },
  temperament: {
    en: "The four temperaments test uses the classical sanguine, choleric, melancholic and phlegmatic descriptions. If your two highest counts are close, compare how you react to change with how quickly you settle into a new routine.",
  },
  "aura-color": {
    en: "What color is my aura? This free aura test uses your answers to describe the way you express yourself. You can see all seven counts without uploading a photo.",
    zh: "想知道自己的气场是什么颜色？这份气场颜色测试用日常选择给七种颜色计次。两种颜色并列时，想想哪种更像你初次见面时的表现，哪种更像你在熟人面前的样子。",
    "zh-TW":
      "我的氣場是什麼顏色？這份氣場顏色測驗用七種顏色描述你在生活情境裡的選擇。若有兩色並列，試著各挑一個最近發生的例子，看看哪一面常在朋友面前出現。",
  },
  "aesthetic-core-test": {
    en: "What aesthetic am I drawn to across different settings? Use this aesthetic test to compare the textures, colors and patterns you pick more than once.",
    "zh-TW":
      "這份美感測試整理你反覆選到的顏色、材質與圖案。拿最喜歡的筆記本或房間擺設對照，看看哪些元素一再出現。",
  },
  "mythical-creature": {
    en: "What mythical creature am I most like when plans change? Read the behavior behind your match and compare it with the creature you would have chosen for its appearance.",
    zh: "我是什么神话生物？先遮住名字读一遍结果描述，挑出一个你最近真的做过的举动，再看看它对应的生物是不是你原先猜的那一种。",
  },
  "which-tarot-card-are-you": {
    en: "What tarot card am I most like? This tarot card quiz connects everyday choices with card symbolism. Use the card as a prompt for reflection.",
  },
  "greek-god": {
    en: "In this Greek god personality quiz, two people can admire the same god and get different matches. Answer for how you handle a decision, even when your favorite myth suggests another choice.",
    zh: "我最像哪位希腊神？用希腊神话人格测试回想最近一次分工。你最想负责规划、比较不同方案，还是把活动讲得让大家感兴趣？",
  },
  "male-archetype-test": {
    en: "Your free male archetype test results cover four symbolic roles. Compare the role that fits you in a group with the one you recognize when working alone.",
  },
  "moral-dilemma-test": {
    en: "In this moral dilemma quiz, try changing just one detail after you answer. Would the same decision feel fair if the person affected were a stranger?",
    "zh-TW":
      "遇到倫理困境時，可以先按自己的直覺選一次，再想想如果當事人從朋友變成陌生人，你還會做同樣的決定嗎？",
  },
  "friendship-compatibility": {
    en: "Take this friend compatibility test with one friendship in mind. If a friend takes it too, compare your separate impressions of the past four weeks. There is no shared group score.",
  },
  "response-color": {
    en: "In this four colour personality test, a combination means several colors share the highest count. The table includes both individual colors and combinations, so you can read a tie without picking a winner.",
  },
  "freudian-personality": {
    en: "Looking for a Freud personality test? This original checklist uses historical ideas as prompts for observing behavior. The result cannot tell you someone's unconscious motives.",
    zh: "想做弗洛伊德心理测试，可以先用生活里的小习惯理解这些历史术语。读到一个熟悉的描述时，再想一个不符合它的例子，给自己的理解留些余地。",
  },
  "communication-style": {
    en: "For a useful communication style assessment, think of a recent disagreement. Compare what you actually said with how you wish you had responded.",
    zh: "用沟通方式测试回看一次临时改期。你先说明自己的难处，还是先问对方什么时候方便？再看看换成不熟悉的人，你会不会调整顺序。",
  },
  "intimacy-values": {
    en: "How much time do you like to spend together, and when do you need space? Compare the five priorities in your result, then ask your partner which matter most to them. Only they can tell you what they want.",
    zh: "做恋爱价值观测试时，可以同时看重独处和陪伴。试着把两项偏好写成一句具体的话，比如「下班后想先安静半小时，晚饭时再聊今天的事」。",
  },
  "relationship-commitment": {
    "zh-TW":
      "想用關係進階測驗判斷下一步嗎？先把「現在相處得滿意」和「願意繼續投入」分開看。四項讀數只整理自己的想法，不能代替對方回答。",
    zh: "想知道关系是否准备好进入下一阶段？可以先把当前的满意程度和继续投入的意愿分开看，再与对方讨论各自的打算。",
  },
  "relationship-values": {
    "zh-TW":
      "這份關係價值觀測驗比較你在兩種安排之間優先選什麼。若想討論是否要走到下一步，還需要另外了解彼此的承諾意願。",
  },
  "adult-age-preferences": {
    "zh-TW":
      "年上年下測試裡的情境同時涉及年齡、生活階段與相處方式。某一類選得多，無法直接換算成最適合你的年齡差。",
  },
  "character-strengths": {
    "zh-TW":
      "這份免費性格優勢測驗分開呈現 24 項自評結果。英文題目採用公有領域的 IPIP-VIA-R，費馬提供中文試譯與解讀，結果不等同 VIA 官方報告。",
    en: "To make sense of a character strengths test score, pair it with something you did this week. Did curiosity lead you to ask a better question or to try a new approach? This version uses the 96-item IPIP-VIA-R.",
  },
  "humor-style-test": {
    "zh-TW":
      "好奇自己平常的用詞習慣？回想最近一次用雙關或冷面笑話帶動氣氛的經驗。測驗只用你的選項，不用上傳聊天紀錄。",
    en: "What kind of humor do I have? Take this sense of humor test with one story in mind. Was the funny part the surprise in the story or the straight face you kept while telling it?",
  },
  "love-languages": {
    zh: "这份爱的五种语言测试把表达和接收分开计算。你常用行动帮忙，自己却更喜欢听到肯定，这两种答案可以同时成立。",
    "zh-TW":
      "這份愛的語言測驗把表達和接收分開計算。你常主動幫忙，自己卻更喜歡聽到肯定，兩種偏好可以同時存在。",
  },
  "moral-alignment": {
    en: "You can use this D&D alignment test for a fictional character. Answer consistently from that character's point of view, then compare the two axes on the nine-cell grid.",
    "zh-TW":
      "做陣營九宮格測驗時，可以全程代入同一位虛構角色。先看守序與混亂，再看善良與邪惡，最後找出兩條軸交會的位置。",
  },
  "attachment-styles": {
    en: "If one score is missing from your attachment style assessment, too few questions on that scale had a rating. You can still use the other score and read both guides for the relationship you chose.",
  },
  "aptitude-test": {
    en: "This cognitive and aptitude test has five practice sections. A single missed question changes a six-item section more than the overall score, so start your review with the worked solution.",
  },
  "computer-literacy": {
    en: "This computer literacy test checks everyday digital tasks, including working with files. The section scores help you choose a skill to practice, without grading your reading level.",
    zh: "电脑基础知识测试里，认出一个操作和自己完成操作是两件事。做完可以用一份练习文件试试另存副本，再确认原文件还在。",
  },
  "word-skills": {
    en: "This MS Word test covers desktop Word for Windows. When reviewing a missed question, check whether the change should affect one paragraph, one section or the whole document.",
  },
  "english-proficiency": {
    en: "This English proficiency test focuses on written English. Use the section scores to plan reading and grammar practice. Speaking and listening are outside the scope of these questions.",
  },
  "grammar-test": {
    en: "Getting ready for an English grammar exam? Test English grammar in context with 24 questions. After you finish, check the explanation for each answer and pick one of four guides to practise the topic you found hardest.",
    zh: "做完 24 道英语语法测试题，可以逐题核对选项和解析，再按容易出错的语法点选择复习指南。",
    "zh-TW":
      "做完 24 題英文文法測驗，可以逐題核對選項與解析，再按照容易出錯的文法觀念選擇複習指南。",
  },
  "sales-aptitude": {
    en: "Practise customer scenarios and sales maths with this sales aptitude test. Use the worked answers to compare approaches. The score alone cannot tell you how someone would perform on the job.",
  },
  "stupidity-test": {
    en: "What does a stupidity type test actually show? Here you get a breakdown of six everyday mix-ups. A high count points to a recurring choice in these situations and says nothing about your IQ.",
    zh: "这份犯傻测试里，哪件糗事最像你？可以和朋友各挑一个熟悉的例子，聊聊当时是赶时间还是分了心。结果只供会心一笑，不能用来比较智力。",
  },
  socionics: {
    en: "This Socionics questionnaire compares four quadras. Start with the information preferences you recognize. A quadra match alone cannot determine one of the 16 types.",
    zh: "这份 Socionics 测试比较四个象限的信息偏好。仅凭象限结果不能确定十六种类型中的某一种。",
  },
  "color-season": {
    en: "This color palette test shows which of four palettes you choose most often. No photo is required. The result describes your preferences and cannot determine your skin undertone.",
    zh: "这里比较四组配色偏好，16 道题分别记录你的选择。结果不按十二色彩季型测试的权重分配，也不根据照片判断肤色冷暖。",
    "zh-TW":
      "這份四季色彩測驗不用照片。先選一組喜歡的配色，再拿另一季的色票比較，看看吸引你的是明暗還是色彩組合。結果只反映選色偏好。",
  },
  "natal-chart": {
    en: "Using the Sun, Moon, rising calculator? Check the time zone as well as the birth time. The rising sign depends on the local horizon, so the location matters too.",
    "zh-TW":
      "做上升星座查詢時，先核對出生地、當地時間和時區。若兩份星盤的太陽星座相同，上升星座卻不同，先比較這三項輸入，再讀宮位。",
  },
  "8-values-political": {
    en: "The 8values quiz gives you four pairs of percentages. Two people can match on one axis and differ on the other three. Compare the pairs before reading the profile name.",
    "zh-TW":
      "8values 的四組百分比描述政治價值取向。經濟軸上的市場與平等取向，無法換算成個人的社會資本分數。",
  },
  "political-coordinates": {
    en: "This political coordinates test places your answers on two axes. Open the question breakdown to see why two people in the same quadrant can land at different points.",
  },
  "seven-sins-virtues-test": {
    tr: "7 büyük günah testi sonucunda bir günah ve karşısındaki erdem aynı anda yüksek çıkabilir. Son dört haftada her birinin öne çıktığı farklı bir anı düşün.",
    vi: "Khi kiểm tra 7 đại tội, bạn có thể thấy cả một thói quen và đức tính đối ứng đều có điểm cao. Hãy nhớ lại hai tình huống khác nhau trong bốn tuần qua để hiểu từng điểm.",
    th: "แบบทดสอบบาปทั้ง 7 แสดงคะแนนบาปและคุณธรรมแยกกัน หากทั้งสองด้านได้คะแนนสูง ลองนึกถึงเหตุการณ์คนละช่วงในสี่สัปดาห์ที่ผ่านมา",
    ru: "Тест «7 смертных грехов» показывает и семь добродетелей. Если оба показателя в паре высокие, вспомните, в каких разных ситуациях за последние четыре недели проявлялся каждый из них.",
    it: "Come leggere il test dei sette peccati capitali? Se un vizio e la virtù corrispondente hanno entrambi un punteggio alto, pensa a due episodi delle ultime quattro settimane. In quali circostanze è emerso ciascun tratto?",
  },
  "connection-ideals": {
    en: "What makes someone feel like a soulmate to you? This soulmate test lets you compare two moments, feeling understood in a conversation and enjoying a quiet routine together. Which would you miss more?",
  },
  "dungeons-dragons-class": {
    en: "What D&D class should I play? Use this D&D class quiz to pick a role to try at the table. Think about what you would enjoy doing on an ordinary turn, even when nobody needs rescuing.",
    zh: "第一次玩 D&D 适合选什么职业？做龙与地下城职业测试时，先想想队伍遇到陌生情况时你最想做什么。挑一个你愿意反复扮演的角色，再去看具体规则。",
  },
  "inkblot-personality-quiz": {
    en: "Try this inkblot personality test twice with the same image in mind. Did you notice the outline first or the gap between the shapes? The pictures are original puzzles for exploring how you look at patterns.",
  },
  "inner-child-personality-test": {
    en: "What would your inner child pick for a free afternoon? Use the inner child quiz to find one playful activity you would enjoy today. You can leave childhood memories out of it.",
    zh: "我的内在小孩喜欢怎么玩？做这份内在小孩测试时，按今天有空时真正想试的活动来选。结果可以当作周末灵感，不用回忆童年经历。",
  },
  "my-hero-academia-character-quiz": {
    en: "Which My Hero Academia character are you most like? For this MHA character quiz, picture the part you take in a group when your favourite hero is someone you admire but rarely act like.",
  },
  "superpower-test": {
    en: "What superpower would I have on an ordinary day? Think of the last time you helped someone. The power you get is a playful way to describe what you did, even if you would have chosen a different power for yourself.",
  },
  "apology-language": {
    en: "What is my apology language? Imagine hearing a sincere apology while the problem is still there. Use the apology language quiz to pinpoint what you would want to hear or see happen next.",
    zh: "我需要怎样的道歉？假设对方已经说清错在哪里，你还想看到什么？把你在意的那一步说出来，比如重新约好时间，比只报出一种道歉语言更容易让人听懂。",
    "zh-TW":
      "我的道歉語言是什麼？想像朋友忘了約定，事後主動承認疏忽，也提出補救辦法。哪一句話讓你覺得對方真的了解你的感受？",
  },
  "love-fight-style": {
    en: "In this relationship conflict style quiz, pay attention to what happens after a pause. Asking for ten minutes and coming back to finish the conversation are two separate choices.",
    zh: "用情侣吵架类型测试回看一次争执的前后。你是怎么提出暂停的？后来谁先把话题接回来？把两步分开看，更容易发现下次想换一种做法的地方。",
    "zh-TW":
      "情侶吵架類型測驗可以怎麼用？從上一次暫停談話開始想，當時有沒有說好何時再談？冷靜後重新開口的那一句，也值得一起回顧。",
  },
  "love-personality": {
    en: "How do you show love when plans change? Use the love personality quiz to compare how clearly you say what you need with how readily you notice what your partner needs.",
  },
  values: {
    en: "Which values guide your decisions? Try reading your personal values test results against a real trade-off, like choosing between a familiar routine and an unexpected opportunity.",
  },
  "wholesome-partner": {
    en: "Am I a good partner when I have to break a promise? Look for a specific habit you can practise, like telling someone early that you will be late and agreeing on a new time together.",
    zh: "我是好伴侣吗？可以从一次没能如约打电话的小事看起。你什么时候告诉对方，会不会再约一个双方都方便的时间？选一个自己能做到的细节试试看。",
    "zh-TW":
      "我是好伴侶嗎？回想最近一次對方說「今天想自己待一下」，你怎麼確認對方需要的空間，又怎麼約好下次聯絡？從一件小事看自己的回應就好。",
  },
  "abstract-reasoning": {
    en: "For an abstract reasoning practice test, try naming the rule before looking at the options. If a shape turns and moves, check that your answer follows both changes.",
  },
  "german-proficiency": {
    en: "Use this German level test to choose what to practise in writing. If two articles look plausible, identify the noun’s role in the sentence first. A written quiz cannot tell you how easily you hold a conversation.",
    "zh-TW":
      "做完德文程度測驗，試著把選錯的句子拆開，先找動詞，再看名詞在句子裡的角色。這份書面練習適合找複習方向，口說程度要另外確認。",
  },
  "number-series": {
    en: "What comes next in 2, 9, 4, 12, 6, 15? In a number sequence test, try reading alternate terms. The odd positions go up by two, so the next number is 8.",
  },
  "problem-solving-critical-thinking": {
    en: "In a critical thinking practice test, try asking what fact would change your answer. A cheap option may look good until you notice that the delivery date falls after the deadline.",
    "zh-TW":
      "做批判性思考測驗時，先問「哪個條件會改變我的決定？」例如報價最低的廠商若趕不上交期，價格就不足以決定該選誰。",
  },
  "situational-judgement": {
    en: "A situational judgment test often gives you several reasonable actions. For a handover, compare who receives the message, who can act on it and how you will know the task is covered.",
  },
  conservatism: {
    en: "How conservative am I on social and economic issues? Read the two areas separately and flag any terms you interpret differently today. The wording reflects US debates in 2013.",
    zh: "我有多保守？可以分别看看自己对社会和经济议题的反应。遇到不熟悉的词，先确认它在 2013 年美国语境里的含义，再判断这个结果对今天的你有多大参考价值。",
    "zh-TW":
      "讀這份政治保守傾向測驗時，可以把社會與經濟議題分開看。題目沿用 2013 年美國的用語，對某個詞的好惡很難直接換算成在地政黨偏好。",
  },
  "parenting-style": {
    en: "What is my parenting style when I have to say no? Think of a recent limit you set. This parenting style quiz helps you consider both the boundary you kept and how you responded to the child’s frustration.",
    "zh-TW":
      "教養方式測驗怎麼看？孩子想再玩一輪時，你可以理解他還想繼續，也能照原約定收拾。回想你怎麼說、怎麼做，就能分開看回應和界線。",
  },
  "data-entry": {
    en: "Use the 60-second data entry practice test to spot copying errors. If a code starts with 0, keep that digit. A field can look numerically correct and still fail an exact match.",
    "zh-TW":
      "做 60 秒資料輸入速度測試時，遇到 007 這樣的代碼，記得保留開頭兩個零。比較兩次成績時選同一種模式，先看抄對多少欄，再看速度。",
  },
  "life-path-number": {
    en: "Why do two calculators give me different numbers? Check when each life path number calculator reduces the digits. Compare the month, day and year steps with adding every digit in one go.",
  },
  "autobattler-playstyle-quiz": {
    en: "Do you roll now or save for a stronger board later? Use the autobattler playstyle quiz to compare how you manage risk when you are ahead with what you do one loss from elimination.",
    zh: "自走棋风格测试看的是你怎么做决定。只差一张牌就能升级时，想想血量充足和再输就出局这两种局面，你各愿意花多少钱刷新？",
    "zh-TW":
      "想知道自己的自走棋玩家類型？同樣只差一張牌就能升級，血量充足時你會存錢，快出局時又願意花多少錢刷牌？比較兩種局面更容易看出棋風。",
  },
  "gilmore-girls": {
    zh: "你更像《吉尔莫女孩》里的谁？用吉尔莫女孩人物测试回想一次朋友聚会。有人靠一个问题带起话题，有人记得每个人喜欢的点心，你通常做哪件事？",
    "zh-TW":
      "你最像《吉爾莫女孩》裡的誰？做 Gilmore Girls 角色測驗時，想想咖啡桌上突然安靜下來，你會開新話題，還是接著追問剛剛沒聊完的事？",
  },
  "stranger-things": {
    zh: "你是《怪奇物语》里的哪个角色？做怪奇物语人物测试时，把自己放进一群朋友遇到难题的场景，按你最先会做的事来选，再和朋友互猜结果。",
    "zh-TW":
      "你最像《怪奇物語》裡的誰？玩怪奇物語人物測驗前，先請朋友猜一個角色。看完結果再問他，哪一次一起解決問題的經驗讓他這樣猜？",
  },
  "conflict-styles": {
    zh: "做冲突处理方式测试时，选同一个团队里的几次分歧来比较。你暂时不说话，是为了想清条件，还是想让这次争论先过去？",
    "zh-TW":
      "用衝突處理風格測驗回想一次分工卡住的經驗。你會先提出各退一步的方案，還是追問雙方各自最在意的條件？兩種做法都可能讓討論繼續。",
  },
  hexaco: {
    zh: "HEXACO 六维人格测试怎么看？先从一件事读起，比如团队获奖后你会怎样介绍大家的贡献。再换到一个陌生团队，看看这条描述还能解释多少。",
    "zh-TW":
      "讀 HEXACO 六大人格特質測驗時，挑一個領域，找出熟人和陌生人面前各一個例子。兩次表現不同時，也可以記下當時的情境。",
  },
  "likable-person-test": {
    "zh-TW":
      "我討人喜歡嗎？先回想朋友說到一半被打斷時，你有沒有把話題帶回去。這類小動作能幫你看見自己怎麼參與對話，別人的感受仍要問對方。",
  },
  "optimism-pessimism": {
    "zh-TW":
      "我是樂觀還是悲觀？安排戶外活動時，你可以期待當天放晴，也可以準備雨天備案。作答時先回想自己通常預期會發生什麼。",
  },
  "people-pleaser": {
    "zh-TW":
      "想做討好型人格測驗時，可以先問自己「如果今天沒空，我能自在地拒絕嗎？」這十題幫你回顧答應別人時的顧慮，分數描述的是傾向。",
  },
  "rizz-test": {
    zh: "聊天魅力测试能看出什么？回想双方都愿意聊下去的一次对话，看看你怎样接话、表达兴趣，也给对方留出拒绝邀约的空间。对方是否心动需要另行确认。",
    "zh-TW":
      "把聊天魅力測驗當成一次對話回顧。你是順著對方剛提到的興趣多問一句，還是直接提出邀約？結果只描述你的做法，無法代替對方表達好感。",
  },
  "social-battery-test": {
    zh: "为什么聚会后很累，跟朋友散步却能恢复精神？做社交能量测试时，找出两次时长接近的互动，再比较人数、熟悉程度和结束后的感受。",
  },
  "bojack-horseman-character-quiz": {
    "zh-TW":
      "做馬男波傑克角色測驗前，先猜自己最像哪個人。若兩個角色並列，試著各找一個符合自己的日常片段，看看哪一面只有熟悉的朋友才認得。",
  },
} satisfies Partial<Record<CollectionSlug, Notes>>;
