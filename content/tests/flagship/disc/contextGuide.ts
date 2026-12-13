import type { DisplayLocale } from "@/lib/i18n/locales";

type Guide = {
  answer: string; intro: string; chart: string;
  axes: readonly [string,string,string,string]; caption: string; examples: string;
  caution: string; explanation: string; scope: string;
  role: string; meeting: string; research: string; paper: string; finding: string;
  retest: string; reason: string; when: string; action: string;
  checks: readonly [string,string,string,string];
};

export const contextGuide: Record<DisplayLocale, Guide> =  {
  "zh": {
    "answer": "换了任务，同一个人的做法也可能跟着变。",
    "intro": "下面把两份模拟答卷放在一起。假设一份来自经常安排分工的筹备者，另一份来自负责最后核对的验收者。先看哪项最突出，再找两份答卷中分数相同的地方。",
    "chart": "筹备与验收 · 两份 DISC 模拟答卷",
    "axes": [
      "推进处理",
      "表达带动",
      "稳定支持",
      "规范核对"
    ],
    "caption": "横轴是 0–100 的行为频率分。两份答卷独立生成，图中的任务是举例，无法据此判断同一个人前后变了多少。",
    "examples": "查看四维计分方法",
    "caution": "最高项从 D 换成 C，四种做法都变了吗？",
    "explanation": "筹备样张的 D 是 83.3 分，验收样张的 C 是 83.3 分。只看首位字母，容易漏掉两份答卷中相同的部分。I 都是 63.3 分，S 都是 46.7 分。最高项告诉你从哪里开始读，另外三项也值得逐一比较。",
    "scope": "了解分差能说明什么",
    "role": "从主持会议到列席，主动性就降低了吗？",
    "research": "同一个人为什么会有不同表现？",
    "paper": "Fleeson（2001）的三项研究",
    "finding": "在两到三周内多次记录参与者与大五人格有关的日常表现。研究发现，同一个人在不同时刻的表现也有明显差异。这能帮助理解为什么要看具体场合，但不能用来估计费马 DISC 的重测信度。",
    "retest": "复测只差几分，能说明习惯变了吗？",
    "reason": "假设一次复测中，D 的原始分从 65 变成 62。换到报告刻度上，就是从 83.3 分到 78.3 分。15 道题里，只要有三题计分后各少 1 分，就能出现这个差距。单凭这 5 分，很难分清是近期任务变了、回想的例子不同，还是做法真的变了。",
    "when": "什么时候值得再做一次 DISC 测试？",
    "action": "翻出旧报告，找一句现在读来有些陌生的描述。比如“我通常先定下一步”。如果最近几次遇到类似任务，你都先问了同伴的意见，就有了值得对照的具体例子。",
    "checks": [
      "刚处理完一次紧急事件，先想想平常的一周是怎么过的。",
      "转岗后，等你能举出几次新岗位上的日常经历，再回顾最近三个月。",
      "尽量使用同一版题本，按相同的时间范围作答。",
      "保留两份报告，各记下一次具体行动和当时的分工。"
    ],
    "meeting": "主持例会时，你每周都会问“下一步谁负责？”调到另一个项目后，主持人已经把分工列好了。你很少再问这句话，却可能在任务无人认领时第一个提出办法。比较两次经历，先看当时有没有需要你拿主意的机会。"
  },
  "zh-TW": {
    "answer": "換了任務，同一個人的做法也可能跟著變。",
    "intro": "以下並列兩份模擬答卷。假設一份來自常安排分工的籌備人員，另一份來自負責最後核對的驗收人員。先看哪一項最突出，再找出兩份答卷中分數相同的地方。",
    "chart": "籌備與驗收 · 兩份 DISC 模擬答卷",
    "axes": [
      "推進處理",
      "表達帶動",
      "穩定支持",
      "規範核對"
    ],
    "caption": "橫軸是 0–100 的行為頻率分數。兩份答卷各自模擬，圖中的任務是舉例，無法據此判斷同一個人前後改變多少。",
    "examples": "查看四個向度的計分方式",
    "caution": "最高項從 D 換成 C，四種做法都變了嗎？",
    "explanation": "籌備範例的 D 是 83.3 分，驗收範例的 C 是 83.3 分。只看排在第一位的字母，很容易忽略兩份答卷相同的部分。I 都是 63.3 分，S 都是 46.7 分。最高項告訴你從哪裡開始讀，另外三項也值得逐一比較。",
    "scope": "了解分差能說明什麼",
    "role": "從主持會議到列席，主動性就降低了嗎？",
    "research": "同一個人為什麼會有不同表現？",
    "paper": "Fleeson（2001）的三項研究",
    "finding": "在兩到三週內多次記錄參與者與大五人格有關的日常表現。研究發現，同一個人在不同時刻的表現也有明顯差異。這有助於理解情境的重要性，但無法用來估計費馬 DISC 的再測信度。",
    "retest": "再測只差幾分，能說明習慣改變了嗎？",
    "reason": "假設再測時，D 的原始分數從 65 變成 62。換算後，就是從 83.3 分到 78.3 分。15 題中只要有三題計分後各少 1 分，就能出現這個差距。單看這 5 分，很難分辨是近期任務變了、回想的例子不同，還是做法真的改變了。",
    "when": "什麼時候值得再做一次 DISC 測驗？",
    "action": "翻出舊報告，找一句現在讀來有點陌生的描述，例如「我通常先決定下一步」。如果最近幾次碰到類似任務，你都先問了夥伴的意見，就有了值得比較的具體例子。",
    "checks": [
      "剛處理完一件急事，先想想平常的一週是怎麼過的。",
      "轉調後，等你能舉出幾次新職務上的日常經驗，再回顧最近三個月。",
      "盡量使用同一版問卷，依相同的時間範圍作答。",
      "保留兩份報告，各記下一次具體行動和當時的分工。"
    ],
    "meeting": "主持例會時，你每週都會問「下一步誰負責？」換到另一個專案後，主持人已經列好分工。你很少再問這句話，卻可能在沒人接手時第一個提出辦法。比較兩次經驗，先看當時有沒有機會讓你做決定。"
  },
  "en": {
    "answer": "You may act differently when your responsibilities change.",
    "intro": "Imagine one sample profile for a person who often assigns work and another for someone who checks deliverables. Find the highest score in each profile, then look for scores they share.",
    "chart": "Planning and review · Two sample DISC profiles",
    "axes": [
      "Drive",
      "Influence",
      "Steadiness",
      "Checking"
    ],
    "caption": "The horizontal scale shows reported frequency from 0 to 100. These are separate simulations with illustrative roles. They cannot show how one person changed over time.",
    "examples": "See how the scores are calculated",
    "caution": "If D leads one profile and C leads the other, do all four scores differ?",
    "explanation": "D is 83.3 in the planning example and C is 83.3 in the review example. The leading letters hide two similarities. Both profiles score 63.3 on I and 46.7 on S. Start with the highest score, then compare each of the others.",
    "scope": "How to interpret score gaps",
    "role": "Are you less proactive when someone else chairs the meeting?",
    "research": "Why might one person behave differently across situations?",
    "paper": "In three studies, Fleeson (2001)",
    "finding": "repeatedly sampled everyday behaviors related to the Big Five over two to three weeks. People varied substantially from one occasion to another. The research gives a reason to consider context, but cannot establish test–retest reliability for FermatMind DISC.",
    "retest": "Do a few points on a retest mean a habit has changed?",
    "reason": "Imagine that your raw D total moves from 65 to 62. Your report score moves from 83.3 to 78.3. Three of the 15 items scoring one point lower each could account for that gap. The five points alone cannot distinguish new duties, different memories and a lasting change in behavior.",
    "when": "When is it worth taking DISC again?",
    "action": "Find a line in your last report that feels unfamiliar today, such as “I usually decide the next step.” If you now recall several similar tasks where you asked for input first, you have concrete examples to compare.",
    "checks": [
      "After an emergency, pause to recall an ordinary week.",
      "After changing roles, gather a few examples of routine work before reviewing the past three months.",
      "Use the same questionnaire version and the same recall period.",
      "Keep both reports and record one action and your responsibilities on each occasion."
    ],
    "meeting": "As chair, you ask who owns the next step every week. On a new project the chair assigns tasks in advance. You rarely ask the question now, yet you may still be the first to suggest a solution when nobody volunteers. How often did you have a chance to decide?"
  }
};
