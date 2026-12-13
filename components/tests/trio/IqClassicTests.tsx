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
    version: "WAIS-5", age: t("16 岁至 90 岁 11 个月", "16 to 90 years 11 months", "16 歲至 90 歲 11 個月"),
    description: t("韦氏成人智力量表既给出总分，也分别报告言语理解、工作记忆等分数。比如，解释两个词有什么共同点，和记住一串数字再重新排序，考察的能力就有所不同。", "WAIS reports a full-scale IQ alongside scores such as verbal comprehension and working memory. Explaining how two words are alike draws on different skills from reordering digits in your head.", "魏氏成人智力量表既給出總分，也分別報告語文理解、工作記憶等分數。比如，解釋兩個詞有什麼共同點，和記住一串數字再重新排序，考察的能力就有所不同。"),
    source: "Pearson · WAIS-5",
    url: "https://www.pearsonassessments.com/en-us/Store/Professional-Assessments/Cognition-%26-Neuro/Wechsler-Adult-Intelligence-Scale-%7C-Fifth-Edition/p/P100071002?format=TRAINING",
  },
  {
    id: "wisc", name: "WISC", title: t("韦氏儿童智力量表", "Wechsler Intelligence Scale for Children", "魏氏兒童智力量表"),
    version: "WISC-V", age: t("6 岁至 16 岁 11 个月", "6 to 16 years 11 months", "6 歲至 16 歲 11 個月"),
    description: t("韦氏儿童智力量表把孩子的表现与同龄人比较。想了解孩子找出新规律和记住并处理信息的能力，可以分别看报告中的流体推理和工作记忆指数。", "WISC compares children with peers. The Fluid Reasoning Index reflects how they discover rules. The Working Memory Index covers holding and using information.", "魏氏兒童智力量表把孩子的表現與同齡者比較。想了解孩子找出新規律和記住並處理資訊的能力，可以分別看報告中的流體推理和工作記憶指數。"),
    source: "Pearson · WISC-V",
    url: "https://www.pearsonassessments.com/en-us/Store/Professional-Assessments/Cognition-%26-Neuro/Wechsler-Intelligence-Scale-for-Children-%7C-Fifth-Edition-/p/100000771",
  },
  {
    id: "raven", name: "Raven", title: t("瑞文渐进矩阵测验", "Raven’s Progressive Matrices", "瑞文氏圖形推理測驗"),
    version: "Raven’s 2", age: t("4 至 90 岁", "Ages 4–90", "4 至 90 歲"),
    description: t("瑞文智力测试以图形矩阵为主。你需要观察行与列的变化，从备选图形中找出缺失的一格。作答较少依赖语言，但单凭这项成绩无法了解词汇或言语理解水平。", "Look across rows and columns to choose the missing image. The task makes fewer language demands but cannot tell you much about vocabulary or verbal comprehension.", "瑞文氏圖形推理測驗以圖形矩陣為主。你需要觀察行與列的變化，從備選圖形中找出缺失的一格。作答較少依賴語言，但單憑這項成績無法了解詞彙或語文理解水平。"),
    source: "Pearson · Raven’s 2",
    url: "https://www.pearsonassessments.com/en-us/Store/Professional-Assessments/Cognition-%26-Neuro/Raven%E2%80%99s-Progressive-Matrices-Second-Edition-%7C-Raven%27s-2/p/100001960?productId=QG3RAV2",
  },
  {
    id: "stanford-binet", name: "SB5", title: t("斯坦福－比奈智力量表", "Stanford–Binet Intelligence Scales", "史丹佛－比奈智力量表"),
    version: "SB5", age: t("2 岁起，覆盖 85 岁以上人群", "Ages 2 to 85+", "2 歲起，覆蓋 85 歲以上人群"),
    description: t("斯坦福－比奈第五版把言语和非言语任务配成五组，分别考察流体推理、知识、数量推理、视觉空间加工和工作记忆。读报告时，可以对照同一能力在两类任务中的表现。", "SB5 pairs verbal and nonverbal tasks across fluid reasoning, knowledge, quantitative reasoning, visual-spatial processing and working memory. Compare how the same skill appears in both formats.", "史丹佛－比奈第五版把言語和非言語任務配成五組，分別考察流體推理、知識、數量推理、視覺空間加工和工作記憶。讀報告時，可以對照同一能力在兩類任務中的表現。"),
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
        <p><strong>{t("在美国版中，满 16 岁、未满 17 岁的人同时符合 WAIS-5 和 WISC-V 的年龄要求。", "In the US, 16-year-olds fall within both WAIS-5 and WISC-V age ranges. ", "在美國版中，滿 16 歲、未滿 17 歲的人同時符合 WAIS-5 和 WISC-V 的年齡要求。")}</strong>{t("预约时可以先说明评估目的，询问评估人员会用哪个版本、按哪组常模解释成绩。", "Explain the purpose of the assessment and ask which edition and age norms the examiner plans to use.", "預約時可以先說明評估目的，詢問評估人員會用哪個版本、按哪組常模解釋成績。")}</p>
        <p>{t("如果要向学校提交报告，先确认学校接受哪些版本。例如，", "For school documentation, check accepted editions first. For example, ", "如果要向學校提交報告，先確認學校接受哪些版本。例如，")}<a href="https://www.health.columbia.edu/content/guidelines-documentation-learning-disabilities">{t("哥伦比亚大学的学习障碍评估指南", "Columbia University’s learning disability guidelines", "哥倫比亞大學的學習障礙評估指南")}</a>{t("将韦氏成人第四版（WAIS-IV）列为可选量表之一，要求提交完整的智力评估结果。", " include WAIS-IV as an option and call for full intellectual assessment results.", "將魏氏成人第四版（WAIS-IV）列為可選量表之一，要求提交完整的智力評估結果。")}</p>
      </div>
      <div>
        <h3>{t("韦氏智力测试可以在线免费做吗？", "Can I take a free Wechsler IQ test online?", "網路上可以免費做魏氏智力測驗嗎？")}</h3>
        <p><strong>{t("自行在网上答题，不能获得正式的韦氏智力测验报告。", "A self-administered quiz can’t provide an official Wechsler report. ", "自行在網路上作答，不能獲得正式的魏氏智力測驗報告。")}</strong>{t("即使使用电脑或平板，正式测验也需要专业人员按相应版本的要求施测和解释。", "Even on a computer or tablet, a professional must administer and interpret the appropriate edition.", "即使使用電腦或平板，正式測驗也需要專業人員按相應版本的要求施測和解釋。")}</p>
        <p>{t("能否远程参加、是否收费，要向提供评估的机构确认。需要提交正式报告时，先向接收机构确认认可的版本。", "Ask the provider about remote options and fees. Check which edition the recipient accepts before arranging an assessment.", "能否遠端參加、是否收費，要向提供評估的機構確認。需要提交正式報告時，先向接收機構確認認可的版本。")}</p>
      </div>
      <div className={styles.scaleStart}>
        <p>{t("想先试试图形推理，可以免注册做费马的 52 道原创题。交卷后免费查看答对题数和正确率，包含 IQ 参考分和分项表现的完整报告可按次选购。费马的成绩不能直接换算成韦氏或瑞文分数。", "Try 52 original FermatMind questions without signing up. See how many you got right and your percentage score for free. A one-time purchase adds estimated IQ and task results. Scores cannot be converted directly to Wechsler or Raven’s scores.", "想先試試圖形推理，可以免註冊做費馬的 52 道原創題。交卷後免費查看答對題數和答對率，包含 IQ 參考分和分項表現的完整報告可單次購買。費馬的成績不能直接換算成魏氏或瑞文氏測驗分數。")}</p>
        {start}
      </div>
    </div>
  </>;
}
