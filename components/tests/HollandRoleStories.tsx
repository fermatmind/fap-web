import Image from "next/image";
import Link from "next/link";
import { BookOpen, ChartNoAxesColumnIncreasing, ClipboardList, Files, LibraryBig, Scale } from "lucide-react";
import {
  globalHistoryPath,
  globalHistoryPortraitPath,
  globalHistoryResultPath,
} from "@/lib/entertainment/global-history/config";
import { findHistoryPerson, historyPeople } from "@/lib/entertainment/global-history/people";
import styles from "./holland-flagship.module.css";
import { hollandText, type HollandLocale } from "@/lib/tests/hollandLanding";

// The interest label describes the documented activity on the cited card.
function roleStories(locale: HollandLocale) {
  const t = hollandText(locale);
  return [
    { personId: "leonardo-da-vinci", evidenceId: "e1", activity: t("画出制镜车床的结构草图", "Sketched the mechanism of a lathe for making mirrors", "畫出製鏡車床的結構草圖"), interest: t("R · 动手制作", "R · Making and building", "R・動手製作") },
    { personId: "marie-curie", evidenceId: "e1", activity: t("分离矿料并测量各部分的放射性", "Separated ore fractions and measured their radioactivity", "分離礦料後，測量各部分的放射性"), interest: t("I · 实验查证", "I · Testing a hypothesis", "I・用實驗查證") },
    { personId: "du-fu", evidenceId: "e1", activity: t("把茅屋漏雨的经历写成诗", "Wrote a poem about his leaking thatched roof", "把茅屋漏雨的經歷寫成詩"), interest: t("A · 文学表达", "A · Writing to express an experience", "A・文學表達") },
    { personId: "florence-nightingale", evidenceId: "e1", activity: t("制图比较两个时期的军队死因", "Used charts to compare causes of military deaths over two periods", "以圖表比較兩個時期的軍隊死因"), interest: t("I · 数据分析", "I · Analyzing data", "I・分析資料") },
    { personId: "benjamin-franklin", evidenceId: "e1", activity: t("在制宪会议上劝代表签署共同文本", "Urged delegates at the Constitutional Convention to sign the shared draft", "在制憲會議上勸說代表簽署共同文本"), interest: t("E · 协调与说服", "E · Persuading a group", "E・協調與說服") },
    { personId: "ada-lovelace", evidenceId: "e1", activity: t("用表格写出计算伯努利数的步骤", "Put the steps for calculating Bernoulli numbers into a table", "用表格寫出計算伯努利數的步驟"), interest: t("C · 梳理流程", "C · Organizing a process", "C・整理流程") },
    { personId: "william-shakespeare", evidenceId: "e1", activity: t("把古典故事写成《维纳斯与阿多尼斯》", "Retold a classical story in Venus and Adonis", "將古典故事寫成《維納斯與阿多尼斯》"), interest: t("A · 文学创作", "A · Creative writing", "A・文學創作") },
    { personId: "charles-darwin", evidenceId: "e1", activity: t("比较家鸽品种并讨论共同起源", "Compared breeds of domestic pigeons and discussed their common ancestry", "比較家鴿品種並討論共同祖先"), interest: t("I · 比较与推理", "I · Comparing and reasoning from evidence", "I・比較與推理") },
  ] as const;
}

function historyResources(locale: HollandLocale) {
  return {
    historyDirectory: `${globalHistoryPath(locale)}#history-directory`,
    hollandGuide: locale === "en"
      ? "/en/articles/what-is-riasec-holland-code-career-interest-test"
      : `/${locale}/articles/riasec-holland-career-interest-test-explained`,
    explorationWorksheet: `/${locale}/career/interest-worksheet#my-worksheet`,
  };
}
function resources(locale: HollandLocale) {
  const t = hollandText(locale);
  const { historyDirectory, hollandGuide, explorationWorksheet } = historyResources(locale);
  return [
    [LibraryBig, t("历史人物档案", "Historical profiles", "歷史人物檔案"), t("从人物目录查阅作品、决策与原始出处。", "Find documented work, decisions and original sources.", "查閱人物的作品、重要決定和原始來源。"), [
      [t("浏览人物目录", "Browse historical profiles", "瀏覽歷史人物目錄"), historyDirectory],
      [t("看达·芬奇手稿", "See Leonardo’s manuscript", "查閱達文西手稿"), `${globalHistoryResultPath(locale, "leonardo-da-vinci")}#e1`],
    ]],
    [BookOpen, t("霍兰德代码指南", "Holland Code guide", "何倫碼指南"), t("了解六类工作活动，再看三字代码遇到近分时怎么读。", "Get to know the six work interests and learn how to read a code when scores are close.", "認識六類工作活動，再了解分數接近時怎麼解讀何倫碼。"), [
      [t("阅读完整指南", "Read the full guide", "閱讀完整指南"), hollandGuide],
      [t("看近分示例", "Compare close scores", "查看近分範例"), "#faq-riasec-code"],
    ]],
    [Files, t("固定 IAR 报告样张", "Public IAR sample report", "公開 IAR 報告範例"), t("用一份公开示例练习看六维分数和并列兴趣。", "Practice reading six interest scores and a tie in a real report layout.", "用公開範例練習讀六型分數，看看並列怎麼呈現。"), [
      [t("打开 IAR 样张", "Open the IAR sample", "開啟 IAR 範例"), `/${locale}/reports/samples/holland`],
    ]],
    [Scale, t("比较两个职业", "Compare two careers", "比較兩種職業"), t("对照工业设计师和平面设计师的日常任务。", "Compare everyday tasks in industrial and graphic design.", "對照工業設計師和平面設計師的日常工作。"), [
      [t("比较两种设计岗位", "Compare the design roles", "比較兩種設計職務"), `/${locale}/career/compare?c1=industrial-designers&c2=graphic-designers`],
    ]],
    [ClipboardList, t("职业探索工作表", "Career exploration worksheet", "職涯探索工作表"), t("记录想试的活动，以及下一条要查的证据。", "Record a task to try and the next question to investigate.", "記下想試做的活動，以及下一個要查證的問題。"), [
      [t("填写工作表", "Open the worksheet", "開啟工作表"), explorationWorksheet],
    ]],
    [ChartNoAxesColumnIncreasing, t("霍兰德 60 题计分", "Scoring the 60-question Holland test", "霍蘭德 60 題計分"), t("查看原始分怎样换算成报告上的兴趣分。", "See how raw totals become interest scores in the report.", "了解原始分如何換算成報告上的興趣分數。"), [
      [t("查看计分示例", "See the scoring example", "查看計分範例"), "#faq-riasec-calculation"],
      [t("看 60 题流程", "See how the test works", "查看 60 題作答流程"), "#holland-flow"],
    ]],
  ] as const;
};

export function HollandRoleStories({ locale }: { locale: HollandLocale }) {
  const t = hollandText(locale);
  const { historyDirectory, hollandGuide, explorationWorksheet } = historyResources(locale);
  return <div className={styles.zhRoleStories}>
    <p>{t("居里夫妇", "Marie and Pierre Curie ", "居禮夫婦")}<Link className={styles.zhInlineLink} href={`${globalHistoryResultPath(locale, "marie-curie")}#e1`} prefetch={false}>{t("分离矿料并测量各部分的放射性", "separated ore fractions and measured their radioactivity", "分離礦料後測量各部分的放射性")}</Link>{t("，南丁格尔", ". Florence Nightingale ", "；南丁格爾則")}<Link className={styles.zhInlineLink} href={`${globalHistoryResultPath(locale, "florence-nightingale")}#e1`} prefetch={false}>{t("把两个时期的军队死因画成对照图", "charted causes of military deaths in two periods", "製圖比較兩個時期的軍隊死因")}</Link>{t(
      "。一项靠实验，一项靠统计，都是用证据追查问题。这正是",
      ". One used experiments and the other used statistics. Both followed the evidence to answer a question, a hallmark of Investigative (I) activity among the ",
      "。一組透過實驗，另一位利用統計，兩者都用證據追查問題，屬於",
    )}<Link className={styles.zhInlineLink} href={hollandGuide} prefetch={false}>{t("霍兰德六类兴趣", "six Holland interests", "霍蘭德六型興趣")}</Link>{t("中研究型（I）活动的共同点。", ".", "中的研究型（I）活動。")}</p>
    <p>{t("下方八个例子选自收录 ", "These eight examples come from a collection of ", "這八個例子選自收錄")}{historyPeople.length}{t(" 位人物的", " people in the ", " 位人物的")}<Link className={styles.zhInlineLink} href={historyDirectory} prefetch={false}>{t("费马历史人物库", "FermatMind history directory", "費馬歷史人物庫")}</Link>{t(
      "。点开人物卡，可以核对档案记下的事件和原始出处。卡上的字母标的是这件活动。人物自己的三字代码，需要看本人对多类活动的作答。",
      ". Open a profile to check the event and the original source. Each letter describes the activity shown on its card. A personal Holland Code comes from the person’s own assessment responses.",
      "。開啟人物卡即可核對事件和原始出處。字母標的是卡片上這項活動對應的興趣類型。個人的何倫碼需要本人作答才能得出。",
    )}</p>
    <ul className={styles.zhRoleGrid}>
      {roleStories(locale).map(({ personId, evidenceId, activity, interest }) => {
        const person = findHistoryPerson(personId);
        if (!person) return null;
        return <li key={personId} data-holland-role-person={personId}>
          <Link href={`${globalHistoryResultPath(locale, personId)}#${evidenceId}`} prefetch={false}>
            <div className={styles.zhRolePortrait}>
              <Image src={globalHistoryPortraitPath(personId)} alt="" width={108} height={108} />
              <h3>{locale === "zh-TW" ? person.name["zh-TW"] ?? person.name.zh : person.name[locale]}</h3>
            </div>
            <div className={styles.zhRoleCardCopy}>
              <strong>{interest}</strong>
              <p>{activity}</p>
            </div>
          </Link>
        </li>;
      })}
    </ul>
    <h3>{t("从人物故事到自己的职业探索", "Try an activity from one of these stories", "從人物故事延伸到自己的職涯探索")}</h3>
    <p>{t(
      "选两件同样感兴趣的活动，各做一次小练习。比如找一份公开数据画出对照图，再把结果写成一段给外行看的说明。用",
      "Pick two activities that appeal to you and try a small version of each. For example, chart a public dataset, then explain the result to someone new to the subject. Use the ",
      "挑兩件同樣有興趣的活動，各做一次小練習。例如用公開資料畫對照圖，再把結果寫成一段給外行人看的說明。用",
    )}<Link className={styles.zhInlineLink} href={explorationWorksheet} prefetch={false}>{t("职业探索工作表", "career exploration worksheet", "職涯探索工作表")}</Link>{t("记下你更愿意反复做哪一步，以及下一次想验证什么。", " to record which step you would repeat and what you want to check next.", "記下你比較想重複做哪個步驟，以及接下來想查證什麼。")}</p>
    <div className={styles.zhRoleResources}>
      {resources(locale).map(([Icon, title, detail, links]) => (
        <article className={styles.zhRoleResource} key={title}>
          <span className={styles.zhRoleResourceIcon}><Icon size={18} aria-hidden /></span>
          <h4>{title}</h4>
          <p>{detail}</p>
          <div className={styles.zhRoleResourceLinks}>
            {links.map(([label, href]) => href.startsWith("#")
              ? <a key={href} href={href}>{label}</a>
              : <Link key={href} href={href} prefetch={false}>{label}</Link>)}
          </div>
        </article>
      ))}
    </div>
  </div>;
}
