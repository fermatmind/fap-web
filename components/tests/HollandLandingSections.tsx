import Link from "next/link";
import styles from "./holland-landing-sections.module.css";

type Locale = "en" | "zh" | "zh-TW";

const copy = {
  en: {
    nav: "On this page",
    chapters: ["Your results", "Work interests", "Using your code", "Compare assessments", "Scoring and limits", "FAQs"],
    demo: "Try rating one activity",
    activity: "How much would you enjoy finding out why two reports show different totals?",
    demoNote: "Imagine doing the activity and rate how much you would enjoy it. This example is unscored and your choice is not saved.",
    choices: ["Strongly dislike", "Dislike", "Unsure / neutral", "Like", "Strongly like"],
    results: "The hero shows a fictional profile you can switch. The public sample is a fixed IAR example. Your own six scores, three-letter code and basic interpretation are free. A deeper report is an optional one-time purchase.",
    sample: "Open the fixed IAR sample",
    codeTitle: "Use your three-letter Holland Code",
    code: "The letters are the three highest interest scores in order. If the second and third scores are close, read both as priorities. If the third and fourth scores are close, take both into your search. Choose two roles and compare what people actually do, then try one small task.",
    guide: "Read your Holland Code and close scores",
    directory: "Browse interest codes",
    compare: "Compare two careers",
    worksheet: "Record a task to try",
    selector: "Compare more career assessments",
  },
  "zh-TW": {
    nav: "本頁目錄",
    chapters: ["看測驗結果", "六型與職務", "如何用何倫碼", "測驗怎麼選", "計分與限制", "常見問題"],
    demo: "試著評一項活動",
    activity: "你有多喜歡找出兩份社團活動報表的統計結果為什麼不同？",
    demoNote: "想像自己在做這件事，再依喜歡程度選答。這是示範，選項不計分，也不會儲存。",
    choices: ["非常不喜歡", "不喜歡", "不確定 / 中立", "喜歡", "非常喜歡"],
    results: "首屏是可切換的虛構結果，公開樣張則是固定的 IAR 範例。完成正式測驗可免費查看自己的六型分數、三字何倫碼與基礎解讀。需要更多解讀時，可另行單次購買深度報告。",
    sample: "看固定 IAR 公開樣張",
    codeTitle: "用三字何倫碼找值得試做的任務",
    code: "三個字母依序代表分數最高的三類活動興趣。第二、三名接近時可一起讀。第三、四名接近時，把兩個方向都保留。先對照兩個職務平常在做什麼，再挑一項活動試做。",
    guide: "看懂三字何倫碼與近分",
    directory: "瀏覽興趣代碼",
    compare: "比較兩個職務",
    worksheet: "用工作表記錄試做",
    selector: "比較其他職涯測驗",
  },
  zh: {
    nav: "本页目录",
    chapters: ["看结果", "六维与岗位任务", "应用三字代码", "比较测评", "计分与限制", "常见问题"],
    demo: "试着给一项活动评分",
    activity: "你有多喜欢找出两份调研报表的统计结果为什么不同？",
    demoNote: "想象自己在做这件事，再按喜欢程度选答。这道示范题不计分，选项也不会保存。",
    choices: ["非常不喜欢", "不喜欢", "不确定 / 中立", "喜欢", "非常喜欢"],
    results: "首屏是可切换的虚构结果，公开样张是固定的 IAR 示例。完成正式测试后，六维分数、三字代码和基础解读免费。需要更详细的解读时，可另行按次购买深度报告。",
    sample: "看固定 IAR 公开样张",
    codeTitle: "用三字代码找值得试做的任务",
    code: "三个字母按六维兴趣分从高到低取前三项。第二、第三名接近时可以一起看。第三、第四名接近时，把两个方向都保留。先对照两个岗位的日常任务，再挑一项试做。",
    guide: "看懂三字代码与近分",
    directory: "浏览兴趣代码",
    compare: "比较两个岗位",
    worksheet: "用工作表记录试做",
    selector: "比较其他职业测评",
  },
} as const;

const chapterIds = {
  zh: ["holland-deliverables", "holland-careers", "faq-riasec-code", "holland-comparison", "holland-method", "holland-faq"],
  trio: ["trio-results", "trio-exploration", "faq-riasec-code", "trio-choice-heading", "trio-method", "faq"],
} as const;

export function hollandGuideHref(locale: Locale) {
  return locale === "en"
    ? "/en/articles/what-is-riasec-holland-code-career-interest-test"
    : `/${locale}/articles/riasec-holland-career-interest-test-explained`;
}

export function HollandContents({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const ids = locale === "zh" ? chapterIds.zh : chapterIds.trio;
  return <nav className={styles.contents} aria-label={t.nav} data-holland-contents>
    <strong>{t.nav}</strong>
    <ul>{t.chapters.map((label, index) => <li key={label}><a href={`#${ids[index]}`}>{label}</a></li>)}</ul>
  </nav>;
}

export function HollandPractice({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return <details className={styles.practice} data-holland-practice>
    <summary>{t.demo}</summary>
    <fieldset aria-describedby="holland-practice-note">
      <legend>{t.activity}</legend>
      <p id="holland-practice-note">{t.demoNote}</p>
      <div className={styles.options}>
        {t.choices.map(label => <label key={label}>
          <input type="radio" name="holland-practice" autoComplete="off" />{label}
        </label>)}
      </div>
    </fieldset>
  </details>;
}

export function HollandResultAccess({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return <p className={styles.resultAccess}>
    {t.results} <Link href={`/${locale}/reports/samples/holland`} prefetch={false}>{t.sample}</Link>
  </p>;
}

export function HollandCodeGuide({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const links = [
    [hollandGuideHref(locale), t.guide],
    [`/${locale}/career/tests#career-interest-pilot-links`, t.directory],
    [`/${locale}/career/compare`, t.compare],
    [`/${locale}/career/interest-worksheet`, t.worksheet],
  ] as const;
  return <div className={styles.codeGuide}>
    <h3 id="faq-riasec-code">{t.codeTitle}</h3>
    <p>{t.code}</p>
    <ul className={styles.links}>
      {links.map(([href, label]) => <li key={href}><Link href={href} prefetch={false}>{label}</Link></li>)}
    </ul>
  </div>;
}

export function HollandAssessmentSelector({ locale }: { locale: Locale }) {
  return <p className={styles.selector}>
    <Link href={`/${locale}/career/tests`} prefetch={false}>{copy[locale].selector}</Link>
  </p>;
}
