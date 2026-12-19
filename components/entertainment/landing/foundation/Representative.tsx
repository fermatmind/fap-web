import { authored } from "./assets";
import type { ReactNode } from "react";
import type { Questionnaire } from "@/lib/questionnaires/types";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildWebPageJsonLd } from "@/lib/seo/generateSchema";
import { Landing } from "./Landing";
import { Samples, ExampleCard } from "./Samples";
import { contentFor } from "./content";
import { pilot } from "./modes";
import type { PageModel } from "./plan";
type Info = {
  slug: string;
  title: string;
  intro: string;
  faq: [string, string][];
  version: string;
  notes: [string, string][];
  profiles?: [string, string][];
  minutes?: number;
  questions?: PageModel["entry"]["questions"];
};
export function QuizExample({
  quiz: q,
  operation,
}: {
  quiz: Questionnaire;
  operation?: ReactNode;
}) {
  const first = q.questions[0];
  if (pilot(q.slug, "zh")?.count !== q.questions.length)
    throw Error(q.slug + "/count");
  if (first?.interaction) throw Error("Unsupported compound answer");
  return <Representative operation={operation} info={quizInfo(q)} />;
}
export function quizInfo(q: Questionnaire): Info {
  const first = q.questions[0];
  return {
    slug: q.slug,
    title: q.title.zh.split("：")[0],
    intro: q.description.zh,
    version: q.version,
    minutes: q.minutes,
    questions:
      first && pilot(q.slug, "zh")?.inline
        ? [
            {
              id: first.id,
              prompt: first.prompt.zh,
              options: first.options.map((o) => ({
                code: o.id,
                text: o.label.zh,
                colors: o.paletteSwatches,
              })),
            },
          ]
        : [],
    faq: q.faq.map((f) => [f.question.zh, f.answer.zh]),
    notes: q.guide.map((g) => [
      g.title.zh,
      g.paragraphs.map((x) => x.zh).join(" "),
    ]),
    profiles: q.profiles.map((p) => [
      p.title.zh,
      p.headline.zh === p.title.zh ? p.summary.zh : p.headline.zh,
    ]),
  };
}
export function Representative({
  info,
  operation,
  supplement,
  guideAd,
  schema,
}: {
  info: Info;
  operation?: ReactNode;
  supplement?: ReactNode;
  guideAd?: ReactNode;
  schema?: ReactNode | ((faq: [string, string][]) => ReactNode);
}) {
  const page = authored(activityPlan(info));
  const {
    slug,
    hero: { title, intro },
  } = page;

  const { samples, cover } = contentFor(slug, "zh");
  const path = "/zh/tests/explore/" + slug;
  return (
    <Landing
      page={page}
      operation={operation}
      supplement={supplement}
      guideAd={guideAd}
      deck={<Samples cover={cover} samples={samples} />}
      figure={<ExampleCard cover={cover} sample={samples[1]} />}
      schema={
        typeof schema === "function" ? schema(page.faq.items) : schema ?? (
          <JsonLd
            id="questionnaire-page"
            data={buildWebPageJsonLd({
              path,
              title,
              description: intro[0],
              locale: "zh",
            })}
          />
        )
      }
    />
  );
}
export function activityPlan(info: Info): PageModel {
  const {
    slug,
    title,
    intro,
    version,
    faq,
    notes,
    profiles,
    minutes,
    questions = [],
  } = info;
  const spec = pilot(slug, "zh");
  if (!spec) throw Error(slug);
  const { kind, count, inline } = spec;
  if (faq.length < 2) throw Error(slug + "/guidance");
  const {
    samples,
    steps,
    action,
    facts,
    prompt,
    lead,
    tip,
    highlight,
    topics,
    reading,
    scene,
    example,
  } = contentFor(slug, "zh");
  const path = "/zh/tests/explore/" + slug;
  const trust = [
    facts,
    ...(minutes ? ["约 " + minutes + " 分钟"] : []),
    "免注册",
    "免费",
  ];
  const [prefix, suffix] = prompt.split(highlight);
  const link = profiles?.length
    ? { text: "查看结果一览", href: "#bands" }
    : { text: "查看阅读指南", href: "#gapread" };
  const cards = (items: string[][]) =>
    items.map(([title, text], i) => ({
      tag: String(i + 1).padStart(2, "0"),
      title,
      text,
    }));
  const page: PageModel = {
    slug,
    lang: "zh",
    version,
    start: inline ? path + "/take" : "#ent-activity",
    hero: {
      title,
      prompt: [prefix, highlight, suffix],
      intro: [intro, "", ""],
      primary: action,
      secondary: link,
      facts: trust,
    },
    entry: {
      kind,
      total: count,
      questions,
      progress: "第 {n} 题 / 共 {total} 题",
      previous: "上一题",
      hint: "选完自动进入下一题。本题的选择会带入后续作答。",
      failure: "未能接续作答，请重试。",
      restart: "重新开始",
    },
    directory: "页内导航",
    benefits: {
      id: "benefits",
      label: "内容示例",
      title: "你会看到什么？",
      lead,
      link,
      features: samples.map(([, title, text], i) => ({
        title,
        text,
        image: "/ent-foundation/" + ["card", "chart", "guide"][i] + ".svg",
      })),
    },
    meaning: {
      id: "meaning",
      label: "使用说明",
      title: "这次可以观察什么？",
      paragraphs: [scene],
      topics: cards(topics),
    },
    scoring: {
      id: "scoring",
      label: "操作步骤",
      title: "从开始到结果",
      steps,
      example: facts,
      note: example,
      caption: "示例 · " + samples[1][0],
      link,
    },
    atlas: profiles?.length
      ? {
          id: "bands",
          label: "结果一览",
          title: "结果对照表",
          headers: ["项目", "阅读提示"],
          rows: profiles.map(([name, text], i) => ({
            id:
              kind === "arena"
                ? "style-" + String.fromCharCode(i + 65)
                : undefined,
            cells: [{ text: name }, { text }],
          })),
        }
      : undefined,
    reading: {
      id: "gapread",
      label: "阅读指南",
      title: "怎样理解这次结果？",
      intro: tip,
      cards: cards(reading),
      notes,
      note: "",
    },
    extra:
      kind === "party"
        ? { id: "question-bank", title: "展开完整题库", label: "完整题库" }
        : kind === "arena"
          ? { id: "pairing", title: "双人对照", label: "双人对照" }
          : undefined,
    faq: {
      id: "faq",
      heading: "ent-faq-title",
      title: title + "常见问题",
      caption: "常见问题",
      label: "常见问题",
      items: faq,
    },
    finish: {
      title: prompt,
      intro,
      primary: action,
      facts: trust,
      short: action,
      resume: "继续作答",
      name: title,
    },
  };
  return page;
}
export function GameExample({
  slug,
  title,
  intro,
  faq,
  profiles,
  children,
  supplement,
  guideAd,
  schema,
}: {
  slug: string;
  title: string;
  intro: string;
  faq: string[][];
  profiles?: [string, string][];
  children: ReactNode;
  supplement?: ReactNode;
  guideAd?: ReactNode;
  schema?: ReactNode | ((faq: [string, string][]) => ReactNode);
}) {
  const mode = pilot(slug, "zh");
  if (!mode) throw Error(slug);

  return (
    <Representative
      supplement={supplement}
      guideAd={guideAd}
      schema={schema}
      operation={children}
      info={{
        slug,
        title,
        intro,
        version: "1",
        profiles,
        faq: faq.map(([q, a]) => [q, a]),
        notes: [],
      }}
    />
  );
}
