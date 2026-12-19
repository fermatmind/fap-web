import { foundationEnabled } from "@/components/entertainment/landing/foundation/rollout";
import { VisualFAQ, VisualFinish, faqCaption } from "@/components/entertainment/landing/VisualSections";
import { VisualHero } from "@/components/entertainment/landing/VisualHero";
import { CollectionLayout } from "@/components/entertainment/landing/CollectionLayout";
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
  const methodAndLicense = (methodId: string) => (
    <>
      <details data-ent-boundary>
        <summary>{t("作答说明与计分细则", "作答說明與計分細節", "Instructions and scoring notes")}</summary>
        <p>{bank.instructions?.[l]}</p>
        <div aria-labelledby={methodId}>
          <h3 id={methodId}>8values · 3971ed8</h3>
          {bank.guide.slice(0, 3).map((s) => (
            <p key={s.id}>{s.paragraphs[0][l]}</p>
          ))}
        </div>
      </details>
      <details>
        <summary>MIT License · © 2020 8values</summary>
        <p style={{ whiteSpace: "pre-line" }}>{form.guide[4].paragraphs[0].en}</p>
      </details>
    </>
  );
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
  if (!take && lang==="zh" && foundationEnabled("8-values-political", lang)) {
    const {QuizExample}=await import("@/components/entertainment/landing/foundation/Representative");
    return <QuizExample quiz={bank} operation={<><Quiz text={text} inline />{methodAndLicense("values-method")}</>} />;
  }
  if(!take&&foundationEnabled("8-values-political", lang)){
    const {NativeLanding}=await import("@/components/entertainment/landing/foundation/Native")
    return <NativeLanding data={{slug:form.slug,lang,title:name,intro:description,engine:"values",count:70}}><Quiz text={text} inline/></NativeLanding>
  }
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
      t(
        "8values 中文测试免费吗？不注册能看到完整结果吗？",
        "8values 繁體中文測驗免費嗎？不註冊能看完整結果嗎？",
        "Is the full 8values report free without an account?",
      ),
      t(
        "可以。答完 70 题就能免费查看经济、外交、公民和社会四条轴的百分比、结果昵称和解读，无需注册或付费。想知道分数从哪来，可以展开“逐题核对”，查看每道题影响了哪几条轴、各加减多少分。保存分享图也免费。",
        "可以。答完 70 題就能免費查看經濟、外交、公民和社會四軸的百分比、結果暱稱與解讀，無須註冊或付費。想知道分數怎麼來的，可以展開「逐題核對」，查看每一題影響哪些軸、各加減幾分。儲存分享圖也免費。",
        "Yes. Finish all 70 questions to see your economic, diplomatic, civil and social scores, your profile and its interpretation. You can open the answer breakdown to see which axes each answer affected and by how many points. You can also save a share card for free. No account is required.",
      ),
      "sample",
      t("先看报告和分享图样张", "先看報告與分享圖範例", "Preview the report and share cards"),
    ],
    [
      t(
        "做完 70 题要多久？中途退出能续答吗？答错了怎么改？",
        "做完 70 題要多久？中途離開能接著答嗎？選錯了怎麼改？",
        "How long does 8values take? Can I pause or change an answer?",
      ),
      t(
        "建议预留约 15 分钟，答题不限时。临时有事可以保留当前标签页，刷新或关闭页面会丢失进度。选错时点“上一题”就能修改。已经看到了报告，也可以在“逐题核对”里找到原题，点“改答”重新选择，四轴分数会自动更新。",
        "建議預留約 15 分鐘，作答不限時。需要休息時請保留目前的分頁，重新整理或關閉分頁會失去進度。選錯時可按「上一題」更改。看完報告後，也能在「逐題核對」找到原題，按「修改」重新作答，四軸分數會自動更新。",
        "Allow about 15 minutes. There’s no timer, so you can take a break with the tab open. Reloading or closing it clears your progress. Use Back to change a recent answer. Once you have your report, find the question in the answer breakdown and select Edit. Your scores update automatically.",
      ),
    ],
    [
      t(
        "这是 8values 官网吗？为什么和原版测出的结果不同？",
        "這是 8values 官網嗎？為什麼和原版測出的結果不同？",
        "Is this the official 8values site? Why might my results differ?",
      ),
      t(
        "原版在 8values.github.io。费马独立制作的中文版沿用原版英文题目和计分权重，另配中文译文和解读。比较时先看四轴百分比。即使分数相同，原版给出的意识形态标签和费马的答卷昵称也可能不同。",
        "原版在 8values.github.io。費馬獨立製作的繁體中文版沿用原版英文題目和計分權重，另附繁體中文譯文與解讀。比較時先看四軸百分比。即使分數相同，原版的意識形態標籤和費馬的作答暱稱也可能不同。",
        "The original is at 8values.github.io. FermatMind independently built this version using the English questions and weights from GitHub revision 3971ed8. Compare the four percentages first. Even if they match, the original’s closest ideology and FermatMind’s profile name can differ because they use different naming rules.",
      ),
      "sources",
      t("核对原版来源和计分版本", "核對原版來源與計分版本", "Check the source and scoring version"),
    ],
    [
      t(
        "8values 政治倾向测试准吗？能判断我属于哪种意识形态吗？",
        "8values 政治傾向測驗準嗎？能判斷我屬於哪種意識形態嗎？",
        "How accurate is 8values at identifying my political ideology?",
      ),
      t(
        "四轴分数概括你这次对 70 条陈述的取舍，不能判定政治身份。比如，两个人都赞成公共资金支持科研，一个看重长期投入，另一个希望研究成果人人可用。分数能反映两人选了什么，却分不出理由。读报告时，最好回看自己最犹豫的几题。",
        "四軸分數概括你這次對 70 道陳述的取捨，無法判定政治身分。例如，兩人都贊成以公共經費支持研究，一人重視長期投入，另一人希望人人都能使用研究成果。分數能反映兩人的選擇，卻無法區分理由。讀報告時，不妨先回顧最猶豫的幾題。",
        "The four scores summarize how you answered these 70 statements. They can’t establish a political identity. Two people might favor public research funding for different reasons, such as long-term investment or wider access to discoveries. Revisit the questions you hesitated over to see where a single label misses your reasoning.",
      ),
      "spectrum",
      t("比较两份经济轴同分的答卷", "比較兩份經濟軸同分的答卷", "Compare two examples with the same economic score"),
    ],
    [
      t(
        "选“中立／不确定”会扣分吗？一条轴正好 50% 说明什么？",
        "選「中立／不確定」會扣分嗎？一條軸剛好 50% 代表什麼？",
        "Does Neutral/Unsure count against me? Does 50% mean I’m a centrist?",
      ),
      t(
        "不会扣分。选“中立／不确定”算作已答，这一题对相关轴的贡献是 0 分。某条轴得出 50%，可能是相关题都选了中立，也可能是一题加 10 分、另一题减 10 分，刚好抵消。看报告里的正负分明细，就能分清这两种情况。",
        "不會扣分。選「中立／不確定」算已作答，這一題對相關軸的貢獻是 0 分。某一軸得到 50%，可能是相關題目都選了中立，也可能是一題加 10 分、另一題減 10 分，剛好抵銷。查看報告中的正負分明細，就能分辨這兩種情形。",
        "Neutral/Unsure counts as an answer and contributes zero points to each affected axis. A 50–50 split might come from choosing neutral throughout, or from opposite contributions such as +10 and −10 canceling out. Check the positive and negative totals in your report before drawing conclusions about your views.",
      ),
      "method",
      t("看两种 50% 是怎么算出来的", "看兩種 50% 如何算出來", "See two ways to get 50%"),
    ],
    [
      t(
        "平等 70% 是说我赞成了七成题目，还是超过了七成的人？",
        "8values 的社會軸是在測「社會資本」嗎？進步 70% 怎麼看？",
        "Does 70% Equality mean I agreed with 70% of the questions?",
      ),
      t(
        "两种理解都不对。平等 70% 和市场 30% 是同一条经济轴的两端，表示加权后结果偏向平等。每题的权重不同，有些题还会同时影响多条轴。想知道哪些选择影响最大，可以回看经济轴下分别把分数推向平等和市场的题目。",
        "社會軸比較你對進步與傳統的取捨，沒有測量「社會資本」。進步 70% 和傳統 30% 是同一軸的兩端，表示加權後較偏向進步。這個數字無法告訴你贊成了幾成題目，也無法和其他網站的社會資本分數直接換算。",
        "No. A 70% Equality score pairs with 30% Markets on the economic axis. It describes the direction of your weighted answers, not your agreement rate or your rank among other people. Questions carry different weights, and some affect several axes. Check the economic breakdown to see which answers moved your score most.",
      ),
      "example",
      t("试算一道题对多条轴的影响", "試算一題如何影響多條軸", "Try scoring a question across axes"),
    ],
    [
      t(
        "为什么只改了一题，8values 结果昵称就变了？",
        "為什麼只改了一題，8values 結果暱稱就變了？",
        "Why did changing one answer give me a different profile?",
      ),
      t(
        "费马按四条轴离 50% 的距离选出主要方向。如果第二名没有并列，且离中点至少 5 个百分点，就会加入第二个方向。比如第二名从 54% 变为 55%，刚好达到门槛。遇到昵称变化，先比较改答前后的百分比，看看实际差了多少。",
        "費馬依四條軸離 50% 的距離選出主要方向。若第二名沒有並列，且離中點至少 5 個百分點，就會加入第二個方向。例如第二名從 54% 變成 55%，剛好達到門檻。暱稱改變時，先比較修改前後的百分比，看看實際差了多少。",
        "FermatMind ranks the axes by distance from 50%. A unique runner-up joins the leading direction once it reaches five percentage points from the midpoint. Moving from 54% to 55% can cross that threshold. Compare your percentages before and after the edit to see how much actually changed.",
      ),
      "roles",
      t("查看 58 种昵称和并列规则", "查看 58 種暱稱與並列規則", "Explore all 58 profiles and tie rules"),
    ],
    [
      t(
        "怎么邀请朋友做测试，又不公开我的分数和答案？",
        "如何邀請朋友測驗，又不公開我的分數和答案？",
        "Can I invite a friend without sharing my scores or answers?",
      ),
      t(
        "在报告里点“预览并保存分享图”，保留默认的“只发邀请”，从三道讨论题中选一道。朋友看到的是问题，扫码打开的是公开测试页。只有切换到“晒结果”，图片才会显示你的昵称和四轴分数。两种图片都不含逐题答案。",
        "在報告中按「預覽並儲存分享圖」，保留預設的「只發邀請」，從三道討論題中選一道。朋友看到的是問題，掃描 QR Code 會開啟公開測驗頁。只有切換到「分享結果」，圖片才會顯示你的暱稱和四軸分數。兩種圖片都不含逐題答案。",
        "Select Preview and save a card in your report. Keep Invite selected and pick one of three questions. Friends see the question, and the QR code opens the public test. Only My scores adds your profile name and four scores to the image. Neither card includes your individual answers.",
      ),
      "sample",
      t("对比邀请图和结果图", "比較邀請圖與結果圖", "Compare the invitation and score cards"),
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
      "8values 测试结果怎么看？四轴百分比代表什么？",
      "8values 測驗結果怎麼看？四軸百分比代表什麼？",
      "How do I read my 8values results and percentages?",
    ),
    t("为什么一道题会同时改变多条轴？", "為什麼一道題會同時改變多條軸？", "Why can one question move multiple axes?"),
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
    <div key="axes" className="vAxisReader">
      <p>
        {t(
          "以“世界漫游者”的模拟答卷为例。每条轴的两端合计 100%，选端点名称可查看对应解读。",
          "以「世界漫遊者」的模擬答卷為例。每條軸的兩端合計 100%，點選端點名稱即可查看解讀。",
          "In this World Wanderer example, the two shares on each axis add up to 100%. Select an endpoint to open its guide.",
        )}
      </p>
      {axes.map((a, k) => {
        const score = scores[a.axis],
          item = [8, 26, 35, 44][k];
        return (
          <div key={a.axis} className="vAxisRow" data-scale={a.axis}>
            <div>
              <h3>{text.titles[k]}</h3>
              <div className="vAxisLabels">
                {[a.positive, a.negative].map((id, j) => (
                  <div key={id}>
                    <a href={path + "/results/" + id}>
                      {text.poles[k][j]} <span aria-hidden="true">→</span>
                    </a>
                    <b>{(j ? score.complement : score.percentage).toFixed(1)}%</b>
                  </div>
                ))}
              </div>
              <div className="vShareTrack" aria-hidden="true">
                <i style={{ width: score.percentage + "%" }} />
              </div>
            </div>
            <div>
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
              <p className="vAxisItem">
                <b>#{item}</b> {text.prompts[item - 1]}
              </p>
            </div>
          </div>
        );
      })}
    </div>,
    <Bands key="bands" lang={lang} poles={text.poles} scores={scores} />,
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
    <Compare key="compare" lang={lang} poles={text.poles} />,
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
      {methodAndLicense("questionnaire-method")}
    </>,
    <>
      <VisualFAQ id="values-questions" title={t("8values 常见问题","8values 常見問題","8values FAQ")} caption={faqCaption(lang)}>
        {faq.map(([q, a, target, label], i) => (
          <details data-ent-faq key={q} open={i < 3}>
            <summary>{q}</summary>
            <p>{a}</p>
            {target && (
              <a href={"#" + target}>
                {label} <span aria-hidden="true">→</span>
              </a>
            )}
          </details>
        ))}
      </VisualFAQ>
      <VisualFinish title={t("你的四条轴，会在哪里分开？", "你的四條軸，會在哪裡分開？", "Where will your four markers land?")} intro={t(
            "用 70 道题，看看哪些选择彼此呼应，哪些刚好相抵。",
            "用 70 題看看哪些選擇互相呼應，哪些剛好抵銷。",
            "See which of your answers reinforce each other and which cancel out.",
          )} action={start} facts={[t("免注册","免註冊","No sign-up"),t("约 15 分钟","約 15 分鐘","About 15 min"),t("完整结果免费","完整結果免費","Free results")]} />
    </>,
  ];
  return (
    <CollectionLayout slug={form.slug} lang={lang} attributes={{className:"vPage","data-flagship-entry":form.slug}}
    schema={
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
      />
    }
    hero={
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
          <VisualHero lead={<>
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
          </>} deck={
            <div className="vPoster">
              <Poster text={text} scores={scores} demo />
            </div>
          } />
        </div>
      </div>
    }
    start={
      <Quiz text={text} inline />
    }
    contents={
      <nav className="vWrap vIndex">
        {headings.map((h, i) => (
          <a href={"#" + ids[i]} key={h}>
            <b>{String(i + 1).padStart(2, "0")}</b> {h}
          </a>
        ))}
      </nav>
    }
    sections={<>       {headings.map((h, i) => (
        <section className="vChapter" key={h} id={ids[i]}>
          <div className="vWrap">
            <span className="vChapterLead">
              {
                [
                  t(
                    "70 道题如何衡量政治倾向？",
                    "70 題如何呈現政治傾向？",
                    "What can 70 questions reveal about your political views?",
                  ),
                  t(
                    "四轴得分能告诉你什么？",
                    "四軸分數能告訴你什麼？",
                    "What can four scores tell you?",
                  ),
                  t(
                    "经济、外交、公民与社会四轴解读",
                    "經濟、外交、公民與社會四軸解讀",
                    "The economic, diplomatic, civil and societal axes",
                  ),
                  t("离 50% 越远，倾向越明显吗？", "離 50% 越遠，傾向越明顯嗎？", "What does distance from 50% mean?"),
                  t(
                    "用关税题试算经济轴和公民轴的得分",
                    "用關稅題試算經濟軸與公民軸的分數",
                    "How a tariff question affects two scores",
                  ),
                  t(
                    "为什么不同的答案都能得到 50%？",
                    "為什麼不同的答案都能得到 50%？",
                    "How can different answers both give 50%?",
                  ),
                  t(
                    "四轴分数如何决定结果昵称？",
                    "四軸分數如何決定結果暱稱？",
                    "How your four scores determine your profile",
                  ),
                  t(
                    "四轴百分比与双轴坐标的区别",
                    "四軸百分比與雙軸座標的差別",
                    "Four percentage pairs or one point on a map?",
                  ),
                  t(
                    "怎样邀请朋友测试又不公开分数？",
                    "如何邀請朋友測驗又不公開分數？",
                    "How can I invite friends without sharing my scores?",
                  ),
                  t(
                    "8values 原版题目、计分权重与解读局限",
                    "8values 原版題目、計分權重與解讀限制",
                    "Original 8values questions, scoring weights and limitations",
                  ),
                  t(
                    "费用、用时、改答与分享隐私",
                    "費用、作答時間、修改答案與分享隱私",
                    "Cost, timing, answer changes and privacy",
                  ),
                ][i]
              }
            </span>
            {ids[i]!=="faq" && <h2>{h}</h2>}
            {body[i]}
          </div>
        </section>
      ))}
    </>}
    />
  );
}
