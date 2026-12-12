import type { Metadata } from "next";
import { career94FlagshipContent } from "@/lib/tests/career94Flagship";
import { career94SyntheticInterest, career94SyntheticProfile } from "@/lib/career/career94SyntheticSample";
import { canonicalUrl } from "@/lib/site";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { CAREER_ASSESSMENT_LANDING_PATH } from "@/lib/career/assessmentEntry";
import { Career94Blocks } from "./flagship/sections/Career94Blocks";
import { FlagshipTextLink } from "./flagship/FlagshipHero";
import { StructuredChapter } from "./flagship/sections/StructuredChapter";
import styles from "./career94-rebuild.module.css";

const sampleCopy = {
  zh: {
    heading: "职业兴趣与工作方式报告样张",
    title: "职业兴趣与工作方式报告样张｜费马测试",
    description: "查看 Career94 的虚构 IRA 案例、六维兴趣分和并列、免费完整兴趣报告及可选深度报告示例。",
    back: "返回免费职业测试",
    summary: ["三字代码与并列", "工时可预期 · 收入稳定", "避开固定夜班"],
    constraint: "先查过去四周的班表，并确认是否要固定上夜班。",
    profileTitle: "职业档案核对清单",
    profileIntro: "前两项用于试做对照，后两项用于比较相邻方向。先看日常任务和入门要求，再向雇主查证本岗位的班表。",
    checks: ["查目标指标、排程约束和例外处理。", "查流程改善、现场观察和配合班次。", "查旺季调度、库存与出货交接。", "查验证、数据整理和结果汇报。"],
    trialsTitle: "两岗试做对照",
    trialLabels: ["15 分钟怎么做", "交付物", "要向招聘方确认"],
    trials: [
      ["用同一组虚构需求排两张人员班表，保留人工、工时和交接限制。", "一页 A/B 表，标出哪项限制一改就会使方案失效。", "排班由谁改？需要临时响应或固定夜班吗？"],
      ["画从到货到上线的一段交接。圈一处待料或返工，再想办法验证。", "一张流程图、一个可量化指标和一个待核实的瓶颈。", "哪些班次要跟线？现场问题会不会打断分析时间？"],
    ],
    pricingTitle: "免费范围与可选费用",
    pricing: "免注册开答，交卷免费查看完整兴趣报告。个人工作方式、条件核对与七天计划可按次解锁。若结果页提供报价，中国大陆标准价 ¥2.99，以实际标价为准，无自动续费。",
  },
  en: {
    heading: "Career94 sample report: IRA interest profile",
    title: "Career94 Sample Report: IRA Interest Profile | FermatMind",
    description: "Follow a fictional quality and process analyst from six interest scores to two job trials. See what the free report includes and how optional work style and conditions can inform a decision.",
    back: "Back to the free career test",
    summary: ["Interest code and tie", "Predictable hours · Stable income", "Rule out permanent nights"],
    constraint: "Ask to see a recent schedule and check who covers after-hours issues.",
    profileTitle: "Occupation profiles to check",
    profileIntro: "Use the first two profiles for the trials and the other two for adjacent options. Profiles describe occupations; verify schedules and responsibilities with the hiring team.",
    checks: ["Check how the role defines constraints and handles exceptions.", "Check which production stages require on-site observation.", "Check peak-season scheduling and inventory handoffs.", "Check the balance of validation, data preparation and reporting."],
    trialsTitle: "Try both roles with the same case",
    trialLabels: ["15-minute trial", "What to save", "Ask the employer"],
    trials: [
      ["Create two staffing plans for the same mock demand. Hold headcount, shift length and handoff time constant.", "A one-page comparison showing when each schedule fails.", "Who revises the schedule, and are there any regular overnight assignments?"],
      ["Map the handoff between incoming inventory and production. Choose one delay to investigate and explain how to measure it.", "A process map, one measure and a testable explanation for the bottleneck.", "How often do engineers cover the floor and respond to urgent production issues?"],
    ],
    pricingTitle: "What’s free and what’s optional",
    pricing: "No sign-up is required. Your full interest report is free. The personalized work style, conditions and seven-day plan are optional. If offered at the standard U.S. price, the upgrade is US$2.99 once. See your result page for the actual offer. There is no subscription.",
  },
  "zh-TW": {
    heading: "Career94 職涯測驗報告範例：IRA 興趣輪廓",
    title: "Career94 職涯測驗報告範例｜IRA 興趣輪廓｜費馬測試",
    description: "一位有四年品管與流程分析經驗的虛構作答者，想比較排程分析與產線改善。跟著興趣、班別與收入底線，看兩個職務怎麼試做。",
    back: "返回免費職涯測驗",
    summary: ["三字代碼與並列", "工時可預期 · 收入穩定", "排除固定大夜班"],
    constraint: "先問上個月的實際班表，以及臨時支援的頻率。",
    profileTitle: "可帶去面談的職業資料",
    profileIntro: "前兩項是這次的試做方向，後兩項用來找相近職缺。先查職業資料，再向公司核對正式職務範圍、班別和薪資。",
    checks: ["查排程限制，以及平時由誰決定是否可以例外。", "查改善案要在哪個班別到產線觀察。", "查收貨、庫存、出貨和旺季支援怎麼交接。", "查整理資料、驗證模型和對外報告各占多久。"],
    trialsTitle: "用同一個案例試做兩種職務",
    trialLabels: ["15 分鐘怎麼試", "留下什麼", "可以問人資或主管"],
    trials: [
      ["用一組虛構的每小時需求排兩份輪班表。先畫出固定人力、交接時間和不能連班的限制。", "一張排班對照表，標明每個方案在哪個條件下行不通。", "誰能臨時調班？平常需要固定大夜或下班後回覆嗎？"],
      ["畫從入庫到投料的交接，圈出一處待料或重工，挑一個能去現場查證的原因。", "一張流程圖、一個可量化的指標和一件要再查的事。", "每週要到產線幾天？新人要跟哪些班別？"],
    ],
    pricingTitle: "免費範圍與進階解鎖",
    pricing: "免註冊，交卷免費看完整興趣報告。正式作答與個人結果目前使用簡體中文。若結果頁提供進階解鎖，按次付費，以頁面顯示的幣別和金額為準，無自動續訂。本繁中範例可直接查看。",
  },
} as const;

const profileSlugs = ["operations-research-analysts", "industrial-engineers", "logisticians", "data-scientists"];

export function career94SampleMetadata(locale: DisplayLocale): Metadata {
  const { title, description } = sampleCopy[locale];
  return {
    title: { absolute: title },
    description,
    robots: { index: false, follow: true },
    alternates: { canonical: canonicalUrl(`/${locale}/reports/samples/career94`) },
  };
}

export function Career94PublicSample({ locale }: { locale: DisplayLocale }) {
  const copy = career94FlagshipContent[locale];
  const sample = sampleCopy[locale];
  const overview = copy.chapters[0].blocks.find(block => block.type === "sample");
  const jobCards = copy.chapters[8].blocks.find(block => block.type === "cards" && block.variant === "jobs");
  if (!overview || jobCards?.type !== "cards") throw new Error("Career94 sample report requires scores and job profiles");
  const profiles = profileSlugs.map((slug, index) => {
    const job = jobCards.items.find(card => card.link?.href.endsWith(`/${slug}`));
    if (!job?.link) throw new Error(`Career94 sample report is missing ${slug}`);
    return { ...job.link, label: job.title, check: sample.checks[index] };
  });
  const sampleOverview = locale === "zh" ? {
    ...overview,
    free: { ...overview.free, text: "A 与 C 同为 50 分，并列第三。下面可先试做两个偏 C 的岗位，再用七天计划核对实际任务、工时和收入。" },
    trials: {
      title: "两条试做路线 · 下方可对照岗位和七天计划",
      items: overview.trials.items.map((item, index) => ({
        ...item,
        link: { label: item.title, href: profiles[index].href },
      })),
    },
  } : overview;
  const { code, tie } = career94SyntheticInterest();
  const { axes } = career94SyntheticProfile();
  const actionPlan = copy.chapters[11];
  const plan = { ...actionPlan, blocks: actionPlan.blocks.filter(block => block.type === "cards" && block.variant === "days") };
  const start = <FlagshipTextLink item={copy.start} className={styles.samplePrimary} />;

  return <main className={`${styles.landing} ${styles.publicSample} mx-auto w-full max-w-6xl px-4 py-10 sm:px-8`} data-career94-public-sample>
    <header className={styles.chapter}>
      <FlagshipTextLink item={{ href: `/${locale}${CAREER_ASSESSMENT_LANDING_PATH}`, label: sample.back }} className={styles.sampleBack} />
      <h1>{sample.heading}</h1>
      <p className={styles.lead}>{sample.description}</p>
      <dl className={styles.sampleSummary}>
        <div><dt>{sample.summary[0]}</dt><dd>{code} · {tie.join("/")} {copy.samplePreview.tie}</dd></div>
        <div><dt>{sample.summary[1]}</dt><dd>{axes.value.predictable_hours.score} / {axes.value.stable_income.score}</dd></div>
        <div><dt>{sample.summary[2]}</dt><dd>{sample.constraint}</dd></div>
      </dl>
      <div>{start}</div>
    </header>
    <div className={styles.chapter}>
      <Career94Blocks block={sampleOverview} copy={copy} />
    </div>
    <section className={styles.chapter} aria-labelledby="career94-sample-profiles">
      <h2 id="career94-sample-profiles">{sample.profileTitle}</h2>
      <p>{sample.profileIntro}</p>
      <ul className={styles.profileChecklist}>{profiles.map(({ check, ...profile }) => <li key={profile.href}>
        <FlagshipTextLink item={profile} /><span>{check}</span>
      </li>)}</ul>
    </section>
    <section className={styles.chapter} aria-labelledby="career94-sample-trials">
      <h2 id="career94-sample-trials">{sample.trialsTitle}</h2>
      <div className={styles.grid} data-columns="2">{sample.trials.map((trial, index) => <article className={styles.card} key={profiles[index].href}>
        <h3>{profiles[index].label}</h3>
        <dl className={styles.fields}>{trial.map((text, i) => <div key={sample.trialLabels[i]}>
          <dt>{sample.trialLabels[i]}</dt><dd>{text}</dd>
        </div>)}</dl>
        <FlagshipTextLink item={profiles[index]} className={styles.cardLink} />
      </article>)}</div>
    </section>
    <section className={styles.chapter} aria-labelledby="career94-sample-plan">
      <h2 id="career94-sample-plan">{actionPlan.label}</h2>
      <StructuredChapter chapter={plan} copy={copy} primaryCta={{ ...copy.start, unavailableLabel: copy.start.label, eventProperties: {} }} />
    </section>
    <section className={styles.chapter} aria-labelledby="career94-sample-pricing">
      <h2 id="career94-sample-pricing">{sample.pricingTitle}</h2>
      <p>{sample.pricing}</p>
      <div>{start}</div>
    </section>
  </main>;
}
