// Public guide copy only. The questionnaire, result engine and protected editions keep their source data.
export function publicGuideCopy(slug: string, locale: string, id: string) {
  if (slug !== "disc") return;
  if (locale === "en" && ["single-d", "single-s"].includes(id))
    return {
      summary:
        id === "single-d"
          ? "If D has the highest selection count on the earlier 24-item test, the most frequent choice was to set the next step. The link opens the 60-item test."
          : "If S has the highest selection count on the earlier 24-item test, the most frequent choice was to keep a steady pace and support others. The link opens the 60-item test.",
      score:
        id === "single-d"
          ? "Each of the 24 choices adds one to a single direction. Each direction appears 12 times. If D alone leads, choosing a next step came up more often than any other response pattern. The count describes these choices only. It measures neither accuracy nor intensity and gives no population percentile."
          : "Each direction appears 12 times in 24 pairs. Each choice adds one to the selected direction. If S alone leads, steady support was the most frequent choice. That count applies only to these pairs. It measures neither accuracy nor intensity and gives no population rank or percentile.",
      context:
        id === "single-s"
          ? "The 60-item test cannot reproduce the earlier 24-item counts. When a group agrees on a deadline, do you check whether everyone can keep up? Offering steady support can include setting limits and speaking up. It does not make one person responsible for everyone else."
          : undefined,
      comparison:
        "Why does the earlier 24-item test list 15 outcomes when other DISC tests show 4, 12 or 16?",
      answers: [
        "DISC is a family of behavioral-style frameworks. D (Dominance) emphasizes action, I (Influence) expression and interaction, S (Steadiness) ongoing support, and C (Conscientiousness) evidence and standards. This page describes those directions through choices in FermatMind’s 24 items. The letters do not encompass all personality or rank ability.",
        "DISC has multiple products and research programs. This is FermatMind’s original 24-item self-report. Reliability, validity and norms have not been established for it. Findings for products such as Wiley’s cannot be transferred directly. Transparent scoring makes these choices reproducible but does not establish psychometric validity or provide a commercial DISC certification.",
        "The four letters name model directions; report categories depend on a specific instrument and its scoring design. For example, Wiley Everything DiSC interprets 12 style regions in a circumplex model, while other products use different combinations or labels. The earlier 24-item version enumerates only which directions share the highest count: four single leaders, six pairs, four triples and one four-way tie. A D / I tie has no D-first or I-first order and does not classify everyone into 15 fixed personality types. Check the instrument, scales and classification rules before comparing products.",
      ],
    };
  if (locale === "zh" && id === "single-i")
    return {
      summary:
        "在旧版 24 题中，如果 I 的选择次数单独最高，说明最常选的是先带动交流。重新开测会打开 60 题版。",
      score:
        "旧版共 24 道二选一，每个方向出场 12 次，每题只给选中的方向加 1 次。如果 I 比另外三个方向都高，就按「表达带动」单项最高来读。次数只能在这 24 题内比较，不能换算成人群百分位、准确率或特质强度。",
      context: undefined,
      comparison:
        "为什么有的平台讲 4 型、12 型或 16 型，旧版 24 题却有 15 种结果？",
      answers: [
        "DISC是一组行为风格框架。D（Dominance）关注推进与行动，I（Influence）关注表达与互动，S（Steadiness）关注持续支持，C（Conscientiousness）关注依据与标准。本页以费马24题的实际选择次数描述这些方向；四个字母不能覆盖全部人格，也不直接对应能力高低。",
        "DISC模型有不同产品和研究。本页是费马旧版 24 题自报问卷，尚未建立本题本的信度、效度与常模；Wiley等产品的验证结果不能直接套用。本站的透明计分适合复算本次选择，不等于已完成心理测量学验证，也不是商业DISC认证报告。",
        "四个字母是框架方向，报告分类取决于具体产品的题型与计分设计。例如，Wiley Everything DiSC使用环形模型解释12个风格区域；其他产品可能采用不同的组合或命名。旧版 24 题的 15 种结果只枚举“哪些方向同为最高”：4种单项、6种双项、4种三项及1种四项并列。D / I并列不区分D优先或I优先，也不是把所有人的行为分成15个固定人格类型。跨平台阅读时，应先核对题本、尺度与分类规则，不能仅凭相同字母认定结果等价。",
      ],
    };
}

export function traditionalGuideScore(slug: string, id: string) {
  if (slug !== "disc") return;
  switch (id) {
    case "single-c":
      return "舊版 24 題中，每個方向各出現 12 次，每題只替選到的方向記 1 次。若 C 的次數單獨最高，代表這組選項裡最常被選的是先核對標準。次數無法換算成人群百分位、答對率或特質強度。";
    case "single-d":
      return "舊版 24 題每題二選一，選到的方向記 1 次，四個方向各出現 12 次。若 D 的次數單獨最高，表示先推進事情的選項最常被選。這只能比較本題組的選擇次數，無法推算百分位、答對率或特質強度。";
    case "single-s":
      return "在舊版 24 題裡，每個方向各出現 12 次，選一次就記 1 次。若 S 的次數單獨最高，表示維持步調、支援他人的選項最常被選。這個次數只適用於這組題目，無法推算人群排名、百分位、答對率或特質強度。";
  }
}
