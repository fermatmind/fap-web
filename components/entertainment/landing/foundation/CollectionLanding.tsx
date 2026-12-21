import { completionGapEditorial } from "@/components/questionnaires/CompletionGapEditorial";
import { attachGallery } from "./collectionArt";
import galleries from "./copy/collectionArt.json";
import labels from "./copy/collectionLabels.zh.json";
import collection from "./copy/collection.zh.json";
import sessionCopy from "./copy/collectionSession.zh.json";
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
  // These instructions apply only to embedded Simplified Chinese sessions.
  const session:
    | { instructions?: string; notes?: Record<string, string> }
    | undefined = sessionCopy[slug as keyof typeof sessionCopy];
  const instructions = (
    session?.instructions ||
    q.instructions?.zh ||
    q.description.zh
  )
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

  const content = collection[slug as keyof typeof collection];
  if (!content) throw Error("Missing zh landing copy for " + slug);
  const extra = completionGapEditorial[slug];
  const guide = q.guide.map((section) => {
    const text = session?.notes?.[section.id];
    return text
      ? { ...section, paragraphs: [{ ...section.paragraphs[0], zh: text }] }
      : section;
  });
  const notes: Pair[] = [...guide, ...(extra?.sections ?? [])]
    .map(
      (g) =>
        [g.title.zh, current(g.paragraphs.map((p) => p.zh).join(""))] as Pair,
    )
    .filter(([name, body]) => body && current(name));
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
    const faq = content.faq.map(
      ([question, answer]): Pair => [question, answer],
    );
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
    const { prompt, intro } = content;
    const page = authored(base, {
      hero: { prompt: ["", prompt, ""], intro, primary: start },
      benefits: {
        title: copy?.benefitsTitle ?? "完成后可以看到什么？",
        lead: copy?.facts || q.introduction.zh.split("\n")[0],
        items: cards(content.benefits),
      },
      meaning: {
        title: practice ? "这些题考什么？" : "从哪些角度看结果？",
        lead: copy ? q.introduction.zh.split("\n")[0] : instructions,
        topics: cards(content.meaning),
      },
      scoring: {
        title: example[0],
        example: example[1],
        label: "计分示例",
        steps: content.steps,
        note:
          copy?.formula || "示例用于说明计算方法，你的结果以本次完整作答为准。",
        caption: "示例仅供了解测试方式",
      },
      reading: {
        lead: "阅读「" + title + "」结果时，可以先看下面几个问题。",
        cards: cards(content.reading),
        // Authored cards no longer consume the first three source guide sections.
        notes: copy ? [] : tips,
      },
      compare: {
        label: "对比",
        title: practice ? "这些题型有什么区别？" : "容易混淆的地方",
        // The third column is reserved for short, non-wrapping labels.
        headers: ["比较项", "含义与区别"],
        rows: content.compare.map(([name, text, note]) => [
          { text: name },
          { text, note },
        ]),
      },
      finish: {
        primary: start,
        short: start,
        title: content.finish,
        intro: "请留出连续作答的时间，刷新页面后要重新开始。",
      },
    });
    const labelOptions: { balanceTitle?: boolean; balanceProfiles?: string[] } =
      labels[slug as keyof typeof labels];
    if (labelOptions?.balanceTitle) page.hero.balance = true;
    if (!inline)
      page.atlas!.rows.forEach((row, i) => {
        if (labelOptions?.balanceProfiles?.includes(profiles[i].id))
          row.cells[0].balance = true;
        row.cells[0].image = edit?.profiles[i]?.image?.src;
        row.cells[0].href = questionnaireGuidePath("zh", slug, profiles[i].id);
      });
    // Related destinations belong to the original test names, not row positions.
    if (edit && copy && page.compare) {
      const links = copy.compare.flatMap(([text], i) => {
        const href = edit.compareLinks[i];
        return href ? [{ text, href }] : [];
      });
      if (links.length)
        page.compare.intro = [
          [
            "相关测试：",
            ...links.flatMap((link, i) => (i ? ["、", link] : [link])),
          ],
        ];
    }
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
    const illustrations = attachGallery(
      page,
      Object.hasOwn(galleries, slug)
        ? galleries[slug as keyof typeof galleries]
        : undefined,
      samples,
    );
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
            illustrated={Boolean(illustrations)}
            samples={samples}
            items={
              illustrations ??
              (portraits?.length === 4 && portraits.every(Boolean)
                ? samples.map(([label, name, text], i) => ({
                    label,
                    title: name,
                    text,
                    art: { type: "image", ...portraits[i]! },
                  }))
                : undefined)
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
            ? guide
            : guide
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
