import { hollandChapterCopy } from "./hollandChapterCopy";
import type { Track } from "@/components/career/result-v2/model";
import { getConversationCandidates, type ConversationFocus, type ConversationRole } from "./conversationRoles";

export const actionPlanPeriods = [
  ["week", "本周"],
  ["month", "本月"],
  ["quarter", "未来 3 个月"],
  ["halfYear", "未来 6 个月"],
  ["year", "未来 12 个月"],
  ["ongoing", "持续进行"],
  ["annual", "年度回顾"],
] as const;

export const actionPlanStart = {
  S: "从作业、社团或实习里选材料。没有旧作品就用手边材料做一份。",
  G: "从近期交付里选一件职责清楚的事。手头项目不方便试，可以另做小样。",
  T: "可拿一两份真实招聘说明对照。已有成果能复用就先用，缺材料时再做一个小样。",
} satisfies Record<Track, string>;

const conversationContext = {
  S: "我正在选专业、实习或第一份工作。请从课程、社团、实习或个人项目里找证据。",
  G: "我想在原领域继续发展。请从近期交付里找证据，区分我亲自作出的判断和团队共同完成的结果。",
  T: "我在比较新的职业方向。请从一项以前做过的工作或项目里找可以迁移的经验。",
} satisfies Record<Track, string>;

export function careerConversationPrompts(track: Track | null, roles: readonly ConversationRole[], focus: ConversationFocus) {
  const candidates = getConversationCandidates(roles).map(({ label, role }) => ({
    label, role, name: role ? `「${role.name}」` : `［填写方向 ${label}］`,
  }));
  const pair = candidates.map(({ label, name }) => `岗位 ${label} ${name}`).join(" 和 ");
  const roleNotes = candidates.flatMap(({ label, name, role }) => {
    if (!role) return [`岗位 ${label} 尚未填写。请问我想比较哪个岗位，并请我补上相关招聘说明或访谈记录。`];
    const notes = [
      role.task && `报告里的典型任务是「${role.task}」`,
      role.trial && `可参考的试做是「${role.trial}」`,
      role.trial && role.check && `完成后可这样核对。「${role.check}」`,
    ].filter(Boolean);
    return notes.length ? [`岗位 ${label} ${name}。${notes.join(" ")}`] : [];
  });

  return [
    {
      id: "experience",
      title: "梳理能带走的经验",
      keywords: ["实际任务", "可展示成果", "证据缺口"],
      paragraphs: [
        track === null ? hollandChapterCopy.zh.aiContext : conversationContext[track],
        track === null ? hollandChapterCopy.zh.aiReport : "请先阅读我上传的费马 Career94 完整报告 PDF。如果读不了，请告诉我需要粘贴哪一章的内容。引用报告时，请指出章节和具体结果。判断我能做什么时，请对应我做过的步骤或能展示的成果。",
        `本周我想做这件事。${focus.action}我亲手做过的事是［填一件事、我负责的步骤、成果或反馈］。`,
        `报告暂列 ${pair}。请用已确认的方向帮我挑出值得带到下一轮核对的经历。方向还没填时，先整理经历，等我确认岗位再对照。`,
        "最多先问三个会改变判断的问题。然后分别列出我做过的步骤、能提供的证据和仍缺的证据，最后给我一段可带到下一轮的摘要。没有数字、成果或反馈时，标为待补。",
      ],
    },
    {
      id: "compare",
      title: "对比两个职业方向",
      keywords: ["典型交付", "可复用经验", "入门差距"],
      paragraphs: [
        `我想比较 ${pair}。我的经历是［贴上第一轮摘要，或填一项真实成果］。岗位资料是［分别贴 A、B 的去标识招聘说明或访谈记录］。同名岗位请按 A、B 分开，分别补充团队和实际分工。`,
        "下面的档案线索只用于对应的默认岗位。若我换掉 A 或 B，请停用被替换岗位的任务、试做和核对标准，改用我提供的新资料。缺一个岗位或缺资料时，先列已有证据和具体追问，保留空白项，等补齐再排序。",
        ...roleNotes,
        `如果与这两个岗位的实际职责有关，可以顺带核实报告中的这个问题。${focus.compareQuestion}`,
        "按报告第 05 章「我的选岗标准」分岗位列出一项经常交付的成果、我能复用的一步、关键入门差距和实际工作条件。逐项标明是资料写明、合理推测还是待核实。只有资料明确证实岗位触及底线时才建议划掉。最后各给一个值得问的人和一个具体问题，指出哪条答案最可能改变选择。",
      ],
    },
    {
      id: "next-step",
      title: "定下未来两周的行动",
      keywords: ["关键疑问", "可验收成果", "继续或暂缓"],
      paragraphs: [
        `报告默认是 ${pair}。本轮以我最终确认的岗位和第二轮用到的资料为准。我目前倾向［填岗位或贴上第二轮结论］，能投入［每周时间／可用预算］，最想核实的是［填一条仍不确定的事］。`,
        `请优先安排能回答关键疑问的一项小样。若岗位对应的试做可以验证这个疑问，就用第二轮中该岗位的试做和核对标准。画像计划的「${focus.artifact}」也可作为备选，先说明它是否合适。若缺招聘事实，例如排班或入门要求，优先找招聘负责人或从业者核实。`,
        "两周内只安排两到三步。逐步写清材料、交付物、谁能复核及怎样算通过。使用公开、虚构或已获授权的材料。写出继续、改方向和暂缓各需要什么证据。若连目标岗位或可用时间都未确认，先问清再定计划。",
      ],
    },
  ] as const;
}

export const protectedActionCopy = {
  reflection: [
    "如果今天有余力，挑一件最近做完的小事，记下哪一步顺手、哪一步费力。",
    "只写一个可能减轻负担的办法，例如把同一件事拆短，或请熟悉的人陪着做一遍。",
    "记到这里就可以停，今天也可以只休息，等状态稳定后再看要不要继续。",
  ],
  support: "如果这段时间不容易自己梳理，可以请信任的人一起看，或约生涯咨询师谈谈眼下最需要的支持。",
};
