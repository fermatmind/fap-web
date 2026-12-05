import type { Track } from "@/components/career/result-v2/model";
import { getConversationCandidates, type ConversationFocus, type ConversationRole } from "./conversationRoles";
import type { Career94ReportLocale } from "./report-copy";
import { careerConversationPrompts } from "./strategy-action.zh-CN";
import { hollandChapterCopy } from "./hollandChapterCopy";

type PromptRound = {
  id: "experience" | "compare" | "next-step";
  title: string;
  keywords: readonly string[];
  paragraphs: readonly string[];
};

export const conversationChrome = {
  zh: {
    title: "和 AI 聊三轮",
    intro: "下载完整报告 PDF，上传到你使用的 AI，再把第 1 轮提示词贴进去。后两轮继续用同一个对话。",
    readWithoutDownload: "将完整报告 PDF 上传到你使用的 AI，再贴上第 1 轮提示词。后两轮继续用同一个对话。",
    pdf: "下载完整报告 PDF",
    round: (index: number, title: string) => `第 ${index} 轮 · ${title}`,
    copy: (index: number) => `复制第 ${index} 轮提示词`,
  },
  "zh-TW": {
    title: "和 AI 聊三輪",
    intro: "下載完整報告 PDF，上傳到你使用的 AI，再貼上第 1 輪提示詞。後兩輪請留在同一個對話。",
    readWithoutDownload: "將完整報告 PDF 上傳到你使用的 AI，再貼上第 1 輪提示詞。後兩輪請留在同一個對話。",
    pdf: "下載完整報告 PDF",
    round: (index: number, title: string) => `第 ${index} 輪 · ${title}`,
    copy: (index: number) => `複製第 ${index} 輪提示詞`,
  },
  en: {
    title: "Explore Your Options With AI",
    intro: "Download the full report PDF and upload it to the AI tool you use. Paste the first prompt, then use the same chat for rounds two and three.",
    readWithoutDownload: "Upload the full report PDF to the AI tool you use. Paste the first prompt, then use the same chat for rounds two and three.",
    pdf: "Download Full Report PDF",
    round: (index: number, title: string) => `Round ${index} · ${title}`,
    copy: (index: number) => `Copy Round ${index} Prompt`,
  },
} as const;

const traditionalContext = {
  S: "我正在選科系、實習或第一份工作。請從課程、社團、實習或個人專案裡找證據。",
  G: "我想在原本的領域繼續發展。請從近期成果找證據，分清楚哪些判斷由我做出、哪些成果由團隊共同完成。",
  T: "我在比較新的職涯方向。請從我以前做過的一項工作或專案裡，找出能運用到其他職務的經驗。",
} satisfies Record<Track, string>;

const englishContext = {
  S: "I am choosing a field of study, an internship or my first job. Look for evidence in my classes, clubs, internships or personal projects.",
  G: "I want to keep developing in my current field. Use a recent deliverable and separate decisions I made from results the team produced together.",
  T: "I am comparing new career directions. Use one of my previous jobs or projects to identify experience I could apply in another role.",
} satisfies Record<Track, string>;

function traditionalPrompts(track: Track | null, roles: readonly ConversationRole[], focus: ConversationFocus): PromptRound[] {
  const candidates = getConversationCandidates(roles).map(({ label, role }) => ({
    label, role, name: role ? `「${role.name}」` : `［填寫方向 ${label}］`,
  }));
  const pair = candidates.map(({ label, name }) => `職缺 ${label} ${name}`).join(" 和 ");
  const notes = candidates.flatMap(({ label, name, role }) => {
    if (!role) return [`職缺 ${label} 尚未填寫。請先問我想比較哪個職缺，並請我補上相關的徵才說明或訪談紀錄。`];
    const evidence = [
      role.task && `報告裡的典型任務是「${role.task}」`,
      role.trial && `可以參考的試做是「${role.trial}」`,
      role.trial && role.check && `完成後可以這樣確認。「${role.check}」`,
    ].filter(Boolean);
    return evidence.length ? [`職缺 ${label} ${name}。${evidence.join(" ")}`] : [];
  });

  return [
    {
      id: "experience",
      title: "整理能用到下一份工作的經驗",
      keywords: ["實際任務", "可展示成果", "待補的證據"],
      paragraphs: [
        track === null ? hollandChapterCopy["zh-TW"].aiContext : traditionalContext[track],
        track === null ? hollandChapterCopy["zh-TW"].aiReport : "請先閱讀我上傳的費馬 Career94 完整報告 PDF。如果讀不到，請告訴我需要貼上哪一章。引用時請指出章節和具體結果。判斷我能做什麼時，請對照我實際做過的步驟或可以展示的成果。",
        `這週我想做這件事。${focus.action}我實際做過的是［填一件事、我負責的步驟、成果或回饋］。`,
        `報告暫列 ${pair}。請根據我已確認的方向，找出值得帶到下一輪核對的經驗。如果還沒填方向，請先整理經驗，等我確認職缺再對照。`,
        "請先問最多三個可能改變判斷的問題。分別列出我做過的步驟、能提供的證據、還缺的證據，再給我一段可以帶到下一輪的摘要。缺少數字、成果或回饋時，標成待補。",
      ],
    },
    {
      id: "compare",
      title: "比較兩個職涯方向",
      keywords: ["常見成果", "可沿用經驗", "入行差距"],
      paragraphs: [
        `我想比較 ${pair}。我的經驗是［貼上第一輪摘要，或填一項真實成果］。職缺資料是［分別貼 A、B 去除可識別資訊的徵才說明或訪談紀錄］。同名職缺請分成 A、B，各自補上團隊和實際分工。`,
        "以下檔案線索只適用於各自的預設職缺。如果我更換 A 或 B，請停用被更換職缺的任務、試做和核對標準，改用我提供的新資料。缺少一個職缺或資料不足時，請先列出已有的證據和具體問題，保留空白項，等資料補齊再排序。",
        ...notes,
        `如果與這兩個職缺的實際職責有關，也可以核對報告中的這個問題。${focus.compareQuestion}`,
        "請依報告第 05 章「我的選職標準」，分別列出兩個職缺常見的一項成果、我能沿用的一個步驟、入行差距與實際工作條件。逐項標明是資料寫明、合理推測還是待確認。只有資料明確證實職缺碰到底線時，才建議移出候選。最後各給一位值得問的人和一個具體問題，指出哪個答案最可能改變選擇。",
      ],
    },
    {
      id: "next-step",
      title: "安排接下來兩週的行動",
      keywords: ["關鍵疑問", "可核對成果", "繼續或暫緩"],
      paragraphs: [
        `報告預設是 ${pair}。本輪請以我最後確認的職缺和第二輪使用的資料為準。我目前偏向［填入職缺或貼上第二輪結論］，能投入［每週時間／可用預算］，最想確認的是［填一個尚未確定的問題］。`,
        `請先安排能回答關鍵問題的小樣。如果這個職缺的試做能檢驗問題，請沿用第二輪對應職缺的試做和核對標準。報告的「${focus.artifact}」也可作備選，請先說明它是否合適。如果缺的是排班或入行要求等徵才事實，請優先安排向招募人員或從業者確認。`,
        "兩週內只安排兩到三步。逐步寫清楚使用的資料、要交的成果、誰能複查以及如何判斷通過。請用公開、自擬或已獲授權的資料。分別說明什麼證據支持繼續、改方向或暫緩。如果職缺或可用時間都還沒確認，請先問清楚再排計畫。",
      ],
    },
  ];
}

function englishPrompts(track: Track | null, roles: readonly ConversationRole[], focus: ConversationFocus): PromptRound[] {
  const candidates = getConversationCandidates(roles).map(({ label, role }) => ({
    label, role, name: role ? `“${role.name}”` : `[enter role ${label}]`,
  }));
  const pair = candidates.map(({ label, name }) => `role ${label} ${name}`).join(" and ");
  const notes = candidates.flatMap(({ label, name, role }) => {
    if (!role) return [`Role ${label} is blank. Ask which role I want to compare and request its posting or interview notes.`];
    const evidence = [
      role.task && `Typical task in the report: “${role.task}”`,
      role.trial && `Practice task: “${role.trial}”`,
      role.trial && role.check && `How to check the result: “${role.check}”`,
    ].filter(Boolean);
    return evidence.length ? [`Role ${label} ${name}. ${evidence.join(" ")}`] : [];
  });

  return [
    {
      id: "experience",
      title: "Identify Experience You Can Use",
      keywords: ["Work you did", "Evidence you can show", "What's missing"],
      paragraphs: [
        track === null ? hollandChapterCopy["en"].aiContext : englishContext[track],
        track === null ? hollandChapterCopy["en"].aiReport : "Read the full FermatMind Career94 report PDF I uploaded. If you can't open it, tell me which section to paste. When you rely on a result, name the chapter and the specific finding. Base judgments about what I can do on steps I took or results I can show.",
        `This week, I want to do the following. ${focus.action} My past example is [describe one task, the steps I owned, and the outcome or feedback].`,
        `The report lists ${pair} as starting points. Use any direction I have confirmed to help me choose experience to check in the next round. If I have not confirmed a role, organize my experience first and wait for me to name the role.`,
        "Start by asking up to three questions that could change your assessment. Then list the steps I took, the evidence I can provide and what's still missing. End with a short summary I can use in the next round. Mark missing figures, outcomes or feedback as information I still need to supply.",
      ],
    },
    {
      id: "compare",
      title: "Compare Two Career Options",
      keywords: ["Typical deliverables", "Transferable experience", "Entry gaps"],
      paragraphs: [
        `I want to compare ${pair}. My experience is [paste the round-one summary or describe a real deliverable]. My role information is [paste separate postings or interview notes for A and B, with identifying details removed]. If the titles match, keep A and B separate and ask which team each belongs to and how it divides the work.`,
        "The report examples below apply only to the corresponding default role. If I replace A or B, set aside that role's tasks, practice exercise and criteria. Use the new material I supply. If a role or its evidence is missing, list what we know and what I should ask. Leave gaps open and wait for the missing evidence before ranking the options.",
        ...notes,
        `If it applies to the actual work in these two roles, check this question from the report as well. ${focus.compareQuestion}`,
        "Use Chapter 5, “My Job Criteria.” For each role, list a regular deliverable, a step I can reuse, a key gap to address and the actual working conditions. Mark each item as stated in the material, a reasonable inference or still to verify. Suggest dropping a role only when the material confirms that it conflicts with a firm limit. End with one person and one precise question for each role, and tell me which answer could most change my choice.",
      ],
    },
    {
      id: "next-step",
      title: "Plan the Next Two Weeks",
      keywords: ["Main uncertainty", "Work you can check", "Continue or pause"],
      paragraphs: [
        `The report's starting points are ${pair}. Use the roles I confirmed and the materials from round two. I'm leaning toward [name a role or paste the round-two conclusion]. I can spend [time per week / budget]. The main thing I need to check is [one remaining question].`,
        `Start with one small sample that could answer my question. If the practice task for the confirmed role would help, use that task and its review criteria from round two. The report also suggests “${focus.artifact}” as another option. Explain whether it fits. If a fact about the job is missing, such as the shift schedule or an entry requirement, ask a recruiter or someone doing the work to verify it first.`,
        "Plan only two or three steps I can finish in two weeks. For each step, specify the materials, what I will make, who can review it and what counts as passing. Use public, fictional or authorized material. Say what evidence would support continuing, changing direction or pausing. If I have not confirmed a target role or available time, ask me before making the plan.",
      ],
    },
  ];
}

export function getLocalizedConversation(
  locale: Career94ReportLocale,
  track: Track | null,
  roles: readonly ConversationRole[],
  focus: ConversationFocus,
): readonly PromptRound[] {
  if (locale === "en") return englishPrompts(track, roles, focus);
  if (locale === "zh-TW") return traditionalPrompts(track, roles, focus);
  return careerConversationPrompts(track, roles, focus);
}
