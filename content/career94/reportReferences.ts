export const reportReferences = [
  {
    "href": "https://ndlsearch.ndl.go.jp/books/R100000136-I1971993809750310729",
    "zh": "Holland 1997 · RIASEC 的活动兴趣框架",
    "en": "Holland 1997 · The RIASEC framework for vocational interests",
    "zh-TW": "Holland 1997 · RIASEC 職業興趣架構"
  },
  {
    "href": "https://vpr.psych.umn.edu/theory-work-adjustment",
    "zh": "Dawis 与 Lofquist 1984 · 工作适应理论",
    "en": "Dawis and Lofquist 1984 · Theory of Work Adjustment",
    "zh-TW": "Dawis 與 Lofquist 1984 · 工作適應理論"
  },
  {
    "href": "https://doi.org/10.1016/j.jvb.2020.103503",
    "zh": "Hoff 等 2020 · 兴趣匹配与工作满意度元分析",
    "en": "Hoff et al. 2020 · Meta-analysis of interest fit and job satisfaction",
    "zh-TW": "Hoff 等人 2020 · 興趣契合與工作滿意度的統合分析"
  },
  {
    "href": "https://doi.org/10.1111/j.1744-6570.2005.00572.x",
    "zh": "Kristof-Brown 等 2005 · 人与工作环境的适配",
    "en": "Kristof-Brown et al. 2005 · Person–environment fit at work",
    "zh-TW": "Kristof-Brown 等人 2005 · 個人與工作環境的契合"
  },
  {
    "href": "https://pubmed.ncbi.nlm.nih.gov/26168474/",
    "zh": "Nye 等 2012 · 职业兴趣、绩效与坚持",
    "en": "Nye et al. 2012 · Vocational interests, performance, and persistence",
    "zh-TW": "Nye 等人 2012 · 職業興趣、表現與持續投入"
  },
  {
    "href": "https://doi.org/10.1016/j.jvb.2016.11.002",
    "zh": "Nye 等 2017 · 兴趣一致性与工作绩效",
    "en": "Nye et al. 2017 · Interest congruence and job performance",
    "zh-TW": "Nye 等人 2017 · 興趣一致性與工作表現"
  },
  {
    "href": "https://career.fsu.edu/cipbook",
    "zh": "Sampson 等 2023 · 职业决策的认知信息加工理论",
    "en": "Sampson et al. 2023 · Cognitive information processing in career decisions",
    "zh-TW": "Sampson 等人 2023 · 職涯決策的認知資訊處理理論"
  },
  {
    "href": "https://doi.org/10.1002/j.2161-0045.2001.tb00979.x",
    "zh": "Gati 与 Asher 2001 · 预筛、深入探索和选择",
    "en": "Gati and Asher 2001 · Prescreening, in-depth exploration, and choice",
    "zh-TW": "Gati 與 Asher 2001 · 初步篩選、深入探索與選擇"
  },
  {
    "href": "https://www.sciencedirect.com/science/article/pii/S0001879102000520",
    "zh": "Brown、Ryan Krane 等 2003 · 职业干预关键成分",
    "en": "Brown, Ryan Krane et al. 2003 · Key components of career interventions",
    "zh-TW": "Brown、Ryan Krane 等人 2003 · 職涯介入的關鍵要素"
  },
  {
    "href": "https://doi.org/10.1016/j.jvb.2017.03.010",
    "zh": "Whiston 等 2017 · 职业选择干预元分析",
    "en": "Whiston et al. 2017 · Meta-analysis of career choice interventions",
    "zh-TW": "Whiston 等人 2017 · 職涯選擇介入的統合分析"
  },
  {
    "href": "https://doi.org/10.1787/d5f8e3f2-en",
    "zh": "OECD 2025 · 全球青少年职业准备",
    "en": "OECD 2025 · Global teenage career readiness",
    "zh-TW": "OECD 2025 · 全球青少年職涯準備"
  },
  {
    "href": "https://doi.org/10.16382/j.cnki.1000-5560.2025.05.008",
    "zh": "冯沁雪、岳昌君 2025 · 专业兴趣与就业匹配",
    "en": "Feng and Yue 2025 · Academic interests and employment fit",
    "zh-TW": "馮沁雪、岳昌君 2025 · 就讀領域興趣與就業契合"
  },
  {
    "href": "https://doi.org/10.54394/HETP0387",
    "zh": "ILO 2025 · 生成式 AI 的任务暴露口径",
    "en": "ILO 2025 · Task exposure to generative AI",
    "zh-TW": "ILO 2025 · 生成式 AI 對工作任務的暴露程度"
  },
  {
    "href": "https://www.intestcom.org/page/15",
    "zh": "ITC · 测验使用指南 §§2.7–2.8",
    "en": "ITC · Guidelines on Test Use §§2.7–2.8",
    "zh-TW": "ITC · 測驗使用指引 §§2.7–2.8"
  },
  {
    "href": "https://www.testingstandards.net/open-access-files.html",
    "zh": "AERA／APA／NCME · 教育与心理测试标准",
    "en": "AERA, APA, and NCME · Standards for Educational and Psychological Testing",
    "zh-TW": "AERA／APA／NCME · 教育與心理測驗標準"
  },
  {
    "href": "https://www.ncdacredentialing.org/aws/NCDA/asset_manager/get_file/3395?ver=738703",
    "zh": "NCDA 2024 · 伦理守则 A.1.b／E.9／F.4.g",
    "en": "NCDA 2024 · Code of Ethics A.1.b, E.9, and F.4.g",
    "zh-TW": "NCDA 2024 · 倫理守則 A.1.b／E.9／F.4.g"
  }
] as const;

const referencesByLabel = new Map<string, (typeof reportReferences)[number]>(
  reportReferences.map(reference => [reference.zh, reference]),
);

export function getReportReference(label: string) {
  const reference = referencesByLabel.get(label);
  if (!reference) throw new Error(`Unknown Career94 reference: ${label}`);
  return reference;
}
