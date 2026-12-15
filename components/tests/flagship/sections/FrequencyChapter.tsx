import type {
  CognitiveGuide,
  FlagshipPrimaryCta,
} from "@/content/tests/flagship/schema";
import { pick, processCopy } from "@/components/cognitive/process";
import { ReportPreview, TryScore } from "@/components/cognitive/Interactive";
import sample from "@/components/cognitive/sample.json";
import stacks from "@/lib/tests/cognitiveStacks.json";
import { cognitivePath } from "@/lib/tests/cognitiveRoutes";
import { HistoryPortraitGrid } from "./HistoryPortraitGrid";
import { FlagshipPrimaryLink } from "../FlagshipHero";
import { StepRuler } from "./FrequencyPreview";
import flow from "@/components/tests/holland-flagship.module.css";
import iq from "@/components/tests/trio/iq-an-landing.module.css";
import s from "./frequency.module.css";

type Key = keyof typeof processCopy;
export type FrequencyChapterProps = {
  cognitive: CognitiveGuide;
  chapter: CognitiveGuide["chapters"][number];
  primaryCta: FlagshipPrimaryCta;
};
const names = Object.keys(processCopy) as Key[];
const source =
  "https://www.myersbriggs.org/unique-features-of-myers-briggs/type-dynamics-processes/";
const pairs = [
  ["Ni", "Se"],
  ["Ne", "Si"],
  ["Ti", "Fe"],
  ["Te", "Fi"],
] as const;
const comparisons = [
  ["Ni", "Te"],
  ["Ne", "Fe"],
  ["Ti", "Fi"],
] as const;
const profile = sample.profile;
const means = [
  ["N/S", "Ni + Ne", "Si + Se"],
  ["T/F", "Ti + Te", "Fi + Fe"],
  ["I/E", "Ni + Si + Ti + Fi", "Ne + Se + Te + Fe"],
] as const;
function Bars({ keys }: { keys: readonly Key[] }) {
  return (
    <div className={s.bars} data-flagship-chart="bars">
      {keys.map((k) => (
        <div key={k}>
          <b>{k}</b>
          <span>
            <i style={{ width: profile.scores[k] + "%" }} />
          </span>
          <b>{profile.scores[k]}</b>
        </div>
      ))}
    </div>
  );
}

export function FrequencyChapter({
  cognitive,
  chapter,
  primaryCta,
}: FrequencyChapterProps) {
  const { locale: l } = cognitive,
    t = pick(l),
    i = l === "en" ? 0 : l === "zh" ? 1 : 2;
  const link = (id: string) => cognitivePath(l, id);
  const preview = "/" + l + "/reports/samples/cognitive";
  const codeName = (k: Key) => processCopy[k][i];
  const sampleLabel = t(
    "Fictional report · self-reported frequency, 0–100",
    "虚构样张 · 自报使用频率，0–100 分",
    "虛構範例 · 自評使用頻率，0–100 分",
  );
  const paths = [
    "#cognitive-entry",
    "/" + l + "/tests/mbti-personality-test-16-personality-types",
    "/" + l + "/tests/jung-test",
  ];
  const tile = (row: { title: string; text: string }) => (
    <article key={row.title}>
      <h3>{row.title}</h3>
      <p>{row.text}</p>
    </article>
  );
  function body() {
    switch (chapter.variant) {
      case "layeredReport":
        return (
          <>
            <div className={s.split}>
              <div>
                <h3>
                  {t(
                    "Follow a decision from clue to action",
                    "从线索到行动，怎么读一份报告？",
                    "從線索到行動，怎麼讀一份報告？",
                  )}
                </h3>
                <p>
                  {t(
                    "In this example, Ni suggests the delay could spread. Te gives someone a deadline to check it. Ti asks what counts as late. A score of 87.5 describes reported frequency, not the odds of a correct prediction.",
                    "样张里，Ni 会让人想到延期可能波及后续安排，Te 帮助落实核对人和期限，Ti 再问怎样才算延期。87.5 表示这种做法的自报频率，不能当成预测成功率。",
                    "範例裡，Ni 讓人想到延誤可能影響後續安排，Te 協助確認誰負責、何時完成，Ti 追問怎樣才算延誤。87.5 代表自評頻率，不能當成預測成功率。",
                  )}
                </p>
                <a href="#functions">
                  {t(
                    "Explore all eight processes",
                    "看八种做法的区别",
                    "比較八種做法",
                  )}{" "}
                  ↓
                </a>
              </div>
              <figure className={s.ink}>
                <figcaption>{sampleLabel}</figcaption>
                <Bars keys={["Ni", "Te", "Ti"]} />
                <a href={preview}>
                  {t(
                    "Open all nine chapters",
                    "打开九章报告样张",
                    "開啟九章報告範例",
                  )}{" "}
                  ↗
                </a>
              </figure>
            </div>
            <div className={s.grid}>{chapter.cards.map(tile)}</div>
          </>
        );
      case "moduleBreakdown":
        return (
          <>
            <div className={s.grid} data-flagship-chart="moduleBreakdown">
              {chapter.cards.map((row, n) => (
                <article key={row.title}>
                  <small>
                    {n < 2
                      ? t("Taking in information", "接收信息", "接收資訊")
                      : t("Making judgments", "作出判断", "做判斷")}
                  </small>
                  <h3>{row.title}</h3>
                  <p>{row.text}</p>
                  <div className={s.links}>
                    {names
                      .filter((k) => k[0] === "SNTF"[n])
                      .map((k) => (
                        <a key={k} href={"#" + k.toLowerCase()}>
                          {k} · {codeName(k)} ↓
                        </a>
                      ))}
                  </div>
                </article>
              ))}
            </div>
            <p>
              {t(
                "The lowercase i points inward, toward a personal impression or standard. The e points outward, toward the situation or people involved. These labels describe attention, not how talkative you are.",
                "小写 i 表示内倾，留意自己的印象或标准。e 表示外倾，关注现场情况或相关的人。这里说的是注意方向，不能推断一个人是否健谈。",
                "小寫 i 代表內向，留意自己的印象或標準。e 代表外向，注意現場情況或相關的人。這裡說的是注意方向，無法判斷一個人健不健談。",
              )}
            </p>
            <a href="#scoring">
              {t("See the scoring formula", "查看计分公式", "查看計分公式")} ↓
            </a>
          </>
        );
      case "groupedDimensions":
        return (
          <>
            {[
              ["Ni", "Ne", "Si", "Se"],
              ["Ti", "Te", "Fi", "Fe"],
            ].map((xs, n) => (
              <div key={n}>
                <h3>
                  {n
                    ? t("Decide what to do", "怎样做决定", "如何做決定")
                    : t("Notice what changed", "怎样发现变化", "如何察覺變化")}
                </h3>
                <div className={s.grid}>
                  {(xs as Key[]).map((k) => (
                    <article id={k.toLowerCase()} key={k}>
                      <h4>
                        <b>{k}</b>　{codeName(k)}
                      </h4>
                      <p>{processCopy[k][i + 3]}</p>
                      <p>{cognitive.examples[k]}</p>
                      <a href={link(k)}>
                        {t("Explore", "深入了解", "進一步認識")} {k} →
                      </a>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </>
        );
      case "relationshipMap":
        return (
          <>
            <div className={s.grid}>
              {chapter.cards.slice(0, 2).map((row, n) => (
                <article key={row.title}>
                  <h3>{row.title}</h3>
                  <p>{row.text}</p>
                  <small>{sampleLabel}</small>
                  {n === 0
                    ? pairs.map(([a, b]) => (
                        <div className={s.pair} key={a}>
                          <span>
                            {a}　{profile.scores[a]}
                          </span>
                          <b>↔</b>
                          <span>
                            {b}　{profile.scores[b]}
                          </span>
                        </div>
                      ))
                    : means.map(([k, a, b]) => {
                        const v = profile.balance[k];
                        return (
                          <div key={k} className={s.mean}>
                            <b>
                              {k}　{v.left} − {v.right} = {v.difference}
                            </b>
                            <br />
                            <small>
                              ({a}) ÷ {k === "I/E" ? 4 : 2}　/　({b}) ÷{" "}
                              {k === "I/E" ? 4 : 2}
                            </small>
                          </div>
                        );
                      })}
                </article>
              ))}
            </div>
            <h3>{chapter.cards[2].title}</h3>
            <p>{chapter.cards[2].text}</p>
            <div className={s.stack}>
              {Object.entries(stacks).map(([id, seq]) => (
                <a key={id} href={link(id)}>
                  <b>{id.toUpperCase()}</b>
                  <span>{seq.join(" → ")}</span>
                </a>
              ))}
            </div>
            <p>
              {t(
                "The four places represent dominant, auxiliary, tertiary and inferior functions. Interpretations of the third function’s orientation vary.",
                "四个位置依次表示主导、辅助、第三、劣势功能。第三功能的内外倾方向有不同解释。",
                "四個位置依序代表主導、輔助、第三、劣勢功能。第三功能的內外向仍有不同解讀。",
              )}
            </p>
            <a href={source}>
              {t(
                "Myers & Briggs Foundation · Type dynamics",
                "迈尔斯与布里格斯基金会 · 类型动力学",
                "邁爾斯與布里格斯基金會 · 類型動力學",
              )}{" "}
              ↗
            </a>
          </>
        );
      case "distributionCases":
        return (
          <>
            <p>{sampleLabel}</p>
            <div className={s.three}>
              {chapter.cards.map((row, n) => (
                <article key={row.title}>
                  <h3>{row.title}</h3>
                  <Bars keys={comparisons[n]} />
                  <p>{row.text}</p>
                </article>
              ))}
            </div>
            <a href={preview}>
              {t(
                "Open the full example in its own page",
                "在独立页面查看完整样张",
                "開啟完整範例頁面",
              )}{" "}
              ↗
            </a>
            <div className={s.embedded}>
              <ReportPreview locale={l} />
            </div>
          </>
        );
      case "documentedActivity":
        return (
          <>
            <HistoryPortraitGrid locale={l} stories={cognitive.portraits} />
            <a href="#apply">
              {t(
                "Choose a test by the question it answers",
                "按问题选择合适的测评",
                "從問題挑選適合的測驗",
              )}{" "}
              ↓
            </a>
          </>
        );
      case "transformScore":
        return (
          <>
            <div className={s.three}>
              {chapter.cards.map((row, n) => (
                <article key={row.title}>
                  <small>0{n + 1}</small>
                  <h3>{row.title}</h3>
                  <p>{row.text}</p>
                </article>
              ))}
            </div>
            <TryScore locale={l} />
            <a href="#validity">
              {t(
                "How much does one step matter?",
                "一档之差值得在意吗？",
                "只差一級怎麼看？",
              )}{" "}
              ↓
            </a>
          </>
        );
      case "contextComparison":
        return (
          <>
            <div className={s.grid} data-flagship-chart="contextComparison">
              {chapter.cards.slice(0, 2).map((row, n) => (
                <article key={row.title}>
                  <small>{n ? "Se · Si" : "Si · Se"}</small>
                  <h3>{row.title}</h3>
                  <p>{row.text}</p>
                </article>
              ))}
            </div>
            <h3>{chapter.cards[2].title}</h3>
            <p>{chapter.cards[2].text}</p>
          </>
        );
      case "assessmentBoundary":
        return (
          <div className={s.three}>
            {chapter.cards.map((row, n) => (
              <article key={row.title}>
                <h3>{row.title}</h3>
                <p>{row.text}</p>
                <a href={paths[n]}>
                  {n === 0
                    ? t("Start or resume", "开始或继续作答", "開始或繼續作答")
                    : row.title}{" "}
                  →
                </a>
              </article>
            ))}
          </div>
        );
      case "threeSteps":
        return (
          <div className={flow.zhEditorialDark}>
            <ol className={iq.flow}>
              {chapter.cards.map((row, n) => (
                <li key={row.title}>
                  <span>0{n + 1}</span>
                  <h3>{row.title}</h3>
                  <p>{row.text}</p>
                </li>
              ))}
            </ol>
            <FlagshipPrimaryLink cta={primaryCta} />
          </div>
        );
      case "stepRuler":
        return (
          <>
            <StepRuler locale={l} />
            <div className={s.grid}>{chapter.cards.map(tile)}</div>
          </>
        );
      case "evidenceScope":
        return (
          <>
            <div className={s.grid} data-flagship-chart="evidenceScope">
              <article>
                <small>{t("Theory", "理论依据", "理論依據")}</small>
                <h3>
                  {t(
                    "How the model describes a process",
                    "理论描述认知过程",
                    "理論如何描述認知歷程",
                  )}
                </h3>
                <p>
                  {t(
                    "Jung described psychological types. Later type dynamics describes how processes may work together. It does not validate the scores of this questionnaire.",
                    "荣格用心理类型讨论感知与判断。后续类型动力学描述不同功能可能怎样配合。这些理论无法替这份题本提供信效度证明。",
                    "榮格用心理類型討論感知和判斷。後來的類型動力學說明功能可能如何搭配。這些理論無法證明這份題本的信度或效度。",
                  )}
                </p>
                <a href={source}>
                  {t(
                    "Read about the model",
                    "查看类型模型说明",
                    "閱讀類型模型說明",
                  )}{" "}
                  ↗
                </a>
              </article>
              <article>
                <small>{t("This questionnaire", "本站题本", "本站題本")}</small>
                <h3>
                  {t(
                    "What the answers support",
                    "题本能说明什么",
                    "題目能說明什麼",
                  )}
                </h3>
                <p>
                  {t(
                    "These 64 original items summarize personal frequency ratings. We have no norm table or outcome study here to predict job performance, relationship success or a diagnosis.",
                    "费马独立编写的 64 题整理自报频率。目前没有可用于人群排名的常模，也没有据此预测职业表现、关系结果或作临床诊断的证据。",
                    "費馬自行編寫的 64 題整理自評頻率。目前沒有可用來排名的常模，也沒有足夠證據預測工作表現、關係結果或進行臨床診斷。",
                  )}
                </p>
                <a href={preview + "#method"}>
                  {t(
                    "Inspect the sample method",
                    "核对样张中的计分依据",
                    "查看範例的計分依據",
                  )}{" "}
                  ↗
                </a>
              </article>
            </div>
            <div className={s.grid}>{chapter.cards.map(tile)}</div>
          </>
        );
      case "partiallyOpen":
        return null;
    }
  }
  return (
    <div className={s.chapter} data-frequency-view={chapter.variant}>
      <p className={s.lead}>{chapter.lead}</p>
      {body()}
    </div>
  );
}
