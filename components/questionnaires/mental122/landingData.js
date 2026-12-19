import { score } from "./score";
import { mentalMethod, languages as langs } from "./metadata";
import catalog from "./catalog.json";
import { scaleOptions } from "./InlineStart";
const { art, rows, qs } = catalog;
const site = (i) => "https://fermatmind.com/" + langs[i];
const entry = (i) => site(i) + "/tests/explore/mental-age";
export function guidePath(l, guide) {
  if (guide === undefined)
    return (
      entry(l).replace("https://fermatmind.com", "") +
      "/results/understanding-your-playful-age"
    );
  return guide ? new URL(guide).pathname : undefined;
}
export function recommendation(seo, href) {
  return !seo?.recommendations || seo.recommendations.includes(href)
    ? href
    : undefined;
}

/** @returns {import("@/components/entertainment/landing/foundation/plan").PageModel} */
export function mentalPlan(l, t, seo, start, withList) {
  const themes = [
    [
      "01 · 02",
      "周末怎么过？|週末怎麼過？|Planning ahead",
      "周六睡醒再决定去哪，还是前一晚就排好顺序？|週六睡醒再想去哪，還是週五晚上就排好行程？|Decide on Saturday morning or map out your weekend on Friday night?",
    ],
    [
      "03 · 06",
      "点单时的好奇心|點餐時的好奇心|Trying new things",
      "菜单上多了一道陌生小吃，你想试一口，还是照旧点最爱？|菜單多了一道沒吃過的小點，你會嚐鮮，還是照舊點最愛的？|A new snack appears on the menu. Try a bite or stick with a favorite?",
    ],
    [
      "08 · 10",
      "聚会的节奏|聚會的步調|Social rhythm",
      "比起一群人热闹到深夜，你会更享受有散场时间的小聚吗？|比起一群人熱鬧到半夜，你更喜歡約好幾點回家的小聚嗎？|Do you prefer a lively group or a quiet conversation with a clear end time?",
    ],
    [
      "19 · 20",
      "日常里的变化|日常裡的變化|Small changes",
      "一周里最期待的，是偶尔换个花样，还是每周都来的小仪式？|一週裡最期待的，是偶爾換個花樣，還是每週固定的小儀式？|Do you look forward to a small surprise or a weekly ritual you can count on?",
    ],
  ];
  const bands = [
    [
      8,
      "1–18",
      "童心探索|童心探索|Playful explorer",
      "看见纸箱，先想它能飞多远。好奇心一来，晚饭前也够去趟月球。|看到紙箱，先想它能飛多遠。好奇心一來，晚餐前也夠去趟月球。|A cardboard box becomes a spaceship. You’ll be back by dinner.",
    ],
    [
      22,
      "19–29",
      "尝鲜热忱|嚐鮮熱情|One more round",
      "说好只玩最后一局，朋友一招手，又想试试新关卡。|說好只玩最後一局，朋友一揪，又想挑戰新關卡。|You promised yourself one last game. Then a friend unlocked a new level.",
    ],
    [
      30,
      "30–49",
      "稳健平衡|自在平衡|Finding balance",
      "一边享受奶茶，一边惦记养生。计划里也给喜欢的事留个位子。|一邊喝珍奶，一邊還記得養生。排好行程也要留點空檔給自己。|You have a plan for the day, and it includes a stop for bubble tea.",
    ],
    [
      58,
      "50–74",
      "松弛自在|放鬆自在|Comfort first",
      "很想见朋友，也想准时躺回沙滩椅。知道几点回家，反而玩得更尽兴。|想見朋友，也想準時躺回沙灘椅。知道幾點回家，反而玩得更盡興。|You’re happy to go out. Knowing when you’ll be back makes the outing even better.",
    ],
    [
      122,
      "75–122",
      "老灵魂的乐趣|老靈魂的樂趣|Old soul",
      "热闹看够了，最惦记的还是自己种的胡萝卜。再忙也得去菜地转一圈。|熱鬧看夠了，最掛心的還是自己種的紅蘿蔔。再忙也要去菜園走走。|You’ve seen the sights. Now you want to get home and check on your carrots.",
    ],
  ];
  const gaps = [
    [
      "23",
      "偏年轻|比較年輕|Younger mental age",
      "比实际年龄小 7 岁。看看你是不是常选「先试试」：比如愿意绕路尝鲜，也能享受没有安排的下午。爱玩和做事可靠完全可以同时存在。|比實際年齡小 7 歲。你是不是常選「先試試看」？比方說願意繞路嚐鮮，也享受沒有安排的下午。愛玩和做事可靠完全能並存。|Seven years younger. Love unplanned afternoons? You can enjoy surprises and still keep your promises.",
    ],
    [
      "30",
      "刚好同岁|剛好同歲|Same age",
      "两个数字碰巧相同。你可能旅行前做足攻略，却从不安排周末。差一两岁也不必细究，测试没有拿你和同龄人排名。|兩個數字剛好相同。你可能出遊前做足功課，週末卻從不排行程。差一兩歲也不用太在意，測驗沒有把你和同齡人排名。|A match. You might plan every trip but leave Sundays open. This isn’t a comparison with your peers.",
    ],
    [
      "42",
      "偏年长|比較年長|Older mental age",
      "比实际年龄大 12 岁。也许你很珍惜熟悉的地方，喜欢把聚会时间说定。朋友笑你“灵魂年龄”大？也许你只是想早点回家。|比實際年齡大 12 歲。也許你偏愛熟悉的地方，聚會前喜歡先約好時間。朋友笑你「靈魂年齡」大？也許你只是想早點回家。|Twelve years older. An “old soul” might love familiar places and an early night. That says nothing about intelligence.",
    ],
  ];
  const other = [
    [
      "",
      "心理年龄测试|心理年齡測驗|Mental age",
      "日常偏好和生活节奏|生活偏好與步調|Daily preferences",
      30,
      4,
      "想知道心里几岁，拿动物卡和朋友互猜|想知道心裡幾歲，拿動物圖卡跟朋友互猜|Get an animal card and trade guesses with friends.",
    ],
    [
      "eq-test-emotional-intelligence-assessment",
      "情商测试 EQ|情緒智力測驗 EQ|Emotional intelligence",
      "情绪觉察、调节与回应|情緒覺察、調節與回應|Emotional awareness and responses",
      60,
      10,
      "想回顾分歧中自己怎么听、怎么表达|想回顧意見不合時自己怎麼聽、怎麼說|Reflect on how you handle disagreements.",
    ],
    [
      "iq-test-intelligence-quotient-assessment",
      "智商测试 IQ|智力測驗 IQ|IQ test",
      "图形规律与抽象推理|圖形規律與抽象推理|Patterns and abstract reasoning",
      52,
      30,
      "想挑战空间想象、逻辑和工作记忆题|想挑戰空間想像、邏輯和工作記憶題|Try visual puzzles and working memory tasks.",
    ],
    [
      "explore/seven-sins-virtues-test",
      "七宗罪与七美德|七宗罪與七美德|Seven sins and virtues",
      "七组罪与德的反差|七組罪與美德的反差|Seven contrasting pairs",
      28,
      "4–5",
      "想看近四周哪些相反倾向同时出现|想看近四週哪些相反傾向同時出現|See which contrasting tendencies coexist.",
    ],
    [
      "big-five-personality-test-ocean-model",
      "大五人格|五大人格|Big Five",
      "五项连续人格特质|五項連續人格特質|Five personality traits",
      90,
      11,
      "想从开放性、尽责性等角度读懂行为习惯|想從開放性、盡責性等角度了解行為習慣|Explore traits like openness and conscientiousness.",
    ],
  ];
  const questions = [
    [
      "心理年龄是怎么算的？|心理年齡怎麼算？|How is my mental age calculated?",
      "30 题都计分，每题 0–4 分。题目方向不同，同选“非常同意”，第 1 题临时决定周末活动得 0 分，第 2 题提前排好行程得 4 分。12 道节奏题的小计乘 33，另 18 题的小计乘 28，相加后除以 30，再把 0–120 分分段换算为 1–122 岁。比如全选中立，每题 2 分，(24 × 33 + 36 × 28) ÷ 30 = 60，对应 40 岁。|30 題都計分，每題 0–4 分。題目方向不同，同樣選「非常同意」，第 1 題臨時決定週末活動得 0 分，第 2 題事先排好行程得 4 分。12 道節奏題的小計乘以 33，另 18 題的小計乘以 28，加總後除以 30，再將 0–120 分分段換算為 1–122 歲。例如全選中立，每題 2 分，(24 × 33 + 36 × 28) ÷ 30 = 60，對應 40 歲。|All 30 answers count. Each scores 0–4, and the direction depends on the question. Strongly agreeing with spontaneous weekend plans scores 0 on question 1. Strongly agreeing with planning your day scores 4 on question 2. Multiply the 12 pace items’ subtotal by 33 and the other 18 items’ subtotal by 28. Add them and divide by 30. A sliding scale maps 0–120 points to ages 1–122. All neutral answers give (24 × 33 + 36 × 28) ÷ 30 = 60 points, or age 40.",
    ],
    [
      "实际年龄一定要填吗？|一定要填實際年齡嗎？|Do I have to enter my real age?",
      "不用填。答完就能看完整结果、查看哪些选择影响了分数，也能保存动物卡。想比较时，再在结果页输入实际年龄。比如测出 40 岁，填 35 岁就显示大 5 岁，填 45 岁则显示小 5 岁。比较只在本页进行，点“清空”即可移除。导出的图卡和配文会隐藏实际年龄与年龄差，直接截屏前记得先清空。|不用填。答完就能看完整結果、查看哪些選擇影響了分數，也能儲存動物圖卡。想比較時，再到結果頁填寫實際年齡。假如測出 40 歲，填 35 歲會顯示大 5 歲，填 45 歲則顯示小 5 歲。年齡差只在本頁計算，按「清空」即可移除。匯出的圖卡和貼文會隱藏實際年齡與年齡差，直接截圖前記得先清空。|No. You can see your full result, review the choices that influenced it and save your card without entering your age. For an optional comparison, enter your real age on the results page. A result of 40 is 5 years older than 35 or 5 years younger than 45. The comparison stays on this page. Saved cards and captions omit both figures. Tap “Clear” before taking a screenshot if you want to keep them private.",
    ],
    [
      "心理年龄越高就越成熟吗？|心理年齡越高就越成熟嗎？|Does a higher mental age mean I’m more mature?",
      "不能这样判断。比如两个人约好周末出游，你提前一周订票，朋友喜欢当天再决定去哪儿。提前安排会让这道题的得分偏高，却看不出谁更守信。想想上次计划临时有变时，你们有没有及时通知对方、一起商量替代方案。要了解自己如何处理分歧，这些具体行为比卡片上的岁数更有参考价值。|不能這樣判斷。比方說，兩個人約好週末出遊，你習慣提前一週訂票，朋友喜歡當天再決定去哪裡。事先安排會讓這一題的分數偏高，卻看不出誰比較守信用。回想上次行程臨時有變，你們有沒有及早告知對方、一起討論替代方案？想了解自己怎麼處理意見分歧，這些行動比圖卡上的歲數更有參考價值。|No. Suppose you book tickets a week ahead and your friend likes to pick a destination on the day. Planning ahead can raise your score, but it tells you little about who keeps a promise. Think about the last time a trip fell through. Did you let each other know promptly and work out another plan? Those actions tell you more about how you handle a disagreement than the number on your card.",
    ],
    [
      "心理年龄和心智年龄、智商有什么区别？|心理年齡測驗和心智年齡測驗有什麼差別？|What is the difference between mental age and IQ?",
      "看题目在问什么。这里的心理年龄来自生活偏好，比如你喜欢尝新还是点熟悉的菜。早期智力测验用“心智年龄”描述儿童完成认知任务的表现相当于哪个年龄段的平均水平。现代 IQ 测验通常与同龄人的表现比较。即使你今年 20 岁、图卡显示 40 岁，也不能据此算出 IQ 为 200。想体验图形推理，可选上表的智商测试。|先看題目在問什麼。這裡的心理年齡來自生活偏好，例如你愛嘗鮮還是習慣點熟悉的菜。早期智力測驗用「心智年齡」描述兒童完成認知任務的表現相當於哪個年齡層的平均水準。現代 IQ 測驗通常會與同齡者比較。即使你今年 20 歲、圖卡顯示 40 歲，也不能據此算出 IQ 為 200。想試試圖形推理，可選上表的智力測驗。|This quiz asks about preferences, like trying a new dish or ordering a favorite. In early intelligence testing, “mental age” described the age at which a child’s performance on cognitive tasks would be typical. Modern IQ tests generally compare performance with that of people the same age. If you’re 20 and your card says 40, that doesn’t give you an IQ of 200. For a visual reasoning challenge, try the IQ test above.",
    ],
    [
      "心理年龄会随时间改变吗？|心理年齡會隨時間改變嗎？|Can my mental age change over time?",
      "可能会。过生日、隔几个月再测或改填实际年龄，都不会自动改变结果。同一版本里，30 个答案完全相同，测出的岁数就相同。换了工作后，你可能开始习惯提前安排一天，也可能更想把周末留给临时起意。重测时可以对照这几题。即使改了一两个答案，分段换算后也可能仍是同一岁。|有可能。過生日、隔幾個月再測，或改填實際年齡，都不會自動改變結果。同一版本裡，30 個答案完全相同，測出的歲數就一樣。換工作後，你可能開始習慣事先安排行程，也可能更想讓週末保有彈性。重測時可以對照這幾題。即使改了一兩個答案，分段換算後也可能仍是同一歲。|It can change if your answers change. A birthday, the time between attempts or a different real age in the comparison box won’t change your score. Identical answers give the same result on this version. After starting a new job, you might plan weekdays more carefully and leave weekends open. Compare those answers when you retake the quiz. Small score changes can still round to the same age.",
    ],
    [
      "心理年龄测试准吗？能判断心理健康吗？|心理年齡測驗準嗎？能判斷心理健康嗎？|Is this mental age test accurate? Can it assess mental health?",
      "这份趣味测试没有经过心理测量学验证，不能判断心理健康，也不能精确测出你内心几岁。比如测出 58 岁，只表示这组答案按本测规则对应 58 岁，不能据此推断认知衰退或情绪问题。青少年和成年人可以用答题明细回顾生活习惯。若关心儿童发育或持续困扰自己的情绪问题，请咨询相应的专业人员。|這份趣味測驗未經心理計量驗證，無法判斷心理健康，也無法精確測出你心裡幾歲。假如測出 58 歲，只表示這組答案依照本測驗的規則對應到 58 歲，不能據此推斷認知退化或情緒問題。青少年和成人可以透過作答明細回顧生活習慣。若擔心孩子的發展，或有持續困擾自己的情緒問題，請諮詢相關專業人員。|This quiz hasn’t been validated as a psychological assessment. It can’t pinpoint your inner age or assess mental health. A result of 58 means your answers mapped to 58 under this quiz’s rules. It tells you nothing about cognitive decline or a mental health condition. Teens and adults can use the answer breakdown to reflect on habits. For concerns about a child’s development or persistent emotional distress, speak with a qualified professional.",
    ],
    [
      "和朋友测出同一种动物，怎么猜年龄？|和朋友測出同一種動物，怎麼猜年齡？|How do we guess if we got the same animal?",
      "同一种动物会出现在不同年龄，光看角色猜不出准确岁数。两个人可以先各自测完，在结果页点“让朋友猜”，再点“保存猜龄卡”，只把问号卡发到群里。等双方都报出数字，再点“揭晓答案”，保存并发出答案卡。比一比谁猜得更接近。全程在网页上就能玩，不用下载 App，也不用短视频滤镜。|同一種動物會出現在不同年齡，光看角色猜不出確切歲數。兩個人可以先各自測完，在結果頁按「讓朋友猜」，再按「儲存猜齡卡」，只把問號卡傳到群組。等雙方都猜好數字，再按「公布答案」，儲存並傳出答案卡，比比看誰猜得比較接近。直接在網頁上就能玩，不用下載 App，也不需要短影音濾鏡。|The same animal appears at several ages, so the character alone won’t give the answer away. Each of you can tap “Let friends guess” and then “Save guessing card” on the results page. Send only the mystery cards to your group chat. Once both guesses are in, tap “Reveal”, save the answer cards and share them. Whoever guessed closer wins. You can play in your browser without an app or video filter.",
    ],
    [
      "保存高清图片要收费吗？|儲存高畫質圖卡要付費嗎？|Can I download my card for free?",
      "三种高清 PNG 都能免费下载，不用注册或留邮箱。发群聊可选方形（1080 × 1080），放进横向帖子可选横版（1200 × 630），发竖屏动态可选竖版（1080 × 1920）。先选尺寸，点“换一句”挑好喜欢的金句，再点“保存高清图”。想让朋友先猜，就切到问号卡再保存，避免提前发出答案。|三種高畫質 PNG 都能免費下載，不用註冊或留電子信箱。傳到群組可選方形（1080 × 1080），橫向貼文可選橫式（1200 × 630），限時動態可選直式（1080 × 1920）。先選尺寸，按「換一句」挑喜歡的句子，再按「儲存高畫質圖片」。想讓朋友先猜，記得切換成問號卡再儲存，才不會提早公布答案。|Yes. All three PNG sizes are free, with no account or email required. Choose Square (1080 × 1080) for a group chat, Wide (1200 × 630) for a landscape post or Story (1080 × 1920) for a vertical story. Tap “New line” to cycle through three captions, then “Save image”. If friends are still guessing, switch to the mystery card before saving so you don’t spoil the answer.",
    ],
  ].map((r) => r.map(t));

  const link = {
      href: "#cards1",
      text: t(
        "浏览全部 122 张动物卡|瀏覽全部 122 張動物圖卡|Explore all 122 cards",
      ),
    },
    unit = t(" 岁| 歲|");
  const { t: pace, u: rest, age } = score(Array(qs.length).fill("2"));
  return {
    slug: "mental-age",
    lang: langs[l],
    version: seo.version || "classic",
    start,
    hero: {
      title: t("免费心理年龄测试|免費心理年齡測驗|Free Mental Age Test"),
      prompt: [
        t("你心里住着|你心裡住著|How old do you "),
        t("几岁|幾歲|feel"),
        t("的自己？|的自己？| inside?"),
      ],
      intro: [
        t(
          "从周末怎么过到点菜选什么，用 30 道日常小题，测出你的趣味心理年龄。|從週末怎麼過到點餐選什麼，回答 30 道生活小題，看看你的心理年齡。|Answer 30 questions about your everyday choices. ",
        ),
        t("1–122 岁|1–122 歲|Every age from 1 to 122"),
        t(
          "，每岁都有专属动物卡。还能藏起答案，让朋友猜猜你几岁。|，每歲都有專屬動物圖卡。還能把答案藏起來，讓朋友猜你幾歲。| has its own free animal card. Hide your result and let friends guess.",
        ),
      ],
      facts: t(
        "结果与图卡免费/约 4 分钟/免注册/年龄选填|結果與圖卡免費/約 4 分鐘/免註冊/年齡選填|Free results/4 min/No sign-up/Age optional",
      ).split("/"),
      primary: t("免费开始 30 题测试|免費開始 30 題測驗|Start free test"),
      secondary: {
        href: "#cards1",
        text: t("查看动物卡图鉴|查看動物圖鑑|See all 122 cards"),
      },
    },
    entry: {
      kind: "likert",
      total: qs.length,
      questions: qs
        .slice(0, 3)
        .map((q, i) => ({
          id: "MAC_0" + (i + 1),
          prompt: q[l],
          options: scaleOptions(l),
        })),
      progress: t(
        "第 {n} 题 / 共 {total} 题|第 {n} 題 / 共 {total} 題|Question {n} of {total}",
      ),
      previous: t("上一题|上一題|Previous question"),
      hint: t(
        "按第一反应选择，选完自动进入下一题。本页答案会带入后续测试，30 题都计分。|憑直覺選，選完自動進入下一題。這裡的答案會帶到下一頁，30 題都計分。|Go with your first instinct. Each choice moves you forward. Your answers carry over and all 30 count.",
      ),
      failure: t(
        "浏览器未能保留前三题。|瀏覽器無法保留前三題。|Your browser couldn't carry over your answers.",
      ),
      restart: t("从第 1 题开始|從第 1 題開始|Start from question 1"),
    },
    directory: t("本页导览|本頁導覽|On this page"),
    benefits: {
      id: "benefits",
      label: t("免费结果|免費結果|Free results"),
      title: t(
        "答完后，你会免费看到什么？|做完測驗，免費看見哪些結果？|What do you get for free?",
      ),
      lead: t(
        "免费心理年龄测试（30 题经典版）约需 4 分钟。每道日常偏好题都有 5 个选项。免注册，不用留邮箱，答完立即免费看 1–122 岁的趣味心理年龄、答题解读和专属动物卡。实际年龄选填，想比较时再填，不填也能保存完整结果。|免費心理年齡測驗（30 題經典版）約需 4 分鐘。每道生活偏好題都有 5 個選項。免註冊，不用留電子信箱，答完就能免費查看 1–122 歲的趣味心理年齡、作答解讀與專屬動物圖卡。實際年齡選填，想比較時再填，留白也能儲存完整結果。|This free mental age quiz takes about four minutes. Each of the 30 questions gives you five choices about everyday life. You’ll get an age from 1 to 122, an explanation based on your choices and a matching animal card. Get instant results with no sign-up or email required. Enter your real age only if you want to see the difference.",
      ),
      link,
      features: [
        {
          image: art[22][0],
          title: t(
            "看看哪一题最像你|看看哪一題最像你|See what tipped the scale",
          ),
          text: t(
            "是周末说走就走，还是习惯先排好行程？结果页会标出你的具体选择和计分方向。|週末說走就走，還是習慣先排行程？結果頁會列出你的回答和計分方向。|Last-minute plans or a familiar routine? See which answers nudged your number up or down.",
          ),
        },
        {
          image: art[30][0],
          title: t("和实际年龄差几岁？|和實際年齡差幾歲？|Compare your ages"),
          text: t(
            "选填实际年龄才会显示差几岁。不填也能看完整结果，年龄差只留在这页。|填了實際年齡才會顯示差幾歲。不填也能看完整結果，年齡差只留在這一頁。|Enter your real age after the quiz to see the gap. Skip it and still get your full result.",
          ),
        },
        {
          image: art[8][0],
          title: t("发张问号卡，等朋友猜|傳張問號卡，讓朋友猜|Make them guess"),
          text: t(
            "三条配文随你换。先发问号卡，再用答案卡揭晓，看看谁最懂你。|三句配文任你換。先傳問號卡，再用答案卡公布結果，看看誰最懂你。|Pick a caption, share a mystery card, then reveal your age. Who got closest?",
          ),
        },
      ],
    },
    meaning: {
      id: "meaning",
      label: t("测什么|測什麼|What it measures"),
      title: t(
        "什么是心理年龄？这 30 道题主要看哪些习惯？|什麼是心理年齡？這 30 道題主要看哪些習慣？|How Old Am I Mentally? What This 30-Question Test Measures",
      ),
      paragraphs: [
        t(
          "你说的“精神年龄”或“内心年龄”，在这里指的是日常偏好换来的趣味岁数。这份心理年龄测算看你爱尝鲜还是爱照旧、喜欢即兴还是提前安排。出生日期不计分。|你說的「精神年齡」或「內心年齡」，在這裡是把日常偏好換算成的趣味歲數。你愛嚐鮮還是習慣點老樣子？週末隨興過，還是先排好行程？生日不影響分數。|“How old is my mind?” In this playful psychological age quiz, you check your mental age by choosing what feels natural to you. Would you try a new dish or order your usual? Your answers shape the age on your animal card. Your birthday has no effect.",
        ),
        t(
          "每题从“非常不同意”到“非常同意”选五档之一。同意临时决定会把数字往下带，同意提前安排会往上带。30 题一起计分，下面四个话题只是读题线索，不单独打分。|每題從「非常不同意」到「非常同意」選一個答案，共五級。同意臨時決定會讓數字偏小，同意事先安排會讓數字偏大。30 題一起計分，四個主題不會分開評分。|Choose one of five responses from strongly disagree to strongly agree. Agreeing that you like spontaneous weekends nudges the score down. Agreeing that you plan ahead nudges it up. These four themes help you read the questions. You get one result across all 30 answers.",
        ),
      ],
      topics: themes.map(([n, h, p]) => ({
        tag: "Q" + n.replace(" · ", " · Q"),
        title: t(h),
        text: t(p),
      })),
    },
    scoring: {
      id: "scoring",
      label: t("怎么算分|怎麼計分|Scoring"),
      title: t(
        "心理年龄怎么算？从 60 分到 40 岁|心理年齡怎麼算？從 60 分到 40 歲|How does a score of 60 become age 40?",
      ),
      example: t(
        "假设 30 题全选中立，每题得 2 分。12 道节奏题合计 24 分，另外 18 题合计 36 分。|假設 30 題都選中立，每題得 2 分。12 道節奏題合計 24 分，另外 18 題合計 36 分。|Pick neutral on all 30 questions and you get 2 points each. That’s 24 for the 12 pace questions and 36 for the other 18.",
      ),
      formula: "(" + pace + " × 33 + " + rest + " × 28) ÷ 30 = 60",
      value: 60,
      min: 0,
      max: 120,
      marker: "60 → " + age + t(" 岁| 歲| years"),
      note: mentalMethod[langs[l]],
      link:
        seo.guide === null
          ? undefined
          : {
              href: guidePath(l, seo.guide),
              text: t(
                "查看完整计分与读分指南|查看完整計分與結果說明|See the scoring and results guide",
              ),
            },
      caption: t("全选中立|全選中立|All neutral") + " · " + rows[age - 1][l][0],
    },
    atlas: {
      id: "bands",
      label: t("动物图鉴|動物圖鑑|Age chart"),
      title: t(
        "1–122 岁心理年龄分段图鉴：不同阶段是什么状态？|1–122 歲心理年齡分段圖鑑：不同階段是什麼狀態？|Mental Age Chart: Explore the 5 Stages from Age 1 to 122",
      ),
      intro: t(
        "挑一个熟悉的场景，点开同龄卡看看。五组是为了方便逛图鉴，分界线不代表心理发展阶段，也没有规定某个岁数的人应该怎么生活。|挑個有共鳴的場景，點開那一歲的圖卡看看。分成五組是為了方便瀏覽，分界線不代表心理發展階段，也沒規定幾歲該怎麼生活。|Tap a scene to see its card. These are browsing categories, not developmental stages.",
      ),
      headers: [
        t("年龄段|年齡區間|Age range"),
        t("代表图卡|代表圖卡|Featured card"),
        t("生活写照|生活寫照|A moment in the day"),
      ],
      link,
      rows: bands.map(([n, r, h, p]) => ({
        id: withList ? "result-age-" + n : undefined,
        cells: [
          { text: r + unit, note: t(h) },
          {
            href: "#age" + n,
            image: art[n][0],
            text: n + unit + " · " + rows[n - 1][l][0],
          },
          { text: t(p) },
        ],
      })),
    },
    reading: {
      id: "gapread",
      label: t("年龄差|年齡差|Age gap"),
      title: t(
        "心理年龄比实际年龄大、小或差不多，分别意味着什么？|心理年齡比實際年齡大、小或差不多，分別代表什麼？|Mental Age vs. Real Age: What Your Age Gap Actually Means",
      ),
      intro: t(
        "“主观年龄”是你感觉自己几岁。动物卡上的岁数来自答题，两者可能不同。用卡片年龄减去实际年龄，就是这里的心理年龄差。假设你今年 30 岁：|「主觀年齡」是你覺得自己幾歲。圖卡上的歲數來自作答，兩者可能不同。用圖卡年齡減去實際年齡，就是這裡的心理年齡差。假設你今年 30 歲：|Your subjective age is how old you feel. Your card reflects your answers, so the two can differ. To find your mental age gap, subtract your chronological age from the age on the card. Here’s how that works if you’re 30.",
      ),
      note: t(
        "没有更好的岁数。等忙季结束或换个生活环境，再看看哪些答案变了，往往比盯着相差的数字更有意思。|沒有比較好的歲數。等忙季結束或換個生活環境，再看看哪些回答變了，通常比盯著相差的數字更有意思。|There’s no ideal age. Try again after a busy season and see which answers change.",
      ),
      cards: gaps.map(([n, h, p]) => ({
        tag: n + t(" 岁| 歲| years"),
        title: t(h),
        text: t(p),
      })),
    },
    play: {
      id: "guess",
      label: t("好友互猜|好友互猜|Guessing game"),
      title: t(
        "先别晒答案，让朋友猜猜你几岁|先別公布答案，讓朋友猜你幾歲|Can your friends guess your mental age?",
      ),
      lead: t(
        "在网页上就能玩，不用下载 App，也不用短视频滤镜。试着问一句：“你猜我几岁？猜中了我请奶茶。”|直接在網頁玩這個測年齡遊戲，不用下載 App，也不用找濾鏡。丟一句給朋友：「猜我幾歲？猜對請你喝飲料！」|Play this mental age guessing game with friends right in your browser. No app or video filter needed. Try asking, “How old do you think I got? Closest guess picks our next movie.”",
      ),
      steps: [
        t(
          "答完 30 题，挑一句最像你的配文。|答完 30 題，挑一句最像你的配文。|Finish the quiz and pick your favorite caption.",
        ),
        t(
          "保存问号卡发到群里，每人猜一个数。|把問號卡傳到群組，請大家各猜一個數字。|Save the mystery card and send it to the group chat.",
        ),
        t(
          "等大家猜完，晒出你的专属动物结果卡。|等大家猜完，秀出你的專屬動物結果卡。|Once everyone guesses, reveal your animal card.",
        ),
      ],
      note: t(
        "两张卡都不显示实际年龄和年龄差。|兩張卡都不會顯示實際年齡與年齡差。|Both cards keep your real age and age gap private.",
      ),
      captions: [
        t("先发问号卡|先傳問號卡|Send first"),
        t("再揭晓答案|再公布答案|Reveal later"),
      ],
    },
    compare: {
      id: "alternatives",
      label: t("测评对比|測驗比較|Compare tests"),
      title: t(
        "心理年龄、心智年龄、情商和智商有什么区别？|心理年齡、心智年齡、情商與智商有什麼差別？|Mental Age vs. Emotional Maturity & IQ: Which Test Should You Take?",
      ),
      intro: [
        [
          t(
            "1912 年，斯特恩提出用儿童的心智年龄与实际年龄之比来表示智力发展水平，后来常写作 IQ＝心智年龄 ÷ 实际年龄 × 100。成年人的推理能力不会随岁数成比例增长，不能把这里的动物卡数字代入这个公式。|1912 年，史登提出以兒童的心智年齡和實際年齡的比值呈現智力發展程度，後來常寫成 IQ＝心智年齡 ÷ 實際年齡 × 100。成人的推理能力不會隨年齡等比例成長，不能把這張圖卡上的歲數代入公式。|In 1912, William Stern proposed comparing a child’s mental age with their chronological age. The historical IQ formula became mental age divided by chronological age, multiplied by 100. An IQ-based mental age calculator uses a different approach from this quiz. Don’t put your card’s age into that formula.",
          ) + " ",
          {
            href: "https://assets.cambridge.org/97811084/93345/excerpt/9781108493345_excerpt.pdf#page=7",
            text: t("公式背景|公式背景|Historical context"),
          },
        ],
        [
          t(
            "想知道自己在过去四周里怎么处理日常问题？试试|想回顧過去四週處理日常問題的習慣？可以做|Unlike timed brain age games, this quiz asks about habits. It doesn’t measure intellectual age. To reflect on your behavior over the past four weeks, try the ",
          ),
          {
            href: recommendation(seo, site(l) + "/tests/explore/maturity-test"),
            text: t("成熟度测试|成熟度測試|Maturity Test") + " ↗",
          },
          t(
            "（24 题，约 6 分钟）。想了解自己如何察觉和表达情绪，可以选下方的情商测试。|（24 題，約 6 分鐘）。想了解自己如何覺察與表達情緒，可以選下方的情商測驗。| (24 questions, about 6 minutes). The EQ test below explores how you respond to feelings without assigning an emotional age.",
          ),
        ],
      ],
      headers: [
        t("测评|測驗|Test"),
        t("主要看什么|主要看什麼|Focus"),
        t("题量与用时|題數與時間|Items and time"),
        t("适合现在的你|適合現在的你|Choose this if you want to…"),
      ],
      rows: other.map(([slug, h, f, n, m, d]) => ({
        cells: [
          {
            href: slug
              ? recommendation(seo, site(l) + "/tests/" + slug)
              : undefined,
            text: t(h) + (slug ? " ↗" : ""),
          },
          { text: t(f) },
          {
            text:
              n +
              t(" 题 · 约 | 題 · 約 | items · ~") +
              m +
              t(" 分钟| 分鐘| min"),
          },
          { text: t(d) },
        ],
      })),
    },
    faq: {
      id: "questions",
      label: t("常见问题|常見問題|FAQ"),
      title: t(
        "费马心理年龄测试常见问题|費馬心理年齡測驗常見問題|FermatMind Mental Age Test FAQ",
      ),
      heading: "mental-faq-title",
      caption: t("常见问题|常見問題|Frequently asked questions"),
      items: questions,
    },
    finish: {
      name: t("心理年龄测试|心理年齡測驗|Mental Age Test"),
      short: t("免费开始测试|開始免費測驗|Start free test"),
      resume: t("继续答题|繼續作答|Continue test"),
      title: t(
        "你会拿到哪一张动物卡？|你會拿到哪一張動物卡？|Which animal card will you get?",
      ),
      intro: t(
        "跟着第一感觉答完 30 题，再把年龄藏起来，看看哪个朋友最懂你。|跟著直覺答完 30 題，再把年齡藏起來，看看哪個朋友最懂你。|Go with your first instinct on 30 questions. Then hide your age and see who guesses it right.",
      ),
      primary: t(
        "免费开始 30 题测试|免費開始 30 題測驗|Start the free 30-question test",
      ),
      facts: [
        t("免注册|免註冊|No sign-up"),
        t("约 4 分钟|約 4 分鐘|About 4 minutes"),
        t("高清图卡免费保存|免費儲存高畫質圖卡|Free HD downloads"),
      ],
    },
  };
}
