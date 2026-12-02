import evidence from "./role-evidence.zh-TW.json";
import map from "./role-map.zh-TW.json";
import { getReportAuthoredRoleTrial } from "./localizedRoleCopy";

type Evidence = {
  task?: string;
  trial?: string;
  check?: string;
  tradeoff?: string;
  skills: string[];
  reference?: { revisit: string; deskCheck?: string };
  fallbackRequirement?: string;
  questions?: string[];
};

const entries: Readonly<Record<string, Evidence>> = evidence;

export function getTraditionalRoleEvidence(slug: string) {
  if (!Object.prototype.hasOwnProperty.call(entries, slug)) throw new Error(`Missing Traditional Career94 role evidence: ${slug}`);
  const entry = entries[slug];
  const authored = getReportAuthoredRoleTrial("zh-TW", slug);
  const trial = authored?.trial ?? entry.trial;
  if (!trial) throw new Error(`Missing Traditional Career94 role trial: ${slug}`);
  return { ...entry, trial, check: authored?.check ?? entry.check };
}

export function getTraditionalRoleAngle(id: string, slug: string): string | undefined {
  const byProfile: Readonly<Record<string, Readonly<Partial<Record<string, string>>>>> = map.profileAngles;
  return byProfile[id]?.[slug];
}

export function getTraditionalReferenceQuestion(slug: string): string | undefined {
  const questions: Readonly<Partial<Record<string, string>>> = map.references;
  return questions[slug];
}

const traditionalCategories: Readonly<Record<string, string>> = {
  "本科·理学": "本科·理學",
  "本科·管理学": "本科·管理學",
  "高职·财经商贸大类": "高職·財經商貿大類",
  "本科·艺术学": "本科·藝術學",
  "高职·文化艺术大类": "高職·文化藝術大類",
  "本科·经济学": "本科·經濟學",
  "本科·医学": "本科·醫學",
  "高职·医药卫生大类": "高職·醫藥衛生大類",
  "本科·工学": "本科·工學",
  "高职·装备制造大类": "高職·裝備製造大類",
  "高职·交通运输大类": "高職·交通運輸大類",
  "本科·文学": "本科·文學",
  "高职·新闻传播大类": "高職·新聞傳播大類",
  "高职·农林牧渔大类": "高職·農林牧漁大類",
  "本科·农学": "本科·農學",
  "本科·历史学": "本科·歷史學",
  "高职·土木建筑大类": "高職·土木建築大類",
  "本科·法学": "本科·法學",
  "高职·公安与司法大类": "高職·公安與司法大類",
  "高职·教育与体育大类": "高職·教育與體育大類",
  "本科·教育学": "本科·教育學",
  "高职·旅游大类": "高職·旅遊大類",
  "高职·公共管理与服务大类": "高職·公共管理與服務大類",
  "高职·生物与化工大类": "高職·生物與化工大類",
  "高职·食品药品与粮食大类": "高職·食品藥品與糧食大類",
  "高职·电子与信息大类": "高職·電子與資訊大類",
  "高职·轻工纺织大类": "高職·輕工紡織大類",
  "高职·资源环境与安全大类": "高職·資源環境與安全大類",
  "高职·能源动力与材料大类": "高職·能源動力與材料大類",
  "高职·水利大类": "高職·水利大類",
  "本科·交叉学科": "本科·交叉學科",
  "本科·哲学": "本科·哲學",
};

export function getTraditionalRoleCategory(category: string) {
  if (!Object.prototype.hasOwnProperty.call(traditionalCategories, category)) throw new Error(`Missing Traditional Career94 category: ${category}`);
  return traditionalCategories[category];
}

export function getTraditionalRoleWarning(warning: string, deskCheck?: string) {
  if (warning.startsWith("你偏向案头处理")) {
    return deskCheck ?? "你比較喜歡在固定位置工作。檔案提到設備操作或現場任務，先問清楚一般一週會有多少這類工作。";
  }
  if (warning.startsWith("你更愿意多点走动")) {
    return "你比較喜歡有機會走動。這類成果多半在辦公桌前完成，先問清楚是否長時間待在固定位置。";
  }
  if (warning.startsWith("你更偏向后台交付")) {
    return "你比較喜歡在幕後完成工作。先確認和客戶、民眾或外部合作夥伴溝通的時間占比，以及由誰負責。";
  }
  throw new Error("Unrecognized Career94 work warning");
}
