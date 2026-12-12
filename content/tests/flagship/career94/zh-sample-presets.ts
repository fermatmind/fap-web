export const axisLabels = {
  R: ["动手实操", "现实"],
  I: ["研究思考", "研究"],
  A: ["创意表达", "艺术"],
  S: ["帮助他人", "社会"],
  E: ["组织推动", "企业"],
  C: ["规则整理", "常规"],
} as const;

export const samples = [
  {
    label: "研创分析向",
    interest: "研究×现实",
    scores: [["I", 93], ["R", 82], ["C", 71], ["A", 61], ["E", 46], ["S", 39]],
    candidates: [["工业工程师", "估算生产成本与变更影响"], ["运筹分析师", "梳理目标约束与评价指标"]],
    style: ["低任务切换", "高方法自由度"],
    conditions: ["看重工时可预期", "不接受固定夜班"],
  },
  {
    label: "组织协作向",
    interest: "企业×社会",
    scores: [["E", 93], ["S", 86], ["C", 75], ["I", 57], ["A", 46], ["R", 39]],
    candidates: [["培训与发展经理", "规划并统筹员工培训"], ["人力资源经理", "协调劳资沟通与制度执行"]],
    style: ["高频对外沟通", "多方协作推进"],
    conditions: ["看重清晰晋升路径", "可考虑频繁过夜出差"],
  },
  {
    label: "设计造物向",
    interest: "艺术×研究",
    scores: [["A", 93], ["I", 86], ["R", 75], ["E", 54], ["S", 46], ["C", 39]],
    candidates: [["工业设计师", "绘制产品草图并验证原型"], ["平面设计师", "设计版式并核对交付文件"]],
    style: ["自主选择工作方法", "中等协作频率"],
    conditions: ["看重可见工作成效", "看重学习支持"],
  },
] as const;

export const zhHeroSample = {
  locale: "zh", axisLabels, samples,
  labels: {
    title: "结果样例",
    switcher: "切换虚构结果样例",
    interest: "兴趣底色：",
    code: "三字代码",
    fiction: "虚构示例",
    free: "免费基础可见",
    candidates: "初步候选方向",
    top: "核心活动兴趣 Top 3",
    remaining: "其余三维：",
    deep: "深度报告展开（可选）",
    filter: "候选按活动兴趣筛选",
    style: "工作方式偏好",
    conditions: "必核条件与底线",
  },
} as const;
