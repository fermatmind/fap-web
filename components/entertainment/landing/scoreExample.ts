import { scoringExample } from "./faqExamples";
// Localized editorial examples. Server components pass only the current page to the UI.
export function scoreExample(
  slug: string,
  lang: string,
): readonly [string, string] | undefined {
  switch (slug) {
    case "introvert-extrovert":
      return lang === "en"
        ? [
            "What if I choose the midpoint ten times?",
            "A direct item scores 3 and a reversed item scores 6 − 3 = 3. The total is 30 and the mean is 3. A mix of highs and lows can give the same average.",
          ]
        : lang === "zh-TW"
          ? [
              "十題都選中間項，均分是多少？",
              "正向題記 3 分，反向題也是 6 − 3 = 3 分。合計 30 分，均分 3。有人在不同場合選了高低不同的答案，也可能得到同樣的均分。",
            ]
          : [
              "十题都选中间项，均分是多少？",
              "正向题记 3 分，反向题也是 6 − 3 = 3 分。合计 30 分，均分 3。有人在不同场合选了高低不同的答案，也可能得到同样的均分。",
            ];
    case "optimism-pessimism":
      return lang === "en"
        ? [
            "Why would changing a 2 to a 4 reduce my score?",
            "On a reversed item, 6 − 2 gives 4 and 6 − 4 gives 2. With nine other valid answers unchanged, the total falls by 2 and the mean by 0.2.",
          ]
        : lang === "zh-TW"
          ? [
              "反向題從 2 改成 4，為什麼總分下降？",
              "原先記 6 − 2 = 4，改後記 6 − 4 = 2。其餘九題不變且全部有效時，總分減少 2，均分減少 0.2。",
            ]
          : [
              "反向题从 2 改成 4，为什么总分下降？",
              "原先记 6 − 2 = 4，改后记 6 − 4 = 2。其余九题不变且全部有效时，总分减少 2，均分减少 0.2。",
            ];
    case "attachment-styles":
      return lang === "en"
        ? [
            "What if one axis has eight ratings and the other has seven?",
            "Each axis has its own minimum. Eight ratings meet it and seven fall one short. A missing reading is different from a low score.",
          ]
        : lang === "zh-TW"
          ? [
              "一條軸答了 8 題，另一條只答 7 題呢？",
              "每條軸單獨檢查有效題數。8 題的軸達到門檻，7 題的軸還差一題。沒有讀數時別把空白當成低分。",
            ]
          : [
              "一条轴答了 8 题，另一条只答 7 题呢？",
              "每条轴单独检查有效题数。8 题的轴达到门槛，7 题的轴还差一题。没有读数时别把空白当成低分。",
            ];
    case "conservatism":
      return lang === "en"
        ? [
            "What happens to a rating of 70 on a reversed item?",
            "Its contribution is 100 − 70 = 30. A midpoint rating of 50 stays at 50. Check the direction before comparing groups.",
          ]
        : lang === "zh-TW"
          ? [
              "反向項目的 70 分怎樣換算？",
              "反向項目按 100 − 70 = 30 計入。若選 50，換算後仍是 50。核對結果時先看該項的方向，再看分組。",
            ]
          : [
              "反向项目的 70 分怎样换算？",
              "反向项目按 100 − 70 = 30 计入。若选 50，换算后仍是 50。核对结果时先看该项的方向，再看分组。",
            ];
    case "love-languages":
      return lang === "en"
        ? [
            "How do three ratings count in one expression category?",
            "Scores of 3, 4 and 5 give 12 ÷ 3 = 4. The other two unrated responses do not count as zeros. Receiving is calculated separately.",
          ]
        : lang === "zh-TW"
          ? [
              "同一種表達只有三題有效，怎樣算？",
              "假設三題分別為 3、4、5 分，均分就是 12 ÷ 3 = 4。另兩題沒有評分，不能當成兩個零。接收部分另外計算。",
            ]
          : [
              "同一种表达只有三题有效，怎样算？",
              "假设三题分别为 3、4、5 分，均分就是 12 ÷ 3 = 4。另两题没有评分，不能当成两个零。接收部分另外计算。",
            ];
    case "love-type-16":
      return lang === "en"
        ? [
            "What if two pairs split 4–4?",
            "Both sides remain possible for each tied pair. If the other two pairs have clear leaders, that gives 2 × 2 = 4 combinations. Read the settled pairs first.",
          ]
        : lang === "zh-TW"
          ? [
              "有兩組各為 4 比 4，會怎樣？",
              "每個平分組都保留兩端。如果另兩組有明確領先的一端，就有 2 × 2 = 4 種並列組合。先讀確定的兩組，再比較有分歧的部分。",
            ]
          : [
              "有两组各为 4 比 4，会怎样？",
              "每个平分组都保留两端。如果另两组有明确领先的一端，就有 2 × 2 = 4 种并列组合。先读确定的两组，再比较有分歧的部分。",
            ];
    case "moral-alignment":
      return lang === "en"
        ? [
            "Does changing one axis move the other?",
            "Suppose one axis reads 7 to 5. Switching one vote from the leading side makes it 6 to 6. That edit leaves the other axis unchanged.",
          ]
        : lang === "zh-TW"
          ? [
              "一條軸改變時，另一條也會動嗎？",
              "例如一條軸原本是 7 比 5，把領先一側的一票改給另一側就變成 6 比 6。這一題不會同時改變另一條軸的計數。",
            ]
          : [
              "一条轴改变时，另一条也会动吗？",
              "例如一条轴原本是 7 比 5，把领先一侧的一票改给另一侧就变成 6 比 6。这一题不会同时改变另一条轴的计数。",
            ];
    case "parenting-style":
      return lang === "en"
        ? [
            "Can one average show day-to-day differences?",
            "Six ratings of 3 and three each of 2 and 4 both total 18 and average 3. Think about situations where your response varies most.",
          ]
        : lang === "zh-TW"
          ? [
              "六次評分的平均數能看出每天的差別嗎？",
              "舉例說，六次都選 3，和三次選 2、三次選 4，合計都是 18，均分都是 3。要理解差異，可以回想最容易改變做法的場合。",
            ]
          : [
              "六次评分的平均数能看出每天的差别吗？",
              "举例说，六次都选 3，和三次选 2、三次选 4，合计都是 18，均分都是 3。要理解差异，可以回想最容易改变做法的场合。",
            ];
    case "relationship-preferences":
      return lang === "en"
        ? [
            "Can one pair tie while the other has a clear lead?",
            "Yes. Closeness and space could split 6 to 6 while certainty and flexibility split 9 to 3. The tie leaves the other comparison intact.",
          ]
        : lang === "zh-TW"
          ? [
              "兩條軸會不會一條平分、一條很明確？",
              "可以。例如親近與空間為 6 比 6，確定與靈活為 9 比 3。第一條軸保留兩端的考慮，第二條仍能看到更常選的一端。",
            ]
          : [
              "两条轴会不会一条平分、一条很明确？",
              "可以。例如亲近与空间为 6 比 6，确定与灵活为 9 比 3。第一条轴保留两端的考虑，第二条仍能看到更常选的一端。",
            ];
    case "data-entry":
      return lang === "en"
        ? [
            "Why can a corrected field leave a record unmatched?",
            "Start with two errors in four fields. Fix one and the correct field count rises from two to three. One difference still prevents a full record match.",
          ]
        : lang === "zh-TW"
          ? [
              "為什麼改對一個字段，整條記錄仍不準確？",
              "假設四個字段裡有兩個錯誤，修正其中一個後，字段正確數從 2 變成 3。剩下的一處差異仍會讓整條記錄無法完全匹配。",
            ]
          : [
              "为什么改对一个字段，整条记录仍不准确？",
              "假设四个字段里有两个错误，修正其中一个后，字段正确数从 2 变成 3。剩下的一处差异仍会让整条记录无法完全匹配。",
            ];
    case "gta-6-character-quiz":
      return lang === "en"
        ? [
            "How do I check a four-vote tie?",
            "Two leaders with four votes each and four votes spread across the rest account for all 12. Check Act Three, then the question-order rule if needed. Totals alone cannot settle this tie.",
          ]
        : lang === "zh-TW"
          ? [
              "兩位角色各有 4 票，如何核對？",
              "舉例說，前兩位各 4 票，其餘角色合計 4 票，總共 12 票。先核對第三幕的選擇，仍相同時再看題序規則。只看總票數還不能確定主角色。",
            ]
          : [
              "两位角色各有 4 票，如何核对？",
              "举例说，前两位各 4 票，其余角色合计 4 票，总共 12 票。先核对第三幕的选择，仍相同时再看题序规则。只看总票数还不能确定主角色。",
            ];
  }
}
import type { Questionnaire } from "@/lib/questionnaires/types";

type Pair = readonly [string, string];
// Describe a hypothetical change without exposing a practice key or mutating a response.
export function worked(
  quiz: Questionnaire,
  lang: string,
  labels: readonly { id: string; range: string }[],
): Pair {
  const custom =
    scoringExample(quiz.slug, lang) ?? scoreExample(quiz.slug, lang);
  if (custom) return custom;
  const t = (en: string, zh: string, tw: string) =>
    lang === "en" ? en : lang === "zh-TW" ? tw : zh;
  if (quiz.kind === "practice") {
    const first = quiz.questions[0].options[0].directionId;
    const n = quiz.questions.filter(
      (q) => q.options[0].directionId === first,
    ).length;
    const name = labels.find((p) => p.id === first)?.range ?? first;
    return [
      t(
        "How much does one more correct answer change a topic score?",
        "多答对一题，分项正确率变化多少？",
        "多答對一題，分項正確率變化多少？",
      ),
      t(
        `Take “${name}”. With ${n} items in that group, one extra correct answer changes its fraction by 1/${n}, versus 1/${quiz.questions.length} across the full exercise. Check the missed rule before comparing percentages.`,
        `以「${name}」为例，这一组有 ${n} 题。多答对一题，组内正确比例增加 1/${n}，整份练习则增加 1/${quiz.questions.length}。复盘时先找出这题用到了哪条规则。`,
        `以「${name}」為例，這一組有 ${n} 題。多答對一題，組內答對的比例增加 1/${n}，整份練習則增加 1/${quiz.questions.length}。複習時先找出這題用到了哪條規則。`,
      ),
    ];
  }
  if (quiz.kind === "likert") {
    const n = quiz.questions.filter(
      (q) =>
        q.options[0].directionId === quiz.questions[0].options[0].directionId,
    ).length;
    return [
      t(
        "Can different answers give the same average?",
        "不同的回答会得出相同均分吗？",
        "不同的回答會得到相同平均分嗎？",
      ),
      t(
        `Take the first item's group of ${n} ratings. After scoring, all 3s give a mean of 3. Replacing two of those scores with 1 and 5 leaves the sum at ${3 * n}. Look at the situations behind the extremes before drawing a conclusion.`,
        `以第一题所属的 ${n} 道题为例，按计分方向换算后，如果每题都记 3 分，均分就是 3。把其中两个得分换成 1 和 5，总和仍为 ${3 * n}。这时更值得回看的是哪两种场合让你作出了相反的选择。`,
        `以第一題所屬的 ${n} 道題為例，依計分方向換算後，如果每題都記 3 分，平均就是 3 分。把其中兩個分數換成 1 和 5，總和仍為 ${3 * n}。這時可以回想，哪兩種場合讓你做了相反的選擇。`,
      ),
    ];
  }
  if (quiz.kind === "archetype" || quiz.kind === "directional") {
    const [a, b] = quiz.questions[0].options;
    const name = (id: string) => labels.find((p) => p.id === id)?.range;
    const left = name(a.directionId) ?? t("A", "甲", "甲"),
      right = name(b.directionId) ?? t("B", "乙", "乙");
    const total = quiz.questions.length;
    if (
      lang === "zh" &&
      quiz.kind === "directional" &&
      quiz.directions.length === 2 &&
      total % 2 === 0 &&
      quiz.questions.every((q) =>
        [a, b].every((choice) =>
          q.options.some((option) => option.directionId === choice.directionId),
        ),
      )
    ) {
      const half = total / 2;
      return [
        "只改一道题，怎样追平两票的差距？",
        `假设答完 ${total} 题后，「${left}」有 ${half + 1} 票，「${right}」有 ${half - 1} 票。把其中一次选择从前者改为后者，两边就各有 ${half} 票。两种倾向并列，结果会同时保留。`,
      ];
    }
    return [
      t(
        "How can changing one answer close a two-vote gap?",
        "只改一道题，怎样追平两票的差距？",
        "只改一題，怎麼追平兩票的差距？",
      ),
      t(
        `Suppose “${left}” has four picks and “${right}” has two. Switching one choice from the first to the second changes 4–2 to 3–3. The total stays the same. Compare the other counts too before deciding which leads.`,
        `假设「${left}」有 4 票，「${right}」有 2 票。把一次选择从前者换到后者，一边减 1，另一边加 1，就变成 3 比 3。总票数没变。要判断它们是否并列第一，还要比较其余各项。`,
        `假設「${left}」有 4 票，「${right}」有 2 票。把一次選擇從前者換到後者，一邊減 1，另一邊加 1，就變成 3 比 3。總票數沒變。要判斷是否並列第一，還要比較其他項目。`,
      ),
    ];
  }
  throw Error("Missing worked example: " + quiz.slug);
}
