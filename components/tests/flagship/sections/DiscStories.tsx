import Image from "next/image";
import Link from "next/link";
import { storyTitles } from "@/content/tests/flagship/disc/storyTitles";
import type { DiscChapter, DiscFlagshipContent } from "@/content/tests/flagship/schema";
import { globalHistoryPortraitPath, globalHistoryResultPath } from "@/lib/entertainment/global-history/config";
import { findHistoryPerson, historyPeople } from "@/lib/entertainment/global-history/people";
import { validatePortraits } from "@/lib/tests/flagshipValidation";
import base from "../../holland-flagship.module.css";
import styles from "../big5.module.css";
import s from "./disc-stories.module.css";

const words = {
  zh: {
    intro: `下面八个例子选自费马历史人物库的 ${historyPeople.length} 位人物。点开卡片可以查看事件和出处。档案能说明当时发生了什么，却无法告诉我们一个人平时多常这样做，也不能据此推算他的 DISC 分数。`,
    focus: "观察角度", open: "查看史料", read: "阅读档案原证", close: "关闭", previous: "对照上一章的三份答卷",
  },
  "zh-TW": {
    intro: `以下八個例子選自費馬歷史人物庫的 ${historyPeople.length} 位人物。點選卡片可查看事件和出處。檔案能說明當時發生了什麼，卻無法告訴我們一個人平常多常這樣做，也不能據此推算他的 DISC 分數。`,
    focus: "觀察角度", open: "查看史料", read: "閱讀檔案原證", close: "關閉", previous: "對照上一章的三份答卷",
  },
  en: {
    intro: `These eight examples come from FermatMind’s collection of ${historyPeople.length} historical figures. Open a card to check the episode and its source. One record cannot tell us how often someone acted that way or establish a DISC score.`,
    focus: "Observe", open: "View source", read: "Read the record", close: "Close", previous: "Compare the three sample profiles",
  },
};

export function DiscStories({ chapter, locale }: { chapter: DiscChapter; locale: DiscFlagshipContent["locale"] }) {
  const portraits = chapter.blocks.find(b => b.type === "portraits");
  const exercise = chapter.blocks.find(b => b.type === "cards");
  if (!portraits || exercise?.items.length !== 3) throw new Error("Incomplete DISC history chapter");
  validatePortraits(portraits.items);
  const t = words[locale];
  return <div className={styles.landing}>
    <div className={base.zhRoleStories + " " + s.stories}>
      <p>{chapter.lead} <a href="#disc-examples" className={base.zhInlineLink}>{t.previous}</a></p>
      <p>{t.intro}</p>
      <ul className={base.zhRoleGrid}>
        {portraits.items.map(({ personId, evidenceId, displayName, activity, interest, prompt }) => {
          const id = "disc-source-" + personId;
          const fullName = findHistoryPerson(personId)?.name[locale] ?? displayName;
          const record = storyTitles[personId]?.[locale];
          if (!record || !displayName || !prompt) throw new Error("Missing DISC story details for " + personId);
          return <li key={personId} className={styles.person} data-flagship-portrait={personId}>
            <div className={base.zhRolePortrait}>
              <Image src={globalHistoryPortraitPath(personId)} alt="" width={108} height={108}/>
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
      <h3>{exercise.title}</h3>
      <ol className={styles.selfCheck}>
        {exercise.items.map(({title,text}) => <li key={title}><strong>{title}</strong>{text}</li>)}
      </ol>
    </div>
  </div>;
}
