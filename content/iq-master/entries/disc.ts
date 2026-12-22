import traditional from "@/content/tests/iq-master/disc-nav.zh-TW.json";
import english from "@/content/tests/iq-master/disc-nav.en.json";
import type { Edition } from "./schema";

export const entry = {
  "en": {
    navigation: english,
    "sections": {
      "disc-examples": {
        "lead": "After 60 questions, your free report shows four scores. Your highest score points to the behavior you report most often. Compare the other three with that score. Only Influence (I) changes between the first two sample profiles. In the third, all four scores are close."
      },
      "disc-evidence": {
        "question": "Self-ratings, score gaps and retesting",
        "lead": "FermatMind’s DISC test describes how often you recall working in particular ways over the past three months. Your four self-ratings can help you spot habits. To judge whether you can meet a deadline or lead a team, consider the difficulty of the work, the resources available and your track record."
      },
      "disc-steps": {
        "lead": "Allow 5–8 minutes for the 60-question DISC questionnaire. No account is needed. Think back over the past three months and rate how often you acted each way when working with others."
      },
      "questionnaire-method": {
        "title": "How are DISC scores calculated?",
        "question": "From raw totals to a 0–100 scale",
        "lead": "The 60-question DISC test scores D, I, S and C separately. Each dimension has 15 questions. Eleven are scored directly and four in reverse."
      }
    },
    "guide": {
      "intro": "Free results, score gaps and retesting",
      "links": [
        [
          "See a sample D / I report",
          "/en/reports/samples/disc?version=2"
        ],
        [
          "Check how to resume",
          "#disc-steps"
        ],
        [
          "See the scoring example",
          "#questionnaire-method"
        ],
        [
          "How styles are grouped",
          "#questionnaire-reading-scope"
        ],
        [
          "Compare the four styles",
          "#disc-directions"
        ],
        [
          "Explore the limits of self-report",
          "#disc-evidence"
        ],
        [
          "Compare DISC versions",
          "#reading-choice"
        ],
        [
          "See how context affects scores",
          "#disc-context"
        ]
      ]
    }
  },
  "zh-TW": {
    navigation: traditional,
    "sections": {
      "disc-examples": {
        "lead": "答完 60 題，先看免費報告中的四項自評分數。最高分代表你最常採取的做法，再把另外三項分別和最高分比較。以下三份模擬答卷中，前兩份只有 I 的分數不同，第三份的四項分數都很接近。"
      },
      "disc-evidence": {
        "question": "行為自評、分數差距與重測",
        "lead": "費馬 DISC 測驗能幫你整理近三個月和別人共事時常用的做法。四項自評分數可以說明你習慣怎麼推動工作。至於能否如期交件、帶好團隊，還要看任務難度、可用資源和實際表現。"
      },
      "disc-steps": {
        "lead": "DISC 測驗共 60 題，約需 5–8 分鐘，免註冊。回想近三個月和別人一起完成任務的經驗，依你採取各種做法的頻率作答。"
      },
      "questionnaire-method": {
        "title": "DISC 測驗的四項分數怎麼算？",
        "question": "從作答頻率到報告分數",
        "lead": "答完 60 題後，系統會分別計算 D、I、S、C 四個向度的分數。每個向度各有 15 題，其中 11 題正向計分，4 題反向計分。"
      }
    },
    "guide": {
      "intro": "免費結果、分差與重測",
      "links": [
        [
          "預覽 D / I 報告範例",
          "/zh-TW/reports/samples/disc?version=2"
        ],
        [
          "了解續答條件",
          "#disc-steps"
        ],
        [
          "看分數換算範例",
          "#questionnaire-method"
        ],
        [
          "了解組合規則",
          "#questionnaire-reading-scope"
        ],
        [
          "比較四種行為",
          "#disc-directions"
        ],
        [
          "了解自評的限制",
          "#disc-evidence"
        ],
        [
          "比較不同版本",
          "#reading-choice"
        ],
        [
          "對照換職前後的情境",
          "#disc-context"
        ]
      ]
    }
  }
} satisfies Record<"en" | "zh-TW", Edition>;
