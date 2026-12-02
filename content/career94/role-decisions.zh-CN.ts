import type { Direction } from "@/components/career/result-v2/model";
import copy from "./role-map.zh-CN.json";

type RoleTrial = { trial: string; check: string };
export const roleTrials: Readonly<Partial<Record<string, RoleTrial>>> = copy.trials;
export const roleReferenceQuestions: Readonly<Partial<Record<string, string>>> = copy.references;

export function getRoleReadingEvidence(job: Direction) {
  const notes = job.reading?.notes;
  const authoredTrial = job.recommendation ? roleTrials[job.slug] : undefined;
  return {
    task: job.recommendation?.basis?.trim() || notes?.rewarding?.trim() || job.reading?.daily?.trim(),
    trial: authoredTrial?.trial || notes?.trialInstruction?.trim() || job.trial.instruction.trim(),
    check: authoredTrial?.check || notes?.check?.trim() || job.trial.reflection.trim(),
  };
}

export function getRoleProfileAngles(id: string): Readonly<Partial<Record<string, string>>> {
  if (!Object.prototype.hasOwnProperty.call(copy.profileAngles, id)) throw new Error(`Missing Career94 role map for ${id}`);
  return copy.profileAngles[id as keyof typeof copy.profileAngles];
}

type RoleDecisionCopy = { tradeoff: string } | { revisit: string; deskCheck?: string };

export const roleDecisionCopy: Readonly<Partial<Record<string, RoleDecisionCopy>>> = {
  "computer-systems-analysts": {
    tradeoff: "做分析的时间和对齐需求的时间要一起看。需求有争议时，你可能要反复找人确认规则。有些同名岗位主要做跨组协调和追进度，独立拆解问题只是其中一部分。",
  },
  "web-developers": {
    tradeoff: "看得见的变化背后，是写代码、复现偶发问题和维护旧页面。真正值得分辨的是，做出新界面让你有兴趣，还是连把它调稳、让它在不同设备上都能用，也会让你愿意投入。",
  },
  "network-and-computer-systems-administrators": {
    tradeoff: "系统平稳时，工作里也有例行巡检和备份核验。出故障时，正在做的事可能要先放下。喜欢追查原因的人，还要看自己是否愿意接受这种随故障变化的节奏。",
  },
  "civil-engineers": {
    revisit: "有对口工程基础，再区分岗位主要做设计计算还是驻场核查，同时问清签署职责由谁承担。",
    deskCheck: "如果想以案头工作为主，确认项目是否要求固定驻场，以及现场核查由谁负责。",
  },
  "conservation-scientists": {
    revisit: "愿意参与野外调查或长期监测，再看团队能否把外业和案头分析分开承担。",
    deskCheck: "如果想以案头分析为主，确认你是否需要亲自采集样地数据，以及野外调查集中在哪些季节。",
  },
  "computer-and-information-research-scientists": {
    revisit: "有研究训练或实验作品可展示，再核对招聘对学科背景、实验设计和原型评估的要求。",
  },
  "aerospace-engineers": {
    revisit: "有相关学科基础，再确定目标团队做气动、结构还是控制，同时核对案头计算和设备验证的分工。",
    deskCheck: "如果想以案头工作为主，确认你是否需要参与试验值守，还是主要负责计算和解释结果。",
  },
};
