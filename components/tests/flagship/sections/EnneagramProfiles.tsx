import { wording } from "@/content/tests/flagship/enneagram-personality-test-nine-types/wording";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { enneagramLanding } from "@/content/tests/flagship/enneagram-personality-test-nine-types";
import styles from "../../holland-flagship.module.css";
import { ScoreStroke } from "./EditorialSvg";
import css from "./profile-visuals.module.css";

export function EnneagramProfiles({ locale }: { locale: DisplayLocale }) {
  const t = wording(locale);
  const chapter = enneagramLanding[locale].chapters[4];
  const [{ cases }, close, overall, links] = chapter.blocks;
  const names = enneagramLanding[locale].chapters[0].blocks[0].names;
  const followup = links.items[0];
  return (
    <div className={styles.zhCodeComparison}>
      <p className={styles.zhCodeIntro}>
        <a className={styles.zhInlineLink} href="#trio-results">{t("九项独立分数", "九項獨立分數", "Read all nine scores")}</a>{t("可以一起读。", "可以一起讀。", " together. ")}{chapter.lead}
      </p>
      <div className={styles.zhCodeGrid}>
        {cases.map((example, index) => (
          <article key={example.title} className={styles.zhCodeCard} data-flagship-chart="profile">
            <header>
              <span>{example.source}</span>
              <h3>{example.title}<strong>{example.result}</strong></h3>
              <p>{example.signal}</p>
            </header>
            <div className={styles.zhCodeChart + " " + css.profileTracks}>
              <div className={styles.zhCodeAxis} aria-hidden="true"><span>0</span><span>50</span><span>100</span></div>
              <dl aria-label={example.title + t("的九项分数，量尺 0–100 分", "的九項分數，量尺 0–100 分", " on nine scales from 0 to 100")}>
                {example.scores.map((value, i) => (
                  <div key={names[i]}>
                    <dt><b>{i+1}</b>{names[i]}</dt>
                    <dd>
                      <ScoreStroke value={value} midpoint tone={index === 2 ? "teal" : value === Math.max(...example.scores) ? "forest" : index === 0 && i === 0 ? "amber" : "slate"} />
                      <strong>{index === 0 ? value.toFixed(2) : value}</strong>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <dl className={styles.zhCodeActions}>
              <div><dt>{t("怎么读", "怎麼讀", "How to read it")}</dt><dd>{example.reading}</dd></div>
              <div><dt>{t("下一步", "下一步", "Try this")}</dt><dd>{example.action}</dd></div>
            </dl>
            <Link className={styles.textLink} href={example.link.href} prefetch={false}>{example.link.label}<ArrowRight size={15} aria-hidden /></Link>
          </article>
        ))}
      </div>
      <aside className={styles.zhCodeNote} aria-labelledby="enneagram-close-scores">
        <h3 id="enneagram-close-scores">{close.title}</h3>
        <p><strong>{t("先看前两项。", "先看前兩項。", "Start with the leading pair. ")}</strong>{close.text} <a className={styles.zhInlineLink} href="#why-choose">{t("查看分差规则", "查看分差規則", "Check the reading rules")}</a></p>
        <p><strong>{overall.title}</strong>{overall.text}</p>
      </aside>
      <p className={styles.zhCodeFollowup}>{t("如果你在会上也常常沉默，可以对照", "如果你在會議中也常常沉默，可以對照", "If you often stay quiet in meetings, explore ")}<Link className={styles.zhInlineLink} href={followup.href} prefetch={false}>{followup.label}</Link>{t("，再想想自己当时最担心什么。", "，再想想自己當時最擔心什麼。", " and recall what you were most worried about.")}</p>
    </div>
  );
}
