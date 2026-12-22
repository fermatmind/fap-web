import traditional from "@/content/tests/iq-master/big5-nav.zh-TW.json";
import english from "@/content/tests/iq-master/big5-nav.en.json";
import type { Edition } from "./schema";

export const entry = {
  "en": {
    navigation: english,
    "sections": {
      "trio-insight": {
        "lead": "Answer 90 questions to see all five trait scores and a brief interpretation for free. If a score surprises you, the optional full report breaks each trait down into six facets. Follow one sample report to see how a single facet can explain a specific moment better than the overall score."
      },
      "big5-standardization": {
        "lead": "An online Big Five test can help you spot patterns in how you feel and behave. When reading your 90-question report, check who you’re compared with and which situations you had in mind. How much you can rely on the scores depends on evidence for this questionnaire, the people taking it and the decision at hand."
      },
      "big5-scoring": {
        "title": "How are Big Five scores calculated?",
        "question": "From mean to percentile",
        "lead": "FermatMind groups your 90 answers into 30 facets. It averages six facet scores for each of the five traits. How that average appears in your report depends on whether a suitable reference group is available."
      },
      "trio-exploration": {
        "title": "What do the Big Five trait scores mean?",
        "question": "Is higher better?"
      }
    },
    "guide": {
      "intro": "Traits, facets and percentile ranks",
      "links": [
        [
          "See three contrasting facet profiles",
          "#trio-insight"
        ],
        [
          "Preview the Big Five report",
          "/en/reports/samples/big5"
        ],
        [
          "Compare the five traits",
          "#trio-exploration"
        ],
        [
          "Explore the global reference sample",
          "#big5-standardization"
        ],
        [
          "Understand changes between tests",
          "#big5-retest"
        ],
        [
          "See how traits play out at work",
          "#big5-application"
        ],
        [
          "Compare the six facets of Extraversion",
          "#big5-model"
        ],
        [
          "Compare questionnaires and versions",
          "#reading-choice"
        ]
      ]
    }
  },
  "zh-TW": {
    navigation: traditional,
    "sections": {
      "trio-insight": {
        "lead": "答完 90 題，就能免費查看五項特質的分數和基本解讀。哪一項跟你認識的自己不太一樣？選購完整報告後，可以把這項特質拆成六個面向來看。以下用同一份公開報告範例，看看總分可能漏掉哪些細節。"
      },
      "big5-standardization": {
        "lead": "線上五大人格測驗能幫你整理平常的行為和感受。讀費馬 90 題報告時，先確認跟誰比較，再回想哪些情境影響了作答。分數有多穩定、能用來做哪些判斷，還要看這份問卷針對哪些族群和用途做過研究。"
      },
      "big5-scoring": {
        "title": "五大人格測驗的分數怎麼算？",
        "question": "平均分數怎麼換算成百分等級？",
        "lead": "費馬五大人格測驗先用 90 題算出 30 個面向的平均分數，再將每個維度下的六個面向取平均。報告會依有沒有合適的參照樣本，採用不同的換算方式。"
      },
      "trio-exploration": {
        "title": "五大人格各維度的分數代表什麼？",
        "question": "分數越高越好嗎？"
      }
    },
    "guide": {
      "intro": "五項特質、面向與百分等級",
      "links": [
        [
          "看三組面向的差異",
          "#trio-insight"
        ],
        [
          "免費預覽五大人格報告",
          "/zh-TW/reports/samples/big5"
        ],
        [
          "對照五項特質",
          "#trio-exploration"
        ],
        [
          "了解中文參照樣本",
          "#big5-standardization"
        ],
        [
          "了解重測差異",
          "#big5-retest"
        ],
        [
          "對照工作情境",
          "#big5-application"
        ],
        [
          "比較外向性的六個面向",
          "#big5-model"
        ],
        [
          "比較人格問卷與版本",
          "#reading-choice"
        ]
      ]
    }
  }
} satisfies Record<"en" | "zh-TW", Edition>;
