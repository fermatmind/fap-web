import traditional from "@/content/tests/iq-master/eq-nav.zh-TW.json";
import english from "@/content/tests/iq-master/eq-nav.en.json";
import type { Edition } from "./schema";

export const entry = {
  "en": {
    navigation: english,
    "sections": {
      "trio-insight": {
        "lead": "After answering 60 questions, check the response quality feedback first. If confidence is low, that feedback is all you’ll see. Otherwise, your free results include four scores and a brief interpretation. Follow the same sample report through three situations to see what happens between noticing a feeling and acting on it."
      },
      "eq-start": {
        "title": "How do I take the EQ test?",
        "question": "From everyday reactions to four scores",
        "lead": "The 60-question EQ test takes about 10 minutes. No sign-up is required. Read each statement and choose one of five responses based on what you usually do."
      },
      "eq-scoring": {
        "title": "How is the EQ60 emotional intelligence test scored?",
        "question": "From one answer to four scores",
        "lead": "In the sample report, a raw self-awareness score of 58 becomes a standard score of 109. The first number comes from adding 15 item scores. The second also depends on the reference mean and standard deviation."
      }
    },
    "guide": {
      "intro": "Timing, free results and score interpretation",
      "links": [
        [
          "Explore the four emotional skills",
          "#trio-exploration"
        ],
        [
          "Preview the full EQ report",
          "/en/reports/samples/eq"
        ],
        [
          "See how standard scores work",
          "#eq-scoring"
        ],
        [
          "Explore the limits of self-reports",
          "#eq-standardization"
        ],
        [
          "Practice disagreeing constructively",
          "#eq-application"
        ],
        [
          "Explore IQ test questions",
          "/en/tests/iq-test-intelligence-quotient-assessment"
        ],
        [
          "Try an emotion exercise",
          "#eq-practice"
        ],
        [
          "Compare self-ratings and situational judgment",
          "#reading-choice"
        ]
      ]
    }
  },
  "zh-TW": {
    navigation: traditional,
    "sections": {
      "trio-insight": {
        "lead": "答完 60 題，先看作答品質。可信度偏低時，報告只提供作答品質回饋。作答可信時，就能免費查看四個向度的分數與基本解讀。以下用同一份模擬報告，看看從察覺情緒到回應對方，哪一步值得多留意。"
      },
      "eq-start": {
        "title": "情商測驗怎麼做？",
        "question": "從日常反應到四個向度的分數",
        "lead": "費馬情商測驗共 60 道自評題，約需 10 分鐘，免註冊。讀完每句話，想想它有多符合你平時的表現，再從五個選項中選一個。"
      },
      "eq-scoring": {
        "title": "EQ60 情商測驗怎麼計分？",
        "question": "從一道題到四個向度的分數",
        "lead": "在模擬作答的報告範例中，自我覺察的原始分數是 58 分，報告上卻寫著 109 分。前者是 15 題的得分加總，後者還要用參考平均數和標準差來換算。"
      }
    },
    "guide": {
      "intro": "作答時間、免費結果與分數解讀",
      "links": [
        [
          "對照四個情緒環節",
          "#trio-exploration"
        ],
        [
          "預覽完整情商報告",
          "/zh-TW/reports/samples/eq"
        ],
        [
          "查看標準分數怎麼換算",
          "#eq-scoring"
        ],
        [
          "了解自評的準確性",
          "#eq-standardization"
        ],
        [
          "練習表達不同意見",
          "#eq-application"
        ],
        [
          "看看智力測驗的題型",
          "/zh-TW/tests/iq-test-intelligence-quotient-assessment"
        ],
        [
          "試做一次情緒練習",
          "#eq-practice"
        ],
        [
          "比較自評與情境判斷",
          "#reading-choice"
        ]
      ]
    }
  }
} satisfies Record<"en" | "zh-TW", Edition>;
