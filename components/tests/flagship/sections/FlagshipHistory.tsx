import layout from "../../master/opening.module.css";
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
    <div className={`${layout.history} ${css.zh}`} data-flagship-history>
      <p>{lead}</p>
      <h3>{history.title}</h3>
      {history.paragraphs.map(({ before, link, after }) => (
        <p key={link.href}>{before}<a className={styles.zhInlineLink} href={link.href}>{link.label}</a>{after}</p>
      ))}
      <figure id={history.id} className={css.timeline}>
        <HollandScrollRegion labelId={captionId} locale={locale}>
          <ol className={css.events}>
            {history.events.map(({ year, title, text, source }) => (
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
      {copy.lead.split("\n").map(p=><p key={p}>{p}</p>)}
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
      {locale === "zh" ? <>
        <p><strong>50 分是量尺中点。</strong>按本题本的<a href={history.scoring.href}>{history.scoring.label}</a>，相关题目全选中立，或正负贡献刚好抵消，都会得到 50 分。<a href="#profiles">公开样张</a>里五号得了 58.30 分，表示高于中点 8.30 分。这个数既不代表人格占比，也不能用来推算人群排名。</p>
        <p>样张里五号只比一号高 1.45 分。对照<a href="#trio-exploration">九种动机</a>，回想一次迟迟不肯交稿的经历。如果同事已经逐项核对过，你能放心交稿了吗？如果你仍想独自弄懂每一步，可以再找一次没有交稿压力的经历，看这种需要是否依然强烈。</p>
      </> : locale === "zh-TW" ? <>
        <p><strong>50 分是量尺中點。</strong>依照這份問卷的<a href={history.scoring.href}>{history.scoring.label}</a>，相關題目全選中立，或加權後的正負分數剛好抵銷，都會得到 50 分。<a href="#profiles">公開報告範例</a>中，第五型得到 58.30 分，比中點高 8.30 分。這個分數無法用來推算人格占比或在人群中的排名。</p>
        <p>範例裡的第五型只比第一型高 1.45 分。對照<a href="#trio-exploration">九種動機</a>，想想上一次你遲遲不敢交稿的情況。如果同事已經逐項核對過，你就能放心交稿嗎？如果你還想自己弄懂每個步驟，試著回想一次沒有交稿壓力的經驗。當時你也一樣在意嗎？</p>
      </> : <>
        <p><strong>50 is the midpoint.</strong> Under the <a href={history.scoring.href}>{history.scoring.label}</a>, a type scores 50 if all its ratings are neutral or the positive and negative contributions cancel out. In the <a href="#profiles">sample report</a>, Type 5 scores 58.30, or 8.30 points above the midpoint. That score tells you neither what percentage of your personality is Type 5 nor where you rank among other people.</p>
        <p>Type 5 leads Type 1 by just 1.45 points. As you compare the <a href="#trio-exploration">nine motivations</a>, recall a draft you hesitated to send. Would you feel ready if a colleague had checked it for errors? If you still wanted to understand every step yourself, try recalling a time when you had no deadline. Was the urge just as strong?</p>
      </>}
    </>
  );
}
