// Localized editorial examples. Server components pass only the current page to the UI.
export function reflection(
  slug: string,
  lang: string,
): readonly [string, string] | undefined {
  switch (slug) {
    case "aesthetic-core-test":
      return lang === "en"
        ? [
            "Would you keep the room without the filter?",
            "Picture it at noon and at night. The textures and objects you keep in both versions tell you more about your taste than a single photo's tint.",
          ]
        : lang === "zh-TW"
          ? [
              "換掉濾鏡，你還喜歡這間房嗎？",
              "把同一間房分別想成白天和夜晚。兩次都想保留的材質和擺設，比一張照片的色調更能說明你偏愛什麼。",
            ]
          : [
              "换掉滤镜，你还喜欢这间房吗？",
              "把同一间房分别想成白天和夜晚。两次都想保留的材质和摆设，比一张照片的色调更能说明你偏爱什么。",
            ];
    case "amazing-digital-circus":
      return lang === "en"
        ? [
            "Who would you help when the adventure goes wrong?",
            "One person wants out and another wants a route home. Staying with someone and scouting ahead both help. Compare which you do first with your character match.",
          ]
        : lang === "zh-TW"
          ? [
              "冒險失控時，你會先安慰誰？",
              "有人想退出，有人急著找出口。先陪同伴緩一緩和馬上去探路都能幫到團隊，讀角色結果時可以看你先做了哪一步。",
            ]
          : [
              "冒险失控时，你会先安慰谁？",
              "有人想退出，有人急着找出口。先陪同伴缓一缓和马上去探路都能帮到团队，读角色结果时可以看你先做了哪一步。",
            ];
    case "aura-color":
      return lang === "en"
        ? [
            "What if two aura colors share first place?",
            "Suppose red and blue each get five picks and the others get 4, 3, 2, 1 and 1. That accounts for all 21 choices. Both colors lead. Find one choice behind each to see when you switch styles.",
          ]
        : lang === "zh-TW"
          ? [
              "兩種顏色並列，怎麼讀這張卡？",
              "假設紅色和藍色各有 5 次，其餘五色分別為 4、3、2、1、1，合計 21 次。紅藍同時最高，可以各找一道代表自己的選擇，看看你在什麼場合會切換表達方式。",
            ]
          : [
              "两种颜色并列，怎么读这张卡？",
              "假设红色和蓝色各有 5 次，其余五色分别为 4、3、2、1、1，合计 21 次。红蓝同时最高，可以各找一道代表自己的选择，看看你在什么场合会切换表达方式。",
            ];
    case "barbie-character":
      return lang === "en"
        ? [
            "Where would you stand on your dream stage?",
            "Designing a show and performing in it can come from the same creative impulse. Check whether your match reflects planning, coordinating or taking the stage.",
          ]
        : lang === "zh-TW"
          ? [
              "夢想舞臺上你想站在哪裡？",
              "想設計整場演出和想親自登臺可能源於同一份創造欲。讀結果時留意你享受的是構思、協調還是表演。",
            ]
          : [
              "梦想舞台上你想站在哪里？",
              "想设计整场演出和想亲自登台可能源于同一份创造欲。读结果时留意你享受的是构思、协调还是表演。",
            ];
    case "blue-lock":
      return lang === "en"
        ? [
            "Would you take the last shot?",
            "You might shoot from open space and pass under pressure. Compare the opportunities you noticed before interpreting a match as a preference for going solo.",
          ]
        : lang === "zh-TW"
          ? [
              "最後一球，你會自己射門嗎？",
              "有空位時果斷起腳和被包夾時及時傳球可以出現在同一個人身上。對照角色時，先看你當時掌握了哪些機會。",
            ]
          : [
              "最后一球，你会自己射门吗？",
              "有空位时果断起脚和被包夹时及时传球可以出现在同一个人身上。对照角色时，先看你当时掌握了哪些机会。",
            ];
    case "connection-ideals":
      return lang === "en"
        ? [
            "What rhythm of contact feels right?",
            "A daily check-in and a long weekend conversation can both feel close. Picture a busy week and notice which kind of time you would still set aside.",
          ]
        : lang === "zh-TW"
          ? [
              "怎樣的聯絡頻率讓你覺得自在？",
              "每天聊幾句和週末長談都可能讓人感到親近。想想一週很忙的時候，你仍願意留給對方哪一種時間。",
            ]
          : [
              "怎样的联系频率让你觉得自在？",
              "每天聊几句和周末长谈都可能让人感到亲近。想想一周很忙的时候，你仍愿意留给对方哪一种时间。",
            ];
    case "dexter":
      return lang === "en"
        ? [
            "Do you notice the clue or the reaction first?",
            "A colleague tells a story that does not quite add up. Checking the timeline and asking why they seem tense reveal different ways of observing the same scene.",
          ]
        : lang === "zh-TW"
          ? [
              "你最先留意的是線索還是人的反應？",
              "同事講起一件前後矛盾的事。先核對時間或先問他為何緊張，體現兩種觀察順序，角色相似點只限這類情境。",
            ]
          : [
              "你最先留意的是线索还是人的反应？",
              "同事讲起一件前后矛盾的事。先核对时间或先问他为何紧张，体现两种观察顺序，角色相似点只限这类情境。",
            ];
    case "dungeons-dragons-class":
      return lang === "en"
        ? [
            "Which role would you fill in the party?",
            "Protecting an ally might mean blocking a hit, controlling space or healing. Compare the class with how you like to act before thinking about party balance.",
          ]
        : lang === "zh-TW"
          ? [
              "隊伍缺人時，你想補哪個位置？",
              "同樣是保護隊友，你可以擋在前面、控制局面或幫人恢復。把職業結果與自己喜歡的行動方式對照，再考慮隊伍配置。",
            ]
          : [
              "队伍缺人时，你想补哪个位置？",
              "同样是保护队友，你可以挡在前面、控制局面或帮人恢复。把职业结果与自己喜欢的行动方式对照，再考虑队伍配置。",
            ];
    case "game-of-thrones":
      return lang === "en"
        ? [
            "Who gets the first call when an ally changes sides?",
            "A private conversation and a public gathering carry different risks. Compare how you handle information and what you are willing to risk with the character description.",
          ]
        : lang === "zh-TW"
          ? [
              "盟友改變立場，你先找誰談？",
              "先私下確認承諾和公開召集盟友，承擔的風險不同。看看角色描述裡最像你的是處理資訊的方式，還是願意承擔的代價。",
            ]
          : [
              "盟友改变立场，你先找谁谈？",
              "先私下确认承诺和公开召集盟友，承担的风险不同。看看角色描述里最像你的是处理信息的方式，还是愿意承担的代价。",
            ];
    case "gilmore-girls":
      return lang === "en"
        ? [
            "How would you respond to bad news over coffee?",
            "Making a joke and drawing up a plan can both express care. Think of a time a friend needed someone to listen and compare it with your character's response.",
          ]
        : lang === "zh-TW"
          ? [
              "咖啡桌上，你怎麼回應壞消息？",
              "講個笑話緩和氣氛和直接一起想辦法都能表達關心。回想一次朋友真正需要傾聽的時刻，再讀你與角色的共同點。",
            ]
          : [
              "咖啡桌上，你怎么回应坏消息？",
              "讲个笑话缓和气氛和直接一起想办法都能表达关心。回想一次朋友真正需要倾听的时刻，再读你与角色的共同点。",
            ];
    case "greek-god":
      return lang === "en"
        ? [
            "Which power would you use in a dispute?",
            "Mediating, setting a rule and challenging someone directly are different moves. Recall one you have actually made and compare it with the mythological symbol.",
          ]
        : lang === "zh-TW"
          ? [
              "遇到紛爭，你會用哪一種力量？",
              "調停分歧、制定規則和直接挑戰對方代表不同做法。先挑一件你真做過的事，再看神話象徵裡哪部分貼近你。",
            ]
          : [
              "遇到纷争，你会用哪一种力量？",
              "调停分歧、制定规则和直接挑战对方代表不同做法。先挑一件你真做过的事，再看神话象征里哪部分贴近你。",
            ];
    case "harry-potter-character":
      return lang === "en"
        ? [
            "Would you research the rules or rush to a friend?",
            "Checking a rule can protect a friend. Showing up immediately can offer company. Separate what you did from why you did it when reading your match.",
          ]
        : lang === "zh-TW"
          ? [
              "朋友遇到麻煩，你會先查資料還是趕過去？",
              "先查清規則可能是在保護朋友，立刻出現也可能只是想陪伴。讀角色結果時，把行動和動機分開看。",
            ]
          : [
              "朋友遇到麻烦，你会先查资料还是赶过去？",
              "先查清规则可能是在保护朋友，立刻出现也可能只是想陪伴。读角色结果时，把行动和动机分开看。",
            ];
    case "hazbin-hotel-character-quiz":
      return lang === "en"
        ? [
            "How would you help someone start over?",
            "Offering a second chance can go together with clear boundaries. Notice whether you tend to express trust or spell out conditions first.",
          ]
        : lang === "zh-TW"
          ? [
              "有人想重新開始，你會怎麼幫忙？",
              "給一次機會和約定清晰的界限可以同時做到。對照角色時想想，你通常先表達信任，還是先說清條件。",
            ]
          : [
              "有人想重新开始，你会怎么帮忙？",
              "给一次机会和约定清晰的界限可以同时做到。对照角色时想想，你通常先表达信任，还是先说清条件。",
            ];
    case "hogwarts-house-quiz":
      return lang === "en"
        ? [
            "What would you take a risk for?",
            "Speaking up for a friend can reflect courage or loyalty. Recall what you most feared losing and compare that motive with the two house descriptions.",
          ]
        : lang === "zh-TW"
          ? [
              "分院時，你願意為哪件事冒險？",
              "替朋友發聲可能出於勇氣，也可能出於忠誠。回想當時最怕失去什麼，再看兩個學院的描述分別對應哪種考慮。",
            ]
          : [
              "分院时，你愿意为哪件事冒险？",
              "替朋友发声可能出于勇气，也可能出于忠诚。回想当时最怕失去什么，再看两个学院的描述分别对应哪种考虑。",
            ];
    case "inkblot-personality-quiz":
      return lang === "en"
        ? [
            "Why might the same inkblot look different twice?",
            "The outline may catch your eye first and the empty space later. Describe where you looked each time and treat the two associations as observations.",
          ]
        : lang === "zh-TW"
          ? [
              "再看一次墨跡，為什麼會換個答案？",
              "第一次可能注意輪廓，第二次才發現空白處的形狀。試著說出視線落點的變化，把兩次聯想當作觀察記錄。",
            ]
          : [
              "再看一次墨迹，为什么会换个答案？",
              "第一次可能注意轮廓，第二次才发现空白处的形状。试着说出视线落点的变化，把两次联想当作观察记录。",
            ];
    case "inner-child-personality-test":
      return lang === "en"
        ? [
            "What part of a childhood game would you keep?",
            "Building blocks might offer creative freedom or quiet time alone. Name the part you enjoyed to find a small activity you would still like today.",
          ]
        : lang === "zh-TW"
          ? [
              "小時候喜歡的遊戲，現在還吸引你嗎？",
              "搭積木可能吸引你的是自由創造，也可能是安靜獨處。把喜歡的部分說具體，才能找到今天也願意嘗試的小活動。",
            ]
          : [
              "小时候喜欢的游戏，现在还吸引你吗？",
              "搭积木可能吸引你的是自由创造，也可能是安静独处。把喜欢的部分说具体，才能找到今天也愿意尝试的小活动。",
            ];
    case "jujutsu-kaisen-character":
      return lang === "en"
        ? [
            "What do you do first with an unknown threat?",
            "Studying a threat and covering a teammate both take judgment. Compare whether you first noticed the source of danger or where your team was standing.",
          ]
        : lang === "zh-TW"
          ? [
              "面對未知風險，你會先做什麼？",
              "觀察對手和掩護同伴都需要判斷。回看角色描述時，想想你先注意到的是風險來源還是隊友的位置。",
            ]
          : [
              "面对未知风险，你会先做什么？",
              "观察对手和掩护同伴都需要判断。回看角色描述时，想想你先注意到的是风险来源还是队友的位置。",
            ];
    case "male-archetype-test":
      return lang === "en"
        ? [
            "Do you act the same alone and in charge?",
            "You might assign tasks in a group and experiment on your own. Pick an example of each and see where the archetype fits best.",
          ]
        : lang === "zh-TW"
          ? [
              "帶隊和獨處時，你會表現得一樣嗎？",
              "帶隊時主動分工，獨處時喜歡摸索，可以同時成立。分別找一個真實例子，看看原型在哪種環境裡更貼切。",
            ]
          : [
              "带队和独处时，你会表现得一样吗？",
              "带队时主动分工，独处时喜欢摸索，可以同时成立。分别找一个真实例子，看看原型在哪种环境里更贴切。",
            ];
    case "moral-dilemma-test":
      return lang === "en"
        ? [
            "Would you decide differently for a stranger?",
            "Keep the dilemma and change only your relationship to the person. If your answer changes, consider the pull of a shared rule versus a personal obligation.",
          ]
        : lang === "zh-TW"
          ? [
              "換成陌生人，你的決定會變嗎？",
              "保留同一個兩難情境，只改變當事人與你的關係。如果答案改變，想想你更看重的是共同規則還是特殊責任。",
            ]
          : [
              "换成陌生人，你的决定会变吗？",
              "保留同一个两难情境，只改变当事人与你的关系。如果答案改变，想想你更看重的是共同规则还是特殊责任。",
            ];
    case "my-hero-academia-character-quiz":
      return lang === "en"
        ? [
            "Would you step in or call for backup?",
            "You can help one person now or bring help for several people later. Compare the cost of waiting with the response described in your match.",
          ]
        : lang === "zh-TW"
          ? [
              "能力有限時，你會先救場還是求援？",
              "眼前能幫到一個人，叫來援手可能幫到更多人。比較兩種選擇的時間成本，再看你在哪一點上接近角色。",
            ]
          : [
              "能力有限时，你会先救场还是求援？",
              "眼前能帮到一个人，叫来援手可能帮到更多人。比较两种选择的时间成本，再看你在哪一点上接近角色。",
            ];
    case "my-little-pony-character-quiz":
      return lang === "en"
        ? [
            "How would you bring two friends back together?",
            "Inviting both friends to talk and sitting with one until they feel ready can both help. Compare your usual approach with the pony you matched in the MLP test.",
          ]
        : lang === "zh-TW"
          ? [
              "朋友鬧彆扭時，你怎麼讓大家和好？",
              "把兩人約出來談與先陪其中一人平復心情，都是維護友誼的方法。看看你最常用的做法對應哪匹小馬。",
            ]
          : [
              "朋友闹别扭时，你怎么让大家和好？",
              "把两人约出来谈与先陪其中一人平复心情，都是维护友谊的方法。看看你最常用的做法对应哪匹小马。",
            ];
    case "mythical-creature":
      return lang === "en"
        ? [
            "What would you look for on an unfamiliar island?",
            "Picture your first minutes ashore. Would you look for high ground, company or shelter? Compare that detail with the symbolism of your creature.",
          ]
        : lang === "zh-TW"
          ? [
              "遇到陌生環境，你先探索還是先找安全處？",
              "想像第一次到一座陌生的島。你最先想找的是制高點、同伴還是隱蔽處？用這個細節對照神獸的象徵。",
            ]
          : [
              "遇到陌生环境，你先探索还是先找安全处？",
              "想象第一次到一座陌生的岛。你最先想找的是制高点、同伴还是隐蔽处？用这个细节对照神兽的象征。",
            ];
    case "past-life":
      return lang === "en"
        ? [
            "Which detail of the story feels familiar today?",
            "Cover the role name and read the everyday decisions. A detail that reminds you of your life makes a conversation starter. The story cannot establish a past event.",
          ]
        : lang === "zh-TW"
          ? [
              "前世故事裡，哪一個細節最像現在的你？",
              "先遮住身份名稱，只讀故事裡的日常選擇。能聯想到今天生活的部分適合拿來聊天，故事本身無法證明真實經歷。",
            ]
          : [
              "前世故事里，哪一个细节最像现在的你？",
              "先遮住身份名称，只读故事里的日常选择。能联想到今天生活的部分适合拿来聊天，故事本身无法证明真实经历。",
            ];
    case "philosopher-personality-test":
      return lang === "en"
        ? [
            "Can you disagree with the philosopher you match?",
            "Two people can both ask for evidence and draw different conclusions. Compare how you ask questions, weigh reasons and choose between values.",
          ]
        : lang === "zh-TW"
          ? [
              "和哲學家結論不同，也可能相似嗎？",
              "兩個人都要求先給出證據，仍可能對同一件事得出不同結論。讀結果時看看相似的是提問方式、論證習慣還是價值取捨。",
            ]
          : [
              "和哲学家结论不同，也可能相似吗？",
              "两个人都要求先给出证据，仍可能对同一件事得出不同结论。读结果时看看相似的是提问方式、论证习惯还是价值取舍。",
            ];
    case "spirit-animal":
      return lang === "en"
        ? [
            "Which animal behavior reminds you of yourself?",
            "You might lead familiar friends and watch quietly in a new setting. Pick a metaphor tied to a specific situation so you remember more than the animal name.",
          ]
        : lang === "zh-TW"
          ? [
              "哪種動物習性讓你想起自己？",
              "在熟悉的夥伴中主動帶路，到了陌生地方卻先觀察，這兩種反應可以共存。挑一個有場景的比喻，比只記動物名字更有用。",
            ]
          : [
              "哪种动物习性让你想起自己？",
              "在熟悉的伙伴中主动带路，到了陌生地方却先观察，这两种反应可以共存。挑一个有场景的比喻，比只记动物名字更有用。",
            ];
    case "stranger-things":
      return lang === "en"
        ? [
            "How would you help a scattered group reunite?",
            "Drawing a map, naming a meeting point and going out to search are different ways of coordinating. Compare how you normally share a plan with your match.",
          ]
        : lang === "zh-TW"
          ? [
              "小隊走散時，你會留下什麼線索？",
              "畫地圖、約定集合點或主動去尋找，反映了不同的協作習慣。對照角色時想想，你平時怎樣讓夥伴知道你的計畫。",
            ]
          : [
              "小队走散时，你会留下什么线索？",
              "画地图、约定集合点或主动去寻找，反映了不同的协作习惯。对照角色时想想，你平时怎样让伙伴知道你的计划。",
            ];
    case "superpower-test":
      return lang === "en"
        ? [
            "What would you use a superpower for first?",
            "Teleporting could save a commute or let you visit family. Picture the first trip and ask whether you value freedom, time or company most.",
          ]
        : lang === "zh-TW"
          ? [
              "擁有超能力後，你最先想解決什麼？",
              "瞬間移動能省去通勤，也能讓你隨時去陪家人。想像第一次使用能力的場景，看看你真正看重的是自由、時間還是陪伴。",
            ]
          : [
              "拥有超能力后，你最先想解决什么？",
              "瞬间移动能省去通勤，也能让你随时去陪家人。想象第一次使用能力的场景，看看你真正看重的是自由、时间还是陪伴。",
            ];
    case "temperament":
      return lang === "en"
        ? [
            "Can a talkative person take time to warm up?",
            "Watching at first and leading a conversation later are two stages of one party. Separate how quickly you settle in from how involved you become.",
          ]
        : lang === "zh-TW"
          ? [
              "慢熱和健談可以同時出現嗎？",
              "剛到聚會時先觀察，熟悉以後主動帶話題，是同一場聚會的兩個階段。讀氣質描述時把進入狀態的速度和投入程度分開。",
            ]
          : [
              "慢热和健谈可以同时出现吗？",
              "刚到聚会时先观察，熟悉以后主动带话题，是同一场聚会的两个阶段。读气质描述时把进入状态的速度和投入程度分开。",
            ];
    case "twilight-character":
      return lang === "en"
        ? [
            "How would you want someone to protect you?",
            "Being warned of a risk and having a choice made for you can feel very different. Notice how much room to decide you want to keep.",
          ]
        : lang === "zh-TW"
          ? [
              "有人想保護你，你希望他怎樣做？",
              "提前告訴你風險和替你做決定帶來的感受可能完全不同。讀角色結果時，留意自己希望保留多少選擇空間。",
            ]
          : [
              "有人想保护你，你希望他怎样做？",
              "提前告诉你风险和替你做决定带来的感受可能完全不同。读角色结果时，留意自己希望保留多少选择空间。",
            ];
    case "what-dog-breed-am-i":
      return lang === "en"
        ? [
            "Do you race ahead or stop to sniff around?",
            "You might love running with friends and want quiet when you get home. Compare both activity level and recovery with the breed metaphor.",
          ]
        : lang === "zh-TW"
          ? [
              "週末出門，你會一路跑還是邊走邊看？",
              "在公園想追著夥伴跑，回家後又想安靜休息。對照犬種比喻時，分別看看你喜歡的活動強度和恢復方式。",
            ]
          : [
              "周末出门，你会一路跑还是边走边看？",
              "在公园想追着伙伴跑，回家后又想安静休息。对照犬种比喻时，分别看看你喜欢的活动强度和恢复方式。",
            ];
    case "what-element-am-i":
      return lang === "en"
        ? [
            "How do you react to a last-minute change?",
            "When the venue changes, you might find a new route or make sure everyone knows. Which step does the element metaphor capture?",
          ]
        : lang === "zh-TW"
          ? [
              "計畫突然改變，你會順勢調整還是穩住節奏？",
              "臨時換了地點，你可能立刻找新路線，也可能先確認所有人都收到通知。看看元素比喻捕捉到了哪一步。",
            ]
          : [
              "计划突然改变，你会顺势调整还是稳住节奏？",
              "临时换了地点，你可能立刻找新路线，也可能先确认所有人都收到通知。看看元素比喻捕捉到了哪一步。",
            ];
    case "which-tarot-card-are-you":
      return lang === "en"
        ? [
            "Which detail of the card catches your eye?",
            "Note a gesture or background detail before reading the symbolism. The difference gives you a question to reflect on without predicting what happens next.",
          ]
        : lang === "zh-TW"
          ? [
              "牌面上哪個細節最先吸引你？",
              "先記下自己注意到的人物動作或背景，再讀牌義。兩者之間的差異可以成為反思問題，無法用來預測下一件事。",
            ]
          : [
              "牌面上哪个细节最先吸引你？",
              "先记下自己注意到的人物动作或背景，再读牌义。两者之间的差异可以成为反思问题，无法用来预测下一件事。",
            ];
    case "wojak":
      return lang === "en"
        ? [
            "Which moment feels like your meme?",
            "A self-deprecating line can be a joke among friends or a sign of a long workday. Decide whether you recognize the expression or the situation.",
          ]
        : lang === "zh-TW"
          ? [
              "哪一個瞬間最像你的表情包？",
              "同一句自嘲在朋友群裡可能是玩笑，獨自加班時卻是在表達疲憊。把梗放回場景裡，再判斷你認同的是表情還是處境。",
            ]
          : [
              "哪一个瞬间最像你的表情包？",
              "同一句自嘲在朋友群里可能是玩笑，独自加班时却是在表达疲惫。把梗放回场景里，再判断你认同的是表情还是处境。",
            ];
    case "adult-age-preferences":
      return lang === "en"
        ? [
            "Age or stage of life?",
            "Imagine two people of the same age. One travels often and the other follows a fixed routine. Would that change your preference?",
          ]
        : lang === "zh-TW"
          ? [
              "你在意年齡還是生活階段？",
              "設想兩個同齡人，一個常出差，一個習慣固定作息。你的選擇若改變，可以再看看日常安排對偏好的影響。",
            ]
          : [
              "你在意年龄还是生活阶段？",
              "设想两个同龄人，一个常出差，一个习惯固定作息。你的选择若改变，可以再看看日常安排对偏好的影响。",
            ];
    case "apology-language":
      return lang === "en"
        ? [
            "What comes after sorry?",
            "After a missed meeting, would an explanation, acknowledgment of the impact or a new plan help most?",
          ]
        : lang === "zh-TW"
          ? [
              "一句抱歉之後，你還希望聽到什麼？",
              "錯過約定後，對方解釋原因、承認影響或立刻改約，你最需要哪一步？",
            ]
          : [
              "一句抱歉之后，你还希望听到什么？",
              "错过约定后，对方解释原因、承认影响或立刻改约，你最需要哪一步？",
            ];
    case "character-strengths":
      return lang === "en"
        ? [
            "Which strength shows up under pressure?",
            "Think of a deadline. Did you catch a mistake, encourage a colleague or finish the last tedious step? Match the action to your strengths.",
          ]
        : lang === "zh-TW"
          ? [
              "哪項優勢在忙碌時仍然看得見？",
              "回想一次趕工。你是發現了遺漏，鼓勵了夥伴，還是耐心做完收尾？用行動核對最突出的優勢。",
            ]
          : [
              "哪项优势在忙碌时仍然看得见？",
              "回想一次赶工。你是发现了遗漏，鼓励了伙伴，还是耐心做完收尾？用行动核对最突出的优势。",
            ];
    case "communication-style":
      return lang === "en"
        ? [
            "How do you open a disagreement?",
            "Recall a moment you interrupted or waited. Would you do the same with a close friend and a stranger?",
          ]
        : lang === "zh-TW"
          ? [
              "意見不同時，你怎樣開口？",
              "想想最近一次打斷別人或等對方說完的時刻，再看你面對熟人和陌生人時有什麼變化。",
            ]
          : [
              "意见不同时，你怎样开口？",
              "想想最近一次打断别人或等对方说完的时刻，再看你面对熟人和陌生人时有什么变化。",
            ];
    case "conflict-styles":
      return lang === "en"
        ? [
            "Does your approach change with the stakes?",
            "Compare picking a restaurant with dividing a workload. Notice when you compromise and when you hold your ground.",
          ]
        : lang === "zh-TW"
          ? [
              "小分歧和大沖突，你會換一種做法嗎？",
              "從選餐廳到分配工作，事情的代價改變時，退讓、協商和堅持的順序也可能改變。",
            ]
          : [
              "小分歧和大冲突，你会换一种做法吗？",
              "从选餐厅到分配工作，事情的代价改变时，退让、协商和坚持的顺序也可能改变。",
            ];
    case "freudian-personality":
      return lang === "en"
        ? [
            "What happens when an impulse meets a rule?",
            "Picture a purchase beyond your budget. Listen for what you want, what your rules say and the compromise you consider.",
          ]
        : lang === "zh-TW"
          ? [
              "衝動和顧慮同時出現，你先聽誰的？",
              "想買一件超出預算的東西時，留意願望、規則和折中方案分別在說什麼。",
            ]
          : [
              "冲动和顾虑同时出现，你先听谁的？",
              "想买一件超出预算的东西时，留意愿望、规则和折中方案分别在说什么。",
            ];
    case "friendship-compatibility":
      return lang === "en"
        ? [
            "How do you handle a cancelled plan?",
            "One friend wants notice and the other wants a new date. Compare what mattered to each of you before comparing answers.",
          ]
        : lang === "zh-TW"
          ? [
              "計畫臨時取消，朋友和你會怎麼想？",
              "一個人需要提前通知，另一個人更在意重新安排。先說清各自最在意的細節，再比較答案。",
            ]
          : [
              "计划临时取消，朋友和你会怎么想？",
              "一个人需要提前通知，另一个人更在意重新安排。先说清各自最在意的细节，再比较答案。",
            ];
    case "hexaco":
      return lang === "en"
        ? [
            "What sits behind a quiet afternoon?",
            "Speaking less around strangers and feeling restored by time alone are different observations. Find an example of each before comparing six dimensions.",
          ]
        : lang === "zh-TW"
          ? [
              "同樣安靜，背後的原因相同嗎？",
              "在陌生場合少說話和獨處後更有精神是兩種觀察。分別找例子，再比較六個維度。",
            ]
          : [
              "同样安静，背后的原因相同吗？",
              "在陌生场合少说话和独处后更有精神是两种观察。分别找例子，再比较六个维度。",
            ];
    case "humor-style-test":
      return lang === "en"
        ? [
            "Who feels better after the joke?",
            "Think of a recent joke. Would the mood change with a different target? Separate who the joke is about from what it does.",
          ]
        : lang === "zh-TW"
          ? [
              "笑聲過後，誰覺得更輕鬆？",
              "回想一個玩笑。如果換掉被調侃的人，氣氛也會改變嗎？這能幫你區分玩笑的對象和作用。",
            ]
          : [
              "笑声过后，谁觉得更轻松？",
              "回想一个玩笑。如果换掉被调侃的人，气氛也会改变吗？这能帮你区分玩笑的对象和作用。",
            ];
    case "intimacy-values":
      return lang === "en"
        ? [
            "How do you balance closeness and time alone?",
            "Picture a rare free evening. Making plans together and resting separately can both reflect trust. How would you decide?",
          ]
        : lang === "zh-TW"
          ? [
              "親密和獨處怎樣兼顧？",
              "想像難得的空閒晚上。一起安排和各自休息都可以表達信任，看看你希望怎樣商量。",
            ]
          : [
              "亲密和独处怎样兼顾？",
              "想象难得的空闲晚上。一起安排和各自休息都可以表达信任，看看你希望怎样商量。",
            ];
    case "introvert-extrovert":
      return lang === "en"
        ? [
            "What restores you after a party?",
            "Separate how engaged you were during the event from how you felt afterward. A great conversation can still lead to a quiet evening.",
          ]
        : lang === "zh-TW"
          ? [
              "熱鬧之後，你怎樣恢復精力？",
              "把聚會當下的投入程度和結束後的感受分開看。聊得盡興也可能需要安靜一晚。",
            ]
          : [
              "热闹之后，你怎样恢复精力？",
              "把聚会当下的投入程度和结束后的感受分开看。聊得尽兴也可能需要安静一晚。",
            ];
    case "likable-person-test":
      return lang === "en"
        ? [
            "Which small gesture would a friend remember?",
            "Returning a call and asking how someone is doing leave different impressions. Pick an action someone could actually describe.",
          ]
        : lang === "zh-TW"
          ? [
              "朋友會用哪個小細節形容你？",
              "記得回電和主動問起近況給人的感受不同。挑一個能被別人具體描述的行動來核對結果。",
            ]
          : [
              "朋友会用哪个小细节形容你？",
              "记得回电和主动问起近况给人的感受不同。挑一个能被别人具体描述的行动来核对结果。",
            ];
    case "love-fight-style":
      return lang === "en"
        ? [
            "Who reopens a difficult conversation?",
            "Taking a break and avoiding a subject can look similar. Notice whether you set a time to return to it.",
          ]
        : lang === "zh-TW"
          ? [
              "爭執暫停後，誰先重新開口？",
              "先冷靜和迴避問題可能看起來相似。留意你有沒有約定下一次溝通的時間。",
            ]
          : [
              "争执暂停后，谁先重新开口？",
              "先冷静和回避问题可能看起来相似。留意你有没有约定下一次沟通的时间。",
            ];
    case "love-personality":
      return lang === "en"
        ? [
            "How do you show someone you care?",
            "Planning a surprise and remembering a daily habit can both express care. Which one comes naturally?",
          ]
        : lang === "zh-TW"
          ? [
              "你怎樣讓對方知道自己很在乎？",
              "準備驚喜和記住每天的小習慣都能傳達關心。想想哪一種對你最自然。",
            ]
          : [
              "你怎样让对方知道自己很在乎？",
              "准备惊喜和记住每天的小习惯都能传达关心。想想哪一种对你最自然。",
            ];
    case "morality-6":
      return lang === "en"
        ? [
            "Which principle comes first?",
            "A friend asks for an exception. Helping them and applying the same rule to everyone pull in different directions. Which concern comes first?",
          ]
        : lang === "zh-TW"
          ? [
              "兩條原則衝突時，你先保護什麼？",
              "假如朋友請求破例，幫朋友和公平執行規則會把你拉向不同方向。看看哪種顧慮先出現。",
            ]
          : [
              "两条原则冲突时，你先保护什么？",
              "假如朋友请求破例，帮朋友和公平执行规则会把你拉向不同方向。看看哪种顾虑先出现。",
            ];
    case "music-taste-test":
      return lang === "en"
        ? [
            "Would you play the same song alone and at a party?",
            "Group recent favorites by setting. Notice whether rhythm, lyrics or familiarity draws you back.",
          ]
        : lang === "zh-TW"
          ? [
              "獨自聽歌和聚會時，你會選同一首嗎？",
              "把最近常聽的歌按場合分組，看看吸引你的是節奏、歌詞還是熟悉感。",
            ]
          : [
              "独自听歌和聚会时，你会选同一首吗？",
              "把最近常听的歌按场合分组，看看吸引你的是节奏、歌词还是熟悉感。",
            ];
    case "optimism-pessimism":
      return lang === "en"
        ? [
            "What comes to mind after a setback?",
            "Separate the first thought from the next action. Spotting a risk can lead straight to planning another attempt.",
          ]
        : lang === "zh-TW"
          ? [
              "計畫遇阻，你最先想到什麼？",
              "把第一反應和後續行動分開。先想到風險的人，也可能很快準備好下一次嘗試。",
            ]
          : [
              "计划遇阻，你最先想到什么？",
              "把第一反应和后续行动分开。先想到风险的人，也可能很快准备好下一次尝试。",
            ];
    case "people-pleaser":
      return lang === "en"
        ? [
            "Do you check your schedule before saying yes?",
            "Recall a request you accepted on a busy day. Would your answer change if you had ten minutes to think?",
          ]
        : lang === "zh-TW"
          ? [
              "答應幫忙前，你會先看自己的安排嗎？",
              "回想一次已經很忙卻答應的請求。如果可以晚十分鐘回覆，你還會做同樣的選擇嗎？",
            ]
          : [
              "答应帮忙前，你会先看自己的安排吗？",
              "回想一次已经很忙却答应的请求。如果可以晚十分钟回复，你还会做同样的选择吗？",
            ];
    case "relationship-commitment":
      return lang === "en"
        ? [
            "Which next step would you plan together?",
            "Looking forward to a trip and adjusting long-term plans involve different commitments. Compare present satisfaction with future plans.",
          ]
        : lang === "zh-TW"
          ? [
              "你願意為下一步做哪些安排？",
              "期待一起旅行和願意調整長期計畫涉及不同投入。把當下滿意度與未來安排分開看。",
            ]
          : [
              "你愿意为下一步做哪些安排？",
              "期待一起旅行和愿意调整长期计划涉及不同投入。把当下满意度与未来安排分开看。",
            ];
    case "relationship-values":
      return lang === "en"
        ? [
            "How would you spend a shared day off?",
            "If you both get one free day, how much would you plan together and how much would you leave open?",
          ]
        : lang === "zh-TW"
          ? [
              "共同時間和個人空間衝突時怎麼辦？",
              "如果兩個人只有同一天休息，想想你希望一起安排多少時間，又願意給彼此留下多少餘地。",
            ]
          : [
              "共同时间和个人空间冲突时怎么办？",
              "如果两个人只有同一天休息，想想你希望一起安排多少时间，又愿意给彼此留下多少余地。",
            ];
    case "response-color":
      return lang === "en"
        ? [
            "What do you ask about a surprise task?",
            "The goal, the deadline and the people available point to different priorities. Compare one example at work and one at home.",
          ]
        : lang === "zh-TW"
          ? [
              "遇到臨時任務，你會先問什麼？",
              "先問目標、截止時間或誰能幫忙，透露出不同的關注點。回憶工作和生活中的兩個例子。",
            ]
          : [
              "遇到临时任务，你会先问什么？",
              "先问目标、截止时间或谁能帮忙，透露出不同的关注点。回忆工作和生活中的两个例子。",
            ];
    case "rizz-test":
      return lang === "en"
        ? [
            "How would you respond to a single emoji?",
            "A follow-up question and a pause can both make sense. Think about the conversation leading up to the reply.",
          ]
        : lang === "zh-TW"
          ? [
              "對方只回了一個表情，你會怎麼接？",
              "順著話題提問和給對方留點空間都可能合適。結合之前的互動來看自己的聊天習慣。",
            ]
          : [
              "对方只回了一个表情，你会怎么接？",
              "顺着话题提问和给对方留点空间都可能合适。结合之前的互动来看自己的聊天习惯。",
            ];
    case "social-battery-test":
      return lang === "en"
        ? [
            "Which gathering drains you fastest?",
            "Compare two events of equal length. How did crowd size, noise and familiarity affect your energy afterward?",
          ]
        : lang === "zh-TW"
          ? [
              "哪種聚會最容易讓你沒電？",
              "試著比較同樣長的兩場聚會。人數、噪聲和熟悉程度裡，哪一點最影響你回家後的精力？",
            ]
          : [
              "哪种聚会最容易让你没电？",
              "试着比较同样长的两场聚会。人数、噪声和熟悉程度里，哪一点最影响你回家后的精力？",
            ];
    case "values":
      return lang === "en"
        ? [
            "What would you keep on your calendar?",
            "If a learning opportunity overlaps with family time, which one would you rearrange your day around?",
          ]
        : lang === "zh-TW"
          ? [
              "只能保留一項安排，你會選什麼？",
              "當學習機會與陪伴家人的時間重疊時，你願意為哪一項重新安排日程？",
            ]
          : [
              "只能保留一项安排，你会选什么？",
              "当学习机会与陪伴家人的时间重叠时，你愿意为哪一项重新安排日程？",
            ];
    case "wholesome-partner":
      return lang === "en"
        ? [
            "How do you show up on an ordinary day?",
            "Sharing a chore, listening through a complaint and remembering a promise are different kinds of care. Which do you do most often?",
          ]
        : lang === "zh-TW"
          ? [
              "平凡的一天裡，你會怎樣照顧對方？",
              "分擔一件家務、耐心聽完一段抱怨、記住一個約定，試著找出最常做到的一件。",
            ]
          : [
              "平凡的一天里，你会怎样照顾对方？",
              "分担一件家务、耐心听完一段抱怨、记住一个约定，试着找出最常做到的一件。",
            ];
    case "abstract-reasoning":
      return lang === "en"
        ? [
            "Which feature changes first?",
            "Track shape and direction separately. Check the next row too. A rule that fits one row may miss a second change.",
          ]
        : lang === "zh-TW"
          ? [
              "圖形同時改變兩處，你先看哪裡？",
              "把形狀和方向分開追蹤，再用下一行驗證規律。只符合一行的規則可能漏掉了另一個變化。",
            ]
          : [
              "图形同时改变两处，你先看哪里？",
              "把形状和方向分开追踪，再用下一行验证规律。只符合一行的规则可能漏掉了另一个变化。",
            ];
    case "aptitude-test":
      return lang === "en"
        ? [
            "Which item deserves a second look?",
            "Pick an answer you guessed correctly and explain each step. A step you cannot explain gives you a clear practice target.",
          ]
        : lang === "zh-TW"
          ? [
              "哪種題值得優先復盤？",
              "先挑一道猜對的題，試著解釋每一步。說不清的步驟常常比總分更能提示練習方向。",
            ]
          : [
              "哪种题值得优先复盘？",
              "先挑一道猜对的题，试着解释每一步。说不清的步骤常常比总分更能提示练习方向。",
            ];
    case "computer-literacy":
      return lang === "en"
        ? [
            "Is saving a file the same as backing it up?",
            "Two copies on one device can disappear together. Ask whether you could recover the file from another location.",
          ]
        : lang === "zh-TW"
          ? [
              "保存和備份有什麼區別？",
              "同一臺電腦上的兩個副本都可能隨設備損壞而丟失。想想你能否從另一處恢復檔案。",
            ]
          : [
              "保存和备份有什么区别？",
              "同一台电脑上的两个副本都可能随设备损坏而丢失。想想你能否从另一处恢复文件。",
            ];
    case "english-proficiency":
      return lang === "en"
        ? [
            "Why can familiar words still be confusing?",
            "Circle a contrast word and paraphrase each side. The relationship between clauses can change how you read a sentence.",
          ]
        : lang === "zh-TW"
          ? [
              "認識每個單詞，為什麼還會讀錯？",
              "試著圈出轉折詞，再用自己的話概括轉折前後的意思。句子關係也會影響理解。",
            ]
          : [
              "认识每个单词，为什么还会读错？",
              "试着圈出转折词，再用自己的话概括转折前后的意思。句子关系也会影响理解。",
            ];
    case "german-proficiency":
      return lang === "en"
        ? [
            "Where is the backbone of a German sentence?",
            "Find the finite verb and its subject. Isolate a subordinate clause and read it separately before putting the sentence back together.",
          ]
        : lang === "zh-TW"
          ? [
              "長句裡怎樣找到主幹？",
              "先找變位動詞，再找與它對應的主語。遇到從句時，把從句單獨拆出來再讀。",
            ]
          : [
              "长句里怎样找到主干？",
              "先找变位动词，再找与它对应的主语。遇到从句时，把从句单独拆出来再读。",
            ];
    case "logical-reasoning":
      return lang === "en"
        ? [
            "Can one example prove the claim?",
            "For a claim about every case, try to find one example that satisfies the premises but contradicts the conclusion.",
          ]
        : lang === "zh-TW"
          ? [
              "一個例子夠證明結論嗎？",
              "如果結論聲稱所有情況都成立，試著構造一個符合前提卻推翻結論的例子。",
            ]
          : [
              "一个例子够证明结论吗？",
              "如果结论声称所有情况都成立，试着构造一个符合前提却推翻结论的例子。",
            ];
    case "number-series":
      return lang === "en"
        ? [
            "What if the differences keep changing?",
            "Separate odd and even positions, then check ratios between neighbors. Verify a candidate rule against the whole sequence.",
          ]
        : lang === "zh-TW"
          ? [
              "差值不固定時，還能檢查什麼？",
              "先分開看奇數位和偶數位，再查相鄰項的比值。用整列驗證猜想。",
            ]
          : [
              "差值不固定时，还能检查什么？",
              "先分开看奇数位和偶数位，再查相邻项的比值。用整列验证猜想。",
            ];
    case "numerical-reasoning":
      return lang === "en"
        ? [
            "Why can percentage changes be surprising?",
            "Going from 100 to 120 adds 20%. Returning from 120 to 100 takes a decrease of about 16.7%. Check the starting value each time.",
          ]
        : lang === "zh-TW"
          ? [
              "百分比變化為什麼容易算錯？",
              "從 100 增至 120 是增加 20%，從 120 回到 100 卻只減少約 16.7%。每次先確定基數。",
            ]
          : [
              "百分比变化为什么容易算错？",
              "从 100 增至 120 是增加 20%，从 120 回到 100 却只减少约 16.7%。每次先确定基数。",
            ];
    case "problem-solving-critical-thinking":
      return lang === "en"
        ? [
            "How would you check a plausible explanation?",
            "Think of a second cause for the same observation. Then look for a fact that would distinguish between them.",
          ]
        : lang === "zh-TW"
          ? [
              "遇到看似合理的解釋，你怎樣驗證？",
              "先列出另一種能解釋同一現象的原因，再找一條可以區分兩者的資訊。",
            ]
          : [
              "遇到看似合理的解释，你怎样验证？",
              "先列出另一种能解释同一现象的原因，再找一条可以区分两者的信息。",
            ];
    case "situational-judgement":
      return lang === "en"
        ? [
            "What if two responses both seem reasonable?",
            "Separate consequences that need attention now from those you can address later. Then check what falls within your role.",
          ]
        : lang === "zh-TW"
          ? [
              "兩個方案都合理時怎樣取捨？",
              "把必須馬上處理的影響和稍後可以補救的影響分開，再檢查你有權決定哪些事情。",
            ]
          : [
              "两个方案都合理时怎样取舍？",
              "把必须马上处理的影响和稍后可以补救的影响分开，再检查你有权决定哪些事情。",
            ];
    case "word-skills":
      return lang === "en"
        ? [
            "How do you choose between similar words?",
            "Put each word back in the sentence. Compare tone, common word pairings and context before choosing.",
          ]
        : lang === "zh-TW"
          ? [
              "近義詞怎樣選得更準確？",
              "把兩個詞分別放回原句，比較語氣、搭配和適用場合，再決定哪個更自然。",
            ]
          : [
              "近义词怎样选得更准确？",
              "把两个词分别放回原句，比较语气、搭配和适用场合，再决定哪个更自然。",
            ];
    case "attachment-styles":
      return lang === "en"
        ? [
            "How do you interpret a delayed reply?",
            "An hour of silence can feel different in a new relationship and a familiar one. Choose a specific setting when reading your result.",
          ]
        : lang === "zh-TW"
          ? [
              "等待回覆時，你通常怎樣理解沉默？",
              "同樣晚回一小時，在熟悉和剛建立的關係裡可能感受不同。挑一個具體場景再讀結果。",
            ]
          : [
              "等待回复时，你通常怎样理解沉默？",
              "同样晚回一小时，在熟悉和刚建立的关系里可能感受不同。挑一个具体场景再读结果。",
            ];
    case "conservatism":
      return lang === "en"
        ? [
            "Do you take the same position across issues?",
            "Compare your views on economic policy and changing social customs. An overall tendency can include different trade-offs.",
          ]
        : lang === "zh-TW"
          ? [
              "不同議題上，你會保持同樣的立場嗎？",
              "比較你對經濟政策和社會習慣改變的看法。一個總體傾向可能包含不同的具體取捨。",
            ]
          : [
              "不同议题上，你会保持同样的立场吗？",
              "比较你对经济政策和社会习惯改变的看法。一个总体倾向可能包含不同的具体取舍。",
            ];
    case "love-languages":
      return lang === "en"
        ? [
            "Do you give and receive affection the same way?",
            "You might offer practical help and love hearing encouragement. Recall one example of giving and one of receiving.",
          ]
        : lang === "zh-TW"
          ? [
              "表達愛和接收愛，你偏好的方式一樣嗎？",
              "你可能常替人分擔事情，卻最希望收到一句肯定。分別想一次付出和一次被照顧的經歷。",
            ]
          : [
              "表达爱和接收爱，你偏好的方式一样吗？",
              "你可能常替人分担事情，却最希望收到一句肯定。分别想一次付出和一次被照顾的经历。",
            ];
    case "love-type-16":
      return lang === "en"
        ? [
            "Does your style change as you grow closer?",
            "Compare planning a first date with making plans after months together. When do you state your needs more directly?",
          ]
        : lang === "zh-TW"
          ? [
              "心動時和相處久了，你會有變化嗎？",
              "比較第一次約會和熟悉以後的安排，看你在什麼情況下更主動表達需要。",
            ]
          : [
              "心动时和相处久了，你会有变化吗？",
              "比较第一次约会和熟悉以后的安排，看你在什么情况下更主动表达需要。",
            ];
    case "moral-alignment":
      return lang === "en"
        ? [
            "How do you read a DnD alignment test when rules clash with kindness?",
            "Consider your attitude to a promise separately from the effect on others. The same decision can offer different clues on the two axes.",
          ]
        : lang === "zh-TW"
          ? [
              "守規則和幫助別人發生衝突怎麼辦？",
              "把遵守約定和行動對他人的影響分成兩條線看。同一個決定可以在兩條軸上留下不同線索。",
            ]
          : [
              "守规则和帮助别人发生冲突怎么办？",
              "把遵守约定和行动对他人的影响分成两条线看。同一个决定可以在两条轴上留下不同线索。",
            ];
    case "parenting-style":
      return lang === "en"
        ? [
            "How would you handle a later bedtime request?",
            "You can listen to the reason and keep an agreement. Look at how you respond to the need and how you explain the limit.",
          ]
        : lang === "zh-TW"
          ? [
              "孩子想晚點睡，你怎樣回應？",
              "先聽原因和堅持約定可以同時做到。分別看看你如何回應需求，又如何說明界限。",
            ]
          : [
              "孩子想晚点睡，你怎样回应？",
              "先听原因和坚持约定可以同时做到。分别看看你如何回应需求，又如何说明界限。",
            ];
    case "relationship-preferences":
      return lang === "en"
        ? [
            "What would you change about an ideal date?",
            "Change the place, budget and time together one at a time. The detail you want to keep may be worth discussing first.",
          ]
        : lang === "zh-TW"
          ? [
              "理想約會裡，哪些細節可以改變？",
              "把地點、預算和相處時間逐一替換。最不願改變的那一項可能最值得和對方討論。",
            ]
          : [
              "理想约会里，哪些细节可以改变？",
              "把地点、预算和相处时间逐一替换。最不愿改变的那一项可能最值得和对方讨论。",
            ];
    case "data-entry":
      return lang === "en"
        ? [
            "How can you spot a subtle entry error?",
            "Group the digits and check each group from the end. Swapping two neighboring digits leaves the length unchanged.",
          ]
        : lang === "zh-TW"
          ? [
              "怎樣發現容易漏掉的輸入錯誤？",
              "把一串數字分成小組，從末尾逐組核對。相鄰數字調換後，長度通常仍然一樣。",
            ]
          : [
              "怎样发现容易漏掉的输入错误？",
              "把一串数字分成小组，从末尾逐组核对。相邻数字调换后，长度通常仍然一样。",
            ];
    case "anime-character-archetype-test":
      return lang === "en"
        ? [
            "Would you play a different role in another story?",
            "Compare taking the lead in familiar territory with observing in a new setting. Which role feels closer?",
          ]
        : lang === "zh-TW"
          ? [
              "故事換個主角，你會換位置嗎？",
              "在熟悉的領域主動帶隊，到陌生領域先觀察。比較這兩個場景，看看你更認同哪種角色。",
            ]
          : [
              "故事换个主角，你会换位置吗？",
              "在熟悉的领域主动带队，到陌生领域先观察。比较这两个场景，看看你更认同哪种角色。",
            ];
    case "bleach":
      return lang === "en"
        ? [
            "How would you support a teammate outside battle?",
            "Giving someone space and offering to practice together can both help after a setback. Which feels natural?",
          ]
        : lang === "zh-TW"
          ? [
              "戰鬥之外，你會怎樣支持同伴？",
              "在夥伴失去信心時，給他空間和主動陪練都是支持。想想你習慣用哪一種方式。",
            ]
          : [
              "战斗之外，你会怎样支持同伴？",
              "在伙伴失去信心时，给他空间和主动陪练都是支持。想想你习惯用哪一种方式。",
            ];
    case "chiikawa":
      return lang === "en"
        ? [
            "What would you do for a nervous friend in this Chiikawa quiz?",
            "Try the task together or sit down to share a snack. Think about whether you offer reassurance through action or quiet company.",
          ]
        : lang === "zh-TW"
          ? [
              "小夥伴害怕時，你會怎麼陪它？",
              "一起嘗試一次，或先坐下來分一點零食。想想你更常用行動還是陪伴傳遞安心。",
            ]
          : [
              "小伙伴害怕时，你会怎么陪它？",
              "一起尝试一次，或先坐下来分一点零食。想想你更常用行动还是陪伴传递安心。",
            ];
    case "cyberpunk-edgerunners":
      return lang === "en"
        ? [
            "How would you warn the crew when a job turns risky?",
            "Calling a halt and quietly preparing an exit have different costs. Which risk would you rather take?",
          ]
        : lang === "zh-TW"
          ? [
              "任務突然變得危險，你會怎樣提醒隊友？",
              "當面叫停和悄悄準備退路各有代價。比較你更願意承擔哪一種風險。",
            ]
          : [
              "任务突然变得危险，你会怎样提醒队友？",
              "当面叫停和悄悄准备退路各有代价。比较你更愿意承担哪一种风险。",
            ];
    case "south-park":
      return lang === "en"
        ? [
            "What if the joke goes too far?",
            "Changing the subject, speaking up and checking in later differ in timing. Which response sounds most like you?",
          ]
        : lang === "zh-TW"
          ? [
              "玩笑開過頭，你會怎麼辦？",
              "轉移話題、指出問題或事後找朋友談談，代表不同的應對時機。回想哪一種最像你。",
            ]
          : [
              "玩笑开过头，你会怎么办？",
              "转移话题、指出问题或事后找朋友谈谈，代表不同的应对时机。回想哪一种最像你。",
            ];
    case "space-marine-chapter":
      return lang === "en"
        ? [
            "Which Space Marine chapter are you closest to under pressure?",
            "Holding ground and preserving a squad can pull in opposite directions. Compare how you make that trade-off with the chapter descriptions.",
          ]
        : lang === "zh-TW"
          ? [
              "戰團陷入困境，你優先守住什麼？",
              "守住陣地和保存隊伍實力可能需要不同選擇。對照戰團描述時，留意你如何處理這種取捨。",
            ]
          : [
              "战团陷入困境，你优先守住什么？",
              "守住阵地和保存队伍实力可能需要不同选择。对照战团描述时，留意你如何处理这种取舍。",
            ];
    case "gta-6-character-quiz":
      return lang === "en"
        ? [
            "How would you and a partner handle a plan going wrong?",
            "One person can rethink the route while the other steadies the situation. Would you check the plan or check in with your partner first?",
          ]
        : lang === "zh-TW"
          ? [
              "計畫出岔子，你和搭檔怎樣分工？",
              "一個人重新規劃，另一個人穩定現場。想想你通常先處理計畫還是先確認搭檔的狀態。",
            ]
          : [
              "计划出岔子，你和搭档怎样分工？",
              "一个人重新规划，另一个人稳定现场。想想你通常先处理计划还是先确认搭档的状态。",
            ];
    case "socionics":
      return lang === "en"
        ? [
            "How do you explain a new idea?",
            "Recall a conversation where you made a difficult idea clear. Compare that habit with your type description.",
          ]
        : lang === "zh-TW"
          ? [
              "你最自然的溝通方式是什麼？",
              "想想你如何向別人解釋一個新點子，再把自己的習慣和類型描述對照。",
            ]
          : [
              "你最自然的沟通方式是什么？",
              "想想你如何向别人解释一个新点子，再把自己的习惯和类型描述对照。",
            ];
    case "stupidity-test":
      return lang === "en"
        ? [
            "Where did you almost slip up?",
            "Look back at whether you missed a condition or recognized a familiar pattern and jumped ahead.",
          ]
        : lang === "zh-TW"
          ? [
              "你最容易在哪一步看走眼？",
              "答完再回想，你漏看了一個條件，還是太熟悉題型而直接猜了答案？",
            ]
          : [
              "你最容易在哪一步看走眼？",
              "答完再回想，你漏看了一个条件，还是太熟悉题型而直接猜了答案？",
            ];
    case "color-season":
      return lang === "en"
        ? [
            "Which palette catches your eye?",
            "Choose your favorite shades, then compare them with two pieces you reach for most often.",
          ]
        : lang === "zh-TW"
          ? [
              "哪一組配色會讓你多看一眼？",
              "選完喜歡的色調，拿衣櫃裡最常穿的兩件衣服做個對照。",
            ]
          : [
              "哪一组配色会让你多看一眼？",
              "选完喜欢的色调，拿衣柜里最常穿的两件衣服做个对照。",
            ];
    case "avengers-character":
      return lang === "en"
        ? [
            "How would you help the Avengers?",
            "Make your choices and see which of the six teammates comes closest to your way of handling a shared task.",
          ]
        : lang === "zh-TW"
          ? [
              "團隊臨時缺人，你會接手哪件事？",
              "跟著自己的第一反應選擇，再看看六位復仇者裡誰和你處理任務的方式最接近。",
            ]
          : [
              "团队临时缺人，你会接手哪件事？",
              "跟着自己的第一反应选择，再看看六位复仇者里谁和你处理任务的方式最接近。",
            ];
    case "nana-character":
      return lang === "en"
        ? [
            "Who do you relate to offstage?",
            "Try this NANA personality test through everyday decisions. Compare the character match with how you act around close friends.",
          ]
        : lang === "zh-TW"
          ? [
              "舞臺上和生活裡，你更像誰？",
              "從日常選擇看你和角色的相似點，再想想換成親近的朋友時，你會不會換個答案。",
            ]
          : [
              "舞台上和生活里，你更像谁？",
              "从日常选择看你和角色的相似点，再想想换成亲近的朋友时，你会不会换个答案。",
            ];
    case "bojack-horseman-character-quiz":
      return lang === "en"
        ? [
            "How do you handle an awkward moment?",
            "Make 20 everyday choices in this BoJack Horseman test, then compare your reactions with five characters.",
          ]
        : lang === "zh-TW"
          ? [
              "遇到尷尬時，你會用玩笑帶過嗎？",
              "完成 20 個場景，再從五位角色中找出與你反應最相似的那一位。",
            ]
          : [
              "遇到尴尬时，你会用玩笑带过吗？",
              "完成 20 个场景，再从五位角色中找出与你反应最相似的那一位。",
            ];
    case "death-note":
      return lang === "en"
        ? [
            "When do you have enough evidence?",
            "Follow your instincts, meet your character match and find one situation where you would make a different call.",
          ]
        : lang === "zh-TW"
          ? [
              "手裡的線索足夠你下判斷了嗎？",
              "按自己的習慣處理資訊，看看你最像哪位角色，再找一個你會做出不同決定的場景。",
            ]
          : [
              "手里的线索足够你下判断了吗？",
              "按自己的习惯处理信息，看看你最像哪位角色，再找一个你会做出不同决定的场景。",
            ];
    case "hello-kitty":
      return lang === "en"
        ? [
            "Could a friend predict your match?",
            "Ask a friend to recall a moment you shared, then compare that memory with your character.",
          ]
        : lang === "zh-TW"
          ? [
              "你的朋友會猜中結果嗎？",
              "先讓朋友想一個你們相處時的細節，答完再一起對照角色特點。",
            ]
          : [
              "你的朋友会猜中结果吗？",
              "先让朋友想一个你们相处时的细节，答完再一起对照角色特点。",
            ];
    case "grammar-test":
      return lang === "en"
        ? [
            "Which grammar rule needs another look?",
            "Work through the questions, then pick a sentence you hesitated over and explain why your choice fits.",
          ]
        : lang === "zh-TW"
          ? [
              "哪條語法規則值得再練一次？",
              "先獨立完成練習，再挑一個猶豫過的句子，試著解釋為什麼要這樣選。",
            ]
          : [
              "哪条语法规则值得再练一次？",
              "先独立完成练习，再挑一个犹豫过的句子，试着解释为什么要这样选。",
            ];
    case "aphantasia-test":
      return lang === "en"
        ? [
            "What do you notice when picturing a face?",
            "Describe your experience and compare people, objects and scenes. This exercise cannot provide a diagnosis.",
          ]
        : lang === "zh-TW"
          ? [
              "想像一張臉時，你會注意到什麼？",
              "按照自己的實際體驗回答，再把人物、物體和場景的讀數放在一起看。這份練習不用於診斷。",
            ]
          : [
              "想象一张脸时，你会注意到什么？",
              "按照自己的实际体验回答，再把人物、物体和场景的读数放在一起看。这份练习不用于诊断。",
            ];
    case "sales-aptitude":
      return lang === "en"
        ? [
            "A customer needs time. What do you say next?",
            "Choose the response you would use, then compare it with the criteria for the situation.",
          ]
        : lang === "zh-TW"
          ? [
              "客戶說要再想想，你會怎麼接話？",
              "先選你平常會說的話，再看評價標準更關注哪些資訊。",
            ]
          : [
              "客户说要再想想，你会怎么接话？",
              "先选你平常会说的话，再看评价标准更关注哪些信息。",
            ];
    case "maturity-test":
      return lang === "en"
        ? [
            "How do you handle a change of plans?",
            "Use recent experiences to identify one response worth keeping and one alternative to try next time.",
          ]
        : lang === "zh-TW"
          ? [
              "你會怎樣處理一次計畫外的變化？",
              "從最近的真實經歷出發，找一件已經做得好的事和一件下次願意嘗試的事。",
            ]
          : [
              "你会怎样处理一次计划外的变化？",
              "从最近的真实经历出发，找一件已经做得好的事和一件下次愿意尝试的事。",
            ];
    case "egen-teto":
      return lang === "en"
        ? [
            "Would you make the first move?",
            "Compare how you express interest with how you respond when someone else takes the lead.",
          ]
        : lang === "zh-TW"
          ? [
              "喜歡一個人時，你會先開口嗎？",
              "把主動表達和回應對方分開看，找出你在不同場景裡的習慣。",
            ]
          : [
              "喜欢一个人时，你会先开口吗？",
              "把主动表达和回应对方分开看，找出你在不同场景里的习惯。",
            ];
    case "natal-chart":
      return lang === "en"
        ? [
            "Where are your Sun, Moon and rising sign?",
            "Have your birth time, time zone and location ready. Check the inputs before comparing the three placements.",
          ]
        : lang === "zh-TW"
          ? [
              "你的日月升分別落在哪裡？",
              "準備好出生時間、時區和地點，核對輸入後再比較太陽、月亮與上升星座。",
            ]
          : [
              "你的日月升分别落在哪里？",
              "准备好出生时间、时区和地点，核对输入后再比较太阳、月亮与上升星座。",
            ];
    case "life-path-number":
      return lang === "en"
        ? [
            "Which two numbers come from your birthday?",
            "Enter one date and follow the separate calculations for the full date and the day of the month.",
          ]
        : lang === "zh-TW"
          ? [
              "同一個生日會算出哪兩個數字？",
              "在生命靈數計算器中輸入日期，對照完整生日與出生日的兩條計算路徑。",
            ]
          : [
              "同一个生日会算出哪两个数字？",
              "在生命灵数计算器中输入日期，对照完整生日与出生日的两条计算路径。",
            ];
    case "autobattler-playstyle-quiz":
      return lang === "en"
        ? [
            "Would you spend your last coin?",
            "Make 18 calls, then compare the round you most wanted to turn around with a friend's strategy.",
          ]
        : lang === "zh-TW"
          ? [
              "最後一輪，你會把金幣花光嗎？",
              "用 18 次選擇看看你的棋風，再和朋友比較最想翻盤的那一局。",
            ]
          : [
              "最后一轮，你会把金币花光吗？",
              "用 18 次选择看看你的棋风，再和朋友比较最想翻盘的那一局。",
            ];
  }
}
