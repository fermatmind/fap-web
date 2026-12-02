import profiles from "./choice-profile-cases.zh-CN.json";

export const choiceSections = [
  { key: "pressure", title: "工作一忙，实际要多投入多少时间？" },
  { key: "team", title: "岗位名称相同，实际能负责到哪一步？" },
  { key: "cost", title: "到第一次独立交付，要投入多少？" },
] as const;

export function getChoiceProfile(id: string) {
  if (!Object.prototype.hasOwnProperty.call(profiles, id)) throw new Error(`Missing Career94 choice profile: ${id}`);
  return profiles[id as keyof typeof profiles];
}

export const incomeCheck = "先用能确认的固定到手收入核对过渡期的必要开支。浮动收入先单列，结算时间还不清楚时，把这一项留待确认。";
