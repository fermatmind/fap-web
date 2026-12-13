import { wording } from "@/content/tests/flagship/enneagram-personality-test-nine-types/wording";
import { ArrowRight } from "lucide-react";
import css from "./enneagram-history.module.css";
import { HollandScrollRegion } from "@/components/tests/HollandScrollRegion";
import type { DisplayLocale } from "@/lib/i18n/locales";
import type { FlagshipHistory } from "@/content/tests/flagship/schema";
import styles from "../../holland-flagship.module.css";

export function HistoryTimeline({ history, lead, locale, allocation }: { allocation: { counts: readonly number[]; labels: readonly string[] }; history: FlagshipHistory; lead: string; locale: DisplayLocale }) {
  const t = wording(locale);
  const centers = [
    [t("本能 · 腹中心", "本能 · 腹中心", "Gut (Body)"), "8 · 9 · 1", t("当界限被打破时，你想掌握决定权、维持和气，还是纠正不合原则的做法？", "當界限被打破時，你想掌握決定權、維持和氣，還是糾正不合原則的做法？", "When someone crosses a boundary, do you want the final say, a return to peace or a correction to what feels wrong?")],
    [t("情感 · 心中心", "情感 · 心中心", "Heart"), "2 · 3 · 4", t("当你在意自己对别人是否重要时，更希望被需要、凭成果得到认可，还是让真实感受被理解？", "當你在意自己對別人是否重要時，更希望被需要、憑成果得到認可，還是讓真實感受被理解？", "When you wonder whether you matter, do you want to feel needed, have your work recognized or feel understood?")],
    [t("思维 · 脑中心", "思維 · 腦中心", "Head"), "5 · 6 · 7", t("面对不确定的事，你会先弄懂原理、确认可靠的后备方案，还是给自己多留几种选择？", "面對不確定的事，你會先弄懂原理、確認可靠的後備方案，還是給自己多留幾種選擇？", "Faced with uncertainty, do you seek a deeper understanding, a dependable backup or more options?")],
  ] as const;

  const captionId = history.id + "-caption";
  return (
    <div className={css.prose} data-flagship-history>
      <p>{lead}</p>
      <h3>{history.title}</h3>
      {history.paragraphs.map(({ before, link, after }) => (
        <p key={link.href}>{before}<a className={styles.zhInlineLink} href={link.href}>{link.label}</a>{after}</p>
      ))}
      <figure id={history.id} className={css.timeline}>
        <HollandScrollRegion labelId={captionId} locale={locale}>
          <ol className={css.events}>
            {(locale === "zh" ? history.events : history.events.slice(0, 5)).map(({ year, title, text, source }) => (
              <li key={year}>
                <a href={source.href} title={source.label} aria-label={year + " · " + title + " · " + text + " · " + source.label}>
                  <strong>{year}</strong>
                  <h4>{title}</h4>
                  <p>{text}</p>
                </a>
                <span aria-hidden="true" />
              </li>
            ))}
          </ol>
        </HollandScrollRegion>
        <figcaption id={captionId}>{history.caption}</figcaption>
      </figure>
      <h3 className={css.heading}>{t("九种动机怎样分成三大中心？", "九種動機怎樣分成三大中心？", "What are the three Enneagram centers?")}</h3>
      <p>{t("传统九型理论按人们如何应对愤怒、羞耻和恐惧来理解三组动机。每个人都可能体验这三种情绪。中心是理解类型的线索，费马问卷不另算中心分数。", "傳統九型理論按人們如何應對憤怒、羞恥和恐懼來理解三組動機。每個人都可能體驗這三種情緒。中心是理解類型的線索，費馬問卷不另算中心分數。", "Traditional theory groups types by how they respond to anger, shame and fear. Anyone can feel all three. The centers help organize the descriptions. This questionnaire doesn’t calculate separate center scores.")}</p>
      <div className={css.centers}>
        {centers.map(([name, group, question]) => (
          <article key={name}><h4>{name}</h4><strong>{group}</strong><p>{question}</p></article>
        ))}
      </div>
      <FormatComparison locale={locale} history={history} allocation={allocation} />
    </div>
  );
}

function FormatComparison({ history, allocation, locale }: { locale: DisplayLocale; history: FlagshipHistory; allocation: { counts: readonly number[]; labels: readonly string[] } }) {
  const t = wording(locale);
  const copy = history.comparison;
  return (
    <>
      <h3 id="enneagram-formats" className={css.heading}>{copy.title}</h3>
      <p>{copy.lead}</p>
      <figure className={css.comparison} data-flagship-scope>
        <div className={css.panels}>
          <article>
            <small>{t("旧版 · 144 题", "舊版 · 144 題", "Earlier form · 144 items")}</small>
            <h4>{t("两句里选更像我的一句", "兩句裡選更像我的一句", "Choose the closer statement")}</h4>
            {copy.statements.map((statement, i) => (
              <div key={statement} className={css.choice}>
                <span aria-hidden="true">{i === 0 ? "◉" : "○"}</span>{statement}
              </div>
            ))}
            <p>{t("选了第一句，第二句的认同程度未知。", "選了第一句，第二句的認同程度未知。", "You picked the first. Your agreement with the second is unknown.")}</p>
          </article>
          <ArrowRight aria-hidden="true" size={28} />
          <article>
            <small>{t("当前 · 105 题", "目前 · 105 題", "Current form · 105 items")}</small>
            <h4>{t("每句话分别选一档", "每句話分別選一檔", "Rate each statement")}</h4>
            {copy.statements.map((statement, i) => (
              <div key={statement} className={css.rating}>
                <span>{statement}</span>
                <span className={css.scale} aria-hidden="true">
                  {[1, 2, 3, 4, 5].map(n => <i key={n} data-selected={n === 5 - i} />)}
                </span>
                <b>{i === 0 ? t("非常同意", "非常同意", "Strongly agree") : t("比较同意", "比較同意", "Somewhat agree")}</b>
              </div>
            ))}
            <p>{t("两句话都认同，第一句更贴近自己。", "兩句話都認同，第一句更貼近自己。", "You endorsed both, the first more strongly.")}</p>
          </article>
        </div>
        <figcaption>{copy.caption}</figcaption>
      </figure>
      <h3 className={css.heading}>{t("105 道题如何分配到九个类型？", "105 道題如何分配到九個類型？", "How are the 105 items distributed?")}</h3>
      <figure className={css.allocation} data-primary-counts>
        <figcaption>{t("按每题的主要归属统计，共 105 题。色段长度表示题数。", "按每題的主要歸屬統計，共 105 題。色段長度表示題數。", "Each statement counts once under its primary type. Segment lengths represent item counts.")}</figcaption>
        <div aria-hidden="true">{allocation.counts.map((count, i) => <span key={i} style={{ flex: count }} />)}</div>
        <ol>{allocation.counts.map((count, i) => (
          <li key={i}><span>{i + 1} · {allocation.labels[i]}</span><strong>{count}{t(" 题", " 題", " items")}</strong></li>
        ))}</ol>
      </figure>
      <aside className={css.note}>
        <h4>{copy.note}</h4>
        <p>{copy.explanation}</p>
      </aside>
      <h3 className={css.heading}>{copy.meaning}</h3>
      <p>
        <strong>{t("50 分是量尺中点。", "50 分是量尺中點。", "50 is the midpoint. ")}</strong>{t("按本题本的", "按這份問卷的", "Under this form’s ")}<a href={history.scoring.href}>{history.scoring.label}</a>{t("，某一型的加权总和为零，就得到 50 分。相关题目全选中立，或正负贡献刚好抵消，都能得到这个结果。", "，某一型的加權總和為零，就得到 50 分。相關題目全選中立，或正負分數剛好抵消，都能得到這個結果。", ", a weighted sum of zero gives 50. Neutral responses and offsetting positive and negative contributions can both produce it. In the ")}<a href="#profiles">{t("公开样张", "公開範例", "public sample")}</a>{t("中五号得了 58.30 分，表示这次作答的加权结果高于中点 8.30 分。它既不表示五号占人格的 58.3%，也不表示超过了 58.3% 的人。五号与一号只差 1.45 分，读", "中五號得了 58.30 分，表示這次作答的加權結果高於中點 8.30 分。它既不表示五號占人格的 58.3%，也不表示超過了 58.3% 的人。五號與一號只差 1.45 分，讀", ", Type 5 scores 58.30, or 8.30 above the midpoint, and leads Type 1 by 1.45. That doesn’t mean 58.3% of someone’s personality or a higher score than 58.3% of people. As you explore the ")}<a href="#trio-exploration">{t("九种动机", "九種動機", "nine motivations")}</a>{t("时，不妨回想一次迟迟不肯交稿的经历。假如已有同事替你把关，你还想独自弄懂每一步吗？还是只要确认没有错误，就能放心交稿？", "時，不妨回想一次遲遲不肯交稿的經歷。假如已有同事替你把關，你還想獨自弄懂每一步嗎？還是隻要確認沒有錯誤，就能放心交稿？", ", recall a draft you hesitated to send. Would you still want to work through every detail if someone else checked it, or would knowing it was accurate be enough?")}</p>
    </>
  );
}
