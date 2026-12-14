import { ResourceGuide } from "../ResourceGuide";
import { ArchiveGuideShare } from "../ArchiveQuestionnaireExperience";
import { notFound } from "next/navigation";
import { CANONICAL_SITE_URL as origin } from "@/lib/site";
import form from "@/lib/questionnaires/data/8-values-political.json";
import { eightValuesResultProfile } from "@/lib/questionnaires/result-content/8-values-political";
import { axes, compute, contributions, copy, entry, questions, type Language } from "./model";
import roles from "./roles.json";
import "./values.css";

const topics = [
  [
    "平等",
    "平等",
    "公共服务要由谁付钱？",
    "公共服務該由誰付費？",
    "两人都希望孩子能上学，一人赞成由税收承担全部费用，另一人倾向按家庭需要发放补助。对教育目标有共识，未必对分配方式有共识。",
    "兩人都希望孩子能上學，一人贊成由稅收負擔全部費用，另一人傾向依家庭需要發放補助。對教育目標有共識，對分配方式未必有共識。",
  ],
  [
    "市场",
    "市場",
    "哪些服务适合由市场提供？",
    "哪些服務適合由市場提供？",
    "你可能希望商店自由定价，也主张保障基本供水。对照第 3 题的市场自由和第 2 题的消费者保护，可以看出你愿意在哪里保留公共规则。",
    "你可能希望商店自由定價，也主張保障基本供水。對照第 3 題的市場自由與第 2 題的消費者保護，看看你在哪些情況下希望保留公共規範。",
  ],
  [
    "国家",
    "國家",
    "跨境合作时谁做最后决定？",
    "跨國合作時誰做最後決定？",
    "参加研究联盟和保留本地决策权可以同时成立。第 19 题问主权的重要性，第 26 题问科研合作，前者的回答不能替你回答后者。",
    "參與研究聯盟和保留在地決策權可以並存。第 19 題問主權的重要性，第 26 題問研究合作，前者的答案無法代替後者。",
  ],
  [
    "全球",
    "全球",
    "哪些资源值得跨境共享？",
    "哪些資源值得跨國共享？",
    "一支研究团队愿意分享实验数据，却希望研究预算由各方自行决定。跨国合作可以涉及资料、资金或规则，支持其中一项不代表全盘接受。",
    "研究團隊願意分享實驗資料，卻希望研究預算由各方自行決定。跨國合作可以涉及資料、經費或規範，贊成其中一項不代表全部接受。",
  ],
  [
    "公民自由",
    "公民自由",
    "谁可以质疑一项规定？",
    "誰可以質疑一項規定？",
    "你可能希望公共决策接受质询，也赞成图书馆设定统一的借阅期限。能否提出异议和是否遵守一项具体规则，是两个不同的问题。",
    "你可能希望公共決策接受質詢，也贊成圖書館訂定統一的借閱期限。能否提出異議和是否遵守個別規定，是兩件事。",
  ],
  [
    "权威",
    "權威",
    "公共规则可以管到哪里？",
    "公共規範能管到哪裡？",
    "同样赞成场馆设置安全规范，有人接受入口检查，有人只接受人数限制。比较第 35 题时，可以先讲清自己想到的监督范围和期限。",
    "同樣贊成場館訂定安全規範，有人接受入口檢查，有人只接受人數限制。比較第 35 題時，可以先說清楚自己想到的監督範圍和期限。",
  ],
  [
    "进步",
    "進步",
    "愿意改变哪些做法？",
    "願意改變哪些做法？",
    "有人期待技术改善生活，同时不愿为求新放弃所有旧做法。把第 44 题与第 65 题放在一起，看你在意的是变化本身，还是为它付出的代价。",
    "有人期待科技改善生活，同時不願為了求新放棄所有舊做法。對照第 44 題與第 65 題，看看你在意的是改變本身，還是為此付出的代價。",
  ],
  [
    "传统",
    "傳統",
    "哪些习惯值得留下？",
    "哪些習慣值得留下？",
    "保留节日聚会和改变庆祝方式可以同时发生。你可能重视一项习惯带来的联结，也愿意用新工具安排活动。传统端的分数无法说明你会保留哪项习惯。",
    "保留節日聚會也能改變慶祝方式。你可能重視一項習慣帶來的連結，也願意用新工具安排活動。傳統端的分數無法說明你會保留哪項習慣。",
  ],
];
function info(locale: string, id: string) {
  if (locale !== "zh" && locale !== "en" && locale !== "zh-TW") notFound();
  const lang = locale as Language,
    i = form.profiles.findIndex((p) => p.id === id);
  if (i < 0) notFound();
  const p = form.profiles[i],
    t = copy(lang),
    j = lang === "zh-TW" ? 1 : 0,
    topic = topics[i],
    name = lang === "en" ? p.title.en : topic[j],
    path = entry(lang),
    url = origin + path + "/results/" + id;
  const summary = t(
    topic[2] + " 通过具体题目了解" + name + "端的百分比、另一端的得分和 58 种昵称之间的关系。",
    topic[3] + " 從實際題目了解" + name + "端的百分比、另一端的分數與 58 種暱稱的關係。",
    p.summary.en,
  );
  return { lang, i, p, j, topic, t, name, path, url, summary };
}
export function guideMeta(lang: string, id: string) {
  const { p, t, name, url, summary } = info(lang, id);
  const title = t(name + "｜8values 端点解读", name + "｜8values 端點解讀", p.seo.title.en);
  const link = (l: Language) => origin + entry(l) + "/results/" + id;
  return {
    title: { absolute: title },
    description: summary,
    robots: { index: true, follow: true },
    alternates: {
      canonical: url,
      languages: { en: link("en"), "zh-CN": link("zh"), "zh-TW": link("zh-TW"), "x-default": link("en") },
    },
    openGraph: { title, description: summary, url },
  };
}
export function guideSections(locale: string, id: string) {
  const { lang, p, i, j, topic, name, t } = info(locale, id);
  if (lang === "en")
    return eightValuesResultProfile(p).sections.map((s) => ({
      title: s.title.en,
      body: s.paragraphs.map((a) => a.en),
    }));
  const axis = axes[Math.floor(i / 2)],
    other = topics[i ^ 1][j],
    n = [6, 3, 19, 26, 38, 35, 55, 55][i],
    choice = ["4", "4", "5", "4", "4", "4", "5", "2"][i];
  const result = compute(questions.map((_, k) => (k === n - 1 ? choice : "3")))!,
    effects = contributions(n - 1, choice);
  const pair = axes
    .map(({ axis: a, positive, negative }, k) => {
      const label = (key: string) => topics[form.profiles.findIndex((r) => r.id === key)][j];
      return effects[k].weight
        ? label(positive) +
            " " +
            result[a].percentage.toFixed(1) +
            "% / " +
            label(negative) +
            " " +
            result[a].complement.toFixed(1) +
            "%"
        : "";
    })
    .filter(Boolean)
    .join("，");
  const value = effects[Math.floor(i / 2)],
    opt = t(
      choice === "2" ? "不同意" : choice === "5" ? "非常同意" : "同意",
      choice === "2" ? "不同意" : choice === "5" ? "非常同意" : "同意",
      "",
    );
  const axisName = [
    ["经济", "外交", "公民", "社会"],
    ["經濟", "外交", "公民", "社會"],
  ][j][Math.floor(i / 2)];
  return [
    [topic[j + 2], topic[j + 4]],
    [
      t("只改第 " + n + " 题会怎样？", "只改第 " + n + " 題會怎樣？", ""),
      t(
        "假设其余 69 题都选中立，第 " + n + " 题选「" + opt + "」。",
        "假設其餘 69 題都選中立，第 " + n + " 題選「" + opt + "」。",
        "",
      ) +
        axisName +
        t("轴的贡献为 ", "軸的分數為 ", "") +
        value.multiplier +
        " × (" +
        value.weight +
        ") = " +
        value.points +
        "。" +
        pair +
        "。",
    ],
    [
      name + " ↔ " + other,
      t("两端来自同一组题。假如", "兩端來自同一組題目。假如", "") +
        name +
        t("占 60%，", "占 60%，", "") +
        other +
        t(
          "就占 40%。这两个数字相加始终是 100%，不能当作两项独立能力。",
          "就占 40%。兩個數字相加一定是 100%，無法當成兩種獨立能力。",
          "",
        ),
    ],
    [
      t("接近 50% 意味着什么？", "接近 50% 代表什麼？", ""),
      t("逐题查看", "逐題查看", "") +
        axisName +
        t(
          "轴的加减分。全选中立和正负分刚好抵消都可以落在中点，单看总分无法判断你对哪道题有明确偏好。",
          "軸的加減分。全選中立與正負分剛好抵銷都可能落在中點，光看總分無法判斷你對哪一題有明確偏好。",
          "",
        ),
    ],
    [
      t("和朋友对照时", "和朋友比較時", ""),
      t("可以从「", "可以從「", "") +
        topic[j + 2] +
        t(
          "」聊起。先说清楚自己想到的情境，再看限制条件改变时，双方是否还会做出相同选择。无需公开分数。",
          "」聊起。先說明各自想到的情境，再看看條件改變後，彼此是否還會做出相同選擇。無須公開分數。",
          "",
        ),
    ],
    [
      axisName + t("轴的两个端点如何计分？", "軸的兩個端點如何計分？", ""),
      t(
        "答完 70 题后，将每题的选项乘数与该轴权重相乘，再加总为 S。该轴权重绝对值之和 M 为 ",
        "答完 70 題後，將每題的選項乘數與該軸權重相乘，再加總為 S。這一軸的權重絕對值總和 M 為 ",
        "",
      ) +
        axis.maximum +
        "。" +
        topics[form.profiles.findIndex((r) => r.id === axis.positive)][j] +
        t("端的百分比为 ", "端的百分比為 ", "") +
        "100 × (M + S) ÷ (2 × M)" +
        t("，保留一位小数，另一端用 100 减去该数。", "，取到小數第一位，另一端用 100 減去該數。", ""),
    ],
    [
      t("这份结果能说明什么？", "這份結果能說明什麼？", ""),
      t(
        "费马沿用 MIT 开源版 3971ed8 的英文题目和权重。百分比只描述本次作答，不能推断人群排名、政党归属或投票意向。中英文题目尚未经过独立的等值验证。",
        "費馬沿用 MIT 開源版 3971ed8 的英文題目與權重。百分比只描述這次作答，無法推斷群體排名、政黨歸屬或投票意向。中英文題目尚未經過獨立的等值驗證。",
        "",
      ),
    ],
  ].map(([title, paragraph]) => ({ title, body: [paragraph] }));
}
export function Guide({ locale, id }: { locale: string; id: string }) {
  const { lang, t, path, url, name, summary } = info(locale, id);
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", name, url, description: summary, inLanguage: lang === "zh" ? "zh-CN" : lang },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          [t("首页", "首頁", "Home"), origin + "/" + lang],
          ["8values", origin + path],
          [name, url],
        ].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
      },
    ],
  };
  const related = roles.filter((r) => r.key === id || r.key.startsWith(id + "-"));
  const sections = guideSections(lang, id);
  const examplesTitle = name + " · " + t("58 种结果昵称", "58 種結果暱稱", "58 profiles");
  return (
    <ResourceGuide locale={lang} entry={path} name="8values" title={name} summary={summary}
      sections={[...sections.map(({ title }, i) => ["report-" + id + "-" + (i + 1), title] as const),
        ["profiles", examplesTitle]]}
      related={form.profiles.filter(p => p.id !== id).map(p => ({
        href: path + "/results/" + p.id, title: info(lang, p.id).name,
      }))}>
      <div data-eight-values-result-reading={id}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
        />
        {sections.map(({ title, body }, i) => (
          <section id={"report-" + id + "-" + (i + 1)} key={i} className="my-8 scroll-mt-24">
            <h2>{title}</h2>
            {body.map((para, k) => (
              <p key={k}>{para}</p>
            ))}
          </section>
        ))}
        <section id="profiles" className="scroll-mt-24">
          <h2>{examplesTitle}</h2>
          <p>
            {t(
              "当这一端超过 50%，且所在轴离中点最远、没有并列时，它决定主方向。次方向必须独占第二，且离中点至少 5 个百分点。点开三个例子，比较同一主方向的不同组合。",
              "當這一端超過 50%，且所在軸離中點最遠、未並列時，就決定主要方向。次要方向必須單獨排第二，且離中點至少 5 個百分點。選擇下方範例，比較三種組合。",
              "This side leads when its axis is uniquely farthest from 50% and this side has the larger share. A unique runner-up at least five points from center adds a second direction. Compare these three examples.",
            )}
          </p>
          <div className="my-5 flex flex-wrap items-center gap-4">
            {[related[6], related[2], related[4]].map((r) => (
              <a key={r.code} href={path + "#" + r.code}>
                {r[lang][0]} →
              </a>
            ))}
          </div>
        </section>
        <div className="my-5 flex flex-wrap items-center gap-4">
          <a href={path + "/take"} className="guide-action">
            {t("免费开始 70 题", "免費開始 70 題", "Start all 70 questions")} →
          </a>
          <a href={path + "#axes"}>{t("查看全部端点", "查看所有端點", "All eight guides")}</a>
          <a href={path + "#sources"}>{t("题本与来源", "題本與來源", "Sources")}</a>
        </div>
      </div>
      <ArchiveGuideShare slug={form.slug} id={id} locale={lang} />
    </ResourceGuide>
  );
}
