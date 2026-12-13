import { wording } from "@/content/tests/flagship/enneagram-personality-test-nine-types/wording";
import type { DisplayLocale } from "@/lib/i18n/locales";
import Link from "next/link";
import type { FlagshipPrimaryCta } from "@/content/tests/flagship/schema";
import { enneagramLanding } from "@/content/tests/flagship/enneagram-personality-test-nine-types";
import { FlagshipPrimaryLink } from "../FlagshipHero";
import styles from "../../holland-flagship.module.css";

export function EnneagramTakingFlow({ primaryCta, locale }: { locale: DisplayLocale; primaryCta: FlagshipPrimaryCta }) {
  const t = wording(locale);
  const chapter = enneagramLanding[locale].chapters[9];
  const [steps, start] = chapter.blocks;
  const sample = enneagramLanding[locale].chapters[4].blocks[0].cases[0].link;
  return (
    <div className={styles.zhEditorialBody + " " + styles.zhEditorialDark}>
      <p className={styles.zhFlowIntro}>{chapter.lead}</p>
      <ol className={styles.zhFlowSteps} aria-label={t("从作答到读懂九项分数的三个步骤", "從作答到讀懂九項分數的三個步驟", "Three steps from your first response to your nine scores")}>
        {steps.items.map(({ title, text }, index) => (
          <li key={title}>
            <span className={styles.zhFlowStepNumber} aria-hidden>{index + 1}</span>
            <h3>{title}</h3>
            <p>{text}{index === 1 && <a className={styles.zhInlineLink} href="#trio-method">{t("查看完整计分规则", "查看完整計分規則", "See the scoring rules")}</a>}</p>
            {index === 0 && (
              <div className={styles.zhFlowExample}>
                <span>{t("模拟作答", "模擬作答", "Try an item")}</span>
                <p>{t("读到「我做事时通常会追求尽善尽美」，想想最近交稿时，即使没人要求，你也经常会再检查一遍吗？", "讀到「我做事時通常會追求盡善盡美。」時，想想最近幾次交稿，就算沒人要求，你也常會再檢查一次嗎？", "“I usually strive to do things as perfectly as possible.” Think about your last few drafts. How often did you check again without being asked?")}</p>
              </div>
            )}
            {index === 2 && (
              <div className={styles.zhFlowExample}>
                <span>{t("报告示例", "報告示例", "Sample report")}</span>
                <p>{t("样张里五号 58.30 分，一号 56.85 分，只差 1.45 分。再检查一遍，是想弄懂细节，还是担心出错？", "範例報告裡五號 58.30 分，一號 56.85 分，只差 1.45 分。再檢查一遍，是想弄懂細節，還是擔心出錯？", "Type 5 scores 58.30 and Type 1 scores 56.85, just 1.45 points apart. Do you check again to understand the details or to catch mistakes? ")}<Link className={styles.zhInlineLink} href={sample.href} prefetch={false}>{t("打开报告样张", "查看範例報告", "Open the sample report")}</Link></p>
              </div>
            )}
          </li>
        ))}
      </ol>
      <div className={styles.zhFlowStart}>
        <FlagshipPrimaryLink cta={{ ...primaryCta, testId: "free-assessment-start-mid" }} />
      </div>
      {primaryCta.href && <small data-start-note>{start.reassurance}</small>}
    </div>
  );
}
