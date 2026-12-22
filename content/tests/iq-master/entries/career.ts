import traditional from "@/content/tests/iq-master/career-nav.zh-TW.json";
import english from "@/content/tests/iq-master/career-nav.en.json";
import type { Edition } from "./schema";

export const entry = {
  "en": {
    navigation: english,
    "sections": {
      "reading-fermat": {
        "title": "Why choose the FermatMind career test?",
        "question": "From interests to a job shortlist",
        "lead": "The 94 questions separate what you enjoy, how you work and what you need from a job. Start without signing up and get a full interest report and initial career suggestions for free. A one-time purchase adds your work style profile, six working conditions and a seven-day plan to explore your options."
      },
      "action": {
        "question": "Interest fit and a seven-day trial",
        "lead": "People whose interests fit their work tend to report slightly higher job satisfaction. Before applying, enrolling or switching careers, spend a week checking two things. Would you enjoy doing the tasks repeatedly? Could you live with the team’s pace and working conditions?"
      },
      "framework": {
        "question": "Research behind the career test",
        "title": "How do interests, work style and job conditions fit together?",
        "lead": "Start with what you enjoy, how you prefer to work and what you need from a job. Compare each with the tasks, skills and rewards in a real job posting. That can help you pinpoint why a promising role still gives you pause."
      },
      "reading": {
        "title": "How to read career test scores and trade-offs",
        "question": "What does my career report tell me?",
        "lead": "Answer all 94 questions to see your full interest report and initial career suggestions for free. The optional report adds work styles and six working conditions for a one-time fee. Follow one analyst’s results to see why a promising job might still be hard to accept."
      }
    },
    "guide": {
      "intro": "Cost, career choices and saving your report",
      "links": [
        [
          "Preview the career report",
          "/en/reports/samples/career94"
        ],
        [
          "Try a task from each role",
          "#career-seven-days"
        ],
        [
          "See what the four sections measure",
          "#career-definition"
        ],
        [
          "Explore an example of choosing a major",
          "#career-scenario-title"
        ],
        [
          "See how the shortlist works",
          "#career-scoring"
        ],
        [
          "Compare tied scores in the sample",
          "#career-results-title"
        ],
        [
          "Compare career exploration tools",
          "#reading-choice"
        ],
        [
          "See how to take the test",
          "#career-start"
        ]
      ]
    }
  },
  "zh-TW": {
    navigation: traditional,
    "sections": {
      "reading-fermat": {
        "title": "為什麼選擇費馬職涯測驗？",
        "question": "從職業興趣到篩選職缺",
        "lead": "費馬職涯測驗用 94 題，分別了解你喜歡的任務、習慣的工作方式和現實條件。免註冊，交卷後可免費查看完整興趣報告和初步職涯建議。單次加購的深度報告還包括工作方式、六項工作條件和七天驗證計畫。"
      },
      "action": {
        "question": "從興趣契合到七天試做",
        "lead": "興趣和工作環境越契合，整體工作滿意度平均略高。想知道自己願不願意長期做這份工作，可以用七天確認兩件事。你喜歡反覆做這些任務嗎？團隊的步調和工作條件能接受嗎？"
      },
      "framework": {
        "question": "職涯測驗有哪些研究依據？",
        "title": "職涯測驗怎麼區分興趣、工作方式和工作條件？",
        "lead": "比較職缺時，先列出你喜歡的任務、習慣的工作方式和在意的條件，再對照職缺的日常工作、技能要求和待遇。逐項比對，就比較容易看出自己為什麼對一份工作有顧慮。"
      },
      "reading": {
        "title": "職涯測驗結果怎麼看？同分、條件衝突和分數接近時怎麼選？",
        "question": "如何讀懂職涯測驗報告？",
        "lead": "完成 94 題後，可以免費查看完整的興趣報告和初步職涯建議。單次選購進階報告，還能對照工作方式和六項工作條件。用同一份報告範例，看看為什麼喜歡工作內容，卻可能不想接受這份工作。"
      }
    },
    "guide": {
      "intro": "費用、職務選擇與報告保存",
      "anchorOrder": [
        1,
        3,
        2,
        4,
        6,
        5,
        7,
        8
      ],
      "links": [
        [
          "預覽完整職涯報告",
          "/zh-TW/reports/samples/career94"
        ],
        [
          "試做一項工作任務",
          "#career-seven-days"
        ],
        [
          "了解四個部分各測什麼",
          "#career-definition"
        ],
        [
          "看看選系的例子",
          "#career-scenario-title"
        ],
        [
          "了解初步篩選方式",
          "#career-scoring"
        ],
        [
          "對照範例中的同分結果",
          "#career-results-title"
        ],
        [
          "比較職涯探索工具",
          "#reading-choice"
        ],
        [
          "查看作答流程",
          "#career-start"
        ]
      ]
    }
  }
} satisfies Record<"en" | "zh-TW", Edition>;
