import { archiveLandingEnabled } from "./archiveScope";
import { strengthsCurrentEntryCopy } from "@/components/questionnaires/StrengthsLandingEditorial";
import { musicCurrentEntryCopy } from "@/components/questionnaires/MusicLandingEditorial";
import { frictionCurrentEntryCopy } from "@/components/questionnaires/FrictionLandingEditorial";
import { foundationEnabled } from "@/components/entertainment/landing/foundation/rollout";
import { notFound } from "next/navigation";
import { isQuestionnaireConfigurationValid } from "@/lib/questionnaires/scoring";
import { QuestionnairePpsAttribution } from "@/components/questionnaires/QuestionnairePpsAttribution";
import { peoplePleaserCurrentEntryCopy } from "@/components/questionnaires/PeoplePleaserLandingEditorial";
import { usesCollectionCopy } from "./admission";
import { MoonDate } from "./MoonDate";
import type { ReactNode } from "react";
import { Landing } from "./Landing";
import { Samples, ExampleCard } from "./Samples";
import { readEdition } from "./editions";
import { ExploreLandingSchema } from "@/components/tests/ExploreLandingSchema";
import { authored } from "./assets";
import type { PageModel } from "./plan";
import { loadTraditionalAssessmentText } from "@/lib/tests/traditionalAssessmentDisplay";
import { TraditionalQuestionnaireCopy } from "@/components/questionnaires/TraditionalQuestionnaireCopy";
import { loadQuestionnaire } from "@/lib/questionnaires/loaders";
import { loadFunQuiz } from "@/lib/entertainment/loaders";
import {
  prepareResultProfile,
  prepareQuestionnaireResultReadings,
} from "@/lib/questionnaires/result-content/readings";
import { pilot } from "./modes";
import { NativeSession } from "./NativeSession";
import { resolveSource } from "./sources";
type Row = [string, string];
export type Product = {
  slug: string;
  lang: string;
  title: string;
  intro: string;
  engine: string;
  version?: string;
  count?: number;
  profiles?: Row[];
  faq?: Row[];
  notes?: Row[];
  facts?: string[];
  guideIds?: string[];
  references?: { url: string; title: string }[];
};
export function nativePlan(d: Product): PageModel {
  const { title, lang, slug, intro, engine, profiles = [], notes = [] } = d;
  const en = lang === "en";
  const t = (zh: string, tw: string, english: string) =>
    en ? english : lang === "zh-TW" ? tw : zh;
  const start = t("开始体验", "開始體驗", "Get started"),
    method = t("操作步骤", "操作步驟", "Steps"),
    guide = t("阅读指南", "閱讀指南", "How to read it"),
    sample = t("示例", "範例", "Example");
  const facts = d.facts ?? [
    ...(d.count ? [d.count + t(" 题", " 題", " questions")] : []),
    t("免注册", "免註冊", "No sign-up"),
    t("免费体验", "免費體驗", "Free to try"),
  ];
  const link = profiles.length
    ? {
        text: t("查看结果类型", "查看結果類型", "Explore outcomes"),
        href: "#bands",
      }
    : { text: guide, href: "#gapread" };
  const steps = [
    t("先阅读操作提示", "先閱讀操作提示", "Read the instructions"),
    t(
      "按页面提示完成操作",
      "按頁面提示完成操作",
      "Follow the on-screen prompts",
    ),
    t("查看本次结果和说明", "查看本次結果和說明", "Review your results"),
  ];
  const faq: Row[] = d.faq?.length
    ? d.faq
    : [
        [
          t("如何开始？", "如何開始？", "How do I start?"),
          steps[0] + " → " + steps[1],
        ],
        [
          t("需要注册吗？", "需要註冊嗎？", "Do I need an account?"),
          facts.at(-2)!,
        ],
      ];
  const cards = (rows: Row[]) =>
    rows.map(([title, text], i) => ({ tag: "0" + (i + 1), title, text }));
  const fallback: Row[] = [
    [title, intro],
    [method, steps[0]],
    [guide, steps[2]],
    [start, steps[1]],
  ];
  const topics = [...profiles, ...notes, ...faq, ...fallback].slice(0, 4);
  const reading = [...notes, ...profiles, ...fallback].slice(0, 3);
  const faqTitle = t("常见问题", "常見問題", "FAQ");
  return {
    slug,
    lang,
    version: d.version ?? "1",
    start: "#ent-activity",
    native: {
      engine,
      sampleLabel: sample,
      notesTitle: t("展开详细解读", "展開詳細解讀", "More detail"),
    },
    hero: {
      title,
      prompt: [
        "",
        t("你会怎么选？", "你會怎麼選？", "What would you choose?"),
        "",
      ],
      intro: [intro, "", ""],
      primary: start,
      secondary: link,
      facts,
    },
    entry: {
      kind: "native",
      total: d.count ?? 0,
      questions: [],
      progress: start,
      previous: start,
      hint: steps[0],
      failure: start,
      restart: start,
    },
    directory: t("页内导航", "頁內導覽", "On this page"),
    benefits: {
      id: "benefits",
      title: t("你会看到什么？", "你會看到什麼？", "What can you explore?"),
      label: sample,
      lead: intro,
      features: topics.slice(0, 3).map(([title, text], i) => ({
        title,
        text,
        image: "/ent-foundation/" + ["card", "chart", "guide"][i] + ".svg",
      })),
      link,
    },
    meaning: {
      id: "meaning",
      label: t("内容", "內容", "Overview"),
      title: t("可以观察哪些细节？", "可以觀察哪些細節？", "What to look for"),
      paragraphs: [intro],
      topics: cards(topics),
    },
    scoring: {
      id: "scoring",
      label: method,
      title: method,
      steps,
      example: facts.join(" · "),
      caption: sample,
      note: steps[2],
      link,
    },
    atlas: profiles.length
      ? {
          id: "bands",
          title: link.text,
          label: link.text,
          headers: [t("项目", "項目", "Item"), guide],
          rows: profiles.map(([name, text], i) => ({
            id:
              engine === "arena"
                ? "style-" + String.fromCharCode(i + 65)
                : undefined,
            cells: [{ text: name }, { text }],
          })),
        }
      : undefined,
    reading: {
      id: "gapread",
      title: guide,
      label: guide,
      intro: steps[2],
      cards: cards(reading),
      note: "",
      notes: notes.slice(3),
    },
    extra:
      engine === "party"
        ? {
            id: "question-bank",
            title: t("完整题库", "完整題庫", "Question bank"),
            label: t("题库", "題庫", "Questions"),
          }
        : engine === "arena"
          ? {
              id: "pairing",
              title: t("双人对照", "雙人對照", "Compare two players"),
              label: t("双人", "雙人", "Duo"),
            }
          : undefined,
    faq: {
      id: "faq",
      title: faqTitle,
      caption: faqTitle,
      label: faqTitle,
      heading: "ent-faq-title",
      items: faq,
    },
    finish: {
      title,
      intro,
      facts,
      primary: start,
      short: start,
      resume: start,
      name: title,
    },
  };
}
const entryNormalizers: Partial<Record<string, typeof peoplePleaserCurrentEntryCopy>> = {
  "people-pleaser": peoplePleaserCurrentEntryCopy,
  "character-strengths": strengthsCurrentEntryCopy,
  "difficult-person-test": frictionCurrentEntryCopy,
  "music-taste-test": musicCurrentEntryCopy,
};

export function NativeLanding({
  data,
  children,
  supplement,
  guideAd,
  schema,
}: {
  data: Product;
  children: ReactNode;
  supplement?: ReactNode;
  guideAd?: ReactNode;
  schema?: ReactNode | ((faq: [string, string][]) => ReactNode);
}) {
  const edition = readEdition(data.slug, data.lang);
  const page = authored(nativePlan(data), edition);
  // Use the same illustrated deck as CollectionLanding for localized galleries.
  if (edition && page.assets) {
    delete page.assets.samples;
    // Keep the source guide in the active language. Legacy session and
    // privacy instructions must never be inferred from an unrelated guide.
    const guides = data.notes?.filter((_, i) =>
      ["archetype-counts", "archetype-ties", "archetype-metaphor"].includes(data.guideIds?.[i] ?? ""),
    );
    if (guides?.length) page.reading.notes = [...guides, ...(edition.reading?.notes ?? [])];
    const normalize = entryNormalizers[data.slug];
    if (data.lang === "en" && normalize && data.notes)
      page.reading.notes = data.notes.map(([title, body]) => [
        normalize(title, "en"), normalize(body, "en"),
      ]);
  }
  if (edition && !schema && (data.lang === "en" || data.lang === "zh-TW")) {
    schema = (
      <ExploreLandingSchema
        id={data.slug + "-landing-schema"}
        title={page.hero.title}
        description={page.hero.intro.join("")}
        path={`/${data.lang}/tests/explore/${data.slug}`}
        locale={data.lang}
        faq={page.faq.items}
      />
    );
  }
  const short = (s: string, n: number) =>
    Array.from(s).length <= n
      ? s
      : Array.from(s)
          .slice(0, n - 1)
          .join("") + "…";
  const samples = page.benefits.features.map((x, i) => [
    String(i + 1).padStart(2, "0"),
    short(x.title, 18),
    short(x.text, 52),
  ]);
  return (
    <Landing
      page={page}
      schema={typeof schema === "function" ? schema(page.faq.items) : schema ?? null}
      editorial={edition && data.references?.length ? (
        <details data-ent-boundary>
          <summary>{data.lang === "en" ? "References" : "參考資料"}</summary>
          <ol>
            {data.references.map(({ url, title }, i) => (
              <li key={url}><a href={url}>[{i + 1}] {title}</a></li>
            ))}
          </ol>
        </details>
      ) : null}
      operation={children}
      supplement={supplement}
      guideAd={guideAd}
      deck={
        <Samples
          lang={data.lang}
          items={edition?.samples}
          illustrated={Boolean(edition?.samples)}
          samples={samples}
          cover={page.benefits.features[0].image}
          caption={page.native!.sampleLabel}
          method={page.scoring.label}
        />
      }
      figure={
        <ExampleCard
          lang={data.lang}
          cover={page.benefits.features[1].image}
          sample={samples[1]}
        />
      }
    />
  );
}
export async function nativeRoute(
  slug: string,
  lang: string,
  localized?: () => Promise<
    import("@/lib/questionnaires/types").Questionnaire | null | undefined
  >,
  localizedSession?: ReactNode,
) {
  if (!foundationEnabled(slug, lang) || pilot(slug, lang))
    return null;
  const src = resolveSource(slug, lang);
  if (!src || !["questionnaire", "story"].includes(src)) return null;
  if (archiveLandingEnabled(slug, lang)) {
    const { archiveLanding } = await import("./ArchiveLanding");
    return archiveLanding(slug, lang, src === "story", nativePlan, localized);
  }
  const locale = lang === "en" ? "en" : "zh";
  const tr =
    lang === "zh-TW" ? await loadTraditionalAssessmentText() : (s: string) => s;
  const txt = (t: { zh: string; en: string }) => tr(t[locale]);
  const props = { params: Promise.resolve({ slug, locale }), take: true };
  let data: Product, engine: ReactNode;
  if (src === "story") {
    const q =
      lang === "zh-TW"
        ? await (
            await import("@/lib/i18n/zh-TW/legacyStoryReader")
          ).requireTraditionalStoryQuiz(slug)
        : await loadFunQuiz(slug);
    if (!q) throw Error(slug);
    data = {
      slug,
      lang,
      title: txt(q.title),
      intro: txt(q.description),
      version: q.version,
      engine: q.mechanism,
      count: q.mechanism === "branch" ? undefined : q.questions.length,
      profiles: q.results.map((p) => [txt(p.title), txt(p.summary)]),
      faq: [[txt(q.seo.faq.question), txt(q.seo.faq.answer)]],
    };
    const { CHANGAN_SLUG } = await import("@/lib/entertainment/changan");
    if (slug === CHANGAN_SLUG) {
      const { ChanganQuiz } = await import(
        "@/components/entertainment/ChanganQuiz"
      );
      engine = (
        <ChanganQuiz
          quiz={q}
          locale={locale}
          displayLocale={lang === "zh-TW" ? "zh-TW" : undefined}
        />
      );
    } else {
      const { FunQuizClient } = await import(
        "@/components/entertainment/FunQuizClient"
      );
      engine = <FunQuizClient quiz={q} locale={locale} />;
    }
  } else {
    const localizedQuiz = await localized?.();
    const q = await loadQuestionnaire(slug);
    // Validate closed projections before reading nested guide and profile arrays.
    // Calculators use their own validators in QuestionnairePage.
    if (!q || (
      ["mini-friction", "spq92", "ptq15"].includes(q.kind) &&
      !isQuestionnaireConfigurationValid(q)
    )) notFound();
    if (usesCollectionCopy(slug, lang)) {
      const { collectionLanding } = await import("./CollectionLanding");
      return collectionLanding(q, nativePlan);
    }
    const copy = localizedQuiz ?? q;
    data = {
      slug,
      lang,
      title: txt(copy.title),
      intro: txt(copy.description),
      version: q.version,
      engine: q.kind,
      count: q.questions.length,
      profiles: copy.profiles.map((p) => [
        txt(p.title),
        txt(p.headline) || txt(p.summary),
      ]),
      faq: copy.faq.map((f) => [txt(f.question), txt(f.answer)]),
      guideIds: copy.guide.map(g => g.id),
      references: copy.references?.filter(r => !r.hiddenOnLanding).map(r => ({
        title: txt(r.title), url: r.url,
      })),
      notes: copy.guide.map((g) => [
        txt(g.title),
        g.paragraphs.map(txt).join(" "),
      ]),
    };
    const readings = <
      T extends import("@/lib/questionnaires/types").QuestionnaireProfile,
    >(
      profiles: readonly T[],
    ) =>
      profiles.map((p) => ({
        ...p,
        ...prepareResultProfile(slug, p),
        id: p.id,
      }));
    if (localizedSession) engine = localizedSession;
    else
      switch (q.kind) {
        case "nine-star-year": {
          const { isNineStarYearConfigurationValid } = await import(
            "@/lib/questionnaires/nineStarYear"
          );
          const input: unknown = q;
          if (!isNineStarYearConfigurationValid(input)) throw Error(slug);
          const { NineStarYearClient } = await import(
            "@/components/questionnaires/NineStarYearClient"
          );
          engine = (
            <NineStarYearClient
              quiz={q}
              locale={locale}
              readingProfiles={readings<
                import("@/lib/questionnaires/nineStarYear").NineStarYearProfile
              >(input.profiles)}
            />
          );
          break;
        }
        case "nakshatra27": {
          const { Nakshatra27Client } = await import(
            "@/components/questionnaires/Nakshatra27Client"
          );
          engine = (
            <Nakshatra27Client
              quiz={prepareQuestionnaireResultReadings(q)}
              locale={locale}
            />
          );
          break;
        }
        case "birth-number": {
          const { isBirthNumberConfigurationValid } = await import(
            "@/lib/questionnaires/birthNumber"
          );
          const input: unknown = q;
          if (!isBirthNumberConfigurationValid(input)) throw Error(slug);
          const { BirthNumberClient } = await import(
            "@/components/questionnaires/BirthNumberClient"
          );
          engine = (
            <BirthNumberClient
              quiz={q}
              locale={locale}
              readingProfiles={readings<
                import("@/lib/questionnaires/birthNumber").BirthNumberProfile
              >(input.profiles)}
            />
          );
          break;
        }
        case "natal-chart": {
          const { isNatalChartConfigurationValid } = await import(
            "@/lib/questionnaires/natalChart"
          );
          const input: unknown = q;
          if (!isNatalChartConfigurationValid(input)) throw Error(slug);
          const { NatalChartClient } = await import(
            "@/components/questionnaires/NatalChartClient"
          );
          engine = (
            <NatalChartClient
              quiz={q}
              locale={locale}
              readingProfiles={readings<
                import("@/lib/questionnaires/natalChart").NatalSignProfile
              >(input.profiles)}
            />
          );
          break;
        }
        case "political-coordinates": {
          const { CoordinatesQuiz } = await import(
            "@/components/questionnaires/coordinates/Quiz"
          );
          engine = (
            <CoordinatesQuiz locale={lang as "zh" | "en" | "zh-TW"} inline />
          );
          break;
        }
        default: {
          const { default: Page } = await import(
            "@/components/questionnaires/QuestionnairePage"
          );
          engine = await Page(props);
        }
      }
  }
  return (
    <NativeLanding data={data}>
      {slug === "people-pleaser" && <QuestionnairePpsAttribution locale={locale} traditional={lang === "zh-TW"} />}
      <NativeSession>
        {slug === "moon-phase" && <MoonDate lang={lang} />}
        {lang === "zh-TW" ? (
          <TraditionalQuestionnaireCopy>{engine}</TraditionalQuestionnaireCopy>
        ) : (
          engine
        )}
      </NativeSession>
    </NativeLanding>
  );
}
