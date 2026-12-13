import { sampleJournalZh } from "@/content/tests/flagship/enneagram-personality-test-nine-types/zh";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { enneagramLanding } from "@/content/tests/flagship/enneagram-personality-test-nine-types";
import english from "@/lib/reports/fixed-samples/en-enneagram_likert_105.json";
import sample from "@/lib/reports/fixed-samples/zh-enneagram_likert_105.json";
import { buildEnneagramTakeHref } from "@/lib/enneagram/forms";
import { SCALE_CANONICAL_SLUG_MAP } from "@/lib/assessmentSlugMap";
import { MultiAxisProfile } from "./sections/ProfileVisuals";
import s from "./sections/profile-visuals.module.css";

const comparisons: Record<number, readonly [string, string, string, string]> = {
  2: ["你说“让我再想一想”时，在等什么？", "五号可能在等一段不被打断的时间，一号在等一个符合标准的答案，九号则可能在等大家平静下来。", "如果三者都已满足却仍在犹豫，先问自己有没有真正的决定权。", "下次说出具体需要，看看哪种安排能让你按时答复。"],
  3: ["帮团队多看一遍，何时开始得不偿失？", "五号可能查清了来龙去脉，却迟迟没分享；一号可能修好了细节，却错过交接；九号可能听完各方意见，却没说出自己的选择。", "若团队事先明确要求等齐材料，延迟就不能只归因于个人习惯。", "提前约定一版可以传给下一位的最低要求。"],
  4: ["伴侣问你为何一回家就沉默", "若五号的顾虑占先，独处一会儿就能谈；若一号占先，悬而未决的分工仍让你难以放松。九号则可能想说，又怕刚开口就争起来。", "休息半小时仍不愿开口，直到双方约定轮流说完，才愿意谈。仅用精力不足就解释不通了。", "试着说“我想先歇半小时，八点我们再谈今晚谁收拾厨房。”"],
  5: ["到了交接时间，初稿还没发出", "五号可能还没弄清一处数据的来源；一号已经看懂，却不愿交出有瑕疵的版本；九号可能担心两位负责人意见不合。", "补齐来源后仍不肯发，直到约好谁来拍板才交稿。此时分歧如何处理可能比资料是否齐全更关键。", "先说明尚未确认的一点，询问接手人能否先用其余部分。"],
  6: ["临时加急，你把群消息静音了", "若五号占先，静音是为了留出思考空间；若一号占先，可能是要逐条消除错漏；九号则可能想暂时避开争执。", "清静下来仍紧绷，直到大家同意哪些细节可以明天再改才放松。此时应重新考虑标准带来的压力。", "约定下一次回复时间，记下恢复专注和真正放松分别发生在什么时候。"],
  7: ["明天试一次有时限的答复", "接到临时请求，先说“给我二十分钟，三点前答复”。时间到了，写下还有什么阻止你开口。", "若已想清楚却仍犹豫，分别问自己能否接受小瑕疵、是否担心有人反对。", "示范记录：资料齐全后我仍想拖延。听到对方说允许先交草稿，才按下发送。这一次，我更在意交付标准。"],
};

export function EnneagramPublicSample({
  locale = "zh",
  translate = (s) => s,
}: {
  locale?: DisplayLocale;
  translate?: (source: string) => string;
} = {}) {
  const en = locale === "en";
  const tw = locale === "zh-TW";
  const copy = enneagramLanding[locale];
  const report = en ? english.enneagram_report_v2 : sample.enneagram_report_v2;
  const pair = report.modules.find((m) => m.module_key === "candidate_pair_comparison")?.content;
  const path = buildEnneagramTakeHref(SCALE_CANONICAL_SLUG_MAP.ENNEAGRAM, en ? "en" : "zh");
  const take = tw ? path.replace(/^\/zh\//, "/zh-TW/") : path;
  const text = (zh: string, traditional: string, englishText: string) =>
    en ? englishText : tw ? traditional : zh;
  return (
    <main className={s.sample}>
      <header>
        <span>
          {text(
            "九型人格 / 105 题 · 固定公开样张",
            "九型人格 / 105 題 · 固定報告範例",
            "Enneagram / 105 questions · Fixed example",
          )}
        </span>
        <h1>{text("九型人格报告样张", "九型人格報告範例", "Enneagram sample report")}</h1>
        <p>
          {text(
            "这份示例里，五号与一号只差 1.45 分。试着从一次需要作决定的经历，看懂两种相似的反应。",
            "這份範例中，第五型與第一型只差 1.45 分。想想最近一次做決定的經驗，看看相似的反應可能出於哪些考量。",
            "Just 1.45 points separate Types 5 and 1 in this example. Think of a recent decision as you compare two possible reasons for the same response.",
          )}
        </p>
        <a href={take}>
          {text("免费开始 105 题九型人格测试", "免費開始 105 題九型人格測驗", "Start the free 105-question test")}{" "}
          →
        </a>
      </header>
      <nav aria-label={text("报告目录", "報告目錄", "Report contents")}>
        {report.pages.map((p) => (
          <a key={p.number} href={"#chapter-" + Number(p.number)}>
            {p.number}　{translate(p.title)}
          </a>
        ))}
      </nav>
      {report.pages.map(({ number, title }) => {
        const n = Number(number);
        const example = locale === "zh" && comparisons[n];
        return (
          <section key={number} id={"chapter-" + n}>
            <h2>
              <span>{number}</span>
              {translate(title)}
            </h2>
            {example && <article>
              <h3>{example[0]}</h3>
              <p>{example[1]}</p>
              <p><strong>反例　</strong>{example[2]}</p>
              <blockquote>{example[3]}</blockquote>
            </article>}
            {n === 1 ? (
              <>
                <MultiAxisProfile block={copy.chapters[0].blocks[0]} />
                {locale === "zh" && <>
                  <h3>同样推迟答复，什么能让你开口？</h3>
                  <table className={s.comparison}>
                    <thead><tr><th scope="col">候选</th><th scope="col">还缺什么</th><th scope="col">试着改变一个条件</th></tr></thead>
                    <tbody>
                      <tr><th scope="row">五号<br />58.30</th><td>把来龙去脉想清楚的时间</td><td>留出半小时独自整理资料。</td></tr>
                      <tr><th scope="row">一号<br />56.85</th><td>自己能认可的交付标准</td><td>先商定哪些错漏必须修正。</td></tr>
                      <tr><th scope="row">九号<br />54.17</th><td>能安心说出不同意见的机会</td><td>让每个人先单独写下偏好。</td></tr>
                    </tbody>
                  </table>
                </>}
                <h3>{text("最值得对照的两项", "值得一起看的兩個類型", "Compare the two leading candidates")}</h3>
                <p>{translate(pair?.shared_surface_similarity ?? "")}</p>
                <p>
                  {text(
                    "以下各章先展开五号的解读。你也可以展开一号与九号，在相同的生活情境下对照三个候选。",
                    "每章預設顯示第五型的解讀。展開第一型和第九型，就能在同一個生活情境中比較三種可能。",
                    "Each chapter opens with Type 5. Expand Types 1 and 9 to compare all three interpretations of the same situation.",
                  )}
                </p>
              </>
            ) : (
              report.candidates.map((c) => (
                <details key={c.type_id} open={c.rank === 1}>
                  <summary>
                    {en ? `Type ${c.type_id}` : tw ? `第${c.type_id}型` : `${c.type_id} 号`} ·{" "}
                    {translate(c.type_name)}　{c.score_norm.toFixed(2)}
                    {!en && " 分"}
                  </summary>
                  {n === 7
                    ? c.growth_actions.map((a) => (
                        <article key={a.action_id}>
                          <h3>{translate(a.title)}</h3>
                          <p>{translate(a.instruction)}</p>
                          <p>{translate(a.observable_outcome)}</p>
                        </article>
                      ))
                    : c.sections
                        .filter((row) => row.section_id.startsWith(n + "."))
                        .map((row) => (
                          <article key={row.section_id}>
                            <h3>
                              {row.section_id}　{translate(row.title)}
                            </h3>
                            <strong>{translate(row.lead)}</strong>
                            {row.paragraphs.map((t) => (
                              <p key={t}>{translate(t)}</p>
                            ))}
                            <ul>
                              {row.points.map((t) => (
                                <li key={t}>{translate(t)}</li>
                              ))}
                            </ul>
                            {"levels" in row &&
                              row.levels?.map((l) => (
                                <p key={l.level}>
                                  <b>{translate(l.title)}　</b>
                                  {translate(l.description)} {translate(l.observation_prompt)}
                                </p>
                              ))}
                            {row.reflection_question && (
                              <blockquote>{translate(row.reflection_question)}</blockquote>
                            )}
                          </article>
                        ))}
                </details>
              ))
            )}
            {n === 7 && (
              <article>
                <h3>{text("七天动机观察卡", "七天動機觀察紀錄", "Seven-day motivation journal")}</h3>
                <p>
                  {text(
                    "虚构教学示范（非真实用户实证数据）。这一周先比较五号与一号。若发现自己只有在大家意见一致时才肯答复，再加入九号对冲突的顾虑。",
                    "每天記下一件小事。第七天找出反覆出現的顧慮，以及不符合原先推測的例子。",
                    "Record one event each day. On day seven, look for a recurring concern and a choice it cannot explain.",
                  )}
                </p>
                <ol>
                  {(locale === "zh" ? sampleJournalZh : copy.chapters[11].blocks[1].items[0].fields).map((f) => (
                    <li key={f.label}>
                      <b>{f.label}　</b>
                      {f.text}
                    </li>
                  ))}
                </ol>
              </article>
            )}
          </section>
        );
      })}
      <footer>
        <p>
          {text(
            "免费查看九种动机的分数和领先候选；完整报告可选按次购买。",
            "九種動機的分數與主要候選類型皆可免費查看。完整報告可單次購買。",
            "All nine scores and leading candidates are free. The full report is an optional one-time purchase.",
          )}
        </p>
        <a href={take}>{text("开始自己的测试", "開始自己的測驗", "Take your own test")} →</a>
      </footer>
    </main>
  );
}
