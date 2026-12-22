import traditional from "@/content/tests/iq-master/cognitive-nav.zh-TW.json";
import english from "@/content/tests/iq-master/cognitive-nav.en.json";
import type { Edition } from "./schema";

export const entry = {
  "en": {
    navigation: english,
    "sections": {
      "sample": {
        "question": "Reading your cognitive function scores",
        "title": "How to read your cognitive functions test results",
        "lead": "After the 64 questions, use the free chart to see which approaches you use most often and which scores are close. Follow one fictional report from scores to everyday decisions. You’ll see why the third-highest score can differ from the third function in a type’s reference order."
      },
      "validity": {
        "title": "How accurate are Jungian cognitive function tests?",
        "question": "Self-reports, score differences and retesting",
        "lead": "FermatMind uses 64 questions to summarize how often you say you used eight ways of gathering information and making decisions in the past three months. To see how well the scores fit, recall a specific decision. What did you do, and how did it turn out?"
      },
      "start": {
        "title": "How long does the 64-question test take?",
        "question": "From daily habits to eight scores",
        "lead": "Allow about 13 minutes for the 64 questions. You don’t need an account. Think back over the same three months for every question, so you can distinguish a one-off response from a habit."
      },
      "scoring": {
        "title": "How are cognitive functions scored, and what does 50 mean?",
        "question": "How much does one step change your score?",
        "lead": "The 64 questions measure how often you say you use each of eight cognitive functions. A score of 50 marks the midpoint of the scale. Changing one answer affects just one function."
      },
      "functions": {
        "title": "What do Ni, Ne, Si, Se, Ti, Te, Fi and Fe mean in everyday decisions?",
        "question": "Understanding your results"
      },
      "compare": {
        "title": "What are Jung’s eight cognitive functions?",
        "question": "Where do the eight functions come from?"
      },
      "reading-choice": {
        "title": "Is your highest score your dominant function?",
        "question": "Function rankings"
      },
      "balance": {
        "question": "The theory behind function order",
        "title": "How do function pairs and the 16 types fit together?",
        "lead": "A Jung typology test may describe a type through a function stack, a proposed order of functions. Your eight scores rank the habits you report. A pair compares two functions, while each of the three balances compares two averages. See how your results fit the proposed order."
      },
      "limits": {
        "question": "Eight ways to approach a handoff",
        "title": "How can I use my cognitive function scores at work and in relationships?",
        "lead": "Pick a situation in your report that comes up often. Change one action and check the outcome together. At a handoff, ask a colleague to explain the next step in their own words. You’ll hear what’s clear and where they still have doubts."
      }
    },
    "guide": {
      "intro": "Answering questions, scores and type comparisons",
      "links": [
        [
          "Preview the eight scores",
          "/en/reports/samples/cognitive"
        ],
        [
          "Try a frequency question",
          "#start"
        ],
        [
          "Compare the three tests",
          "#apply"
        ],
        [
          "Explore function order",
          "#balance"
        ],
        [
          "See a scoring example",
          "#scoring"
        ],
        [
          "Compare all eight functions",
          "#functions"
        ],
        [
          "Explore changes between tests",
          "#retest"
        ],
        [
          "Check the sample scores",
          "#sample"
        ]
      ]
    }
  },
  "zh-TW": {
    navigation: traditional,
    "sections": {
      "sample": {
        "question": "如何解讀榮格八維報告？",
        "title": "八維測驗結果怎麼看？先看三種分數關係",
        "lead": "答完 64 道情境題，先從免費圖譜找出自己最常用的做法，再看哪些功能的分數接近。以下用同一份虛構報告，從八項分數回想具體的行為，也看看為什麼報告裡會出現兩種不同的排序。"
      },
      "validity": {
        "title": "榮格八維測驗準嗎？差幾分需要留意？",
        "question": "自評頻率、分數差距與重測",
        "lead": "榮格八維測驗用 64 道情境題，整理你過去三個月蒐集資訊和做判斷時，使用八種認知功能的頻率。想知道結果有多貼近自己，可以回想一次實際經驗，把當時用了什麼方法和最後的成效分開看。"
      },
      "start": {
        "title": "榮格八維 64 題要做多久？怎麼回答比較貼近自己？",
        "question": "從日常經驗到八維圖表",
        "lead": "榮格八維測驗有 64 道情境題，約需 13 分鐘，免註冊。回想近三個月，把偶爾做過的事和經常主動做的事分開來看。"
      },
      "scoring": {
        "title": "榮格八維怎麼計分？50 分代表什麼？",
        "question": "頻率調高一級，相差幾分？",
        "lead": "榮格八維測驗共 64 題，分別算出你使用八種認知功能的頻率。50 分是量尺的中點。把一題的回答調高一級，只會改變這題所屬的那一項分數。"
      },
      "functions": {
        "title": "Ni、Ne、Si、Se、Ti、Te、Fi、Fe 各代表什麼？",
        "question": "讀懂結果"
      },
      "compare": {
        "title": "榮格八維是什麼？八種認知功能怎麼分？",
        "question": "八種認知功能是怎麼來的？"
      },
      "reading-choice": {
        "title": "得分最高的就是主導功能嗎？",
        "question": "功能排序"
      },
      "balance": {
        "question": "功能順序的理論依據",
        "title": "功能軸和 16 型的功能順序怎麼看？",
        "lead": "讀榮格八維報告時，先看八項自評頻率，再比較功能軸兩端的做法。三組平衡用平均分數呈現兩邊的差距。16 型的參考順序則來自類型動力學，讓你用實際經驗核對自己做決定的過程。"
      },
      "limits": {
        "question": "從八項分數看一次工作交接",
        "title": "怎麼把榮格八維測驗結果用在工作和溝通上？",
        "lead": "從報告挑一個常遇到的情境，先改一個動作，讓雙方都能檢查效果。例如工作交接時，請接手的同事複述下一步，就能聽出哪些事已經說清楚，哪些地方還拿不準。"
      }
    },
    "guide": {
      "intro": "作答方式、八維分數與參考類型",
      "links": [
        [
          "預覽八維報告",
          "/zh-TW/reports/samples/cognitive"
        ],
        [
          "試著選一次頻率",
          "#start"
        ],
        [
          "比較三種測驗",
          "#apply"
        ],
        [
          "了解參考順序",
          "#balance"
        ],
        [
          "查看八維計分範例",
          "#scoring"
        ],
        [
          "對照八種做法",
          "#functions"
        ],
        [
          "了解重測差異",
          "#retest"
        ],
        [
          "對照公開範例的分數",
          "#sample"
        ]
      ]
    }
  }
} satisfies Record<"en" | "zh-TW", Edition>;
