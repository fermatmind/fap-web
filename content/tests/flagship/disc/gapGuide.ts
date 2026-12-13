export const gapGuide = {
  "zh": {
    "rule": "为什么 I 和 C 也只差 5 分，C 却没入选？",
    "intro": "假设同一份答卷里，D 得 80 分、I 得 75 分、C 得 70 分、S 得 50 分。看哪几项能放在一起时，先固定比较的起点。",
    "checks": [
      [
        "找出最高项。",
        "D 的 80 分是这次比较的起点。四项各自计分，加起来可以超过 100 分。"
      ],
      [
        "逐项和 D 比。",
        "I 低 5 分，C 低 10 分，S 低 30 分。只有 I 和 D 的差距在 6.25 分以内。"
      ],
      [
        "区分近分和同分。",
        "I 离 C 也很近，但 C 离 D 太远。只有原始总分相同才算同分，显示时的四舍五入不影响分组。"
      ]
    ],
    "links": [
      "查看分数换算过程",
      "对照三份报告样张",
      "什么时候值得复测？",
      "查看本题本的研究证据"
    ],
    "boundary": "差 5 分和差 6.67 分，为什么解读会变？",
    "why": "每个维度有 15 题，原始总分从 15 到 75。把这 60 分的跨度换算到 0–100 后，原始分每差 1 分，报告分数就相差约 1.67 分。6.25 落在两个实际能取到的刻度之间。",
    "demo": "只改变 I 的原始分，看看报告怎么读",
    "instruction": "模拟答卷中，D 的原始分固定为 63，换算后是 80 分。切换 I 的原始分，观察它与 D 的分差。S 和 C 保持不变。",
    "options": [
      "I 原始分 63",
      "I 原始分 60",
      "I 原始分 59"
    ],
    "columns": [
      "维度",
      "换算分",
      "距最高分",
      "解读"
    ],
    "status": [
      "并列最高",
      "最高",
      "接近",
      "单独看"
    ],
    "readings": [
      "D 和 I 都是 80 分，两项并列最高。只看分数，无法判断你开会时先提方案还是先问意见。",
      "D 比 I 高 5 分，两项一起解读。可以回想自己提出方案后，通常怎样邀请别人补充。",
      "I 从 60 个原始分降到 59，和 D 的差距扩大到约 6.67 分。此时只有 D 入选，I 的分数仍保留在报告中。"
    ],
    "question": "分数很接近时，怎样请同事帮你核对？",
    "answer": "找两次没有指定主持人的讨论，问一起开会的人：“当时是谁先提了下一步？谁问了还没发言的人怎么想？”如果两件事都是你做的，再看看哪次你听完意见后改了方案。这样能把推进决定和邀请参与分开来看。"
  },
  "zh-TW": {
    "rule": "為什麼 I 和 C 也只差 5 分，卻沒有列入 C？",
    "intro": "假設同一份答卷中，D 得 80 分、I 得 75 分、C 得 70 分、S 得 50 分。先選定比較基準，再看哪些向度要一起讀。",
    "checks": [
      [
        "找出最高分。",
        "以 D 的 80 分為基準。四個向度各自計分，總和可以超過 100 分。"
      ],
      [
        "逐一和 D 比較。",
        "I 低 5 分，C 低 10 分，S 低 30 分。只有 I 和 D 的差距在 6.25 分以內。"
      ],
      [
        "分清楚近分和同分。",
        "I 的分數也接近 C，但 C 離 D 太遠。原始總分相同才算同分，畫面上的四捨五入不影響分組。"
      ]
    ],
    "links": [
      "查看分數換算方式",
      "比較三份報告範例",
      "什麼時候值得再測？",
      "查看這份測驗的研究證據"
    ],
    "boundary": "差 5 分和差 6.67 分，為什麼解讀會變？",
    "why": "每個向度有 15 題，原始總分介於 15 到 75 分。把這 60 分的距離換算到 0–100 後，原始分每差 1 分，報告分數就相差約 1.67 分。6.25 落在兩個實際可得的刻度之間。",
    "demo": "只改變 I 的原始分，看看報告怎麼讀",
    "instruction": "模擬答卷中，D 的原始分固定為 63，換算後是 80 分。切換 I 的原始分，觀察它與 D 的分差。S 和 C 維持不變。",
    "options": [
      "I 原始分 63",
      "I 原始分 60",
      "I 原始分 59"
    ],
    "columns": [
      "向度",
      "換算分",
      "距最高分",
      "解讀"
    ],
    "status": [
      "並列最高",
      "最高",
      "接近",
      "分開看"
    ],
    "readings": [
      "D 和 I 都是 80 分，並列最高。光看分數，無法知道你開會時會先提案還是先問意見。",
      "D 比 I 高 5 分，兩項一起解讀。回想一下，提案後你通常怎麼邀請大家補充？",
      "I 的原始分從 60 降到 59，與 D 相差約 6.67 分。此時只有 D 入選，報告仍會列出 I 的分數。"
    ],
    "question": "分數相近時，怎麼請同事幫忙核對？",
    "answer": "回想兩次沒有指定主持人的會議，問同事：「當時誰先提議下一步？誰問了還沒發言的人怎麼想？」如果兩件事都是你做的，再看看哪一次你聽完意見後改了提案。這樣更容易區分推動決策和邀請參與。"
  },
  "en": {
    "rule": "If C is only five points below I, why leave it out?",
    "intro": "Imagine a report with D at 80, I at 75, C at 70 and S at 50. Use the same starting point for each comparison.",
    "checks": [
      [
        "Find the highest score. ",
        "D sets the benchmark at 80. The four scores are independent and can add up to more than 100."
      ],
      [
        "Compare each score with D. ",
        "I trails by 5 points, C by 10 and S by 30. Only I falls within 6.25 points of D."
      ],
      [
        "Distinguish a close score from a tie. ",
        "C is close to I but too far from D. Only equal raw totals tie. Rounding for display never changes the group."
      ]
    ],
    "links": [
      "See the scoring method",
      "Compare three sample reports",
      "When to retake the test",
      "Evidence for this questionnaire"
    ],
    "boundary": "Why do gaps of 5 and 6.67 points give different results?",
    "why": "The 15 items per dimension yield a raw total from 15 to 75. Mapping that 60-point span to 0–100 makes each raw point worth about 1.67 scale points. The cutoff falls between two possible gaps.",
    "demo": "Change one raw score and compare the readings",
    "instruction": "In this example, D stays at a raw total of 63, or 80 on the report. Choose a raw total for I to see the gap change. S and C stay fixed.",
    "options": [
      "I raw 63",
      "I raw 60",
      "I raw 59"
    ],
    "columns": [
      "Scale",
      "Score",
      "Gap to top",
      "Reading"
    ],
    "status": [
      "Joint top",
      "Highest",
      "Close",
      "Separate"
    ],
    "readings": [
      "D and I tie at 80. The scores alone cannot tell you whether you tend to propose a plan or ask for input first.",
      "D leads I by five points. Read both together and recall how you invited feedback after proposing a plan.",
      "Dropping I from 60 to 59 raw points widens the gap to about 6.67. Only D leads the interpretation. Your report still shows I."
    ],
    "question": "How could a colleague help you check a close result?",
    "answer": "Think of two meetings without an assigned chair. Ask a colleague who suggested a next step and who invited quieter people to speak. If you did both, recall when someone’s input changed your proposal. This separates moving a decision forward from drawing others into it."
  }
} as const;
