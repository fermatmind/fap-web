import type { DisplayLocale } from "@/lib/i18n/locales";
import type { Three } from "../schema";

type ScoringGuide = {
  steps: string; links: Three<string>;
  rawTitle: string; rawIntro: string; rawLabel: string; rawDetail: string; rawCaption: string;
  tableTitle: string; tableIntro: string; caption: string; columns: Three<string>;
  dimensions: readonly [string, string, string, string];
  linearTitle: string; linearIntro: string; formula: string; raw: string; score: string;
  graph: string; captionLinear: string; reset: string;
};

export const scoringGuide: Record<DisplayLocale, ScoringGuide> = {
  "zh": {
    "steps": "从一次选择到一项分数，分三步算",
    "links": [
      "看实际作答选项",
      "拆开看这 15 题",
      "试算其他原始分"
    ],
    "rawTitle": "D 的 65 分是怎样加出来的？",
    "rawIntro": "先把计分后的 15 个数按分值排在一起。每列代表一道题，每个填色方格代表 1 分。看填满五格的列，就能数出有几道题计了满分。",
    "rawLabel": "推进处理（D）· 15 题原始分",
    "rawDetail": "前十列共 40 分，后五列共 25 分。两部分相加，得到 65 分。",
    "rawCaption": "为了方便核对，图中按计分值分组。反向题已换算，列的顺序与实际答题顺序不同。",
    "tableTitle": "同一份答卷，四项分数相差多少？",
    "tableIntro": "D 比 I 多 3 个原始分，换算后相差 5 分。两项都进入这份报告的解读组合。表中保留一位小数，系统用原始分判断哪些维度一起解读。",
    "caption": "D / I 模拟答卷 · 四个维度各算一次",
    "columns": [
      "维度",
      "报告分数",
      "从原始分换算"
    ],
    "dimensions": [
      "推进处理",
      "表达带动",
      "稳定支持",
      "规范核对"
    ],
    "linearTitle": "为什么 45 分换算后是 50 分？",
    "linearIntro": "原始分 45 正好在 15 和 75 中间。每增加 1 个原始分，报告分数就增加约 1.67 分。试着把滑块移到 45，看看图上的点落在哪里。",
    "formula": "用原始分 R 计算报告分数",
    "raw": "原始分",
    "score": "报告分数",
    "graph": "横轴为原始分 15–75，纵轴为报告分数 0–100。",
    "captionLinear": "50 分表示位于这条刻度的中点。它不能告诉你在人群中排第几。移动滑块只改变这张演示图。",
    "reset": "还原 D 样张"
  },
  "zh-TW": {
    "steps": "從一次選擇到一項分數，分三步計算",
    "links": [
      "看實際作答選項",
      "查看這 15 題的分數",
      "試算其他原始分數"
    ],
    "rawTitle": "D 的 65 分是怎麼加出來的？",
    "rawIntro": "將計分後的 15 個數字依分數排列。每一欄代表一道題，每個上色的方格代表 1 分。數一數填滿五格的欄位，就知道有幾題拿到滿分。",
    "rawLabel": "推進處理（D）· 15 題原始分數",
    "rawDetail": "前十欄共 40 分，後五欄共 25 分。兩者相加，得到 65 分。",
    "rawCaption": "為了方便核對，圖中依分數分組。反向題已換算，欄位順序與實際作答順序不同。",
    "tableTitle": "同一份答卷，四項分數相差多少？",
    "tableIntro": "D 的原始分數比 I 多 3 分，換算後相差 5 分。兩項都列入這份報告的解讀組合。表中顯示到小數點後一位，系統以原始分數判斷哪些向度一起解讀。",
    "caption": "D / I 模擬答卷 · 四個向度各計算一次",
    "columns": [
      "向度",
      "報告分數",
      "原始分數換算"
    ],
    "dimensions": [
      "推進處理",
      "表達帶動",
      "穩定支援",
      "規範核對"
    ],
    "linearTitle": "為什麼 45 分換算後是 50 分？",
    "linearIntro": "原始分數 45 恰好在 15 和 75 之間的正中央。原始分數每增加 1 分，報告分數就增加約 1.67 分。試著把滑桿移到 45，看看圖上的點落在哪裡。",
    "formula": "用原始分數 R 計算報告分數",
    "raw": "原始分數",
    "score": "報告分數",
    "graph": "橫軸是原始分數 15–75，縱軸是報告分數 0–100。",
    "captionLinear": "50 分代表位於這條刻度的中點，無法看出你在人群中的排名。移動滑桿只會改變這張示意圖。",
    "reset": "還原 D 樣本"
  },
  "en": {
    "steps": "From one response to a score in three steps",
    "links": [
      "See the response options",
      "See all 15 values",
      "Try another raw total"
    ],
    "rawTitle": "How do the 15 items add up to 65?",
    "rawIntro": "Each column represents one item. Each filled square is worth one point. Count the columns with all five squares filled to see how many items earned the maximum.",
    "rawLabel": "Drive (D) · Raw total across 15 items",
    "rawDetail": "The first ten columns contribute 40 points and the last five contribute 25, for a total of 65.",
    "rawCaption": "Values are grouped after reverse scoring. The order shown differs from the order of the questions.",
    "tableTitle": "How far apart are the four scores?",
    "tableIntro": "D leads I by three raw points, a five-point difference on the report scale. Both appear in the interpretation. Displayed scores are rounded to one decimal place. Raw totals determine which dimensions are grouped.",
    "caption": "D / I sample · One calculation per dimension",
    "columns": [
      "Dimension",
      "Report score",
      "Calculation from the raw total"
    ],
    "dimensions": [
      "Drive",
      "Influence",
      "Steadiness",
      "Careful checking"
    ],
    "linearTitle": "Why does a raw total of 45 become 50?",
    "linearIntro": "The midpoint between 15 and 75 is 45. Each extra raw point adds about 1.67 points on the report scale. Move the slider to 45 to see where the marker falls.",
    "formula": "Calculate the report score from raw total R",
    "raw": "Raw total",
    "score": "Report score",
    "graph": "The horizontal axis shows raw totals from 15 to 75. The vertical axis shows report scores from 0 to 100.",
    "captionLinear": "A score of 50 marks the midpoint of the scale. It does not indicate a population rank. The slider changes only this illustration.",
    "reset": "Reset to sample D"
  },
};
