export const steps = {
  "zh": [
    [
      3,
      "读公开样张",
      "比较尽责性 39、秩序感 77 和自律续航 5，圈出最意外的差别。"
    ],
    [
      5,
      "对照两次经历",
      "回想一次按时和一次延迟开工的任务，列出当时的准备条件。"
    ],
    [
      8,
      "完成一个小步骤",
      "拿一份还没动笔的周报，先写三条进展，暂时不排版。"
    ],
    [
      4,
      "留下记录",
      "写下计划和实际开始时间、卡住的环节及下次要核对的条件。"
    ]
  ],
  "zh-TW": [
    [
      3,
      "讀範例報告",
      "對照盡責性、條理性和自律的百分等級 39、77、5，圈出最意外的落差。"
    ],
    [
      5,
      "比較兩次經驗",
      "回想一次準時、一次延後開始的任務，列出當時準備好了哪些資料。"
    ],
    [
      8,
      "完成一個小步驟",
      "開啟一份還沒動筆的週報，先寫三項進度，暫時不排版。"
    ],
    [
      4,
      "留下紀錄",
      "寫下預計和實際開始的時間、卡在哪一步，以及下次想核對的條件。"
    ]
  ],
  "en": [
    [
      3,
      "Read the sample",
      "Compare Conscientiousness (43rd percentile), Orderliness (77th) and Self Discipline (5th). Circle the gap that surprises you most."
    ],
    [
      5,
      "Recall two tasks",
      "Think of one you started on time and one you started late. What did you have ready each time?"
    ],
    [
      8,
      "Take one small step",
      "Open a blank weekly update. Write three points about your progress before you touch the formatting."
    ],
    [
      4,
      "Make a note",
      "Record your planned and actual start times, where you got stuck and one condition to check next time."
    ]
  ]
} as const satisfies Record<"zh" | "zh-TW" | "en", readonly (readonly [number, string, string])[]>;
