import traditional from "@/content/tests/iq-master/enneagram-nav.zh-TW.json";
import english from "@/content/tests/iq-master/enneagram-nav.en.json";
import type { Edition } from "./schema";

export const entry = {
  "en": {
    navigation: english,
    "sections": {
      "profiles": {
        "lead": "After 105 questions, your free results show all nine motivation scores, the leading candidate and any close contenders. Compare the top two scores, then check the spread across all nine on the same 0–100 scale. Start with the public sample report and try the two illustrative profiles."
      },
      "choose-version": {
        "title": "How do I take the Enneagram test?",
        "question": "From your first answer to your report",
        "lead": "Allow about 12 minutes for 105 statements. You don’t need an account or email address. Think about your typical reactions over the past six to twelve months."
      },
      "trio-method": {
        "title": "How are the nine Enneagram scores calculated?",
        "question": "Can a higher total rank lower?",
        "lead": "FermatMind weights your answers to 105 questions. Each type draws on a different mix of questions and weights. To compare the nine motivations, the test converts each weighted total to a common scale called raw intensity."
      }
    },
    "guide": {
      "intro": "Motivation scores, possible types and wings",
      "links": [
        [
          "Compare the nine motivations",
          "#trio-exploration"
        ],
        [
          "Preview the Enneagram report",
          "/en/reports/samples/enneagram"
        ],
        [
          "Review the two studies",
          "#enneagram-science"
        ],
        [
          "See how each score is calculated",
          "#trio-method"
        ],
        [
          "Compare three score patterns",
          "#profiles"
        ],
        [
          "Explore wings and core types",
          "#enneagram-model"
        ],
        [
          "Compare three personality tests",
          "#reading-choice"
        ],
        [
          "See why scores can change",
          "#contexts"
        ]
      ]
    }
  },
  "zh-TW": {
    navigation: traditional,
    "sections": {
      "profiles": {
        "lead": "答完 105 題，免費報告會列出九項動機分數、標出領先的候選類型，並提醒你留意分數接近的項目。先看公開報告範例，再切換兩組教學示例，對照同一個 0～100 分的量尺，看看九項分數相差多少。"
      },
      "choose-version": {
        "title": "九型人格測驗怎麼做？",
        "question": "從作答到九項動機報告",
        "lead": "費馬九型人格測驗共 105 題，約需 12 分鐘，免註冊，也不用填電子信箱。回想過去半年到一年的經驗，依平常的反應作答。"
      },
      "trio-method": {
        "title": "九型人格測驗的九項分數怎麼算？",
        "question": "累計分數較高，為什麼排名反而在後面？",
        "lead": "費馬九型人格測驗將 105 題的回答分別加權。各型採計的題目和權重不同，先把累計分數換算成原始強度，才能比較九種動機的相對高低。"
      }
    },
    "guide": {
      "intro": "動機分數、候選類型與側翼",
      "links": [
        [
          "比較九種動機",
          "#trio-exploration"
        ],
        [
          "預覽九型人格報告",
          "/zh-TW/reports/samples/enneagram"
        ],
        [
          "查看兩項研究",
          "#enneagram-science"
        ],
        [
          "了解各項分數怎麼算",
          "#trio-method"
        ],
        [
          "對照三種分數分布",
          "#profiles"
        ],
        [
          "了解側翼與核心型的關係",
          "#enneagram-model"
        ],
        [
          "比較三種人格測驗",
          "#reading-choice"
        ],
        [
          "了解重測差異",
          "#contexts"
        ]
      ]
    }
  }
} satisfies Record<"en" | "zh-TW", Edition>;
