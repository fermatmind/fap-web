export const labels = {
  D: "整理匹配",
  W: "起草制作",
  R: "分析复核",
  C: "沟通协商",
  F: "现场操作",
  S: "决定签字",
};
export type Form = keyof typeof labels;
export const forms = Object.keys(labels) as Form[];
export type Task = {
  id: string;
  title: string;
  kind: Form | "";
  weight: number;
  preset?: Form;
  aid?: string;
  human?: string;
  source?: string;
};
export type Answers = Record<number, number>;
export function portions(rows: Task[], other: number) {
  const total = rows.reduce((s, t) => s + t.weight, 0);
  return rows.map((r) => (r.weight / total) * (100 - Math.max(0, other)));
}
export function roundParts(v: number[]) {
  const a = v.map(Math.floor);
  const order = v
    .map((x, i) => ({ i, r: x - a[i] }))
    .sort((x, y) => y.r - x.r || x.i - y.i);
  for (const { i } of order.slice(
    0,
    Math.max(0, 100 - a.reduce((s, x) => s + x, 0)),
  ))
    a[i]++;
  return a;
}
export function adjust(
  rows: Task[],
  at: number,
  amount: number,
  other: number,
) {
  const v = portions(rows, other),
    left = 100 - Math.max(0, other) - amount;
  const rest = v.reduce((s, p, i) => (i === at ? s : s + p), 0);
  return rows.map((r, i) => ({
    ...r,
    weight:
      i === at
        ? amount
        : rest
          ? (v[i] * left) / rest
          : left / (rows.length - 1),
  }));
}
export function axes(w: number[], q: number[]) {
  const [d, a, r, c] = w,
    b = 0.9 * d + 0.85 * a + 0.65 * r + 0.3 * c,
    z = d + a + r + 0.3 * c;
  const f = 25 * q[3],
    j = (q.slice(4, 9).reduce((s, v) => s + v, 0) * 100) / 15;
  return [
    b * 0.6 + (0.4 * z * (q[0] + q[1] + q[2])) / 9,
    Math.min(100, Math.max(f, j) + 0.2 * Math.min(f, j)),
  ];
}
export function calculate(rows: Task[], u: number, input: Answers) {
  const parts = portions(rows, u);
  const w = forms.map((k) =>
    rows.reduce((s, t, i) => s + (t.kind === k ? parts[i] : 0), 0),
  );
  const raw = Array.from({ length: 9 }, (_, i) => input[i + 1] ?? 4);
  const low = axes(
    w,
    raw.map((n) => (n === 4 ? 0 : n)),
  );
  const upper = [...w];
  upper[0] += Math.max(0, u);
  const high = axes(
    upper,
    raw.map((n) => (n === 4 ? 3 : n)),
  );
  const conflicts: string[] = [];
  if (w[5] >= 25 - 1e-8 && raw[7] <= 1)
    conflicts.push(
      "至少四分之一的工时用于最终决定或签字，但你说通常只需自查或交给别人决定。",
    );
  if (raw[3] < 3 && w[4] >= 25 * (raw[3] + 1) - 1e-8)
    conflicts.push(
      "按任务分配估算的现场时间，高于你在现场工作题里选择的范围。",
    );
  if (w[3] >= 50 - 1e-8 && raw[6] <= 1)
    conflicts.push(
      "沟通占了至少一半时间，但你说主要只需确认事实。可以检查是否把整理记录也算成了协商。",
    );
  const point = !conflicts.length && u === 0 && !raw.includes(4);
  const range = !conflicts.length && u > -1 && u <= 20 && !point;
  const near = low.some((n) => Math.abs(n - 50) <= 5);
  const type = point
    ? near
      ? "分工接近分界"
      : [
          "从小步骤试起",
          "人主导 · 工具辅助",
          "常规步骤优先变化",
          "人机协作 · 关键判断在你",
        ][+(low[0] >= 50) * 2 + +(low[1] >= 50)]
    : range
      ? "部分覆盖 · 区间估计"
      : "先看任务分工";
  const ready = [14, 15, 16].map((id) => {
    const x = input[id];
    return id === 16 ? (x === 4 ? null : x) : x === 0 ? null : x - 1;
  });
  return { w, parts, low, high, conflicts, point, range, near, type, ready };
}
const scale = [
  "不足四分之一",
  "四分之一至不足一半",
  "一半至不足四分之三",
  "至少四分之三",
  "说不清",
];
export const questions: [string, string[]][] = [
  ["", []],
  ["有多少工时，你只需换材料或对象，就能照原来的步骤做？", scale],
  ["有多少工时，所需信息已是软件能直接读取的电子资料？", scale],
  ["有多少工时，开始前就有清单、范例或测试能判断成果是否合格？", scale],
  [
    "有多少工时，即使资料齐全，你仍必须亲自到场操作、处理实物或提供现场服务？",
    scale,
  ],
  [
    "同事拿到完整说明，还需要什么才能做到你平时的交付水平？",
    [
      "照说明就能做",
      "看几个例子",
      "熟悉客户或业务背景",
      "长期实践积累的判断",
      "难判断",
    ],
  ],
  [
    "有多少工作需要处理规则没覆盖的例外？",
    ["几乎没有", "少数", "约一半", "大部分", "说不清"],
  ],
  [
    "完成工作有多依赖信任、协商或争取同意？",
    [
      "几乎不需要",
      "主要确认事实",
      "经常协调立场",
      "建立信任或谈成共识就是主要成果",
      "说不清",
    ],
  ],
  [
    "日常成果通常由你负责到哪一步？",
    [
      "按要求做，别人决定",
      "独立完成并自查",
      "负责取舍、验收或客户承诺",
      "最终签字或正式批准",
      "不确定",
    ],
  ],
  [
    "如果重要差错漏过检查，实际可能造成的最严重后果是什么？",
    [
      "易改，影响小",
      "返工或延期",
      "明显损失、投诉或关键误判",
      "严重人身、权益、合规或不可逆影响",
      "不确定",
    ],
  ],
  [
    "最近半年，新人借助 AI 完成核心交付，还需要资深人员帮多少？",
    [
      "已能独立完成原需资深人员的交付",
      "需要的指导变少",
      "只是准备更快，判断没变",
      "反而需要更多纠错",
      "无可比实例",
    ],
  ],
  [
    "团队提高效率后，省下的时间去了哪里？",
    [
      "减少同类工时、外包或补员",
      "接更多同类任务",
      "转向更复杂服务或质量提升",
      "安排未变",
      "未提速或不清楚",
    ],
  ],
  [
    "工作材料可以在什么条件下交给 AI？",
    [
      "可在批准工具内使用",
      "只限指定环境或部分材料",
      "仅虚构练习",
      "明确禁用",
      "规定不明",
    ],
  ],
  [
    "你的工作环境中，AI 已经用到哪一步？",
    [
      "团队尚未使用",
      "在评估或试点",
      "有固定流程且有人核验",
      "部分自动执行，人处理例外",
      "我独立接单或单岗工作",
      "刚入职或不清楚",
    ],
  ],
  [
    "最近一个周期，你把 AI 用到了哪一步？",
    [
      "没有机会或权限",
      "有条件但没试",
      "零散试过",
      "固定用于某一步并复核",
      "重排过流程并对比总耗时与质量",
    ],
  ],
  [
    "最近一次 AI 给出看似合理的结果，你怎样查错？",
    [
      "没有实例",
      "直接使用或只看表达",
      "让 AI 自查或大致浏览",
      "核对原始材料、独立测试或找人确认",
      "还用已知反例测试并记录漏错",
    ],
  ],
  [
    "过去三个月，你为承担更复杂的职责实际做了什么？",
    [
      "尚无方向",
      "已选定想练的职责",
      "已跟做、练习或获得反馈",
      "已独立交付并能举例",
      "暂无机会",
    ],
  ],
];
export function branch(a: Answers) {
  return a[13] === 4 ? "独立" : a[13] === 0 || a[13] === 5 ? "外部" : "团队";
}
export function getQuestion(id: number, a: Answers, native?:import("./i18n").JobCopy): [string, string[]] {
  if (native) {
    const variant = branch(a);
    const specific = (id === 10 || id === 11) && variant !== "团队";
    const item = native.overrides[variant]?.[id] ?? (specific ? undefined : native.questions[id]);
    if (!item?.[0]?.trim() || item[1].length !== getQuestion(id,a)[1].length || item[1].some(label=>!label.trim())) {
      throw new Error("MISSING_JOB_QUESTION");
    }
    return item;
  }
  if (branch(a) === "独立") {
    if (id === 10)
      return [
        "最近半年，同类客户现在会把原来委托你的哪部分工作自己做？",
        [
          "核心成品也能自做",
          "自己做部分，仍找我核验",
          "只准备材料",
          "仍委托全程或增加复核",
          "没有同类项目可比",
        ],
      ];
    if (id === 11)
      return [
        "同类项目的客户需求怎么变？",
        [
          "同类委托减少或范围缩小",
          "同类订单增加",
          "更多复杂委托或审核",
          "没变",
          "没有足够证据",
        ],
      ];
  }
  if (branch(a) === "外部") {
    if (id === 10)
      return [
        "比较近半年亲眼看过的同类招聘或项目要求，哪项变化最明显？",
        [
          "原需资深者交付的工作开始接受初级人员",
          "初级可做更多，仍需复核",
          "新增 AI 工具要求，责任不变",
          "更看重经验和审核",
          "没有可比记录",
        ],
      ];
    if (id === 11)
      return [
        "同类职位或订单的工作范围怎么变？",
        [
          "执行任务减少或合并",
          "同期交付量增加",
          "增加判断、沟通或验收",
          "无明显变化",
          "难判断",
        ],
      ];
  }
  return questions[id];
}
export const order = (a: Answers) => [
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  13,
  10,
  ...(branch(a) !== "团队" && a[10] === 4 ? [] : [11]),
  12,
  14,
  15,
  16,
];
export function answer(a: Answers, id: number, n: number) {
  const next = { ...a, [id]: n };
  if (id === 13 && a[id] !== n) {
    delete next[10];
    delete next[11];
  }
  if (!order(next).includes(11)) delete next[11];
  return next;
}
