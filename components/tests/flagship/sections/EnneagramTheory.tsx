import { wording } from "@/content/tests/flagship/enneagram-personality-test-nine-types/wording";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { ArrowUpRight, Info } from "lucide-react";
import Link from "next/link";
import { enneagramLanding } from "@/content/tests/flagship/enneagram-personality-test-nine-types";
import { HollandScrollRegion } from "../../HollandScrollRegion";
import styles from "../../holland-flagship.module.css";
import { EnneagramMap } from "./EnneagramMap";

export function EnneagramTheory({ locale }: { locale: DisplayLocale }) {
  const t = wording(locale);
  const chapters = enneagramLanding[locale].chapters;
  const chapter = chapters[3];
  const [map, note, links] = chapter.blocks;
  const [structure, wings, lines] = map.notes;
  const guide = links.items[0];
  return (
    <div className={styles.zhEditorialBody + " " + styles.zhScience}>
      <p><strong>{t("九型人格用九种动机解释反复出现的选择。", "九型人格用九種動機解釋反覆出現的選擇。", "The Enneagram offers nine explanations for recurring choices. ")}</strong>{chapter.lead} <a className={styles.zhInlineLink} href="#what-it-is">{t("查看九型理论与问卷的演进", "查看九型理論與問卷的演進", "Trace the history of the questionnaire")}</a></p>
      <h3>{structure.label}</h3>
      <p>{structure.text}</p>
      <aside className={styles.zhEditorialCallout}>
        <h4><Info size={19} aria-hidden />{note.title}</h4>
        <p>{note.text}</p>
        <ul className={styles.zhCalloutLinks}>
          <li><a href="#enneagram-model-sources">{t("查阅九型图的理论依据", "查閱九型圖的理論依據", "Check the theory behind the diagram")}<ArrowUpRight size={15} aria-hidden /></a></li>
        </ul>
      </aside>
      <h3>{wings.label}</h3>
      <p>{wings.text} <Link className={styles.zhInlineLink} href={guide.href} prefetch={false}>{guide.label}</Link></p>
      <h3>{lines.label}</h3>
      <div className={styles.zhScienceDiagram}>
        <div className={styles.zhScienceTracks}>
          <article><span>{t("沿圆周看", "沿圓周看", "Around the circle")}</span><h4>{t("哪两个位置紧挨着五号？", "哪兩個位置緊挨著五號？", "Which types sit next to 5?")}</h4><p>{t("四号与六号是五号的邻位，用来讨论侧翼。", "四號與六號是五號的鄰位，用來討論側翼。", "Types 4 and 6 are its neighbors. Compare them as possible wings.")}</p></article>
          <article><span>{t("沿内部连线看", "沿內部連線看", "Across the circle")}</span><h4>{t("哪两个位置与五号直接相连？", "哪兩個位置與五號直接相連？", "Which types connect directly to 5?")}</h4><p>{t("七号与八号提供观察压力与放松状态的线索。", "七號與八號提供觀察壓力與放鬆狀態的線索。", "Types 7 and 8 suggest questions about stress and ease. They don’t predict a response.")}</p></article>
        </div>
        <div className={styles.zhScienceShared}>
          <h4>{t("在同一张九点图上对照两种关系", "在同一張九點圖上對照兩種關係", "Explore both relationships on one diagram")}</h4>
          <p>{t("选择任一编号，琥珀色标出邻位，深绿实线指向相连的两个类型。", "選擇任一編號，琥珀色標出鄰位，深綠實線指向相連的兩個類型。", "Choose a number. Amber marks the neighbors. Solid lines show the two connections.")}</p>
          <EnneagramMap locale={locale} names={chapters[0].blocks[0].names} />
        </div>
        <p className={styles.zhScienceDiagramFoot}>{lines.text} <a className={styles.zhInlineLink} href="#trio-exploration">{t("对照九种动机的日常例子", "對照九種動機的日常例子", "Explore everyday examples of all nine motivations")}</a></p>
      </div>
      <div className={styles.zhScienceTableWrap}>
        <HollandScrollRegion labelId="enneagram-theory-caption" locale={locale} kind="table">
          <table className={styles.zhScienceTable}>
            <caption id="enneagram-theory-caption">{t("九型理论、量表研究和费马题本分别能说明什么", "九型理論、量表研究和費馬問卷分別能說明什麼", "What theory, research and this questionnaire can each tell you")}</caption>
            <thead><tr><th scope="col">{t("依据", "依據", "Source")}</th><th scope="col">{t("回答的问题", "回答的問題", "Question")}</th><th scope="col">{t("怎样使用", "怎樣使用", "How to use it")}</th></tr></thead>
            <tbody>
              <tr><th scope="row">{t("九型理论", "九型理論", "Enneagram theory")}</th><td data-heading={locale === "zh" ? undefined : t("回答的问题", "回答的問題", "Question")}>{t("核心型、侧翼和连线如何关联？", "核心型、側翼和連線如何關聯？", "How do core type, wings and lines relate?")}</td><td data-heading={locale === "zh" ? undefined : t("怎样使用", "怎樣使用", "How to use it")}>{t("用邻位比较动机，用连线提出观察问题。", "用鄰位比較動機，用連線提出觀察問題。", "Compare neighboring types. Use the lines to ask questions about different situations.")}</td></tr>
              <tr><th scope="row">{t("量表研究", "量表研究", "Scale research")}</th><td data-heading={locale === "zh" ? undefined : t("回答的问题", "回答的問題", "Question")}>{t("不同量表能否稳定地区分这些类型？", "不同量表能否穩定地區分這些類型？", "Do instruments consistently distinguish the proposed types?")}</td><td data-heading={locale === "zh" ? undefined : t("怎样使用", "怎樣使用", "How to use it")}>{t("核对研究使用的题本。连线不能预测你的压力反应。", "核對研究使用的問卷。連線不能預測你的壓力反應。", "Check which form the study tested. Lines cannot predict your reaction to stress.")}</td></tr>
              <tr><th scope="row">{t("费马 105 题", "費馬 105 題", "FermatMind’s 105 items")}</th><td data-heading={locale === "zh" ? undefined : t("回答的问题", "回答的問題", "Question")}>{t("这次作答中，哪些动机得分更高？", "這次作答中，哪些動機得分更高？", "Which motivations scored higher this time?")}</td><td data-heading={locale === "zh" ? undefined : t("怎样使用", "怎樣使用", "How to use it")}>{t("保留近分候选，不自动判定侧翼。", "保留分數接近的候選類型，不自動判定側翼。", "Keep close candidates in view. Rank alone can’t identify a wing. ")}<a className={styles.zhInlineLink} href="#trio-method">{t("查本题本计分", "查這份問卷計分", "Check the scoring")}</a></td></tr>
            </tbody>
          </table>
        </HollandScrollRegion>
      </div>
      <p className={styles.zhScienceNext} id="enneagram-model-sources" style={{ scrollMarginTop: "9rem" }}>{t("理论参考来自九型人格研究所的", "理論參考來自九型人格研究所的", "See the Enneagram Institute’s ")}<a className={styles.zhInlineLink} href="https://www.enneagraminstitute.com/how-the-enneagram-system-works/">{t("九型图解", "九型圖解", "diagram guide")}</a>{t("与", "與", " and ")}<a className={styles.zhInlineLink} href="https://www.enneagraminstitute.com/type-5/">{t("五号说明", "五號說明", "Type 5 description")}</a>{t("。量表研究能支持哪些结论？", "。量表研究能支持哪些結論？", ". For the evidence on measurement, ")}<a className={styles.zhInlineLink} href="#enneagram-science">{t("见第 12 章 ↓", "見第 12 章 ↓", "see chapter 12 ↓")}</a>
      </p>
    </div>
  );
}
