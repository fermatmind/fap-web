import {Application} from "../../master/Application";
import { wording } from "@/content/tests/flagship/enneagram-personality-test-nine-types/wording";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { Fragment } from "react";
import Link from "next/link";
import { ClipboardCheck, MessageCircleQuestion, NotebookPen } from "lucide-react";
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
      note: t("这些对话只供练习。对方为什么没回复、能不能改时间，都需要听对方怎么说。", "這些對話只供練習。對方為什麼沒回覆、能不能改時間，都需要聽對方怎麼說。", "These are practice lines. Ask your partner what happened and whether a different time would work. "),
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

  const situations = <>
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
            <figcaption>{note}{locale==="zh" && link.href.startsWith("#") ? <a className={styles.zhInlineLink} href={link.href}>{link.label}</a> : <Link className={styles.zhInlineLink} href={link.href} prefetch={false}>{link.label}</Link>}</figcaption>
          </figure>
        </Fragment>
      ))}
      <p>{t("换个场合再想一次。如果面对熟人和负责人时你的反应不同，可以回到", "換個場合再想一次。如果面對熟人和負責人時你的反應不同，可以回到", "If you react differently with a teammate and a department head, revisit the ")}<a className={styles.zhInlineLink} href="#contexts">{t("两次会议的例子", "兩次會議的例子", "two meeting examples")}</a>{t("，比较自己当时承担的责任。", "，比較自己當時承擔的責任。", " and compare what you were responsible for each time.")}</p>
  </>;
  const toolsTable = <>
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
  </>;
  if(locale==="zh") return <Application
    intro={["为什么同一句「我想再等等」会有不同的意思？","比如同事催进度，你脱口而出「别催了」。如果给你半小时独处，你能松一口气吗？还是得等负责人说清验收要求，你才敢交稿？看看公开样张中分数最高的三项，再挑另外三项，试着找出更贴近自己的解释。","点选一种顾虑，想象只有图中那个条件发生变化。"]}
    charts={[
      {title:"推迟答复，可能在等什么？",scope:"105 题公开样张 · 排名前三，0–100 分",max:100,digits:2,rows:[
        ["五号",58.30,"理解事情的来龙去脉","让同事把材料留下，半小时后再来。若这段安静的时间已经够用，想想刚才被打断时，你正试图弄懂什么。"],
        ["一号",56.85,"确认交出去的东西合格","给你一份明确的验收清单。即使还会有人来问进度，你现在能放心交第一版吗？"],
        ["九号",54.17,"等大家能坐下来商量","两位同事同意先听完你的方案再提意见。如果这时你更愿意开口，刚才的犹豫可能与预想的争执有关。"]
      ],source:<a href="#profiles">核对样张中的候选动机</a>},
      {title:"还有哪些解释值得查一查？",scope:"同一份样张 · 另选三项作对照，0–100 分",max:100,digits:2,rows:[
        ["七号",52.15,"想把选择留到最后","如果今天只需要选一个试行方案，明天还能换，你愿意现在就答复吗？"],
        ["八号",48.15,"希望自己掌握节奏","交稿时间不变，但改由你决定什么时候同步进度。这样能减少你对催促的反感吗？"],
        ["三号",39.57,"担心别人如何评价进度","同事改成私下询问。如果让你介意的是在众人面前显得慢，换个场合可能比多给时间更有用。"]
      ],source:<a href="#trio-method">了解九项分数的算法</a>}
    ]}
    note="五号和一号只差 1.45 分。分差能告诉你这份答卷里两项得分有多接近，却不能替你选出那天的原因。即使三号排得靠后，公开汇报时也可能特别在意评价。"
    topics={[
      ["怎么找一件不符合的事？","如果你觉得自己总要想透了才肯答复，找一次资料不齐却很快开口的经历。那次是谁在问？说错了能改吗？","把「我总要弄明白」改成一句带条件的话。比如「当答复会变成正式承诺时，我才想等材料齐了再说」。"],
      ["怎么知道对方为什么催？","同事可能在等你的数字去排生产，也可能只想知道今天能不能下班。先问清楚他下一步要做什么。","对方的回答能帮你决定先交哪一部分。自己的报告只能提供自我观察的线索，不能代替对方说出理由。"]
    ]}
    extra={<div className={styles.zhEditorialBody}>{situations}{toolsTable}</div>}
    exercise={["拿到报告后，怎样试一次新的回应？","从分数接近的两项里，各挑一个能解释这次摩擦的理由。",[
      ["记下原话。","把对方说了什么和你当时想到什么分开。"],
      ["换一个条件。","先谈交付标准，保持时间和分工不变。"],
      ["留意反应。","约定下次答复时间，记下你还在担心什么。"]
    ],"如果清单已经拿到了，还是不想交呢？","可以说「标准我清楚了，给我半小时把两份数据对一遍，两点回复你」。","如果数据核对完仍然不安，再想想哪一种解释没有说通，允许暂时没有答案。"]}
    resources={["还有哪件事没想明白？","根据这次对话留下的问题继续读。",[
      ["辨别相近类型","再找一个与首选解释不符的反例。","#enneagram-science"],
      ["换个场景比较","回想面对熟人和负责人时有哪些变化。","#contexts"],
      [preferences.label,"区分行事偏好与自己在维护的东西。",preferences.href]
    ],"下次谈起这件事，先说清希望改变的具体约定。"]}
  />;
  if(locale==="zh-TW") return <Application
    intro={["同樣一句「我想再等等」，你在等什麼？","同事追問進度，你差點脫口而出「別再催了」。給你半小時安靜想一想，你就能放心嗎？還是要等負責人說清楚驗收標準，你才敢交件？先看公開範例中分數最高的三型，再跟另外三型比較，找出最貼近當時心情的解釋。","點選一個類型，想像只有圖中提到的條件改變了。"]}
    charts={[
      {title:"遲遲沒答覆，可能有哪些顧慮？",scope:"105 題公開範例 · 前三名，0–100 分",max:100,digits:2,rows:[
        ["第五型",58.30,"想弄懂事情的來龍去脈","請同事把資料留下，半小時後再來。如果有這段安靜的時間就夠了，回想一下，思緒被打斷時你正想釐清什麼？"],
        ["第一型",56.85,"想確定交出去的成果符合要求","拿到一份清楚的驗收清單後，即使同事還會來問進度，你能放心交出初稿嗎？"],
        ["第九型",54.17,"想等大家能好好談","兩位同事都同意先聽完你的提案再給意見。如果這時你比較願意開口，剛才的猶豫可能跟擔心起爭執有關。"]
      ],source:<a href="#profiles">核對報告範例中的候選類型</a>},
      {title:"還有哪些可能？",scope:"同一份範例 · 另選三型比較，0–100 分",max:100,digits:2,rows:[
        ["第七型",52.15,"想保留其他選擇","如果今天只要選一個方案試辦，明天還能換，你願意現在就答覆嗎？"],
        ["第八型",48.15,"想自己掌握工作步調","交件時間不變，改由你決定幾點回報進度。這樣一來，被催促時還會那麼反感嗎？"],
        ["第三型",39.57,"在意別人怎麼看自己的進度","同事改成私下問你。如果你擔心的是在大家面前顯得動作慢，換個場合可能比多給一點時間更有用。"]
      ],source:<a href="#trio-method">了解九項分數怎麼算</a>}
    ]}
    note="第五型和第一型只差 1.45 分。分差能告訴你這份答卷裡的兩項分數有多接近，卻無法判斷當天是哪個原因讓你猶豫。即使第三型排名較後面，公開報告進度時也可能特別在意別人的評價。"
    topics={[
      ["怎麼找一個反例？","如果你覺得自己總要想清楚才肯答覆，回想一次資料還沒到齊，你卻很快就開口的經驗。當時是誰在問？說錯了還能改嗎？","替「我總要弄懂才肯說」加上一個條件。比方說，「只有當答覆會變成正式承諾時，我才想等資料到齊再說。」"],
      ["怎麼知道同事為什麼一直催？","同事可能在等你提供數字，好安排生產進度，也可能只想知道今天能不能準時下班。先問對方接下來要做什麼。","聽完回答，你才知道可以先交哪一部分。你的報告能提供觀察自己的線索，對方的理由還是得聽他親口說。"]
    ]}
    extra={<div className={styles.zhEditorialBody}>{situations}{toolsTable}</div>}
    exercise={["看完報告，怎麼試著換個方式回應？","挑兩個分數接近的類型，各想一個能解釋這次摩擦的理由。",[
      ["記下原話。","把對方說的話和你當下冒出的念頭分開寫。"],
      ["改一個條件。","先談好驗收標準，時間和分工維持不變。"],
      ["留意反應。","約好下次回覆的時間，記下你還在擔心什麼。"]
    ],"拿到清單了，還是不想交件呢？","試著說：「標準我清楚了，給我半小時核對兩份資料，下午兩點回覆你。」","如果核對完還是不放心，再想想哪個解釋說不通。暫時找不到答案也沒關係。"]}
    resources={["還有什麼想釐清的？","從這次談話留下的疑問繼續找線索。",[
      ["分辨相近的類型","再找一個不符合原先推測的例子。","#enneagram-science"],
      ["換個場合比較","面對熟人和負責人時，你的反應有什麼不同？","#contexts"],
      [preferences.label,"分清楚平常的做事偏好和當時想維護的事。",preferences.href]
    ],"下次談起這件事，先說清楚你希望調整哪一項約定。"]}
  />;
  return <Application
    intro={["What might you mean by “I need a little more time”?","A colleague asks for an update and you snap, “Stop chasing me.” Would half an hour without interruptions help? Or do you need the project lead to spell out what counts as a finished draft? Compare the three highest scores in the sample report with three other possibilities.","Select a type and imagine that only the condition described changes."]}
    charts={[
      {title:"What are you waiting for?",scope:"105-question sample · Top three scores on a 0–100 scale",max:100,digits:2,rows:[
        ["Type 5",58.30,"Time to understand the problem","Your colleague leaves the files with you and returns half an hour later. If that quiet stretch was enough, what were you trying to figure out when they interrupted?"],
        ["Type 1",56.85,"Clear standards for the draft","You get a checklist of requirements. Even if people keep asking for updates, would you now feel comfortable sending the first draft?"],
        ["Type 9",54.17,"A chance to talk without arguing","Two coworkers agree to hear your proposal in full before commenting. If it feels easier to speak now, you may have been anticipating a clash."]
      ],source:<a href="#profiles">Compare the leading types in the sample report</a>},
      {title:"What else might explain your reaction?",scope:"Same sample · Three other scores on a 0–100 scale",max:100,digits:2,rows:[
        ["Type 7",52.15,"Keeping your options open","You only need to pick one approach to try today. If you can switch tomorrow, would you give an answer now?"],
        ["Type 8",48.15,"Setting your own pace","The deadline stays the same, but you choose when to send updates. Does that ease the frustration of feeling closely managed?"],
        ["Type 3",39.57,"How others see your progress","Your colleague asks in private. If you worried about looking slow in front of the team, a change of setting might help more than extra time."]
      ],source:<a href="#trio-method">How the nine scores are calculated</a>}
    ]}
    note="Only 1.45 points separate Types 5 and 1. That gap tells you how close the scores are on this questionnaire. It can’t tell you why you hesitated that day. Even with a lower score for Type 3, you might care deeply about how you come across in a public update."
    topics={[
      ["Can you find a counterexample?","If you think you always need to understand everything before you reply, recall a time you answered quickly with incomplete information. Who was asking? Could you change your answer?","Try adding a condition to your explanation. “I wait until I have all the facts when I know my answer will count as a firm commitment.”"],
      ["Why does your colleague keep asking?","They may need your figures to schedule production. They may just want to know if they can leave on time. Ask what they need to do next.","Their answer can help you decide which part to send first. Your report offers clues about your own reactions. Only your colleague can explain theirs, and one exchange can’t establish either person’s type."]
    ]}
    extra={<div className={styles.zhEditorialBody}>{situations}{toolsTable}</div>}
    exercise={["How could you try a different reply?","Pick two types with similar scores. For each, identify one concern that could explain the disagreement.",[
      ["Record the exchange.","Write down their exact words separately from your first thought."],
      ["Change one condition.","Agree on requirements while keeping the deadline and responsibilities the same."],
      ["Notice your reaction.","Set a time for the next update. What still worries you?"]
    ],"What if you have the checklist but still hesitate?","Try saying, “The requirements are clear. Give me half an hour to check the figures against both files. I’ll get back to you at 2 p.m.”","If you still feel uneasy after checking the figures, reconsider which explanation fits. It’s fine to leave the question open."]}
    resources={["What’s still unclear?","Follow up on a question from the conversation.",[
      ["Compare similar types","Look for another example that challenges your first explanation.","#enneagram-science"],
      ["Change the setting","Compare how you react to a close colleague and a project lead.","#contexts"],
      [preferences.label,"Distinguish how you prefer to work from what you wanted to protect.",preferences.href]
    ],"Next time you discuss the issue, name the specific agreement you’d like to change."]}
  />;
}
