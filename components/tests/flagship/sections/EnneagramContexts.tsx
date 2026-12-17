import { ChangeGuide } from "../../master/ChangeGuide";
import { wording } from "@/content/tests/flagship/enneagram-personality-test-nine-types/wording";
import type { DisplayLocale } from "@/lib/i18n/locales";
import css from "./profile-visuals.module.css";
import { Check } from "lucide-react";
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
  const [situations, , retest] = chapter.blocks;
  const plot = <figure className={styles.zhLifeProfile} data-flagship-chart="contextComparison">
        <div className={css.retestTitle}><strong>{t("五号分数没变，为什么从第一变成了第二？", "五號分數沒變，為什麼從第一變成了第二？", "How can Type 5 drop to second with the same score?")}</strong><span>{t("教学示意（非真实复测记录）", "教學示意 · 非真實重測紀錄", "Illustrative scores only")}</span></div>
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
      </figure>;
  const checks = <ul className={styles.zhEditorialChecks}>
        <li><Check size={17} aria-hidden /><span>{t("选用同一份题本。旧版 144 题和当前 105 题的作答方式不同，", "選用同一份問卷。舊版 144 題和目前 105 題的作答方式不同，", "Use the same form. The older 144-item version and today’s 105-item version use different response formats. ")}<a className={styles.zhInlineLink} href="#enneagram-formats">{t("先核对版本", "先核對版本", "Check your version")}</a>{locale === "en" ? "." : "。"}</span></li>
        <li><Check size={17} aria-hidden /><span>{t("两次回顾相近的时间跨度，想想自己当时主要代入了哪种角色。", "兩次回想的期間要差不多長，也記下你當時想到的是哪個角色。", "Think back over comparable periods and note which role you pictured each time.")}</span></li>
        <li><Check size={17} aria-hidden /><span>{t("挑出变化最大的一项，各找一次符合和不符合的经历，再用", "挑出變化最大的一項，各找一次符合和不符合的經歷，再用", "For the biggest change, find an example and a counterexample. Use these ")}<a className={styles.zhInlineLink} href="#enneagram-application">{t("关系和工作中的例子", "關係和工作中的例子", "relationship and workplace scenarios")}</a>{t("核对自己的顾虑。", "釐清自己在意的事。", " to check which concern fits.")}</span></li>
      </ul>;
  if(locale==="zh-TW") return <ChangeGuide
    intro={<>前兩型的分數很接近時，其中一型的分數稍有變動，排名就可能對調。先比對同一型前後的分數，再回想作答時想到的情境。同樣是開會時沒說話，兩次讓你猶豫的原因可能完全不同。</>}
    chart={plot}
    examples={[
      [situations.states[0],situations.rows.map(row=>row[1]).join("")],
      [situations.states[1],situations.rows.map(row=>row[2]).join("")],
    ]} question={retest.title}
    caption="報告範例相差 1.45 分，圖中怎麼只差 1 分？" rows={[
      ["公開範例 · 五號","58.30 分"],["公開範例 · 一號","56.85 分"],["依報告上的分數相減",<a key="diff" href="#trio-method">五號高出 1.45 分</a>],["第一次 · 四捨五入後","58 − 57 = 1 分"],
    ]} note="第二次只把一號調高到 59 分，五號仍是 58 分。假設其餘六型都低於 54 分，分數維持不變。比較自己的兩份報告時，請保留小數。">
    <p><strong>只看第一名，還無法確定你的核心型。</strong>Hook 等人彙整了 104 個獨立樣本，發現各研究對九型量表信度與效度的支持程度不一。<a href="#enneagram-science">這些研究</a>沒有直接檢驗費馬 105 題的重測穩定性。</p>
    <p>{retest.text}</p>
    {checks}
  </ChangeGuide>;
  if(locale==="zh") return <ChangeGuide
    intro={<>排在前面的两型分数接近时，其中一项稍有变化，名次就可能对调。先看每一型的分数，再回忆作答时想到的事。同样是开会时没说话，两次让你犹豫的原因可能不同。</>}
    chart={plot}
    examples={[
      [situations.states[0],situations.rows.map(row=>row[1]).join("")],
      [situations.states[1],situations.rows.map(row=>row[2]).join("")],
    ]} question={retest.title}
    caption="样张的 1.45 分和图上的 1 分差在哪？" rows={[
      ["公开样张 · 五号","58.30 分"],["公开样张 · 一号","56.85 分"],["按样张读数相减",<a key="diff" href="#trio-method">五号高 1.45 分</a>],["图中第一次 · 取整后","58 − 57 = 1 分"],
    ]} note={<>第二次只把一号改成 59 分，五号仍是 58 分。其余六项假定不变且低于 54 分。比较实际报告时，保留原来的小数。</>}>
    <p><strong>别把第一名直接当成核心型。</strong>胡克等人综述了 104 个独立样本，发现不同研究对九型量表信度和效度的支持并不一致。<a href="#enneagram-science">这些研究</a>没有直接检验费马 105 题的复测稳定性。</p>
    <p>{retest.text}</p>
    {checks}
  </ChangeGuide>;
  return <ChangeGuide
    intro={chapter.lead}
    chart={plot}
    examples={[
      [situations.states[0],situations.rows.map(row=>row[1]).join(" ")],
      [situations.states[1],situations.rows.map(row=>row[2]).join(" ")],
    ]} question={retest.title}
    caption="Why is the gap 1.45 points in the report but only 1 point in the chart?" rows={[
      ["Sample report · Type 5","58.30 points"],["Sample report · Type 1","56.85 points"],["Using both decimals",<a key="diff" href="#trio-method">Type 5 leads by 1.45 points</a>],["First rating, rounded","58 − 57 = 1 point"],
    ]} note="In the second example, Type 1 rises to 59 and Type 5 stays at 58. The other six types stay below 54 with no change in score. Keep the decimals when comparing your own reports.">
    <p><strong>The highest score alone can’t establish your core type.</strong> Hook and colleagues found mixed evidence for reliability and validity across 104 independent samples. <a href="#enneagram-science">Their review</a> didn’t test how stable scores are on FermatMind’s 105-item form.</p>
    <p>{retest.text}</p>
    {checks}
  </ChangeGuide>;
}
