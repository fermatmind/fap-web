import { wording } from "@/content/tests/flagship/enneagram-personality-test-nine-types/wording";
import type { DisplayLocale } from "@/lib/i18n/locales";
import css from "./profile-visuals.module.css";
import { enneagramLanding } from "@/content/tests/flagship/enneagram-personality-test-nine-types";
import styles from "../../holland-flagship.module.css";
import { HistoryPortraitGrid } from "./HistoryPortraitGrid";

export function EnneagramStories({ locale }: { locale: DisplayLocale }) {
  const t = wording(locale);
  const chapter = enneagramLanding[locale].chapters[5];
  const [portraits, exercise] = chapter.blocks;
  return (
    <div className={styles.zhRoleStories}>
      <p>{chapter.lead}</p>
      <p>{t("点开下面八张人物卡，可以查看每件事的出处。读到“换成今天的你”时，想想自己有没有做过类似的事，再用卡片末尾的问题区分两种可能的动机。", "點開下面八張人物卡，可以查看每件事的出處。讀到「換成今天的你」時，想想自己有沒有做過類似的事，再用卡片末尾的問題區分兩種可能的動機。", "Select any portrait to check the source. Recall a similar choice of your own and use the question on the card to compare two possible reasons.")}</p>
      <HistoryPortraitGrid locale={locale} stories={portraits.items} />
      <h3>{exercise.title}</h3>
      <ol className={css.practiceStrip}>
        <li><strong>{t("记下行动", "記下行動", "Describe the action")}</strong>{t("上次交稿前，你又核对了哪一处？", "上次交稿前，你又核對了哪一處？", "What did you check once more before sending your last draft?")}</li>
        <li><strong>{t("列出两种理由", "列出兩種理由", "Name two reasons")}</strong>{t("你更想弄懂原理，还是担心漏掉错误？", "你更想弄懂原理，還是擔心漏掉錯誤？", "Did you want to understand the logic or catch an error?")}</li>
        <li><strong>{t("换个条件", "換個條件", "Change one condition")}</strong>{t("如果同事已确认无误，你还会继续查吗？", "如果同事已確認無誤，你還會繼續查嗎？", "If someone confirmed it was accurate, would you still check?")}</li>
      </ol>
      <p>{t("同一个行动可以有几种解释。问卷又怎样把一个回答计入不同类型？", "同一個行動可以有幾種解釋。問卷又怎樣把一個回答計入不同類型？", "One action can have several explanations. How can a single response count toward different types? ")}<a className={styles.zhInlineLink} href="#trio-method">{t("看第 14 题的加权算例", "看第 14 題的加權算例", "Work through item 14")}</a>{locale === "en" ? "." : "。"}</p>
    </div>
  );
}
