import type { DisplayLocale } from "@/lib/i18n/locales";

const careerSources = {
  oews: "https://www.bls.gov/oes/tables.htm",
  psdn: "https://pswst.mol.gov.tw/psdn",
  nbs: "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
  onet: "https://www.onetcenter.org/database.html",
};

const testingStandards = "https://www.testingstandards.net/";

type Disclosure = {
  title: string;
  summary: string;
  paragraphs: readonly string[];
  sources: readonly (readonly [label: string, url: string, note?: string])[];
};

const science: Record<DisplayLocale, Disclosure> = {
  zh: {
    title: "测评如何计分，职业资料从哪里来",
    summary: "费马按题本规则计分，用职业资料帮助读者核对实际工作任务、行业和地区背景。两类证据各有适用范围。",
    paragraphs: [
      "大五人格描述五个连续维度上的作答倾向，MBTI 风格题本描述四组偏好，霍兰德 RIASEC 描述六类工作活动的兴趣。读结果时，先核对题本名称、版本和语言，再想一个符合结果的真实经历和一个反例。兴趣分数适合用来挑选值得试做的任务，技能和任职要求要用实际工作样本和当地资料核实。",
      "职业页面按条目标注来源。比较薪资前，先核地区、职业或行业分类、统计人群、年份和单位。遇到只有行业或较宽职类的数字，就按原范围阅读。币种换算也无法让不同调查的人群和工资定义变得可比。",
      "AI 可辅助整理资料、起草和改写。采用人工独立盲审的内容，由未参与起草的审阅者依据原始来源和候选稿独立核对，初审时不接收作者自评。这一步检验内容和证据是否相符，适用范围以具体记录为准。第三方认证和测评效度需要各自的独立证据。",
      "提供免费基础结果的题本，完成作答后可查看基础分数或偏好摘要。若该题本提供可选深度报告，购买前可在结果页核对报告内容和价格。报告提供进一步解读，沿用同一次作答和题本计分规则。",
    ],
    sources: [
      ["美国劳工统计局 BLS OEWS（2025 年 5 月）", careerSources.oews, "提供按职业和地区统计的受雇人员工资估计。工资分位应按标注的时薪或年薪阅读，调查不覆盖自雇者。"],
      ["台湾劳动部职类薪资调查动态查询 PSDN（114 年调查）", careerSources.psdn, "114 年 7 月的经常性月薪与 113 年全年的薪资所得是不同统计期间和口径，部分数据按较宽职类合列。"],
      ["中国大陆国家统计局（2025 年城镇单位就业人员年平均工资）", careerSources.nbs, "分行业读取城镇非私营单位和私营单位年平均工资。行业均值无法给出单一岗位的全国薪资中位数。"],
      ["O*NET 职业数据库", careerSources.onet, "美国职业编码、任务和技能可用于核对职业描述。当地资格和执业要求以当地主管部门为准。"],
    ],
  },
  en: {
    title: "How we score assessments and source career information",
    summary: "FermatMind scores each assessment using its questionnaire rules and uses career sources to explain work tasks, industries, and local labor markets. Each kind of evidence has a specific use.",
    paragraphs: [
      "Big Five scores summarize responses across five continuous traits. MBTI-style questionnaires describe four preference pairs. Holland’s RIASEC framework describes interest in six kinds of work activity. Start with the questionnaire name, version, and language. Then check the result against a concrete example and a counterexample from your own experience. Use interest scores to choose tasks to try, and use work samples and local requirements to evaluate skills and qualifications.",
      "Career pages identify the sources used for specific entries. Before comparing pay, check the market, occupation or industry grouping, population, reference period, and unit. An industry average or a broad occupational-group figure describes that group. Converting currencies leaves differences in survey coverage and pay definitions intact.",
      "AI can help organize sources and draft or revise explanations. Where an independent blind human review is documented, a reviewer who did not draft the material checks the candidate and primary sources without seeing the author’s self-assessment during the first pass. That process checks the content against its evidence. Third-party certification and evidence of score validity require their own documentation.",
      "Assessments with free basic results show the core scores or a preference summary after completion. If the assessment offers an optional in-depth report, the results page shows its scope and price before purchase. The report adds interpretation using the same responses and scoring rules.",
    ],
    sources: [
      ["U.S. Bureau of Labor Statistics OEWS (May 2025)", careerSources.oews, "Provides wage estimates for employees by occupation and area. Read percentiles in their stated hourly or annual units. The survey excludes self-employed workers."],
      ["Taiwan Ministry of Labor Occupational Wage Survey (PSDN, 2025 survey)", careerSources.psdn, "Regular monthly earnings refer to July 2025. Annual earnings refer to 2024 and use a different pay definition. Some figures combine related occupations."],
      ["National Bureau of Statistics of China (2025 urban-unit annual average wages)", careerSources.nbs, "Reports annual industry averages separately for urban private and non-private units. These figures do not establish a national median for an individual occupation."],
      ["O*NET occupational database", careerSources.onet, "Provides U.S. occupational codes, tasks, and skills. Check local regulators for licensure and other requirements in the market where you plan to work."],
    ],
  },
  "zh-TW": {
    title: "測驗怎麼計分？職涯資訊從哪裡來？",
    summary: "費馬依各版本的問卷規則計分，並用職涯資料說明實際工作內容、產業和當地就業市場。兩類資料各有用途。",
    paragraphs: [
      "大五人格用五個連續向度描述作答傾向，MBTI 風格的問卷呈現四組偏好，何倫碼 RIASEC 描述你對六類工作活動的興趣。看結果時，先對一下問卷名稱、版本和語言，再想想最近一次做專題、實習或跟同事合作的經驗，找一個符合結果的例子，也找一個例外。興趣可以幫你挑一件值得試做的工作，所需技能和任職條件則可從職缺、作品或實作經驗確認。",
      "職涯頁會在相關欄位標明資料來源。比待遇前，先看地區、職類或行業、調查對象、資料期間和單位。若調查只公布一大類人員的平均值，就把它當成該類人員的背景資訊。換算成新臺幣後，各地調查納入的對象和薪資項目仍有差別。",
      "AI 可協助整理資料、擬稿和潤飾。有紀錄顯示採用人工獨立盲審時，會由未參與撰稿的人對照候選稿和原始資料，第一輪審查不先看作者自評。這道程序用於核對內容是否有根據。第三方認證與測驗分數的效度，各需要另外的證據。",
      "有提供免費基礎結果的測驗，填完就能看到基本分數或偏好摘要。若有選購的進階報告，付款前可在結果頁確認內容和價格。進階報告沿用同一份作答和計分規則，補充結果的讀法與應用情境。",
    ],
    sources: [
      ["美國勞工統計局 BLS OEWS（2025 年 5 月）", careerSources.oews, "按職業及地區估計受僱人員的薪資，不含自營作業者。閱讀薪資分位數時，請留意是時薪或年薪。"],
      ["臺灣勞動部職類別薪資調查動態查詢 PSDN（114 年調查）", careerSources.psdn, "經常性月薪指 114 年 7 月，全年薪資所得指 113 年。兩項統計的期間和薪資項目不同，部分職務合併公布。"],
      ["中國大陸國家統計局（2025 年城鎮單位就業人員年平均工資）", careerSources.nbs, "按行業分列城鎮非私營與私營單位的平均年薪。這些行業平均值無法推算個別職務的全國薪資中位數。"],
      ["O*NET 職業資料庫", careerSources.onet, "用來查對美國職業代碼、工作任務和所需技能。在臺灣求職或準備考照時，請查看本地職缺與主管機關規定。"],
    ],
  },
};

const reliability: Record<DisplayLocale, Disclosure> = {
  zh: {
    title: "怎样判断一项证据支持什么结论",
    summary: "信度和效度应按具体题本、语言、人群和用途核对。编辑审阅、职业资料及报告详略各自支持不同的判断。",
    paragraphs: [
      "先确认指标怎样得出。同一维度题项的一致性、间隔一段时间重测的稳定性，以及与外部指标的关系，回答的是不同问题。解读时核对题本版本、样本来源与人数、数据采集方式和所支持的用途。若该版本未公开样本量、系数或常模，本页不代填，也不从其他语言版本外推。",
      "如果职业兴趣结果显示你喜欢分析数据，可以先试做一次清洗、建模或向同事汇报的任务，再对照真实工作体验。O*NET 的任务资料能帮你选试做内容，各地官方工资统计能提供市场背景。它们不能验证测评分数，也无法证明一个人会做得好。",
      "AI 辅助整理与写作、人工独立盲审、实证研究分别留证。盲审核对作者的表述是否得到来源支持，不能产生新的测量样本、信效度系数或认证。可选深度报告增加说明，报告篇幅、收费和支付状态都不能改变基础结果的证据强度。",
    ],
    sources: [["AERA、APA、NCME 测量标准（2014）", testingStandards]],
  },
  en: {
    title: "What evidence can support a score interpretation?",
    summary: "Evaluate reliability and validity for the specific questionnaire, language, population, and use. Editorial review, career data, and report detail answer separate questions.",
    paragraphs: [
      "Check how the evidence was obtained. Agreement among items on one scale, stability when people retake a questionnaire, and relationships with an external criterion address different questions. Look for the version, sample source and size, data collection procedures, and intended use. Where the test has no published sample size, coefficient, or norms for that version, leave those details unknown. Evidence from a different language version does not automatically transfer.",
      "If a career interest result points to analytical work, try cleaning a dataset or explaining a finding to a teammate. O*NET tasks can help you choose what to try, and government wage data can give you labor-market context. Neither provides validity evidence for an assessment score or a prediction of your performance.",
      "Keep AI-assisted drafting, independent blind human review, and empirical testing distinct. Blind review checks whether the cited evidence supports the wording. It does not generate a new sample, reliability estimate, validity study, or certification. An optional in-depth report adds interpretation. Report length, price, and purchase status do not change the evidence behind the basic result.",
    ],
    sources: [["AERA, APA, and NCME testing standards (2014)", testingStandards]],
  },
  "zh-TW": {
    title: "手上的證據能支持哪些解讀？",
    summary: "查信度、效度要對到同一個問卷版本、語言、使用族群和用途。編輯審查、職涯資料和報告詳略，各能回答不同的問題。",
    paragraphs: [
      "請先看指標是怎麼做出來的。同一向度的題目答得是否一致、隔一段時間重填的分數是否穩定、分數是否與外部指標有關，各是不同的問題。判讀前，核對問卷版本、樣本從哪裡找、有多少人、怎麼收資料，以及這些證據支持什麼用途。該版本若沒有公開樣本數、係數或常模，就保留未知，也別借用其他語言版本的數字。",
      "例如，興趣分數顯示你對分析有興趣，可以試著整理一份資料，或把發現說給同事聽，看看自己喜歡的是哪個環節。O*NET 的職務資料可以幫你選工作任務，官方薪資統計可以補市場背景。這兩類資料無法證明問卷的效度，也無法預測你的工作表現。",
      "AI 協助撰稿、人工獨立盲審和正式的測量研究，需要各自的紀錄。盲審能查核文字與來源是否相符，無法替代收樣本、估計信度或蒐集效度證據。選購的進階報告會增加解讀內容，付費與否、報告長短都不會改變基礎結果的證據。",
    ],
    sources: [["AERA、APA、NCME 心理與教育測驗標準（2014）", testingStandards]],
  },
};

export function getTrustHubDisclosure(slug: string, locale: DisplayLocale): Disclosure | undefined {
  if (slug === "science") return science[locale];
  if (slug === "reliability-validity") return reliability[locale];
  return undefined;
}

export function trustHubDisclosureSchema(disclosure: Disclosure | undefined) {
  return disclosure && {
    abstract: disclosure.summary,
    citation: disclosure.sources.map(([, url]) => url),
  };
}

export function TrustHubDisclosure({ disclosure }: { disclosure: Disclosure }) {
  return (
    <section aria-labelledby="trust-hub-disclosure" className="mt-12 space-y-5 leading-7">
      <h2 id="trust-hub-disclosure" className="text-2xl font-semibold">{disclosure.title}</h2>
      <p>{disclosure.summary}</p>
      {disclosure.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      <ul className="list-disc space-y-3 pl-5">
        {disclosure.sources.map(([label, url, note]) => (
          <li key={url}>
            <a href={url} className="underline underline-offset-2">{label}</a>
            {note && <p>{note}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
