import { wording } from "@/content/tests/flagship/enneagram-personality-test-nine-types/wording";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { Check } from "lucide-react";
import Link from "next/link";
import { HollandScrollRegion } from "@/components/tests/HollandScrollRegion";
import { enneagramLanding } from "@/content/tests/flagship/enneagram-personality-test-nine-types";
import styles from "../../holland-flagship.module.css";
import iq from "../../trio/iq-an-landing.module.css";
import css from "./profile-visuals.module.css";

export function EnneagramAccuracy({ locale }: { locale: DisplayLocale }) {
  const t = wording(locale);
  const chapter = enneagramLanding[locale].chapters[10];
  const [gap, explanation, limits, reading] = chapter.blocks;
  const guide = reading.items[0];
  const marker = 20 + 360 * gap.marker / 0.45;
  return (
    <div className={styles.zhEditorialBody + " " + styles.zhAccuracy} id={chapter.aliases[0]}>
      <p><strong>{chapter.lead}</strong></p>
      <h3>{t("信度和效度，分别回答什么问题？", "信度和效度，分別回答什麼問題？", "What do reliability and validity tell us?")}</h3>
      <p>{t("觉得一段描述很像自己，可以成为继续观察的理由。要判断一份问卷是否可靠、能支持哪些解释，还要看研究者怎样检验它。", "覺得一段描述很像自己，可以成為繼續觀察的理由。要判斷一份問卷是否可靠、能支持哪些解釋，還要看研究者怎樣檢驗它。", "Recognizing yourself in a description is a reason to explore it. To judge whether a questionnaire gives consistent results and supports the interpretation you want to make, look at how it was tested.")}</p>
      <ul className={styles.zhEditorialChecks}>
        {gap.questions.map(q => <li key={q.label}><Check size={17} aria-hidden /><span><strong>{q.label}　</strong>{q.text}</span></li>)}
      </ul>
      <p>{t("不同问卷的题目和算法各有差异。读到某个信度系数时，先核对题本、样本和研究方法。", "不同問卷的題目和計分方式各有差異。讀到某個信度係數時，先核對問卷、樣本和研究方法。", "Questionnaires differ in wording and scoring. Before interpreting a reliability estimate, check the instrument, sample and method. ")}<Link className={styles.zhInlineLink} href={guide.href} prefetch={false}>{guide.label}</Link> · <a className={styles.zhInlineLink} href="#enneagram-science">{t("查看两项九型研究", "查看兩項九型研究", "Read two Enneagram studies")}</a></p>
      <h3>{t("五号和一号只差 1.45 分，该先看哪一项？", "五號和一號只差 1.45 分，該先看哪一項？", "Types 5 and 1 are 1.45 points apart. Which should I read first?")}</h3>
      <p>{t("建议把两项放在一起读。样张中五号 58.30 分，一号 56.85 分。回想你上次迟迟没有交稿时，给你更多时间弄懂细节，还是有人帮你确认没有错误，更能让你放心？", "建議把兩項放在一起讀。範例報告中五號 58.30 分，一號 56.85 分。回想你上次遲遲沒有交稿時，給你更多時間弄懂細節，還是有人幫你確認沒有錯誤，更能讓你放心？", "Read them together. In the sample, Type 5 scores 58.30 and Type 1 scores 56.85. Last time you held back a draft, would more time to understand the details or a second pair of eyes have helped you let it go?")}</p>
      <figure className={styles.zhAccuracyFigure} data-flagship-chart="rawGapBands">
        <strong>{t("前两项原始强度差与建议阅读顺序", "前兩項原始強度差與建議閱讀順序", "Raw intensity margin and suggested reading order")}</strong>
        <svg viewBox="0 0 400 82" className={css.gapScale} role="img" aria-label={t("样张原始强度差约 0.058，落在小于 0.15 的并排阅读区间。图示放大 0 到 0.45，最后一段继续向右延伸。", "範例報告原始強度差約 0.058，落在小於 0.15 的並排閱讀區間。圖示放大 0 到 0.45，最後一段繼續向右延伸。", "The sample margin of about 0.058 falls below 0.15. The scale zooms in on 0 to 0.45. The arrow indicates larger margins.")}>
          <path d="M20 39H140" stroke="#efc481" strokeWidth="12" />
          <path d="M140 39H260" stroke="#92b7a6" strokeWidth="12" />
          <path d="M260 39H380" stroke="#235746" strokeWidth="12" />
          <path d="M380 29L392 39L380 49Z" fill="#235746" />
          <path d={`M${marker} 24V51`} stroke="currentColor" strokeWidth="3" />
          <text x={marker} y="18" textAnchor="middle" fontWeight="700">{t("样张 ≈ ", "範例報告 ≈ ", "Gap ≈ ")}{gap.marker.toFixed(3)}</text>
          {["0", "0.15", "0.30", "0.45"].map((v, i) => <text key={v} x={20 + 120 * i} y="71" textAnchor="middle">{v}</text>)}
        </svg>
        <figcaption>{t("样张的原始强度差为 ", "範例報告的原始強度差為 ", "The sample’s raw intensity margin is ")}{gap.marker}{t("，乘以 25 后约为 1.45 分。图中放大了 0 到 0.45 这一段，箭头表示更大的分差。", "，乘以 25 後約為 1.45 分。圖中放大了 0 到 0.45 這一段，箭頭表示更大的分差。", ". Multiply by 25 for about 1.45 points. The chart shows 0 to 0.45 in detail. The arrow continues toward larger margins.")}</figcaption>
      </figure>
      <p>{gap.bands.map(b => <span key={b.label}><strong>{b.label}{locale === "en" ? "." : "。"}</strong> {b.equivalent}{locale === "en" ? ". " : "。"}{b.text} </span>)}</p>
      <p>{explanation.text} <a className={styles.zhInlineLink} href="#profiles">{t("对照三种分布", "對照三種分佈", "Compare three profiles")}</a> · <a className={styles.zhInlineLink} href="#contexts">{t("比较两次结果", "比較兩次結果", "Compare two results")}</a></p>
      <h3>{t("哪些判断不能只靠一份报告？", "哪些判斷不能只靠一份報告？", "What can’t a single report tell me?")}</h3>
      <div className={css.boundaries}>{limits.items.map(item => <article key={item.title}><h4>{item.title}</h4><p>{item.text}</p></article>)}</div>
    </div>
  );
}

export function EnneagramResearch({ locale }: { locale: DisplayLocale }) {
  const t = wording(locale);
  const phases = [
    [2, t("周一、周二", "週一、週二", "Mon–Tue"), t("记录最初的反应", "記錄最初的反應", "Record your first reaction"), t("记下两次临时变动。你先想到的是事情没做好，还是自己还没准备好？", "記下兩次臨時變動。你先想到的是事情沒做好，還是自己還沒準備好？", "Note two changes of plan. Did you first think about a mistake or the time you needed to think?")],
    [2, t("周三、周四", "週三、週四", "Wed–Thu"), t("试着改变一个条件", "試著改變一個條件", "Change one condition"), t("会前留十分钟读材料。准备好后，你能否在仍有疑点时先讲清已知的部分？", "會前留十分鐘讀材料。準備好後，你能否在仍有疑點時先講清已知的部分？", "Take ten minutes to read before a meeting. Is it easier to speak when you’re prepared?")],
    [2, t("周五、周六", "週五、週六", "Fri–Sat"), t("找一次例外", "找一次例外", "Find an exception"), t("回想一次你能接受小瑕疵的经历，再想想你在工作之外是否也需要独处。", "回想一次你能接受小瑕疵的經歷，再想想你在工作之外是否也需要獨處。", "When did you let a small flaw go? Compare it with one you couldn’t leave alone.")],
    [1, t("周日", "週日", "Sun"), t("回看这一周", "回看這一週", "Review the week"), t("分别找出支持和不支持两种解释的细节。保留说不通的地方，下周再观察。", "分別找出支持和不支持兩種解釋的細節。保留說不通的地方，下週再觀察。", "Find details that support and challenge each idea. Keep both in play if neither explains the whole week.")],
  ] as const;

  const chapter = enneagramLanding[locale].chapters[11];
  const [research, exercise, followup] = chapter.blocks;
  const journal = exercise.items[0];
  return (
    <div className={styles.zhEditorialBody}>
      <p>{chapter.lead}</p>
      <h3>{t("系统综述和单份量表研究，各自发现了什么？", "系統綜述和單份量表研究，各自發現了什麼？", "What did the review and the individual study find?")}</h3>
      <p>{t("一项综述汇集了多份问卷的研究，另一项研究只检验了里索和赫德森开发的 RHETI 量表。下面的数字分别是独立样本数和参与人数。", "一項綜述彙集了多份問卷的研究，另一項研究只檢驗了里索和赫德森開發的 RHETI 量表。下面的數字分別是獨立樣本數和參與人數。", "One review covered multiple instruments. The other study examined the Riso–Hudson Enneagram Type Indicator alone. The first number counts independent samples, the second counts people.")}</p>
      <div className={iq.equations + " " + styles.slotResearch} data-flagship-chart="evidenceScope">
        {research.studies.map((study, index) => (
          <article className={styles.evidence} key={study.citation.href}>
            <p className={styles.overline}>{study.citation.label} · {index === 0 ? t("系统综述", "系統綜述", "Systematic review") : t("RHETI 量表研究", "RHETI 量表研究", "RHETI study")}</p>
            <strong>{study.nodes[0]}</strong>
            <h3>{index === 0 ? t("九种类型能否稳定区分？", "九種類型能否穩定區分？", "Do nine distinct types consistently emerge?") : t("同组题目的回答有多一致？", "同組題目的回答有多一致？", "How consistent are items within a scale?")}</h3>
            <p>{study.finding}{study.mixed}</p>
            <p>{study.limit}</p>
            <p className={styles.overline}>{study.journal}</p>
            <a href={study.citation.href}>DOI: {study.citation.href.split("doi.org/")[1]}</a>
          </article>
        ))}
      </div>
      <p className={styles.note}>{t("两项研究都没有直接检验费马 105 题。报告里的近分提示用于安排阅读顺序，不能据此估计判型准确率。", "兩項研究都沒有直接檢驗費馬 105 題。報告裡的分數接近時的解讀建議用於安排閱讀順序，不能據此估計判斷類型的準確率。", "Neither study tested FermatMind’s 105 items directly. Our close-score guidance helps you decide what to read first. It cannot tell you how often a type is correctly identified.")}</p>
      <article className={styles.slotSubsection} aria-labelledby="enneagram-journal-heading">
        <h3 id="enneagram-journal-heading">{exercise.title}</h3>
        <p>{journal.text}</p>
        <div className={styles.classroom} data-career-group="workshop">
          <div className={styles.timebar} aria-hidden>{phases.map(([days, label]) => <span key={label} style={{ flex: days }}>{days}{t(" 天", " 天", "d")}</span>)}</div>
          <HollandScrollRegion labelId="enneagram-journal-heading" locale={locale}>
            <ol>{phases.map(([, label, title, body]) => <li key={label}><span>{label}</span><h4>{title}</h4><p>{body}</p></li>)}</ol>
          </HollandScrollRegion>
          <details className={css.journal}>
            <summary>{journal.title}</summary>
            <dl>{journal.fields.map(field => (
              <div key={field.label}><dt>{field.label}</dt><dd>{field.text}<span data-observation>{field.tag}</span></dd></div>
            ))}</dl>
            <p><strong>{followup.title}　</strong>{followup.text}</p>
          </details>
          <div className={styles.links}>
            <a href="#trio-results">{t("查看样张轮廓", "查看範例報告輪廓", "See the sample profile")}</a><a href="#trio-exploration">{t("对照九种动机", "對照九種動機", "Compare all nine motivations")}</a><a href="#contexts">{t("比较不同情境", "比較不同情境", "Compare settings")}</a><a href="#enneagram-application">{t("练习回应", "練習回應", "Practice a response")}</a>
          </div>
        </div>
      </article>
    </div>
  );
}
