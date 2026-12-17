import {Science} from "../../master/Science";
import { wording } from "@/content/tests/flagship/enneagram-personality-test-nine-types/wording";
import type { DisplayLocale } from "@/lib/i18n/locales";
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
  const evidenceTable=(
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
  );
  if(locale==="zh")return <Science intro={[structure.label,
    "沿圆周从一号数到九号，再回到一号。选中五号，左右紧挨它的四号和六号就是两种可能的侧翼。5w4 和 5w6 中，w 后面的数字表示这个邻位。",
    <>再看圆内的<strong>3–6–9 三角形</strong>和 <strong>1–4–2–8–5–7 闭合折线</strong>。沿线从五号出发，会到七号和八号。换到九号，邻位是八号和一号，内部连线却通向三号和六号。</>,
    <>沿这两条路径读图，可以把一个问题拆开。平时惯用哪种做法？压力变化时，又有哪些反应值得留意？<a href="#what-it-is">回看九型理论的演进</a></>,
    <a key="theory" href="#enneagram-model-sources">查阅九型图的理论依据</a>
  ]} diagram={<div className={styles.zhScienceDiagram}>
    <strong>点选编号，对照侧翼与内部连线</strong>
    <EnneagramMap locale={locale} names={chapters[0].blocks[0].names}/>
    <p>琥珀色标出圆周邻位，深绿实线标出相连的两个类型。<a href="#trio-exploration">对照九种动机的日常例子</a></p>
  </div>} comparison={[
    ["同样想把问题弄懂，5w4 和 5w6 差在哪？","读完一份研究报告，有人先写下与主流看法不同的解释，也有人先找另一组数据，检验推论能否经得起反例。",
      "前者重视个人见解，后者想确认依据是否可靠。传统九型分别用 5w4 和 5w6 描述这两种侧重。同一个人也可能两件事都做。",
      <Link key="guide" href={guide.href} prefetch={false}>{guide.label}</Link>],
    ["同一个人遇到改期，怎样观察变化？",lines.text,
      "可以对照两次任务相近的改期。一次时间紧，你反复切换方案。另一次准备充分，你很快拿定主意。再想想，手里的资料和决策权限有没有变化？",
      <a key="five" href="https://www.enneagraminstitute.com/type-5/">九型人格研究所 · 五号说明</a>]
  ]} supplement={evidenceTable} heading="图上的关系，能从答卷中验证吗？" studies={[
    ["用排名能找出侧翼吗？","1.45 分","费马虚构样张 · 前两项分差",note.text,
      <a key="diagram" id="enneagram-model-sources" style={{scrollMarginTop:"10rem"}} href="https://www.enneagraminstitute.com/how-the-enneagram-system-works/">九型人格研究所 · 邻位和连线图解</a>],
    ["连线能预测一个人承压时的反应吗？","104 组","系统综述纳入的独立样本总数","Hook 等发现，专门支持侧翼和类型间移动的研究很少。综述涵盖多种问题，不能把全部样本都当作验证箭头的证据。观察反应时，仍需考虑当时的任务和条件。",
      <a key="systematic" href="https://pubmed.ncbi.nlm.nih.gov/33332604/">Hook 等（2021）· 九型人格研究综述</a>]
  ]} note={["费马 105 题能帮你核对什么？",<>先把得分靠前的动机当成候选。挑两次自己做出相似选择的经历，分别写下当时最想保住的东西，再看哪种解释更贴切。想了解量表能区分哪些差别，可以<a href="#enneagram-science">比较两项研究</a>。</>]}/>;
  if(locale==="zh-TW")return <Science intro={[structure.label,
    "沿著圓周從一號數到九號，再回到一號。點選五號，緊鄰的四號和六號就是兩個可能的側翼。5w4 和 5w6 裡，w 後面的數字代表相鄰的類型。",
    <>再看圓內的<strong>3–6–9 三角形</strong>和<strong>首尾相接的 1–4–2–8–5–7 折線</strong>。五號的連線通往七號和八號。換成九號，圓周上相鄰的是八號和一號，內部連線卻通往三號和六號。</>,
    <>沿圓周比較平常做選擇的動機，再沿連線回想壓力改變時的反應。<a href="#what-it-is">回顧九型理論與問卷的發展</a></>,
    <a key="theory" href="#enneagram-model-sources">查閱九點圖的理論依據</a>
  ]} diagram={<div className={styles.zhScienceDiagram}>
    <strong>點選編號，比較側翼和內部連線</strong>
    <EnneagramMap locale={locale} names={chapters[0].blocks[0].names}/>
    <p>琥珀色標出圓周上相鄰的類型，深綠色實線指向另外兩個相連的類型。<a href="#trio-exploration">對照九種動機的日常例子</a></p>
  </div>} comparison={[
    [wings.label,"兩個人都想先弄懂問題。一個人讀完研究報告，先寫下與主流看法不同的解釋。另一個人先找獨立來源交叉核對，看看推論經不經得起反例。",
      "前者重視個人見解，後者在意依據是否可靠。傳統九型分別用 5w4 和 5w6 描述這兩種傾向。同一個人也可能兩件事都做，光憑一次選擇很難判斷側翼。",
      <Link key="guide" href={guide.href} prefetch={false}>{guide.label}</Link>],
    ["同樣遇到臨時改期，怎麼觀察反應的變化？",lines.text,
      "挑兩次任務相近的改期來比較。一次時間緊迫，你在幾個方案間來回切換。另一次準備充分，你很快就做了決定。當時能取得的資料和決策權限也有差別嗎？",
      <a key="five" href="https://www.enneagraminstitute.com/type-5/">九型人格研究所 · 五號說明</a>]
  ]} supplement={evidenceTable} heading="作答結果能驗證圖上的關係嗎？" studies={[
    ["第二名為什麼不能直接當側翼？","1.45 分","費馬虛構範例的前兩名分差",note.text,
      <a key="diagram" id="enneagram-model-sources" style={{scrollMarginTop:"10rem"}} href="https://www.enneagraminstitute.com/how-the-enneagram-system-works/">九型人格研究所 · 側翼與連線圖解</a>],
    ["連線能預測你面對壓力時的反應嗎？","104 組","系統性回顧納入的獨立樣本","Hook 等人發現，直接支持側翼與類型間移動的研究很少。這篇回顧探討多個問題，不能把所有樣本都當成驗證箭頭的證據。解讀反應時，還要考慮當時的任務和條件。",
      <a key="systematic" href="https://pubmed.ncbi.nlm.nih.gov/33332604/">Hook 等人（2021）· 九型人格研究回顧</a>]
  ]} note={["費馬 105 題能幫你核對什麼？",<>先把分數較高的動機當成幾種可能的解釋。挑兩次自己做出相似選擇的經驗，分別寫下當時最想保住什麼，再看哪個解釋比較貼切。想了解量表能區分哪些差異，可以<a href="#enneagram-science">比較兩項研究</a>。</>]}/>;
  return <Science intro={[structure.label,
    "Follow the circle from 1 through 9 and back to 1. Select Type 5. Its neighbors, 4 and 6, are its two possible wings. The number after the w in 5w4 or 5w6 names the neighboring type.",
    <>Inside the circle, follow the <strong>3–6–9 triangle</strong> and the <strong>1–4–2–8–5–7 loop</strong>. The lines from 5 lead to 7 and 8. Try 9 next. Its neighbors are 8 and 1, but its lines connect to 3 and 6.</>,
    <>Use the circle to compare motives behind familiar choices. Use the lines to ask what changes when pressure rises or eases. <a href="#what-it-is">Trace the history of the model and questionnaire</a>.</>,
    <a key="theory" href="#enneagram-model-sources">Check the theory behind the diagram</a>
  ]} diagram={<div className={styles.zhScienceDiagram}>
    <strong>Select a number to compare wings and lines</strong>
    <EnneagramMap locale={locale} names={chapters[0].blocks[0].names}/>
    <p>Amber marks the two neighbors. Solid green lines lead to the two connected types. <a href="#trio-exploration">Explore everyday examples of all nine motivations</a>.</p>
  </div>} comparison={[
    [wings.label,"Two readers want to understand the same research paper. One drafts an original interpretation. The other checks an independent source and tests the weakest assumption.",
      "Traditional accounts use 5w4 to describe the emphasis on personal insight and 5w6 for the emphasis on reliable evidence. Either reader could do both. One choice can’t establish a wing.",
      <Link key="guide" href={guide.href} prefetch={false}>{guide.label}</Link>],
    ["What changes when a deadline moves?",lines.text,
      "Think of two similar projects. When time was tight, you kept switching plans. When you had time to prepare, you made a quick decision. Did you also have better information or more authority to decide?",
      <a key="five" href="https://www.enneagraminstitute.com/type-5/">Enneagram Institute · Type 5</a>]
  ]} supplement={evidenceTable} heading="Can test scores confirm the relationships in the diagram?" studies={[
    [note.title,"1.45 points","Gap between the two highest scores in the sample report",note.text,
      <a key="diagram" id="enneagram-model-sources" style={{scrollMarginTop:"10rem"}} href="https://www.enneagraminstitute.com/how-the-enneagram-system-works/">Enneagram Institute · Wings and lines</a>],
    ["Can the lines predict how you’ll respond to stress?","104 samples","Independent samples in a systematic review","Hook and colleagues found little research supporting wings or movement between types. The review covered several questions. Only some concerned the lines. Consider what the task required and what else was happening at the time.",
      <a key="systematic" href="https://pubmed.ncbi.nlm.nih.gov/33332604/">Hook et al. (2021) · Systematic review</a>]
  ]} note={["What can you check with FermatMind’s 105 questions?",<>Treat the highest scores as possible explanations. Recall two times you made a similar choice. Write down what mattered most each time, then see which motive fits better. <a href="#enneagram-science">Compare two studies</a> to see which differences the questionnaires can pick up.</>]}/>;
}
