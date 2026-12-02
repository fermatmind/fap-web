import profiles from "./environment-profile-scenes.zh-CN.json";
import { band, type Answers94, type ConditionId, type StyleId } from "@/components/career/result-v2/model";

export type EnvironmentProfile = {
  title: string;
  scene: string;
  styles: Readonly<Record<StyleId, string>>;
  conditions: Readonly<Record<ConditionId, string>>;
};

export function getEnvironmentProfile(id: string): EnvironmentProfile {
  if (!Object.prototype.hasOwnProperty.call(profiles, id)) throw new Error(`Missing Career94 environment profile: ${id}`);
  return profiles[id as keyof typeof profiles];
}

type EnvironmentGuidance = {
  thrive_env: string;
  friction_trigger: string;
  micro_adjustment: string;
};

type RhythmReading = Record<"low" | "high", EnvironmentGuidance & { slider_note: string }> & {
  neutral: { slider_note: string; flex_guidance: EnvironmentGuidance };
};

export const workRhythms = {
  coordination: {
    low: {
      slider_note: "拿到分工和交接时点之后，你可能更愿意把负责的一段做完，再拿成果和同事一起核对。",
      thrive_env: "交接时讲清输入、完成标准和下次碰头的时间，之后你就能顺着自己的思路把一段做到底。",
      friction_trigger: "同一个进度要在群里、会上和私聊里分别重讲，回来还得从头找刚才做到哪。",
      micro_adjustment: "和同伴约一个固定对齐时间，把零散更新放进同一条简短记录。",
    },
    neutral: {
      slider_note: "如果自己能决定的部分已经说清，你可以分头做，也可以在一个决定会改变彼此成果时及时合流。",
      flex_guidance: {
        thrive_env: "任务开始时知道哪些能自己定，也知道在哪个节点会有人一起作决定。",
        friction_trigger: "同一段交付刚交给你独立负责，半路又临时加人改方向，原来定下的责任也得重谈。",
        micro_adjustment: "在任务说明里加一行，写清哪一步先各自做，哪一步必须会合。",
      },
    },
    high: {
      slider_note: "两个人的做法会互相影响时，你可能更希望边推进边核对，避免做完才知道标准没对齐。",
      thrive_env: "做到有分歧的地方，可以拉上相关的人同看一个版本，当面定下做法，再各自接回自己的工作。",
      friction_trigger: "关键答复迟迟没到，两边各按不同假设往前做，直到合并时才发现成果接不起来。",
      micro_adjustment: "挑一个最容易等回复的节点，和相关的人先约一场只核这一件事的短会。",
    },
  },
  method_discretion: {
    low: {
      slider_note: "第一次做一类交付时，你可能更愿意先照合格样例和检查顺序走一遍，再问哪些例外可以调整。",
      thrive_env: "接到一类常做的任务时，有现成样例可对照，也知道在什么情况下应停下来请人判断。",
      friction_trigger: "同一种做法昨天通过、今天被退回，交付的人查不到变更版本，也没人能说明哪条标准算数。",
      micro_adjustment: "把最常有分歧的一步连同两个样例交给验收人，请他标出通过的依据。",
    },
    neutral: {
      slider_note: "当旧流程能走通时可以照做，遇到例外时也愿意试另一种办法，只要验收要求仍然清楚。",
      flex_guidance: {
        thrive_env: "常规交付有可参考的做法，遇到新情形可以先做小样，再请相关的人确认能否改用。",
        friction_trigger: "开始时被要求自己想办法，做完才被告知必须照一套没公开的流程，只好整段重做。",
        micro_adjustment: "开工前区分一条不能变的标准和一处可以自行尝试的做法。",
      },
    },
    high: {
      slider_note: "接到需要复核的报表时，你可能想先对齐口径和交付时间，再自己选工具和查证顺序。",
      thrive_env: "目标和哪些条件不能动说得清楚，碰到卡点时，你有机会改一个条件做小范围测试。",
      friction_trigger: "旧工具已连续交不出需要的结果，你又得逐级报批才能试替代做法，返工只能一轮轮继续。",
      micro_adjustment: "提一个范围小、可恢复原状的试法，同时写明什么时候按原办法继续。",
    },
  },
  task_switching: {
    low: {
      slider_note: "线索散在多份记录里时，你可能想留一段连续时间查到一个可说明的结论，再切换到下一件事。",
      thrive_env: "写方案、调试或复核复杂材料时，可以在一段时间里把线索看完，留下一个能交给同伴检查的版本再去接别的事。",
      friction_trigger: "刚把前后记录对上，就被临时消息拉去处理另一件事，回来还得重找资料，连已经核过的部分也容易再查一遍。",
      micro_adjustment: "和同伴约一段专注时间，只保留一个真正紧急的入口，其余请求到约定时间一起看。",
    },
    neutral: {
      slider_note: "只要急件由谁判断、原交付能延到什么时候说得清，你可以专注一段，也可以中间换手。",
      flex_guidance: {
        thrive_env: "知道什么必须先做、什么可以等，手头任务停在可接续的位置时，切去帮忙也比较从容。",
        friction_trigger: "每个新请求都说要立刻做，又没人说明原任务何时接着做，几次切换下来，好几件事都停在半路。",
        micro_adjustment: "接到插单时先记下原任务做到哪，再请发起人确认哪件先做、哪件往后放。",
      },
    },
    high: {
      slider_note: "一件事在等资料时，你可能愿意先推进另一件，并在切换前记下回来要查的下一步。",
      thrive_env: "等一份反馈或一个运行结果的时候，可以转去完善另一项交付，得到答复后再回到原来的检查点。",
      friction_trigger: "几条线的资料已经齐了，却都要等同一个人逐件放行，明明有事可推进，最后只能堆在等待队列里。",
      micro_adjustment: "给手上的任务分别标出下一步和卡住的依赖，选一件能独立结束的先交付。",
    },
  },
  external_contact: {
    low: {
      slider_note: "收到含糊的反馈时，你可能更愿意先在内部把发生的事整理清楚，由固定对接人回应，必要时再补充细节。",
      thrive_env: "你能在后台核材料、做方案或处理异常，把结论和可答复的边界写清，由熟悉来龙去脉的同伴接续对外沟通。",
      friction_trigger: "支持渠道没有轮值，咨询和催办整天都直接找你，真正需要完整注意力的交付到下班前仍没机会动手。",
      micro_adjustment: "约定一个集中答疑的时段，把可直接回答和必须由你核实的问题分开交接。",
    },
    neutral: {
      slider_note: "一般情况可以先在内部核对，遇到层层转述会说错的要求，也可以直接找使用者确认。",
      flex_guidance: {
        thrive_env: "一般事项可以书面处理，遇到容易说岔的部分，再约当事人做一次有议题的交流。",
        friction_trigger: "临时被叫去代表团队答复，回来才发现承诺范围没对齐，接下来的时间都花在解释和改口上。",
        micro_adjustment: "参与对外沟通前先确认这次要问清什么、哪几项可以当场答应。",
      },
    },
    high: {
      slider_note: "听到用户说某个环节不好用，你可能更愿意直接问他当时做了什么、在哪一步停住。",
      thrive_env: "做出初稿后能和使用者同看一份材料，你问具体情形，对方举例，团队可以拿着真实反馈继续改。",
      friction_trigger: "一个请求转过几手，只剩一句客户不满意，连发生在哪个环节都说不清，改完也等不到对方确认。",
      micro_adjustment: "请对接同伴带你参加一次简短回访，现场只核一处争议和对方认可的结果。",
    },
  },
  physical_activity: {
    low: {
      slider_note: "你可能希望把资料和记录放在固定位置，需要核实尺寸、样品或现场做法时再离开工位。",
      thrive_env: "资料、工具和屏幕都在伸手能用的位置，查到确实需要去现场的疑点，再带着问题过去确认。",
      friction_trigger: "一天被临时取件、巡查和搬移安排切碎，坐下来时还得重新打开资料、恢复原来的工作状态。",
      micro_adjustment: "把需要离开工位的事项按地点凑成一趟，给回到桌面的工作留一段连续时间。",
    },
    neutral: {
      slider_note: "遇到纸面说不清的问题可以到场查一遍，剩下的分析和记录可以回到固定工位完成。",
      flex_guidance: {
        thrive_env: "现场核对和桌面整理各有留出的时间，走动回来就能把观察补进同一份记录。",
        friction_trigger: "刚摆好工具就被叫去另一处，回来又找不到刚才的样品或记录，来回跑了几趟仍没有完成核对。",
        micro_adjustment: "离开工作点前顺手记一个待核问题和取用物件，回来直接从标记处接上。",
      },
    },
    high: {
      slider_note: "有些问题在记录上看不见，你可能更愿意实际走到受影响的工作点，确认当时怎样使用设备或材料。",
      thrive_env: "查现场状况、试一件工具、回桌上记结果可以穿插进行，每次移动都有要验证的事。",
      friction_trigger: "一整段时间只能通过转述处理现场问题，明明要看实际位置或操作才能判断，却一直排不上核对机会。",
      micro_adjustment: "挑一个仅看材料解释不清的问题，约一次有明确观察目标的短现场核对。",
    },
  },
} satisfies Record<StyleId, RhythmReading>;

export const missingWorkStyle = {
  label: "未计分",
  slider_note: "这一轴暂时未计分，可用一次真实分工观察自己愿意怎样接手，之后再回来对照。",
  guidance: {
    thrive_env: "方式信息暂时不足，可以先留意哪种分工让你做完一段任务后还有余力。",
    friction_trigger: "目前还不能从答卷定位触发点，可以从最近一次卡住时先记录发生了什么。",
    micro_adjustment: "挑一项已经在做的任务，结束后记一笔哪一步最顺、哪一步最费力。",
  },
};

export const workConditions = {
  predictable_hours: {
    high: "拿最近一周排班和最近一次临时变动一起看，记录通常提前几天确认以及谁通知。加班之后能否恢复原排班，也会影响你能不能安排自己的时间。",
    tradeoff: "如果偶尔赶进度可以接受，先问高峰是否有起止时间、后来有没有补休，再看它有没有变成固定安排。",
  },
  learning_support: {
    high: "请团队说说上一位新人第一次交付的经过，谁示范、谁复核、反馈隔了多久。这些具体安排比一句有培训更容易比较。",
    tradeoff: "可以独立学一部分时，把最需要反馈的一步单独问清，比如第一次交付退回来时能找谁说明原因。",
  },
  visible_benefit: {
    high: "请对方举一份有人实际使用的成果，问交出去后用什么反馈判断问题是否解决。这样可以看见你负责的工作和结果怎么连在一起。",
    tradeoff: "最终影响暂时看不到时，至少核对交付有没有被采用、验收的人会不会回消息，两边都看不见就先记作待确认。",
  },
  stable_income: {
    high: "用实际发放记录分开核对固定收入、浮动规则和预计到账时间，再看确认得到的部分能否覆盖必要开支。",
    tradeoff: "如果允许短期收入起伏，可以先按较低的一种情况估算固定开支，再留出一次款项晚到时仍能运转的余量。",
  },
  advancement_path: {
    high: "问最近一次有人扩大职责的具体例子，他交出了什么、谁评价、多久能进入下一次评审。岗位级别只是这件事的一部分。",
    tradeoff: "暂时不急着升职也可以观察做完一项关键交付后是否能接到更完整的任务，单纯增加件数和扩大职责需要分别记录。",
  },
  flexible_location: {
    high: "用一个正常周核对要到场的天数、地点及通知时间。获准偶尔异地和可以提前安排整周出行，是两种不同的灵活性。",
    tradeoff: "如果固定到场可以接受，按往返时间核一下实际成本，再问临时加到场次数由谁提前确认。",
  },
} satisfies Record<ConditionId, { high: string; tradeoff: string }>;

export const conditionBalance = {
  many: "如果几项条件都重要，先为最影响你的一项写出可接受的最低安排，其余逐项看能换来什么。明确拒绝的安排以你在处境题里的选择为准。",
  priorities: "拿同样的问题向两个团队各问一次，并记下具体答复和出处。只有口头说可以协调的地方，可以先留待核实。",
  exploratory: "如果答卷里没有特别靠前的条件，可以先比较一周实际怎么过，再记录哪项安排最容易改变你的决定。",
};

export const missingWorkCondition = {
  label: "未计分",
  note: "这项暂时没有足够作答，可以遇到实际安排时再判断它有多重要。",
};

export const workSchedule = {
  night_shifts: { accept: "可考虑定期夜班", cannot: "不接受定期夜班", missing: "定期夜班 · 未作答，待确认" },
  travel: { accept: "可考虑频繁过夜出差", cannot: "不接受频繁过夜出差", missing: "频繁过夜出差 · 未作答，待确认" },
};

export const workflowByStyle = {
  coordination: {
    low: "约清每人负责的部分和合看结果的时间，你可以先完成自己的一段。",
    neutral: "可以先分头处理能独立完成的部分，遇到会改变彼此交付的决定时再一起核对。",
    high: "可以约一个容易交换发现的方式，边做边对齐会影响同伴的变动。",
  },
  method_discretion: {
    low: "先找已有说明或合格的样例，按同一标准完成一遍，把例外单独留下。",
    neutral: "常见部分可以沿用现成做法，出现例外时先确认可以调整到什么范围。",
    high: "对齐成果和验收要求后，可以自己选择先试哪一种做法，保留比较结果。",
  },
  task_switching: {
    low: "留一段完整时间把关键步骤做到可复核，临时任务先由一人判断是否需要打断。",
    neutral: "做得动时先交完一小段，等别人回复时可以接别的事，并标下原任务的下一步。",
    high: "一项在等条件时可以暂切到另一项，换回之前先看自己留下的进度和待核事项。",
  },
} as const;

type WorkflowBand = "low" | "neutral" | "high";
type WorkflowCopy = {
  byStyle: Record<"coordination" | "method_discretion" | "task_switching", Record<WorkflowBand, string>>;
  start: string;
  work: string;
  handoff: string;
  handoffNote: string;
  join: string;
};

export const simplifiedWorkflow = {
  byStyle: workflowByStyle,
  start: "接手",
  work: "推进",
  handoff: "交接",
  handoffNote: "交接时说清交了哪一版、还有哪项需要确认，以及下一步由谁复核。",
  join: "",
} satisfies WorkflowCopy;

export function teamWorkflow(style: Answers94["style"], copy: WorkflowCopy = simplifiedWorkflow) {
  const { coordination, method_discretion: method, task_switching: switching } = style;
  if (coordination == null || method == null || switching == null) return null;
  const [coordinationBand, methodBand, switchingBand] = [band(coordination), band(method), band(switching)] as const;
  if ([coordinationBand, methodBand, switchingBand].every(level => level === "neutral")) return null;
  return [
    { label: copy.start, text: copy.byStyle.coordination[coordinationBand] },
    { label: copy.work, text: [copy.byStyle.task_switching[switchingBand], copy.byStyle.method_discretion[methodBand]].join(copy.join) },
    { label: copy.handoff, text: copy.handoffNote },
  ];
}
