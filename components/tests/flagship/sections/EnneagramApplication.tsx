import { wording } from "@/content/tests/flagship/enneagram-personality-test-nine-types/wording";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { Fragment } from "react";
import Link from "next/link";
import { ArrowRight, ClipboardCheck, MessageCircleQuestion, NotebookPen } from "lucide-react";
import { HollandScrollRegion } from "@/components/tests/HollandScrollRegion";
import { enneagramLanding } from "@/content/tests/flagship/enneagram-personality-test-nine-types";
import styles from "../../holland-flagship.module.css";

export function EnneagramApplication({ locale }: { locale: DisplayLocale }) {
  const t = wording(locale);
  const chapter = enneagramLanding[locale].chapters[8];
  const [scenarios, tools, interpretation, reading] = chapter.blocks;
  const [work, traits, preferences] = reading.items;
  const actions = [
    [NotebookPen, t("还说不清自己在意什么", "還說不清自己在意什麼", "Unsure what bothered you?"), t("先写下当时的反应", "先寫下當時的反應", "Write down your reaction"), t("记下对方的原话和你的第一个念头。哪句话让你突然紧张起来？", "記下對方的原話和你的第一個念頭。哪句話讓你突然緊張起來？", "Record the exact words and your first thought. Which phrase made you tense up?")],
    [MessageCircleQuestion, t("拿不准对方的意思", "拿不準對方的意思", "Unsure what they meant?"), t("先问清对方的需要", "先問清對方的需要", "Ask what they need"), t("把猜测换成一个具体问题。比如问同事，哪项工作需要等你交付才能开始？", "把猜測換成一個具體問題。比如問同事，哪項工作需要等你交件才能開始？", "Replace a guess with a concrete question. What can’t your colleague start until you finish?")],
    [ClipboardCheck, t("同样的摩擦反复出现", "同樣的摩擦反覆出現", "Keep having the same argument?"), t("试着改一个约定", "試著改一個約定", "Change one agreement"), t("商量好下一次回复的时间。到时再看，追问有没有减少，你是否更轻松。", "商量好下一次回覆的時間。到時再看，追問有沒有減少，你是否更輕鬆。", "Agree on the next check-in. See whether the reminders ease off and whether you feel less tense.")],
  ] as const;
  const cases = [
    {
      id: "enneagram-relationship",
      title: t("在亲密关系里，你担心的是失去联系，还是让对方失望？", "跟另一半相處時，你怕的是失去聯繫，還是讓對方失望？", "Are you afraid of losing touch or letting your partner down?"),
      lead: t("等消息时，你可能反复查看手机。伴侣请你帮忙时，你也可能明明很累却立刻答应。回想这两个时刻，试着把自己的顾虑说给对方听。", "等對方回訊息時，你不時拿起手機看。對方一開口請你幫忙，你明明很累，還是馬上答應了。想想這兩個時刻，你會怎麼說出心裡的顧慮？", "You keep checking your phone for a message. Later, you agree to a favor when you’re worn out. Think back to each moment. How would you put your concern into words?"),
      caption: t("亲密关系中的两次对话", "親密關係中的兩次對話", "Two conversations with a partner"),
      pair: [scenarios.items[0], scenarios.items[1]],
      note: t("这些对话只供练习。对方为什么没回复、能不能改时间，都需要听对方怎么说。", "這些對話只供練習。對方為什麼沒回復、能不能改時間，都需要聽對方怎麼說。", "These are practice lines. Ask your partner what happened and whether a different time would work. "),
      link: { href: "#trio-exploration", label: t("对照九种动机", "對照九種動機", "Compare all nine motivations") },
    },
    {
      id: "enneagram-work",
      title: t("在工作中，同样想反驳，你在维护什么？", "在工作中，同樣想反駁，你在維護什麼？", "When you push back at work, what are you defending?"),
      lead: t("同事质疑预算和追问进度，都可能让你觉得自己不受信任。试着把反馈的内容、说话的场合和被打断的次数分开看。", "同事質疑預算和追問進度，都可能讓你覺得自己不受信任。試著把回饋的內容、說話的場合和被打斷的次數分開看。", "A question about the budget or another request for an update can feel like a vote of no confidence. Look separately at what was said, who was present and how often you were interrupted."),
      caption: t("工作中收到反馈和被催进度时的回应", "工作中收到回饋和被催進度時的回應", "Responding to feedback and requests for updates"),
      pair: [scenarios.items[2], scenarios.items[3]],
      note: t("先确认交付要求，再看自己对哪种沟通方式更敏感。", "先確認交件要求，再看自己對哪種溝通方式更敏感。", "Clarify what’s due first. Then notice which part of the conversation bothers you. "),
      link: work,
    },
  ] as const;

  return (
    <div className={styles.zhEditorialBody}>
      <p><strong>{t("从最近一次摩擦说起，先弄清自己当时最担心什么。", "從最近一次摩擦說起，先弄清自己當時最擔心什麼。", "Start with a recent disagreement. What worried you most in that moment?")}</strong>{chapter.lead}</p>
      <h3 id={chapter.aliases[0]} className={styles.zhScoringTableSection}>{t("什么时候先观察，什么时候直接问？", "什麼時候先觀察，什麼時候直接問？", "When should I reflect, and when should I ask?")}</h3>
      <figure className={styles.zhCareerDecision}>
        <figcaption id="enneagram-decision-caption">{t("看你还缺哪条信息，再选下一步。", "看你還缺哪條資訊，再選下一步。", "Choose a next step based on what you still need to know.")}</figcaption>
        <HollandScrollRegion labelId="enneagram-decision-caption" locale={locale}>
          <ul className={styles.zhCareerDecisionList}>
            {actions.map(([Icon, condition, title, detail]) => (
              <li key={title}>
                <span className={styles.zhCareerDecisionIcon}><Icon size={21} aria-hidden /></span>
                <span className={styles.zhCareerDecisionCondition}>{condition}</span>
                <h4>{title}</h4><p>{detail}</p>
              </li>
            ))}
          </ul>
        </HollandScrollRegion>
      </figure>
      {cases.map(({ id, title, lead, caption, pair, note, link }, index) => (
        <Fragment key={id}>
          <h3>{title}</h3>
          <p>{lead}</p>
          <figure className={styles.zhCareerRoleExample}>
            <HollandScrollRegion labelId={id} locale={locale} kind="table">
              <table className={styles.zhCareerRoleTable}>
                <caption id={id}>{caption}</caption>
                <thead><tr><th scope="col">{t("看什么", "看什麼", "Consider")}</th>{pair.map((item, i) => (
                  <th scope="col" key={item.title}>{index === 0 && <span>{t("情境", "情境", "Situation ")}{i === 0 ? t("一", "一", "1") : t("二", "二", "2")}</span>}{item.title}</th>
                ))}</tr></thead>
                <tbody>{pair[0].fields.map(({ label, text }, i) => (
                  <tr key={label}><th scope="row">{label}</th><td data-heading={locale === "zh" ? undefined : pair[0].title}>{text}</td><td data-heading={locale === "zh" ? undefined : pair[1].title}>{pair[1].fields[i].text}</td></tr>
                ))}</tbody>
              </table>
            </HollandScrollRegion>
            <figcaption>{note}<Link className={styles.zhInlineLink} href={link.href} prefetch={false}>{link.label}</Link></figcaption>
          </figure>
        </Fragment>
      ))}
      <p>{t("换个场合再想一次。如果面对熟人和负责人时你的反应不同，可以回到", "換個場合再想一次。如果面對熟人和負責人時你的反應不同，可以回到", "If you react differently with a teammate and a department head, revisit the ")}<a className={styles.zhInlineLink} href="#contexts">{t("两次会议的例子", "兩次會議的例子", "two meeting examples")}</a>{t("，比较自己当时承担的责任。", "，比較自己當時承擔的責任。", " and compare what you were responsible for each time.")}</p>
      <h3>{t("拿到九型报告后，可以做一次什么练习？", "拿到九型報告後，可以做一次什麼練習？", "What can I try after reading my report?")}</h3>
      <p>{t("从报告里挑出两项分数接近的动机，分别写下它们能解释的一次反应。下次遇到类似的事，换一种说法，记下对方的回应和自己的感受。", "從報告裡挑出兩項分數接近的動機，分別寫下它們能解釋的一次反應。下次遇到類似的事，換一種說法，記下對方的回應和自己的感受。", "Pick two close scores. For each, describe a reaction it might explain. Next time, try a different way of phrasing your request. Write down their response and how you felt. ")}<a className={styles.zhInlineLink} href="#profiles">{t("查看近分比较示例", "查看分數接近比較示例", "See a close pair")}</a></p>
      <h3 id={chapter.aliases[1]} className={styles.zhCareerToolHeading}>{interpretation.title}</h3>
      <p>{interpretation.text}<Link className={styles.zhInlineLink} href={traits.href} prefetch={false}>{traits.label}</Link></p>
      <div className={styles.zhCareerToolWrap}>
        <HollandScrollRegion labelId="enneagram-tools-caption" locale={locale} kind="table">
          <table className={styles.table}>
            <caption id="enneagram-tools-caption">{tools.title}</caption>
            <thead><tr>{tools.columns.map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead>
            <tbody>{tools.rows.map(([name, ...cells], i) => (
              <tr key={name} data-current={i === 0 || undefined}>
                <th scope="row">{name}</th>{cells.map((cell, j) => <td data-heading={locale === "zh" ? undefined : tools.columns[j + 1]} key={cell}>{cell}</td>)}
              </tr>
            ))}</tbody>
          </table>
        </HollandScrollRegion>
      </div>
      <p>{t("组合阅读时，即使大五尽责性较高，或 MBTI 偏 J，也可以继续追问：赶工时，你更在意守住标准、让成果被认可，还是自己掌握节奏？", "即使大五人格的盡責性分數很高，或 MBTI 偏向 J，還是可以多問自己一句：趕著交件時，我最在意的是符合標準、成果受到肯定，還是能自己掌握工作步調？", "Even if you score high in Big Five conscientiousness or prefer J on the MBTI, a deadline raises another question. Are you trying to meet a standard, earn recognition or control the pace?")}</p>
      <Link className={styles.textLink} href={preferences.href} prefetch={false}>{preferences.label}<ArrowRight size={16} aria-hidden /></Link>
    </div>
  );
}
