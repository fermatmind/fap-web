import { iqAnText, type IqAnLocale } from "@/lib/iq/landingAnPreview";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import styles from "./iq-an-landing.module.css";


function ScaleIllustration({ id }: { id: string }) {
  return <svg aria-hidden="true" viewBox="0 0 124 88" fill="none" stroke="currentColor" strokeWidth="1.5">
    {id === "wais" && Array.from({ length: 11 }, (_, i) =>
      <ellipse key={i} cx="62" cy="44" rx="40" ry="15" transform={`rotate(${i * 16} 62 44)`} opacity={.35 + i * .06} />)}
    {id === "wisc" && [12, 20, 28, 36].map(r =>
      <circle key={r} cx={r + 24} cy={80 - r} r={r} fill="currentColor" fillOpacity=".08" />)}
    {id === "raven" && Array.from({ length: 9 }, (_, i) =>
      <rect key={i} x={27 + i % 3 * 26} y={9 + Math.floor(i / 3) * 26} width="18" height="18" rx={i % 3 * 4.5}
        fill="currentColor" fillOpacity={i === 8 ? 0 : .08 + Math.floor(i / 3) * .36} strokeDasharray={i === 8 ? "3 3" : undefined} />)}
    {id === "stanford-binet" && [0, 1, 2, 3, 4].map(i =>
      <g key={i} transform={`translate(${22 + i * 20} 44)`}>
        <path d="M0 -20V20" opacity=".4" />
        <circle cy={-12 - i * 5} r="7" fill="currentColor" fillOpacity=".65" />
        <circle cy={32 - i * 5} r="7" fill="white" />
      </g>)}
  </svg>;
}

/**
 * 旗舰落地页 Skill → chapters.md / visual-system.md「同类测评对比与选择」。
 * 简中 IQ 读完分数后，先辨测验任务与适用版本，再进入计分。首排比较同系列年龄，
 * 第二排对照任务形式。版本、年龄和出版方链接成组维护，不能把美版范围套给中文版。
 * 选型与获取方式沿用上方列线。跨栏底部才引导费马开答，避免误认外部量表入口。
 */
export function IqClassicTests({ locale, start }: { locale: IqAnLocale; start: ReactNode }) {
  const t = iqAnText(locale);
const scales = [
  {
    id: "wais", name: "WAIS", title: t("韦氏成人智力量表", "Wechsler Adult Intelligence Scale", "魏氏成人智力量表"),
    version: "WAIS-5", age: t("16 岁至 90 岁 11 个月", "Ages 16 to 90 years and 11 months", "16 歲至 90 歲 11 個月"),
    description: t("韦氏成人智力量表既给出总分，也分别报告言语理解、工作记忆等分数。比如，解释两个词有什么共同点，和记住一串数字再重新排序，考察的能力就有所不同。", "The WAIS gives you a full-scale IQ and separate scores for specific abilities. Explaining how two words are alike draws on verbal comprehension. Remembering a string of digits and rearranging them in your head draws on working memory.", "除了全量表智商，報告也列出語文理解、工作記憶等指數。舉例來說，說出兩個詞的共同點需要語文理解，記住一串數字再依規則重排，則會用到工作記憶。"),
    source: "Pearson · WAIS-5",
    url: "https://www.pearsonassessments.com/en-us/Store/Professional-Assessments/Cognition-%26-Neuro/Wechsler-Adult-Intelligence-Scale-%7C-Fifth-Edition/p/P100071002?format=TRAINING",
  },
  {
    id: "wisc", name: "WISC", title: t("韦氏儿童智力量表", "Wechsler Intelligence Scale for Children", "魏氏兒童智力量表"),
    version: "WISC-V", age: t("6 岁至 16 岁 11 个月", "Ages 6 to 16 years and 11 months", "6 歲至 16 歲 11 個月"),
    description: t("韦氏儿童智力量表把孩子的表现与同龄人比较。想了解孩子找出新规律和记住并处理信息的能力，可以分别看报告中的流体推理和工作记忆指数。", "The WISC compares a child’s performance with that of children the same age. The Fluid Reasoning Index reflects how well a child spots rules in unfamiliar problems. The Working Memory Index measures how well they hold information in mind while using it.", "魏氏兒童智力量表會把孩子的表現和同齡孩子相比。想知道孩子能否從陌生的題目找出規律，可以看流體推理指數。想了解孩子能否一邊記住資訊、一邊處理資訊，則看工作記憶指數。"),
    source: "Pearson · WISC-V",
    url: "https://www.pearsonassessments.com/en-us/Store/Professional-Assessments/Cognition-%26-Neuro/Wechsler-Intelligence-Scale-for-Children-%7C-Fifth-Edition-/p/100000771",
  },
  {
    id: "raven", name: "Raven", title: t("瑞文渐进矩阵测验", "Raven’s Progressive Matrices", "瑞文氏圖形推理測驗"),
    version: "Raven’s 2", age: t("4 至 90 岁", "Ages 4–90", "4 至 90 歲"),
    description: t("瑞文智力测试以图形矩阵为主。你需要观察行与列的变化，从备选图形中找出缺失的一格。作答较少依赖语言，但单凭这项成绩无法了解词汇或言语理解水平。", "Follow the pattern across each row and down each column, then choose the image that fills the gap. This task relies less on language, so the score alone tells you little about vocabulary or verbal comprehension.", "瑞文氏圖形推理測驗以圖形矩陣為主。先看圖形從左到右、從上到下怎麼變，再從選項中挑出能補上空格的圖形。作答時較少用到語言，單看這項成績無法判斷詞彙量或語文理解能力。"),
    source: "Pearson · Raven’s 2",
    url: "https://www.pearsonassessments.com/en-us/Store/Professional-Assessments/Cognition-%26-Neuro/Raven%E2%80%99s-Progressive-Matrices-Second-Edition-%7C-Raven%27s-2/p/100001960?productId=QG3RAV2",
  },
  {
    id: "stanford-binet", name: "SB5", title: t("斯坦福－比奈智力量表", "Stanford–Binet Intelligence Scales", "史丹佛－比奈智力量表"),
    version: "SB5", age: t("2 岁起，覆盖 85 岁以上人群", "Ages 2 to 85+", "2 歲起，含 85 歲以上長者"),
    description: t("斯坦福－比奈第五版把言语和非言语任务配成五组，分别考察流体推理、知识、数量推理、视觉空间加工和工作记忆。读报告时，可以对照同一能力在两类任务中的表现。", "SB5 pairs verbal and nonverbal tasks across fluid reasoning, knowledge, quantitative reasoning, visual-spatial processing and working memory. Compare how the same skill appears in both formats.", "第五版評量流體推理、知識、數量推理、視覺空間處理和工作記憶。每一項能力都有語文和非語文兩種題型。讀報告時，可以對照自己在兩種題型上的表現。"),
    source: t("PRO-ED · SB5 技术手册", "PRO-ED · SB5 technical manual", "PRO-ED · SB5 技術手冊"),
    url: "https://proedinc.com/products-13293e.html?bookid=13293E",
  },
];

  return <>
    <div className={styles.scales}>
      {scales.map(scale => <article id={scale.id} key={scale.id}>
        <ScaleIllustration id={scale.id} />
        <h3><span>{scale.name}</span>{scale.title}</h3>
        <p className={styles.scaleAge}>{t("美版", "US edition ", "美版")} {scale.version} · {scale.age}</p>
        <p>{scale.description}</p>
        <a href={scale.url}>{scale.source} <ArrowUpRight size={15} aria-hidden /></a>
      </article>)}
    </div>
    <div className={styles.scaleChoice} id="wechsler-online">
      <div>
        <h3>{t("16 岁做韦氏智力测试，选成人版还是儿童版？", "WAIS or WISC for a 16-year-old?", "16 歲做魏氏智力測驗，該選成人版還是兒童版？")}</h3>
        <p><strong>{t("在美国版中，满 16 岁、未满 17 岁的人同时符合 WAIS-5 和 WISC-V 的年龄要求。", "The US editions of the WAIS-5 and WISC-V both cover age 16. ", "在美國版中，滿 16 歲、未滿 17 歲的人同時符合 WAIS-5 和 WISC-V 的年齡要求。")}</strong>{t("预约时可以先说明评估目的，询问评估人员会用哪个版本、按哪组常模解释成绩。", "Tell the examiner why you need the assessment. Ask which edition they use locally and which age group they’ll compare your results with.", "在臺灣預約時，先說明評估目的，再向心理師確認實際使用的版本、適用年齡，以及解讀分數時採用的常模。")}</p>
        <p>{t("如果要向学校提交报告，先确认学校接受哪些版本。例如，", "If a school requires a report, check which editions it accepts. For example, ", "如果學校要求繳交報告，先問清楚校方接受哪些版本。以美國為例，")}<a href="https://www.health.columbia.edu/content/guidelines-documentation-learning-disabilities">{t("哥伦比亚大学的学习障碍评估指南", "Columbia University’s learning disability guidelines", "哥倫比亞大學的學習障礙評估指南")}</a>{t("将韦氏成人第四版（WAIS-IV）列为可选量表之一，要求提交完整的智力评估结果。", " include WAIS-IV as an option and call for full intellectual assessment results.", "將魏氏成人第四版（WAIS-IV）列為可選量表之一，要求提交完整的智力評估結果。")}</p>
      </div>
      <div>
        <h3>{t("韦氏智力测试可以在线免费做吗？", "Can I take a free Wechsler IQ test online?", "網路上可以免費做魏氏智力測驗嗎？")}</h3>
        <p><strong>{t("自行在网上答题，不能获得正式的韦氏智力测验报告。", "A self-administered quiz can’t provide an official Wechsler report. ", "自行在網路上作答，不能獲得正式的魏氏智力測驗報告。")}</strong>{t("即使使用电脑或平板，正式测验也需要专业人员按相应版本的要求施测和解释。", "Even when you answer on a computer or tablet, a qualified professional must administer the test and interpret your results according to that edition’s guidelines.", "即使用電腦或平板作答，仍須由專業人員依照該版本的規範施測並解讀結果。")}</p>
        <p>{t("能否远程参加、是否收费，要向提供评估的机构确认。需要提交正式报告时，先向接收机构确认认可的版本。", "Before booking, ask the provider whether you can take the test remotely and what it costs. If you need a formal report, confirm the requirements with the organization requesting it.", "預約前可以先問施測單位能否遠距施測、費用怎麼算。若要繳交正式報告，也要確認收件單位接受哪個版本。")}</p>
      </div>
      <div className={styles.scaleStart}>
        <p>{t("想先试试图形推理，可以免注册做费马的 52 道原创题。交卷后免费查看答对题数和正确率，包含 IQ 参考分和分项表现的完整报告可按次选购。费马的成绩不能直接换算成韦氏或瑞文分数。", "To try visual reasoning, answer 52 original FermatMind questions without signing up. You’ll see your number and percentage of correct answers for free. An optional one-time purchase unlocks your estimated IQ and a breakdown by task. You can’t convert your score directly to a Wechsler or Raven’s score.", "想先試試圖形推理，可以免註冊做費馬的 52 道原創題。交卷後免費查看答對題數和答對率，包含 IQ 參考分和分項表現的完整報告可單次購買。費馬的成績不能直接換算成魏氏或瑞文氏測驗分數。")}</p>
        {start}
      </div>
    </div>
  </>;
}
