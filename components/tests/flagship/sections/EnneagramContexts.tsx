import { wording } from "@/content/tests/flagship/enneagram-personality-test-nine-types/wording";
import type { DisplayLocale } from "@/lib/i18n/locales";
import css from "./profile-visuals.module.css";
import { ArrowUpRight, Check, Info } from "lucide-react";
import { enneagramLanding } from "@/content/tests/flagship/enneagram-personality-test-nine-types";
import styles from "../../holland-flagship.module.css";

export function EnneagramContexts({ locale }: { locale: DisplayLocale }) {
  const t = wording(locale);
  const attempts = [
    { label: t("第一次", "第一次", "First rating"), leader: t("五号领先", "五號領先", "Type 5 leads"), scores: [58, 57, 54] },
    { label: t("第二次", "第二次", "Second rating"), leader: t("一号领先", "一號領先", "Type 1 leads"), scores: [58, 59, 54] },
  ] as const;
  const names = [t("五号 · 理解", "五號 · 理解", "5 · Insight"), t("一号 · 改进", "一號 · 改進", "1 · Standards"), t("九号 · 和谐", "九號 · 和諧", "9 · Peace")];

  const chapter = enneagramLanding[locale].chapters[7];
  const [situations, comparison, retest] = chapter.blocks;
  return (
    <div className={styles.zhEditorialBody}>
      <p><strong>{t("第一名换了，单凭这一点还看不出人格有没有改变。", "第一名換了，單憑這一點還看不出人格有沒有改變。", "A change at the top alone can’t tell you whether your personality changed. ")}</strong>{chapter.lead}</p>
      <p>{t("胡克等人汇总了 104 个独立样本，发现不同研究对九型量表信度和效度的支持并不一致。这篇综述没有直接检验费马 105 题的复测稳定性。", "胡克等人彙整了 104 個獨立樣本，發現不同研究對九型量表信度和效度的支持並不一致。這篇綜述沒有直接檢驗費馬 105 題的重測穩定性。", "Hook and colleagues found mixed evidence for reliability and validity across 104 independent samples. Their review didn’t assess the stability of this 105-item form. ")}<a className={styles.zhInlineLink} href="#enneagram-science">{t("查看研究及其适用范围", "查看研究及其適用範圍", "Read the research and its limits")}</a></p>
      <aside className={styles.zhEditorialCallout}>
        <h4><Info size={19} aria-hidden />{t("前两项只差 1.45 分，能确定核心型吗？", "前兩項只差 1.45 分，能確定核心型嗎？", "Can a 1.45-point lead settle your core type?")}</h4>
        <p>{t("公开样张中，五号得了 58.30 分，一号得了 56.85 分。1.45 分只说明这次两项相差多少。要分清自己更在意弄懂缘由还是避免出错，可以从最近一次迟迟没开口的经历想起。", "公開範例中，五號得了 58.30 分，一號得了 56.85 分。1.45 分只說明這次兩項相差多少。要分清自己更在意弄懂緣由還是避免出錯，可以從最近一次遲遲沒開口的經歷想起。", "In the public sample, Type 5 scores 58.30 and Type 1 scores 56.85. That gap describes their distance on this occasion. Think about the last time you hesitated. Did you need time to understand something, or reassurance you hadn’t missed an error?")}</p>
        <ul className={styles.zhCalloutLinks}>
          <li><a href="#trio-method">{t("看这 1.45 分怎么算出来", "看這 1.45 分怎麼算出來", "How the 1.45-point gap is calculated")}<ArrowUpRight size={15} aria-hidden /></a></li>
        </ul>
      </aside>
      <div className={css.situations}>
      {situations.states.map((title, index) => (
        <article key={title}>
          <h3>{title}</h3>
          <dl>{situations.rows.map(row => <div key={row[0]}><dt>{row[0]}</dt><dd>{row[index + 1]}</dd></div>)}</dl>
        </article>
      ))}
      </div>
      <h3>{comparison.title}</h3>
      <p>{t("先把两份报告中同一型的分数放在一起，再看它和其他类型的差距。下面用一组假设分数演示，假定其余六项都低于 54 分，且两次保持不变。", "先把兩份報告中同一型的分數放在一起，再看它和其他類型的差距。下面用一組假設分數演示，假定其餘六項都低於 54 分，且兩次保持不變。", "Compare the same type across reports before comparing ranks. In this illustration the other six scores stay below 54 and don’t change.")}</p>
      <div className={styles.zhEditorialCards}>
        {comparison.items.map(item => <article key={item.title}><h4>{item.title}</h4><p>{item.text}</p></article>)}
      </div>
      <figure className={styles.zhLifeProfile} data-flagship-chart="contextComparison">
        <div className={css.retestTitle}><strong>{t("五号分数没变，为什么从第一变成了第二？", "五號分數沒變，為什麼從第一變成了第二？", "How can Type 5 drop to second with the same score?")}</strong><span>{t("教学示意（非真实复测记录）", "教學示意 · 非真實重測紀錄", "Illustration only · No actual retest")}</span></div>
        <div className={styles.zhLifeProfileGrid}>
          {attempts.map(({ label, leader, scores }) => (
            <div className={styles.zhLifeSnapshot} key={label}>
              <div><strong>{label}</strong><span>{leader}</span></div>
              <dl>{scores.map((score, index) => (
                <div key={names[index]}>
                  <dt>{names[index]}</dt>
                  <dd><span aria-hidden><i style={{ width: score + "%" }} /></span><b>{score}</b></dd>
                </div>
              ))}</dl>
            </div>
          ))}
        </div>
        <figcaption>{t("教学示意以固定公开样张的前三项取整分数为起点，假设第二次仅一号增加 2 分。两图均使用 0–100 分量尺，名次互换不代表人格改变。", "以公開範例前三項的分數四捨五入至整數，假設第二次只有一號增加 2 分。兩圖的量尺都是 0–100 分，名次互換不代表人格改變。", "We rounded the sample’s three highest scores and added two points to Type 1 alone for the hypothetical second rating. Both charts run from 0 to 100. The switch in rank doesn’t establish a change in personality. ")}<a className={styles.zhInlineLink} href="#profiles">{t("对照其他近分情形", "對照其他分數接近情形", "Compare other close scores")}</a></figcaption>
      </figure>
      <h3>{retest.title}</h3>
      <p>{retest.text}</p>
      <ul className={styles.zhEditorialChecks}>
        <li><Check size={17} aria-hidden /><span>{t("选用同一份题本。旧版 144 题和当前 105 题的作答方式不同，", "選用同一份問卷。舊版 144 題和目前 105 題的作答方式不同，", "Use the same form. The older 144-item version and today’s 105-item version use different response formats. ")}<a className={styles.zhInlineLink} href="#enneagram-formats">{t("先核对版本", "先核對版本", "Check your version")}</a>{locale === "en" ? "." : "。"}</span></li>
        <li><Check size={17} aria-hidden /><span>{t("两次回顾相近的时间跨度，想想自己当时主要代入了哪种角色。", "兩次回顧相近的時間跨度，想想自己當時主要代入了哪種角色。", "Think back over comparable periods and note which role you pictured each time.")}</span></li>
        <li><Check size={17} aria-hidden /><span>{t("挑出变化最大的一项，各找一次符合和不符合的经历，再用", "挑出變化最大的一項，各找一次符合和不符合的經歷，再用", "For the biggest change, find an example and a counterexample. Use these ")}<a className={styles.zhInlineLink} href="#enneagram-application">{t("关系和工作中的例子", "關係和工作中的例子", "relationship and workplace scenarios")}</a>{t("核对自己的顾虑。", "釐清自己在意的事。", " to check which concern fits.")}</span></li>
      </ul>
    </div>
  );
}
