import { Gallery } from "./Gallery";
import { Chart, Pair, Spectrum, Bands, Compare } from "./Sections";
import { guideSections } from "./Guides";
import { notFound } from "next/navigation";
import { CANONICAL_SITE_URL as origin } from "@/lib/site";
import { loadTraditionalValuesOrientations } from "@/lib/i18n/zh-TW/valuesOrientationsQuestionnaires";
import form from "@/lib/questionnaires/data/8-values-political.json";
import type { Questionnaire } from "@/lib/questionnaires/types";
import {
  axes,
  axisNotes,
  colors,
  compute,
  contributions,
  copy,
  entry,
  questions,
  sampleChoices,
  type FormText,
} from "./model";
import { Poster } from "./Poster";
import { Quiz, Example } from "./Quiz";
import "./values.css";

function prepare(locale: string) {
  if (locale !== "zh" && locale !== "zh-TW" && locale !== "en") notFound();
  const lang = locale,
    t = copy(lang),
    path = entry(lang),
    url = origin + path;
  const title = t(
    "8values 中文测试｜免费 70 题政治倾向与意识形态测试 - 费马测试",
    "8values 繁體中文測驗｜免費 70 題政治傾向與意識形態測試 - 費馬測試",
    "Free 8values Test: Political Values & Ideology | FermatMind",
  );
  const name = t("8values 中文测试", "8values 繁體中文測驗", "8values Political Test");
  const description = t(
    "免注册体验 8values 中文版政治倾向测试。回答 70 题，免费查看四轴百分比、结果昵称与逐题计分，了解政治光谱与意识形态的区别。",
    "免註冊完成 8values 繁體中文版政治傾向測驗。回答 70 題，免費查看四軸百分比、結果暱稱與逐題計分，認識政治光譜與意識形態的差異。",
    "Take the free 70-question 8values quiz. Explore your political beliefs across four axes, discover one of 58 profiles and see how each answer shapes your scores.",
  );
  return { lang, t, path, url, title, name, description } as const;
}
export function valuesMetadata(locale: string, take: boolean) {
  const { url, title, description, name } = prepare(locale);
  if (take)
    return { title: { absolute: name }, robots: { index: false, follow: false }, alternates: { canonical: url } };
  return {
    title: { absolute: title },
    description,
    robots: { index: true, follow: true },
    alternates: {
      canonical: url,
      languages: {
        en: origin + entry("en"),
        "zh-CN": origin + entry("zh"),
        "zh-TW": origin + entry("zh-TW"),
        "x-default": origin + entry("en"),
      },
    },
    openGraph: { url, title, description },
    twitter: { title, description },
  };
}
export async function valuesPage(locale: string, take: boolean) {
  const { lang, t, path, url, name, description } = prepare(locale),
    l = lang === "en" ? "en" : "zh";
  const bank = lang === "zh-TW" ? (await loadTraditionalValuesOrientations(form.slug))?.quiz : (form as Questionnaire);
  if (!bank) notFound();
  const text: FormText = {
    lang,
    prompts: bank.questions.map((q, i) =>
      lang === "zh-TW"
        ? ((
            {
              5: "研究由公共資金資助，比交由市場決定更有益於大眾。",
              8: "最好取消社會福利計畫，改由民間慈善機構承擔。",
              12: "政府干預會對經濟造成威脅。",
              18: "我支持歐盟這樣的區域聯盟。",
              26: "研究應透過跨國合作進行。",
              42: "民主不只是一種決策程序。",
              55: "使用毒品應當合法化或除罪化。",
              62: "我支持單一支付者的全民醫療制度。",
            } as Record<number, string>
          )[i + 1] ?? q.prompt.zh)
        : q.prompt[l],
    ),
    labels: bank.questions[0].options.map((o) => o.label[l]),
    titles: axes.map((a) => bank.directions.find((d) => d.id === a.axis)!.title[l]),
    poles: axes.map((a) => [a.positive, a.negative].map((id) => bank.profiles.find((p) => p.id === id)!.title[l])),
  };
  if (take)
    return (
      <Quiz text={text}>
        {axes
          .flatMap((a) => [a.positive, a.negative])
          .map((id) => (
            <div key={id}>
              {guideSections(lang, id).map((s) => (
                <div key={s.title}>
                  <h3>{s.title}</h3>
                  {s.body.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              ))}
            </div>
          ))}
      </Quiz>
    );
  const faq = [
    [
      t("8values 中文测试免费吗？", "8values 繁體中文測驗免費嗎？", "Is the 8values quiz free?"),
      t(
        "免注册，四轴分数、昵称、逐题明细和分享图都免费。",
        "免註冊，四軸分數、暱稱、逐題明細與分享圖都免費。",
        "No sign-up is required. Scores, the profile, individual answers and share cards are free.",
      ),
    ],
    [
      t("70 题要多久？能改答案吗？", "70 題要多久？能改答案嗎？", "How long does it take? Can I change an answer?"),
      t(
        "约 15 分钟，不限时。可以返回上一题，也能从报告明细改答并重新计分。刷新会清空进度。",
        "約 15 分鐘，不限時。可回上一題，也能從報告明細修改答案並重新計分。重新整理會清除進度。",
        "Allow about 15 minutes. There is no timer. Go back or edit an answer in the report to recalculate. Reloading clears progress.",
      ),
    ],
    [
      t(
        "这是 8values 官网或 GitHub 原版吗？",
        "這是 8values 官網或 GitHub 原版嗎？",
        "Is this the official 8values website?",
      ),
      t(
        "这是费马独立制作的中文版。原版在 8values.github.io，费马沿用 GitHub 版本 3971ed8 的英文题目与权重，另加中文翻译和结果解读。",
        "這是費馬獨立製作的繁體中文版。原版在 8values.github.io，費馬沿用 GitHub 版本 3971ed8 的英文題目與權重，另加翻譯與解讀。",
        "FermatMind is an independent adaptation. The original is at 8values.github.io. We use the English items and weights from GitHub revision 3971ed8 with our own reports.",
      ),
    ],
    [
      t(
        "8values 能测出我的政治意识形态吗？",
        "8values 能測出我的政治意識形態嗎？",
        "Can 8values identify my political ideology?",
      ),
      t(
        "四轴概括本次选择。不同理由可能得到相同分数，不能据此认定政治身份。",
        "四軸呈現這次的選擇。不同的理由可能得到相同分數，無法據此認定政治身分。",
        "Different reasons can lead to identical scores. A four-axis result cannot establish a political identity.",
      ),
    ],
    [
      t(
        "四轴百分比怎么看？50% 就是中间派吗？",
        "四軸百分比怎麼看？50% 就是中間派嗎？",
        "How do I read 50% on an axis?",
      ),
      t(
        "同一轴两端合计 100%。全选中立或正负分抵消都能得到 50%，无法据此判断左右派。",
        "同一軸兩端合計 100%。全選中立或正負分抵銷都會得到 50%，不能據此判定左右派。",
        "Each pair totals 100%. Neutral answers and opposing contributions can both give 50%. Neither establishes that you are a centrist.",
      ),
    ],
    [
      t(
        "为什么不同版本的结果不一样？",
        "8values 和「社會資本」是同一份測驗嗎？",
        "Why do versions give different results?",
      ),
      t(
        "先对照题目、译文、权重与标签规则。即使四轴分数相同，不同版本的结果名称也可能不同。",
        "本版只計經濟、外交、公民與社會四軸。其他網站的「社會資本」測驗另有題目與算法，不能直接換算成這裡的社會軸。",
        "Check the edition, translation, weights and naming rules. Even identical percentages can produce different names across editions.",
      ),
    ],
    [
      t("58 个昵称为什么有时只差一道题？", "為什麼改一題就可能換暱稱？", "Why can one answer change my profile?"),
      t(
        "改答可能改变前两条轴的顺序，或让第二条轴跨过距中点 5 个百分点的门槛。请同时看分数变化。",
        "改答可能改變前兩軸的順序，或讓第二軸跨過離中點 5 個百分點的門檻。請一併看分數變化。",
        "One edit may switch the order of the leading axes or move the runner-up across the five-point threshold. Compare the scores as well.",
      ),
    ],
    [
      t("邀请朋友会公开我的答案吗？", "邀請朋友會公開我的答案嗎？", "Does inviting friends reveal my answers?"),
      t(
        "默认邀请图不含昵称和分数。选择晒结果才会显示昵称与分数。两种图片都不含逐题回答，二维码只打开公开测试页。",
        "預設邀請圖不含暱稱和分數。選擇分享結果才會顯示暱稱與分數。兩種圖片都不含逐題回答，QR Code 只開啟公開測驗頁。",
        "The default invitation omits your nickname and scores. Choose the score card to include them. Neither image reveals individual answers. The QR code opens the public test.",
      ),
    ],
  ];
  const headings = [
    t(
      "8values 政治价值观测试测什么？",
      "8values 政治價值觀測驗測什麼？",
      "What does the 8values Political Values Test measure?",
    ),
    t(
      "政治意识形态测试和政治光谱测试能说明我的立场吗？",
      "政治意識形態測驗和政治光譜測驗能看出我的立場嗎？",
      "How does a political ideology test differ from a political spectrum test?",
    ),
    t("四条轴、八个端点怎么看？", "四條軸、八個端點怎麼看？", "How do I read the eight values?"),
    t(
      "60%、75%、90% 分别表示什么？",
      "60%、75%、90% 各代表什麼？",
      "How do I read 8values results at 60%, 75% and 90%?",
    ),
    t(
      "为什么一道题会同时改变多条轴？",
      "為什麼一道題會同時改變多條軸？",
      "Why can one question move multiple axes?",
    ),
    t("70 道题怎样换算成百分比？", "70 題如何換算成百分比？", "How are 70 answers converted to percentages?"),
    t("58 种结果昵称，你是哪一种？", "58 種結果暱稱，你是哪一種？", "Which of the 58 profiles fits your answers?"),
    t("8values 和政治坐标测试怎么选？", "8values 和政治羅盤測驗怎麼選？", "8values or a political compass test?"),
    t("拿到报告后，怎么和朋友对比？", "拿到報告後，怎麼和朋友比較？", "How can friends compare results?"),
    t(
      "8values 准吗？题目来自哪里？",
      "8values 準嗎？題目來自哪裡？",
      "How accurate is 8values? Where are the questions from?",
    ),
    t("8values 常见问题", "8values 常見問題", "8values FAQ"),
  ];
  const ids = [
    "meaning",
    "spectrum",
    "axes",
    "bands",
    "example",
    "method",
    "roles",
    "compare",
    "sample",
    "sources",
    "faq",
  ];
  const crumbs = [
    [t("首页", "首頁", "Home"), "/" + lang],
    [t("测试", "測驗", "Tests"), "/" + lang + "/tests"],
    [name, path],
  ];
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name,
        url,
        description,
        inLanguage: lang === "zh" ? "zh-CN" : lang,
        applicationCategory: "EntertainmentApplication",
        operatingSystem: "Web",
        isAccessibleForFree: true,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map(([name, p], i) => ({
          "@type": "ListItem",
          name,
          item: origin + p,
          position: i + 1,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map(([name, a]) => ({
          "@type": "Question",
          name,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };
  const scores = compute(sampleChoices())!,
    notes = axisNotes(lang),
    start = (
      <a className="vBtn" href={path + "/take"}>
        {t("免费开始 70 题", "免費開始 70 題", "Start the free 70-question quiz")} →
      </a>
    );
  const body = [
    <>
      <p key="overview">
        {t(
          "70 道题、4 条轴、8 个端点，组合出 58 种结果昵称。",
          "70 題、4 條軸、8 個端點，組合出 58 種結果暱稱。",
          "The 70 questions yield four axes, eight endpoints and one of 58 profiles. ",
        )}
        {t(
          "8values 中文版（8 Values）把政治倾向拆成四个问题。公共资源如何分配？跨国议题由谁协商？个人选择和公共规则怎么平衡？社会改变时该保留什么？每条轴用两个互补百分比表示。",
          "這份 8values 政治傾向測試把政治傾向拆成四個問題。公共資源如何分配？跨國議題由誰協商？個人選擇和公共規則如何平衡？社會改變時該保留什麼？每一軸用兩個互補百分比呈現。",
          "8values, also written as 8 Values, asks four questions about your political views. Who distributes resources? How should countries cooperate? When should collective rules limit individual choices? Which traditions should endure? Each axis divides 100% between two ends.",
        )}
      </p>
      <div className="vPanel">
        <h3>
          {t(
            "70 道题，为什么合计有 116 次计分？",
            "70 題，為什麼合計有 116 次計分？",
            "Why are there 116 contributions across 70 questions?",
          )}
        </h3>
        <p>
          {t(
            "计入一、二、三、四条轴的题数依次为",
            "計入一、二、三、四軸的題數依序為",
            "Questions affecting one, two, three or four axes, in that order",
          )}{" "}
          · 34 / 29 / 4 / 3
        </p>
        <b>34 × 1 + 29 × 2 + 4 × 3 + 3 × 4 = 116</b>
        {axes.map(({ axis }, j) => (
          <div className="vDots" key={axis}>
            <b>{text.titles[j]}</b>
            <span aria-hidden>
              {questions.map((q, i) => (
                <i key={q.id} style={{ background: contributions(i, "5")[j].weight ? colors[j] : undefined }} />
              ))}
            </span>
            <b>{questions.filter((_, i) => contributions(i, "5")[j].weight).length}</b>
          </div>
        ))}
        <p>
          {t(
            "每列代表一道题，亮格表示它在这条轴上有权重。36 道题同时计入多条轴，因此不必把 70 题平均分给四轴。",
            "每一欄代表一題，亮格表示這一軸有權重。36 題同時計入多條軸，所以 70 題並非平均分配。",
            "Each column is one question. A lit cell means the item has a weight on that axis. Thirty-six items contribute to more than one axis.",
          )}
        </p>
      </div>
    </>,
    <Spectrum poles={text.poles} key="spectrum" lang={lang} />,
    <div key="axes" className="vGrid">
      {axes.map((a, k) => (
        <article key={a.axis}>
          <small>
            0{k + 1}　/　{text.titles[k]}
          </small>
          <h3>{text.poles[k].join("　↔　")}</h3>
          <p>
            {notes[k]}{" "}
            {
              [
                t("分数不能推断收入。", "分數無法推斷收入。", "This score cannot predict income."),
                t("分数不衡量忠诚度。", "分數不衡量忠誠度。", "This score does not measure loyalty."),
                t(
                  "分数不代表性格是否顺从。",
                  "分數不代表個性是否順從。",
                  "This score cannot establish an obedient personality.",
                ),
                t("两端没有优劣之分。", "兩端沒有優劣之分。", "Neither side is a measure of merit."),
              ][k]
            }
          </p>
          <p>
            <b>#{[8, 26, 35, 44][k]}</b>　{text.prompts[[7, 25, 34, 43][k]]}
          </p>
          <div className="vEnds">
            {[a.positive, a.negative].map((id, j) => (
              <a href={path + "/results/" + id} key={id}>
                {text.poles[k][j]}
                {t("解读", "解讀", " guide")} →
              </a>
            ))}
          </div>
        </article>
      ))}
    </div>,
    <Bands key="bands" lang={lang} />,
    <>
      <p>
        {t(
          "先假定其余 69 题都选中立。第 6 题非常同意时，经济轴加 5，公民轴减 10。题目虽然谈国际贸易，外交轴权重却是 0。试着换一档，正式答卷不会改变。",
          "假設其餘 69 題都選中立。第 6 題選非常同意，經濟軸加 5，公民軸減 10。題目雖然談國際貿易，外交軸權重卻是 0。試著換一個選項，不會影響正式作答。",
          "Suppose the other 69 answers are neutral. Strongly agreeing with item 6 adds 5 economic points and subtracts 10 civil points. Although the statement mentions trade, its diplomatic weight is zero. Try a different answer without changing your test.",
        )}
      </p>
      <Example text={text} />
    </>,
    <>
      <p>
        {t(
          "从非常不同意到非常同意，五档依次乘以 −1、−0.5、0、0.5、1。每题分别乘上四个权重，再沿每条轴求和。权重为负时，同意会把分数推向右端。",
          "從非常不同意到非常同意，五個選項依序乘以 −1、−0.5、0、0.5、1。每題分別乘上四個權重，再按軸加總。負權重的題目選同意，分數會往右移。",
          "From strongly disagree to strongly agree the multipliers are −1, −0.5, 0, 0.5 and 1. Multiply each by the item’s signed weight and add the contributions on each axis. Agreeing with a negative weight moves the marker right.",
        )}
      </p>
      <div className="vFormula">
        <b>{t("左端百分比", "左端百分比", "Left share")} = 100 × (M + S) ÷ (2 × M)</b>
        <p>
          {t(
            "S 是净分，M 是该轴权重绝对值之和。先把左端保留一位小数，再用 100 减去它得到右端。",
            "S 是淨分，M 是該軸權重絕對值的總和。左端先取到小數第一位，右端再以 100 減去左端。",
            "S is the weighted sum. M is the sum of absolute weights. Round the left share to one decimal place, then subtract it from 100 to get the right share.",
          )}
        </p>
        <div className="vOptions">
          {axes.map((a, k) => (
            <span key={a.axis}>
              {text.titles[k]}　M = {a.maximum}
            </span>
          ))}
        </div>
      </div>
      <p>
        {t(
          "只算上面的关税题，平等端为 100 × 200 ÷ 390 ≈ 51.3%，公民自由端为 100 × 310 ÷ 640 ≈ 48.4%。两条轴的每一分，换算出来的距离不同。",
          "只算上面的關稅題，平等端為 100 × 200 ÷ 390 ≈ 51.3%，公民自由端為 100 × 310 ÷ 640 ≈ 48.4%。兩條軸的每一分，換算出來的距離不同。",
          "With strong agreement on tariffs alone, Equality is 100 × 200 ÷ 390 ≈ 51.3% and Liberty is 100 × 310 ÷ 640 ≈ 48.4%. A point has a different effect on each axis.",
        )}
      </p>
      <h3 id="middle">
        {t("两个 50%，答案会一样吗？", "兩個 50%，答案會一樣嗎？", "Can different answers give the same score?")}
      </h3>
      <div className="vGrid">
        {[0, 1].map((j) => (
          <article key={j}>
            <small>
              {text.titles[0]} · {j ? "B" : "A"}
            </small>
            <h3>{j ? "+10 − 10 = 0" : "0 + 0 = 0"}</h3>
            <p>
              {j
                ? t(
                    "第 2 题和第 3 题都选非常同意，其余全中立。保护消费者和自由市场两题的权重刚好相反。",
                    "第 2、3 題都選非常同意，其餘選中立。保護消費者與自由市場兩題的權重剛好相反。",
                    "Strongly agree with items 2 and 3 only. Consumer protection and market freedom carry opposite economic weights.",
                  )
                : t(
                    "所有题都选中立或不确定，没有一题推向任何一端。",
                    "全部選中立或不確定，沒有任何一題把分數推向某一端。",
                    "Answer neutral or unsure throughout. No item moves the score either way.",
                  )}
            </p>
            <div className="vMeter">
              <div style={{ width: "50%", background: colors[0] }} />
            </div>
            <div className="vEnds">
              <b>{text.poles[0][0]} 50%</b>
              <b>{text.poles[0][1]} 50%</b>
            </div>
          </article>
        ))}
      </div>
      <p>
        {t(
          "两份答卷得到相同的中点。想知道自己属于哪种情况，展开逐题明细，找一找有没有正负分同时出现。",
          "兩份答卷落在相同中點。想知道自己的情況，展開逐題明細，找找看有沒有正負分同時出現。",
          "Both land at the midpoint. Check your answer breakdown for positive and negative contributions before interpreting a tie.",
        )}
      </p>
    </>,
    <Gallery key="gallery" text={text} />,
    <Compare key="compare" lang={lang} />,
    <>
      <p>
        {t(
          "先各自答完，再选一条轴比较。比如科研经费这一题，你们可能都认可研究的价值，却更相信不同的出资方式。先谈理由，再看两份答卷在哪些题上分开。",
          "先各自作答，再選一軸比較。以研究經費為例，你們可能都肯定研究的價值，卻信任不同的出資方式。先聊理由，再回頭找出不同的選擇。",
          "Answer independently, then compare one axis. You might both value research but prefer different ways of paying for it. Talk through the reasoning before comparing the totals.",
        )}
      </p>
      <p>
        {t(
          "世界漫游者和随心背包客都偏向全球与公民自由。前者的全球端离中点更远，后者则是公民自由领先。",
          "世界漫遊者與隨心背包客都偏向全球與公民自由。前者的全球端離中點較遠，後者則是公民自由領先。",
          "World Wanderer and Backpacker both lean toward Globe and Liberty. Globe leads for World Wanderer, while Liberty leads for Backpacker.",
        )}
      </p>
      <Pair lang={lang} poles={text.poles} codes={["8V-15", "8V-27"]} order={[1, 2]} />
      <div className="vGrid vSamples">
        {[false, true].map((show) => (
          <div key={String(show)}>
            <h3>
              {show
                ? t("可选 · 晒结果", "選用 · 分享結果", "Optional · Scores")
                : t("默认 · 只发邀请", "預設 · 只發邀請", "Default · Invitation")}
            </h3>
            <Poster text={text} demo={show} scores={show ? scores : undefined} />
          </div>
        ))}
      </div>
      <details>
        <summary>{t("核对样张的 70 个选择", "核對範例的 70 個選項", "Check all 70 sample answers")}</summary>
        {sampleChoices().map((id, i) => (
          <p key={i}>
            {i + 1}. {text.prompts[i]}　<b>{text.labels[Number(id) - 1]}</b>　
            {contributions(i, id)
              .map(({ weight, points }, k) => (weight ? text.titles[k] + " " + points : ""))
              .filter(Boolean)
              .join(" · ")}
          </p>
        ))}
      </details>
    </>,
    <>
      <p>
        {t(
          "这份测试能复算每道题对百分比的影响。它没有人群常模，不能推算你比多少人更偏向某一端，也没有验证中文版和英文版测出的差异是否有同样含义。",
          "這份測驗可以核算每一題對百分比的影響。沒有常模，無法推算你比多少人更偏向某一端，也未驗證中英文版本的差異是否有相同意義。",
          "The arithmetic is reproducible. There are no population norms for this adaptation, no validated threshold for meaningful differences and no independent demonstration that translations are equivalent.",
        )}
      </p>
      <p>
        {t(
          "费马版采用 MIT 许可的开源题本，保留固定版本的英文陈述与权重。题目可能涉及敏感议题，陈述仅供判断认同程度，不是本站主张。",
          "費馬版採用 MIT 授權的開源題本，保留固定版本的英文陳述與權重。題目可能涉及敏感議題，陳述只供評估認同程度，不代表本站立場。",
          "This independent adaptation keeps the English statements and weights from a fixed MIT-licensed revision. Some statements are sensitive or dated. They are prompts for reflection, not endorsements.",
        )}
      </p>
      <div className="vOptions">
        {bank.references?.slice(0, 3).map((ref, i) => (
          <a key={ref.url} href={ref.url}>
            {
              [
                t("原版题本", "原版題本", "Question bank"),
                t("计分源码", "計分原始碼", "Scoring code"),
                t("许可原文", "授權條款", "License"),
              ][i]
            }{" "}
            ↗
          </a>
        ))}
      </div>
      <article>
        <h3>
          #{65}　{text.prompts[64]}
        </h3>
        <p>
          {t(
            "同意这句话的人可能担心的是“不惜一切代价”，同时仍然欢迎技术进步。第 6 题又会同时影响经济和公民两轴。比较两份报告时，先核对双方怎样理解这些词，再看同一道题影响了哪些分数。",
            "同意這句話的人可能在意的是「不惜一切代價」，同時仍然歡迎科技進步。第 6 題還會同時影響經濟和公民兩軸。比較時先確認彼此如何理解用詞，再查看各題影響哪些分數。",
            "Someone might object to the cost implied by this wording while welcoming new technology. A single response can also affect several scores, as item 6 does for economics and civil liberties. Compare how you read the wording before interpreting a gap.",
          )}
        </p>
      </article>
      <Chart
        rows={[
          [t("能看清", "可核對", "What you can check"), t("不能推断", "無法推斷", "What you cannot infer")],
          [
            t("本次四轴取舍", "這次的四軸偏好", "Preferences on these four axes"),
            t("现实政治身份或投票选择", "政治身分或投票選擇", "Political identity or voting choices"),
          ],
          [
            t("每题的权重和净分", "每題的權重與淨分", "Item weights and net points"),
            t("人群排名或长期稳定性", "群體排名或長期穩定性", "Population rank or long-term stability"),
          ],
        ]}
      />
      <details data-ent-boundary>
        <summary>{t("作答说明与计分细则", "作答說明與計分細節", "Instructions and scoring notes")}</summary>
        <p>{bank.instructions?.[l]}</p>
        <div aria-labelledby="questionnaire-method">
          <h3 id="questionnaire-method">8values · 3971ed8</h3>
          {bank.guide.slice(0, 3).map((s) => (
            <p key={s.id}>{s.paragraphs[0][l]}</p>
          ))}
        </div>
      </details>
      <details>
        <summary>MIT License · © 2020 8values</summary>
        <p style={{ whiteSpace: "pre-line" }}>{form.guide[4].paragraphs[0].en}</p>
      </details>
    </>,
    <>
      {faq.map(([q, a], i) => (
        <details data-ent-faq key={q} open={i < 4}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
      <div className="vFinish">
        <h2>{t("你的四条轴，会在哪里分开？", "你的四條軸，會在哪裡分開？", "Where will your four markers land?")}</h2>
        <p>
          {t(
            "用 70 道题，看看哪些选择彼此呼应，哪些刚好相抵。",
            "用 70 題看看哪些選擇互相呼應，哪些剛好抵銷。",
            "See which of your answers reinforce each other and which cancel out.",
          )}
        </p>
        {start}
      </div>
    </>,
  ];
  return (
    <main className="vPage" data-flagship-entry={form.slug}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
      />
      <div className="vHero">
        <div className="vWrap">
          <nav>
            {crumbs.map(([n, p], i) =>
              i === 2 ? (
                <span key={p}>{n}</span>
              ) : (
                <a key={p} href={p}>
                  {n}　/　
                </a>
              ),
            )}
          </nav>
          <div className="vLead">
            <div>
              <h1>{t("免费 8values 中文测试", "免費 8values 繁體中文測驗", "Free 8values Political Test")}</h1>
              <em className="vSubtitle">
                {t("你的政治价值观，偏向哪一端？", "你的政治價值觀偏向哪一端？", "What shapes your political views?")}
              </em>
              <p>
                {t(
                  "科研经费靠公共资金还是市场投入？在这份 8values 中文版政治倾向测试中，用 70 道题探索你在资源分配、国际合作、公民自由和社会传统上的取舍，免费查看四组百分比与逐题计分。",
                  "研究經費靠公共資金還是市場投入？透過這份 8values 中文版政治傾向測驗，回答 70 題，看看你在資源分配、國際合作、公民自由與社會傳統上的取捨。免費查看四組百分比，逐題核對分數。",
                  "Where do you stand on public funding, global cooperation, civil liberties and social change? Explore your political beliefs in 70 questions and see how each answer shapes your four scores.",
                )}
              </p>
              <div className="vOptions">
                {start}
                <a href="#roles">{t("查看 58 种结果", "查看 58 種結果", "Explore 58 profiles")} ↓</a>
              </div>
              <p className="vFine">
                {t(
                  "✓ 免注册　 ✓ 约 15 分钟　 ✓ 完整结果免费",
                  "✓ 免註冊　 ✓ 約 15 分鐘　 ✓ 完整結果免費",
                  "✓ No sign-up　 ✓ About 15 min　 ✓ Free results",
                )}
              </p>
            </div>
            <div className="vPoster">
              <Poster text={text} scores={scores} demo />
            </div>
          </div>
        </div>
      </div>
      <Quiz text={text} inline />
      <nav className="vWrap vIndex">
        {headings.map((h, i) => (
          <a href={"#" + ids[i]} key={h}>
            <b>{String(i + 1).padStart(2, "0")}</b> {h}
          </a>
        ))}
      </nav>
      {headings.map((h, i) => (
        <section className="vChapter" key={h} id={ids[i]}>
          <div className="vWrap">
            <small>
              {String(i + 1).padStart(2, "0")}　 /　
              {
                [
                  t("测量范围", "測驗範圍", "Scope"),
                  t("政治概念", "政治概念", "Political views"),
                  t("四轴指南", "四軸指南", "Axis guides"),
                  t("百分比读法", "百分比解讀", "Score ranges"),
                  t("单题试算", "單題試算", "Try one item"),
                  t("计分公式", "計分公式", "Scoring"),
                  t("结果图鉴", "結果圖鑑", "Profile gallery"),
                  t("测试选择", "測驗比較", "Compare tests"),
                  t("报告与分享", "報告與分享", "Share cards"),
                  t("题本与局限", "題本與限制", "Sources"),
                  t("答题与隐私", "作答與隱私", "Privacy"),
                ][i]
              }
            </small>
            <h2>{h}</h2>
            {body[i]}
          </div>
        </section>
      ))}
    </main>
  );
}
