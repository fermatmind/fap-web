import type { PageModel } from "@/components/entertainment/landing/foundation/plan";
import type { PageProps } from "@/lib/sevenSinsLocal/content";
import { guides, article } from "@/lib/sevenSinsLocal/registry";
import source from "@/lib/questionnaires/data/seven-sins-virtues-test.json";

export function japanesePlan(
  { copy: c, u }: Pick<PageProps, "copy" | "u">,
  path: string,
  hasArticle: boolean,
  value: number,
): PageModel {
  const { roles } = c.feature,
    first = source.questions[0];
  const facts = u[1].split(" · ");
  const labels = ["自分の判断", "間違いへの反応", "自分の貢献", "仲間の貢献"];
  const situations = ["両方とも高い", "片方が高い", "どちらも中間"];
  return {
    slug: source.slug,
    lang: "ja",
    version: source.version,
    start: path + "/take",
    directory: c.feature.toc,
    hero: {
      title: c.h1,
      prompt: ["どの", "傾向", "が強い？"],
      intro: [
        "この4週間の行動を28問で振り返り、大罪と美徳の",
        "14項目",
        "をレーダーチャートで比較。結果は無料で画像に保存できます。",
      ],
      facts,
      primary: u[0],
      secondary: { text: c.feature.jump, href: "#signals" },
    },
    entry: {
      kind: "likert",
      total: source.questions.length,
      questions: [
        {
          id: first.id,
          prompt: c.questions[0],
          options: first.options.map((o, i) => ({
            code: o.id,
            text: c.options[i],
          })),
        },
      ],
      progress: "全{total}問中 {n}問目",
      previous: u[31],
      hint: "この4週間を思い出し、直感で選んでください。選ぶと回答が引き継がれ、2問目に進みます。",
      failure: "回答を引き継げませんでした。",
      restart: "1問目から始める",
    },
    benefits: {
      id: "benefits",
      label: "無料の結果",
      title: "回答後に無料でわかること",
      lead: c.summary,
      features: [
        {
          image: "/ent-foundation/chart.svg",
          title: "14項目のスコア",
          text: "七つの大罪と七つの美徳を、レーダーチャートで見比べられます。",
        },
        {
          image: "/ent-foundation/guide.svg",
          title: "7組の読み方ガイド",
          text: "傲慢と謙虚など、二つの傾向が一緒に現れる場面を具体例で振り返れます。",
        },
        {
          image: "/ent-foundation/card.svg",
          title: "保存できる結果カード",
          text: "自分の結果をPNG画像にして、あとで見返せます。",
        },
      ],
      link: { href: "#guides", text: u[7] },
    },
    meaning: {
      id: "meaning",
      label: "測ること",
      title: "どんな場面での反応を見る？",
      paragraphs: [c.intro, u[29]],
      topics: labels.map((title, i) => ({
        tag: "Q0" + (i + 1),
        title,
        text: c.questions[i],
      })),
    },
    scoring: {
      id: "scoring",
      label: "計算方法",
      title: u[5],
      example:
        "例えば、傲慢に関する設問で1問目に5、3問目に4と答えた場合を見てみましょう。",
      formula: "(5 + 4 − 2) × 12.5 = " + value,
      value,
      min: 0,
      max: 100,
      marker: value + " → " + Math.round(value) + "点",
      note: c.feature.method,
      caption: "回答例 · 傲慢 " + Math.round(value) + "点",
      link: {
        href: source.references[0].url,
        text: "七つの大罪の出典 · Catechism §1866",
      },
    },
    atlas: {
      id: "signals",
      label: "7組のサイン",
      title: c.feature.signals,
      intro: u[6],
      headers: [u[3] + " · " + u[4], c.feature.first, c.feature.other],
      rows: c.pairs.map((p, i) => ({
        cells: [
          { text: p.sin + " · " + p.virtue, href: "/ja" + guides[i] },
          { text: roles[i][0] },
          { text: roles[i][1] },
        ],
      })),
    },
    reading: {
      id: "guides",
      label: "結果の読み方",
      title: u[7],
      intro: u[8],
      cards: situations.map((title, i) => ({
        tag: "0" + (i + 1),
        title,
        text: u[9 + i],
      })),
      note: "点差の大きな組も、小さな組も、最近の出来事を一つ思い浮かべて読み比べてください。",
      guides: c.pairs.map((p, i) => ({
        id: guides[i].split("/").pop()!,
        tag: p.sin,
        title: roles[i][2],
        text: roles[i][3],
        link: { href: "/ja" + guides[i], text: p.sin + " · " + p.virtue },
      })),
      more: hasArticle ? { href: "/ja" + article, text: u[41] } : undefined,
    },
    compare: {
      id: "alternatives",
      label: "目的別の選び方",
      title: u[13],
      headers: u.slice(14, 18),
      intro: [],
      rows: [18, 21, 24].map((n, i) => ({
        cells: [
          u[n],
          u[n + 1],
          ["28 × 1–5", "7 × 2", "7 + 7"][i],
          u[n + 2],
        ].map((text) => ({ text })),
      })),
    },
    faq: {
      id: "sins-faq",
      heading: "sins-faq-title",
      title: c.h1 + " · " + u[27],
      label: u[27],
      caption: u[27],
      items: c.faq.map(({ q, a }) => [q, a]),
    },
    finish: {
      name: "七つの大罪診断",
      title: "あなたの7組のスコアは？",
      intro: c.feature.intro,
      facts,
      primary: u[0],
      short: u[0],
      resume: "テストを続ける",
    },
  };
}

// Public copy is owned by each language bundle. Never project Japanese text onto another locale.
export function localizedPlan(
  { copy: c, u, lang }: PageProps,
  path: string,
  hasArticle: boolean,
  value: number,
): PageModel {
  const p = japanesePlan({ copy: c, u }, path, hasArticle, value);
  if (lang === "ja") return p;
  p.lang = lang;
  p.hero.prompt = ["", c.feature.jump, ""];
  p.hero.intro = [c.feature.intro, "", ""];
  p.entry.progress = c.feature.answered + " {n} / {total}";
  p.entry.hint = u[30];
  p.entry.failure = c.report.failed;
  p.entry.restart = u[37];
  p.benefits.title = u[34];
  p.benefits.label = u[17];
  p.benefits.features = [
    [u[20], c.feature.intro],
    [u[7], u[8]],
    [u[39], c.report.saveNote],
  ].map(([title, text], i) => ({ ...p.benefits.features[i], title, text }));
  p.meaning.title = c.feature.signals;
  p.meaning.label = u[18];
  p.meaning.topics.forEach((v, i) => {
    v.title = c.pairs[i].sin + " · " + c.pairs[i].virtue;
    v.text = c.feature.roles[i][3];
  });
  if ("formula" in p.scoring) {
    p.scoring.label = c.feature.method;
    p.scoring.example = u[6];
    p.scoring.marker = String(Math.round(value));
    p.scoring.caption = u[2] + " · " + c.pairs[0].sin;
    delete p.scoring.link;
  }
  if (p.atlas) {
    p.atlas.label = c.feature.jump;
    p.atlas.rows.forEach((r, i) => {
      r.cells[0].href = "/" + lang + guides[i];
    });
  }
  p.reading.label = u[7];
  p.reading.cards.forEach((r, i) => {
    r.title = [c.report.both, c.report.lightLabel, c.report.middle][i];
  });
  p.reading.note = u[29];
  p.reading.guides?.forEach((g, i) => {
    g.link.href = "/" + lang + guides[i];
  });
  if (p.reading.more) p.reading.more.href = "/" + lang + article;
  if (p.compare) p.compare.label = u[13];
  p.finish.name = c.h1;
  p.finish.title = u[0];
  p.finish.resume = u[32];
  return p;
}
