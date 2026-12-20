import { completionGapEditorial } from "@/components/questionnaires/CompletionGapEditorial";
import prompts from "./copy/collectionPrompts.zh.json";
import references from "./copy/collectionReferences.json";
import type { ComponentProps } from "react";
import type { Questionnaire } from "@/lib/questionnaires/types";
import {
  questionnaireGuidePath,
  questionnairePath,
} from "@/lib/questionnaires/paths";
import {
  hasPortfolioFlagship,
  PortfolioFlagshipLanding,
} from "@/components/tests/PortfolioFlagshipLanding";
import type { TestExploreTemplate } from "@/components/tests/TestExploreTemplate";
import { ExploreLandingSchema } from "@/components/tests/ExploreLandingSchema";
import QuestionnairePage from "@/components/questionnaires/QuestionnairePage";
import { hasInlineChoice } from "../firstChoice";
import { worked } from "../scoreExample";
import { Landing } from "./Landing";
import { NativeSession } from "./NativeSession";
import { Samples, ExampleCard } from "./Samples";
import { authored } from "./assets";
import type { nativePlan } from "./Native";

type Editorial = ComponentProps<typeof TestExploreTemplate>;
type Pair = [string, string];

// Legacy draft instructions describe controls that are absent in NativeSession.
const current = (s: string) =>
  s
    .split(/(?<=[。！？])/u)
    .filter(
      (sentence) =>
        !/标签页|临时保存|可选保存|(?:24|二十四)\s*小时(?!制)|保存.{0,4}草稿|草稿.{0,4}恢复/.test(
          sentence,
        ),
    )
    .join("")
    .trim();

export async function collectionLanding(
  q: Questionnaire,
  plan: typeof nativePlan,
) {
  const { slug, kind, profiles, questions } = q;
  const title = q.title.zh;
  const params = Promise.resolve({ slug, locale: "zh" });
  const instructions = (q.instructions?.zh || q.description.zh)
    .replace("可主动保存标签页进度以便暂停", "请预留连续作答的时间")
    .replace("可以主动保存本标签页进度以便暂停", "请预留连续作答的时间")
    .replace("可以自愿在本标签页保存进度。", "请预留连续作答的时间。");
  const engine = await QuestionnairePage({
    params,
    take: true,
    takeInstructions: instructions,
  });
  const operation = <NativeSession>{engine}</NativeSession>;
  const practice = kind === "practice";
  const count = questions.length;
  const facts = [count + " 题", "约 " + q.minutes + " 分钟", "免注册"];
  const start = practice ? "开始练习" : "开始测试";

  const extra = completionGapEditorial[slug];
  const notes: Pair[] = [...q.guide, ...(extra?.sections ?? [])]
    .map(
      (g) =>
        [g.title.zh, current(g.paragraphs.map((p) => p.zh).join(""))] as Pair,
    )
    .filter(([name, body]) => body && current(name));
  const rawFAQ: Pair[] = [...(extra?.faq ?? []), ...q.faq].map((f) => [
    f.question.zh,
    f.answer.zh,
  ]);
  const inline = hasInlineChoice(slug);
  const path = questionnairePath("zh", slug);
  function render(edit?: Editorial) {
    const sources = [
      ...(q.references ?? [])
        .filter((ref) => !ref.hiddenOnLanding)
        .map((ref) => ({ url: ref.url, title: ref.title.zh })),
      ...(extra?.references ?? []).map((ref) => ({
        url: ref.url,
        title: ref.title.zh,
      })),
      ...(Object.hasOwn(references, slug)
        ? references[slug as keyof typeof references]
        : []),
    ];
    const copy = edit?.copy;
    const rows: Pair[] = profiles.map((p) => [
      p.title.zh,
      edit?.profiles.find((item) => item.id === p.id)?.lead || p.summary.zh,
    ]);
    const faq: Pair[] = [];
    for (const [question, answer] of [...(copy?.faq ?? []), ...rawFAQ]) {
      if (
        !current(question) ||
        !current(answer) ||
        faq.some(([name]) => name === question)
      )
        continue;
      faq.push([question, current(answer)]);
      if (copy && faq.length >= Math.max(5, copy.faq.length)) break;
    }
    if (faq.length < 5)
      faq.push([
        "完成这份测试大约需要多久？",
        "共 " + count + " 题，预计用时约 " + q.minutes + " 分钟。",
      ]);
    const base = plan({
      slug,
      lang: "zh",
      engine: kind,
      title,
      intro: q.description.zh,
      count,
      version: q.version,
      profiles: rows,
      notes,
      faq,
      facts,
    });
    const example = ["mini-friction", "spq92", "ptq15", "synes15"].includes(
      kind,
    )
      ? notes[0]
      : worked(
          q,
          "zh",
          q.directions.map((d) => ({ id: d.id, range: d.title.zh })),
        );
    const tips = notes.filter(([name]) => name !== example[0]);
    const reading = [...tips, ...faq.filter(([name]) => name !== example[0])];
    const related = reading.slice(0, 3);
    // Keep bilingual names in the full index. Compact cards use the local name.
    const topics = [...rows, ...reading]
      .slice(0, 4)
      .map(
        ([name, body]): Pair => [
          name.replace(/（[a-zA-Z .’'-]+）$/u, "").trim() || name,
          body,
        ],
      );
    const cards = (pairs: readonly (readonly string[])[]) =>
      pairs.map(([title, text]) => ({ title, text }));
    const prompt = prompts[slug as keyof typeof prompts];
    const intro =
      copy?.description ||
      (q.description.zh.startsWith(prompt.slice(0, 5))
        ? q.introduction.zh.split("。")[0] + "。"
        : q.description.zh);
    const page = authored(base, {
      hero: { prompt: ["", prompt, ""], intro, primary: start },
      benefits: {
        title: copy?.benefitsTitle ?? "完成后可以看到什么？",
        lead: copy?.facts || q.introduction.zh.split("\n")[0],
        items: cards(
          copy?.benefits.slice(0, 3) ?? [
            ["题量与时间", facts.slice(0, 2).join("，")],
            ["计分方法", current(profiles[0].scoreReading.zh) || example[1]],
            [
              "结果指南",
              "可查看" +
                profiles.length +
                "篇解读，从「" +
                profiles[0].title.zh +
                "」开始。",
            ],
          ],
        ),
      },
      meaning: {
        title: practice ? "这些题考什么？" : "从哪些角度看结果？",
        lead: copy ? q.introduction.zh.split("\n")[0] : instructions,
        topics: cards(topics),
      },
      scoring: {
        title: example[0],
        example: example[1],
        label: "计分示例",
        steps: practice
          ? [
              "选出你认为正确的答案。",
              "查看各组答对的题数。",
              "对照解析，回看判断依据。",
            ]
          : [
              "读完题目和选项。",
              "按自己的实际情况作答。",
              "对照结果说明，回想具体情境。",
            ],
        note:
          copy?.formula || "示例用于说明计算方法，你的结果以本次完整作答为准。",
        caption: "示例仅供了解测试方式",
      },
      reading: {
        lead: "阅读「" + title + "」结果时，可以先看下面几个问题。",
        cards: cards(related),
        notes: copy ? [] : tips.slice(3),
      },
      finish: {
        primary: start,
        short: start,
        title: practice ? "准备好练一组题了吗？" : "准备好开始了吗？",
        intro: "完成 " + count + " 题后，查看你的" + title + "结果。",
      },
    });
    if (!inline)
      page.atlas!.rows.forEach((row, i) => {
        row.cells[0].image = edit?.profiles[i]?.image?.src;
        row.cells[0].href = questionnaireGuidePath("zh", slug, profiles[i].id);
      });
    if (edit && copy)
      page.compare = {
        id: "alternatives",
        label: "对比",
        title: copy.compareTitle,
        intro: [],
        headers: [...copy.columns],
        rows: copy.compare.map((row, i) => ({
          cells: row.map((text, j) => ({
            text,
            href: j === 0 ? (edit.compareLinks[i] ?? undefined) : undefined,
          })),
        })),
      };
    if (inline) {
      page.atlas!.rows.forEach((row, i) => {
        row.id = "result-" + profiles[i].id;
        row.cells[1].note = profiles[i].summary.zh;
      });
    }
    const samples = topics.map(([name, body], i) => {
      const short = [body, profiles[i]?.headline.zh, profiles[i]?.summary.zh]
        .flatMap((value) => value?.split(/(?<=[。！？])/u) ?? [])
        .find(
          (sentence) =>
            sentence.length > 4 && sentence.length <= 36 && sentence !== name,
        );
      return [
        String(i + 1).padStart(2, "0"),
        name,
        short ?? (profiles[i]?.sections[0]?.title.zh || title),
      ];
    });
    const portraits = edit?.profiles.slice(0, 4).map((item) => item.image);
    return (
      <Landing
        page={page}
        operation={operation}
        schema={
          <ExploreLandingSchema
            id={slug + "-landing-schema"}
            title={title}
            description={intro}
            path={path}
            locale="zh"
            faq={faq}
          />
        }
        deck={
          <Samples
            samples={samples}
            items={
              portraits?.length === 4 && portraits.every(Boolean)
                ? samples.map(([label, name, text], i) => ({
                    label,
                    title: name,
                    text,
                    art: { type: "image", ...portraits[i]! },
                  }))
                : undefined
            }
            caption="预览"
            method="查看计分示例"
            cover="/ent-foundation/card.svg"
          />
        }
        figure={
          <ExampleCard
            sample={["", title, facts.join(" · ")]}
            cover="/ent-foundation/chart.svg"
          />
        }
        editorial={
          edit ? (
            <>
              {edit.heroLinks}
              {edit.insight}
              {edit.afterProfiles}
              {edit.rules}
              {edit.relatedSupplement}
            </>
          ) : sources.length ? (
            <details data-ent-boundary>
              <summary>参考资料与来源</summary>
              <ol>
                {sources.map(({ title, url }) => (
                  <li key={url}>
                    <a href={url}>{title}</a>
                  </li>
                ))}
              </ol>
            </details>
          ) : null
        }
      />
    );
  }
  if (hasPortfolioFlagship(slug))
    return (
      <PortfolioFlagshipLanding
        quiz={{
          ...q,
          instructions: { ...q.instructions!, zh: instructions },
          // Other portfolios already have their own reviewed privacy copy.
          guide: ![
            "love-languages",
            "love-fight-style",
            "introvert-extrovert",
            "humor-style-test",
          ].includes(slug)
            ? q.guide
            : q.guide
                .map((g) => ({
                  ...g,
                  title: {
                    ...g.title,
                    zh: g.title.zh.replace(/、(?:临时保存|草稿|保存)与/, "与"),
                  },
                  paragraphs: g.paragraphs
                    .map((t) => ({ ...t, zh: current(t.zh) }))
                    .filter((t) => t.zh),
                }))
                .filter((g) => g.paragraphs.length),
        }}
        locale="zh"
        template={(props) => render(props)}
      />
    );
  return render();
}
