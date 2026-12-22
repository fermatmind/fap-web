import { landingPortraits } from "@/content/tests/iq-master/entries/media";
import { HistoryCases } from "../../master/HistoryCases";
import Image from "next/image";
import Link from "next/link";
import { storyTitles } from "@/content/tests/flagship/disc/storyTitles";
import type { DiscChapter, DiscFlagshipContent } from "@/content/tests/flagship/schema";
import { globalHistoryResultPath } from "@/lib/entertainment/global-history/config";
import { findHistoryPerson, historyPeople } from "@/lib/entertainment/global-history/people";
import { validatePortraits } from "@/lib/tests/flagshipValidation";
import base from "../../holland-flagship.module.css";
import styles from "../big5.module.css";
import s from "./disc-stories.module.css";

const words = {
  zh: {
    intro: `下面八个例子选自费马历史人物库的 ${historyPeople.length} 位人物。点开卡片可以查看事件和出处。档案能说明当时发生了什么，却无法告诉我们一个人平时多常这样做，也不能据此推算他的 DISC 分数。`,
    focus: "观察角度", open: "查看史料", read: "阅读档案原证", close: "关闭", previous: "对照三份 DISC 答卷",
  },
  "zh-TW": {
    intro: `以下八個例子選自費馬歷史人物庫的 ${historyPeople.length} 位人物。點選姓名可查閱事件和出處。史料記下了當事人的做法，卻無法告訴我們他平常有多常這樣做，也無法用來推算他的 DISC 分數。`,
    focus: "觀察角度", open: "查看史料", read: "查閱史料出處", close: "關閉", previous: "對照三份 DISC 答卷",
  },
  en: {
    intro: `These eight examples come from FermatMind’s collection of ${historyPeople.length} historical figures. Select a name to check the episode and its source. One record cannot tell us how often someone acted that way or establish a DISC score.`,
    focus: "Observe", open: "View source", read: "Read the record", close: "Close", previous: "Compare the three sample profiles",
  },
};

export function DiscStories({ chapter, locale }: { chapter: DiscChapter; locale: DiscFlagshipContent["locale"] }) {
  const portraits = chapter.blocks.find(b => b.type === "portraits");
  const exercise = chapter.blocks.find(b => b.type === "cards");
  if (!portraits || exercise?.items.length !== 3) throw new Error("Incomplete DISC history chapter");
  validatePortraits(portraits.items);
  const t = words[locale];
  const intro = <>
      <p>{chapter.lead} <a href="#disc-examples" className={base.zhInlineLink}>{t.previous}</a></p>
      <p>{t.intro}</p>
  </>;
  const cards = (
      <ul className={base.zhRoleGrid}>
        {portraits.items.map(({ personId, evidenceId, displayName, activity, interest, prompt }) => {
          const id = "disc-source-" + personId;
          const fullName = findHistoryPerson(personId)?.name[locale] ?? displayName;
          const record = storyTitles[personId]?.[locale];
          if (!record || !displayName || !prompt) throw new Error("Missing DISC story details for " + personId);
          return <li key={personId} className={styles.person} data-flagship-portrait={personId}>
            <div className={base.zhRolePortrait}>
              <Image src={landingPortraits.history.src(personId)} alt={landingPortraits.history.alt} width={108} height={108}/>
              <h3><button type="button" popoverTarget={id} aria-label={displayName+" · "+t.open}>{displayName}</button></h3>
            </div>
            <div className={base.zhRoleCardCopy}>
              <strong>{t.focus} · {interest}</strong>
              <p>{activity}</p>
              <p className={s.prompt}>{prompt}</p>
            </div>
            <div popover="auto" id={id} className={styles.source + " " + s.record} aria-labelledby={id+"-name"}>
              <h3 id={id+"-name"}>{fullName}</h3>
              <strong>{record.title}</strong>
              <p>{activity}</p>
              <small>{record.source} · {evidenceId.toUpperCase()}</small>
              <div>
                <Link prefetch={false} href={globalHistoryResultPath(locale,personId)+"#"+evidenceId}>{t.read} ↗</Link>
                <button type="button" popoverTarget={id} popoverTargetAction="hide">{t.close}</button>
              </div>
            </div>
          </li>;
        })}
      </ul>
  );
  const practice = (
      <ol className={styles.selfCheck}>
        {exercise.items.map(({title,text}) => <li key={title}><strong>{title}</strong>{locale === "en" && " "}{text}</li>)}
      </ol>
  );
  if (locale === "zh") return <div className={styles.landing+" "+s.stories}>
    <HistoryCases intro={intro} practice={practice} title={exercise.title ?? "怎样对照自己的行为风格？"} topics={[
      ["谁在推动决定","有人说“先试一天”，有人接着邀请大家发言。比较两句话分别让讨论往哪走。",["看四种行为","#disc-directions"]],
      ["相同的 D 分数","两份答卷的 D 都是 83.3 分，I 分别为 63.3 和 78.3。为什么一份报告同时列出 D 和 I？",["核对分差规则","#questionnaire-reading-scope"]],
      ["谁在支持同伴","同事遇到困难时，你是先接手一部分任务，还是帮他把问题说清楚？",["比较沟通方式","#disc-cooperation"]],
      ["什么时候会再查一次","账目差了一笔，先核对记录还是先找经手人？换个截止时间，你会换做法吗？",["比较工作情境","#disc-context"]],
      ["怎样回答频率题","想想最近三个月里有机会发言的几次会议，再判断你有多常主动提出建议。",["看选项与分数","#questionnaire-method"]],
      ["怎样核实自我印象","请同事举出你最近一次主动协调的例子。你们记得的场合和动作一样吗？",["了解自评局限","#disc-evidence"]],
    ]}>{cards}</HistoryCases>
  </div>;
  if (locale === "zh-TW") return <div className={styles.landing+" "+s.stories}>
    <HistoryCases intro={intro} practice={practice} title={exercise.title ?? "怎麼對照自己的行為風格？"} topics={[
      ["誰在推動決定？","有人提議「先試一天」，有人接著邀請大家發言。這兩句話分別讓討論往哪個方向走？",["看四種行為風格","#disc-directions"]],
      ["D 同分，結果怎麼不同？","兩份答卷的 D 都是 83.3 分，I 分別是 63.3 和 78.3 分。為什麼只有一份報告把 D 和 I 列在一起？",["查看分差規則","#questionnaire-reading-scope"]],
      ["你會怎麼支持同事？","同事遇到困難時，你會先接手一部分工作，還是幫他釐清問題？",["比較溝通方式","#disc-cooperation"]],
      ["什麼時候會再查一次？","帳目少了一筆，你會先核對紀錄，還是找經手的人？如果今天就得交件，你會改變做法嗎？",["比較工作情境","#disc-context"]],
      ["怎麼回答頻率題？","回想過去三個月開會時，有幾次你有機會發言？其中有幾次你主動提出建議？",["對照選項與分數","#questionnaire-method"]],
      ["別人看到的也一樣嗎？","請同事舉出你最近主動協調的一個例子。你們記得的場合和做法一樣嗎？",["了解自評的限制","#disc-evidence"]],
    ]}>{cards}</HistoryCases>
  </div>;
  return <div className={styles.landing+" "+s.stories}>
    <HistoryCases intro={intro} practice={practice} title={exercise.title ?? "How do you recognize your own DISC style?"} topics={[
      ["Who moves the decision forward?","One person suggests a one-day trial. Another asks everyone to weigh in. How does each move change the discussion?",["Explore the four DISC styles","#disc-directions"]],
      ["Same D score, different profiles","Both respondents score 83.3 on D. Their I scores are 63.3 and 78.3. Why does only one report list D and I together?",["Check the score gap rule","#questionnaire-reading-scope"]],
      ["How do you support a colleague?","When someone gets stuck, do you take on part of the task or help them pinpoint the problem?",["Compare communication styles","#disc-cooperation"]],
      ["When do you double-check?","A transaction is missing. Do you check the records or ask the person who handled it first? Would a tighter deadline change your approach?",["Compare work situations","#disc-context"]],
      ["How often do you speak up?","Think of meetings over the past three months where you had a chance to speak. How often did you make a suggestion?",["See how responses are scored","#questionnaire-method"]],
      ["What did others notice?","Ask a colleague to recall a time you helped coordinate a project. Do you remember the same moment and the same actions?",["Explore the limits of self-report","#disc-evidence"]],
    ]}>{cards}</HistoryCases>
  </div>;
}
