import traditional from "@/content/tests/iq-master/archetypes-nav.zh-TW.json";
import english from "@/content/tests/iq-master/archetypes-nav.en.json";
import type { Edition } from "./schema";

export const entry = {
  "en": {
    navigation: english,
    "sections": {
      "profiles": {
        "title": "What do your twelve archetype scores mean?",
        "question": "Reading your archetype profile",
        "lead": "After 48 questions, you can see all twelve scores and their ranking for free. Higher scores reflect stronger agreement with the descriptions this time. Compare your top two scores, then check the gap between your highest and lowest. Try it with the sample report and two practice profiles below."
      },
      "choose-version": {
        "title": "How do I take the Jungian 12 Archetypes Test?",
        "question": "From your answers to your report",
        "lead": "Set aside about 10 minutes for 48 questions. Think back over the past three months and decide how well each statement describes the choices you usually make."
      },
      "trio-method": {
        "title": "How is the Jungian 12 Archetypes Test scored?",
        "question": "How can four answers give you 87.5 points?",
        "lead": "Each of the twelve scores on FermatMind’s 48-question test comes from four answers. In the sample report, Sage scores 87.5 and Explorer scores 75. That 12.5-point gap comes from a difference of just two points in the original totals."
      }
    },
    "guide": {
      "intro": "Motives, tied scores and retesting",
      "links": [
        [
          "Explore twelve choices in the reading room",
          "#trio-insight"
        ],
        [
          "Preview the archetype report",
          "/en/reports/samples/archetypes"
        ],
        [
          "Compare archetypes and cognitive functions",
          "#reading-choice"
        ],
        [
          "See how four answers translate into a score",
          "#trio-method"
        ],
        [
          "Compare top scores in the sample",
          "#profiles"
        ],
        [
          "Explore the motives behind a choice",
          "#trio-exploration"
        ],
        [
          "See how context affects scores",
          "#contexts"
        ],
        [
          "Test an idea in conversation",
          "#jung-application"
        ]
      ]
    }
  },
  "zh-TW": {
    navigation: traditional,
    "sections": {
      "profiles": {
        "title": "榮格十二原型測驗的分數代表什麼？",
        "question": "從最高分看懂整體分布",
        "lead": "答完 48 題，就能免費查看十二項分數和排名。分數越高，表示這次你越認同該原型的描述。先比較前兩名，再看最高分和最低分差多少。以下用一份公開範例和兩組教學示例，帶你讀懂三種分布。"
      },
      "choose-version": {
        "title": "榮格十二原型測驗怎麼做？",
        "question": "從作答到十二原型報告",
        "lead": "榮格十二原型測驗共 48 題，約需 10 分鐘。回想過去三個月的日常選擇，看看每句話和你平常的表現有多相符。"
      },
      "trio-method": {
        "title": "榮格十二原型測驗怎麼計分？",
        "question": "四題怎麼算出 87.5 分？",
        "lead": "費馬的 48 題測驗把每個原型的四題換算成一個獨立分數。報告範例中的智者得了 87.5 分，探索者得了 75 分。兩者相差 12.5 分，回到問卷上，四題加起來卻只差 2 分。"
      }
    },
    "guide": {
      "intro": "角色動機、同分與重測",
      "links": [
        [
          "看書屋裡的十二種選擇",
          "#trio-insight"
        ],
        [
          "預覽十二原型報告",
          "/zh-TW/reports/samples/archetypes"
        ],
        [
          "比較八維與十二原型",
          "#reading-choice"
        ],
        [
          "看四題的換算過程",
          "#trio-method"
        ],
        [
          "對照範例中分數較高的原型",
          "#profiles"
        ],
        [
          "從行為找出動機",
          "#trio-exploration"
        ],
        [
          "看情境如何影響分數",
          "#contexts"
        ],
        [
          "用一次對話驗證想法",
          "#jung-application"
        ]
      ]
    }
  }
} satisfies Record<"en" | "zh-TW", Edition>;
