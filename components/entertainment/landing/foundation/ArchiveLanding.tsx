import { attachArchiveArt } from "./archiveArt";
import {
  type WrittenCoordinationQuiz,
  isWrittenCoordinationConfigurationValid,
} from "@/lib/questionnaires/writtenCoordination";
import { archiveSessionCopy } from "./archiveSessionCopy";
import { WrittenCoordinationGrid } from "@/components/questionnaires/WrittenCoordinationGrid";
import { leadershipCurrentEntryCopy } from "@/components/questionnaires/LeadershipLandingEditorial";
import { isQuestionnaireConfigurationValid } from "@/lib/questionnaires/scoring";
import { learningCurrentEntryCopy } from "@/components/questionnaires/LearningLandingEditorial";
import { procrastinationCurrentEntryCopy } from "@/components/questionnaires/ProcrastinationLandingEditorial";
import catalog from "@/lib/entertainment/catalog.json";
import { archiveText } from "./archiveText";
import { archiveNotice } from "./archiveNotices";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { StoryTakeEntry } from "@/components/entertainment/StoryTakeEntry";
import { QuestionnaireTakeEntry } from "@/components/questionnaires/QuestionnaireTakeEntry";
import { QuestionnaireFscrs22Attribution } from "@/components/questionnaires/QuestionnaireFscrs22Attribution";
import { getArchiveLandingCopy } from "@/components/tests/ArchiveLandingReading";
import { ExploreLandingSchema } from "@/components/tests/ExploreLandingSchema";
import { resultPath } from "@/lib/entertainment/guides";
import { loadFunQuiz } from "@/lib/entertainment/loaders";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { loadQuestionnaire } from "@/lib/questionnaires/loaders";
import { questionnaireGuidePath } from "@/lib/questionnaires/paths";
import type { Questionnaire } from "@/lib/questionnaires/types";
import { loadTraditionalAssessmentText } from "@/lib/tests/traditionalAssessmentDisplay";
import { Landing } from "./Landing";
import type { nativePlan, Product } from "./Native";
import { Samples, ExampleCard } from "./Samples";
import prompts from "./copy/archivePrompts.json";
import zh from "./copy/archiveEditorial.zh.json";
import tw from "./copy/archiveEditorial.zh-TW.json";
import en from "./copy/archiveEditorial.en.json";

type Row = [string, string];
type Editorial = {
  instructions?: string;
  label?: string;
  notice?: string[];
  faq?: string[][];
  sources?: string[][];
  related?: string[];
  previews?: Record<string, string>;
};
const editions: Record<DisplayLocale, Record<string, Editorial>> = {
  zh,
  "zh-TW": tw,
  en,
};
const questions: Record<string, Record<DisplayLocale, string>> = prompts;
const cards = (rows: Row[]) =>
  rows.map(([title, text], index) => ({
    tag: String(index + 1).padStart(2, "0"),
    title,
    text,
  }));
const sentence = (s: string) =>
  s.match(/^.*?(?:[。！？]|[.!?](?=\s|$))/u)?.[0] || s;

// Keep the standalone take form. In particular, do not opt into inline
// auto-advance or translate story choices into questionnaire scores.
export async function archiveLanding(
  slug: string,
  lang: DisplayLocale,
  story: boolean,
  plan: typeof nativePlan,
  localized?: () => Promise<Questionnaire | null | undefined>,
) {
  const locale = lang === "en" ? "en" : "zh";
  const t = (a: string, b: string, c: string) =>
    lang === "en" ? c : lang === "zh-TW" ? b : a;
  const copy = getArchiveLandingCopy(slug, lang);
  const edit = editions[lang][slug] ?? {};
  const input = lang === "zh-TW" && !story ? await localized?.() : null;
  const tr =
    lang === "zh-TW" && !input && !story
      ? await loadTraditionalAssessmentText()
      : (x: string) => x;
  const corrected = (s: string) =>
    archiveText(
      slug,
      lang,
      slug === "leadership-style"
        ? leadershipCurrentEntryCopy(s, locale)
        : slug === "learning-style"
          ? learningCurrentEntryCopy(s, locale)
          : slug === "procrastinator-type-test"
            ? procrastinationCurrentEntryCopy(s, locale)
            : s,
    );
  const display = (s: string) => archiveSessionCopy(corrected(s), lang);
  const txt = (v: { zh: string; en: string }) => display(tr(v[locale]));
  const prompt = questions[slug][lang];
  const product: Product = { slug, lang, title: "", intro: "", engine: "" };
  let entry: ReactNode, attribution: ReactNode, tool: ReactNode;
  let focus: string, method: string, steps: string[], takeaway: string;
  let previews: Row[],
    topics: Row[],
    reading: Row[],
    features: Row[],
    links: string[];
  let library: ReactNode;
  let resultIds: string[];
  let refs = edit.sources ?? [];
  const guide = t("看解读", "查看解讀", "Read guide");
  const more = t("延伸阅读", "延伸閱讀", "Further reading");
  const free = t("免注册", "免註冊", "No sign-up");
  const detail = t("阅读时留意", "閱讀時留意", "What to notice");
  const meaning = t("从哪里开始", "從哪裡開始", "Where to begin");
  const next = t("试一试", "試試看", "Try it out");
  if (story) {
    const q =
      lang === "zh-TW"
        ? await (
            await import("@/lib/i18n/zh-TW/legacyStoryReader")
          ).requireTraditionalStoryQuiz(slug)
        : await loadFunQuiz(slug);
    if (!q) notFound();
    const card = catalog.find((c) => c.slug === slug);
    const count =
      card && card.minQuestionCount !== card.questionCount
        ? card.minQuestionCount + "–" + card.questionCount
        : String(card?.questionCount ?? q.questions.length);
    const branch = q.mechanism === "branch";
    const r = q.results;
    resultIds = r.map((v) => v.id);
    product.title = tr(q.title[locale]);
    product.intro = copy?.lead ?? txt(q.description);
    product.version = q.version;
    product.engine = q.mechanism;
    product.count = branch ? undefined : q.questions.length;
    product.facts = [
      branch
        ? count + t(" 次选择", " 次選擇", " choices")
        : q.questions.length + t(" 个场景", " 個情境", " scenes"),
      q.minutes + t(" 分钟", " 分鐘", " min"),
      free,
    ];
    product.faq = edit.faq?.map(([a, b]) => [a, b]);
    product.profiles = r.map((p) => [txt(p.title), txt(p.summary)]);
    focus = txt(q.focus);
    method =
      copy?.method ??
      (branch
        ? t(
            "每个选择都会带你走向下一幕或一个结局，沿途不用累计分数。",
            "每次選擇都會帶你走向下一幕或一個結局，途中不用累計分數。",
            "Each choice takes you to another scene or an ending. There is no running score.",
          )
        : t(
            "每次选择为对应的故事画像增加一次。次数最高的画像会一起列出。",
            "每次選擇會替對應的故事角色增加一次。並列最高的角色會一起列出。",
            "Each choice adds one to its matching portrait. All portraits tied for the highest count appear together.",
          ));
    steps = branch
      ? [
          t(
            "读开场，想想自己身在其中会怎么做。",
            "讀完開場，想想自己會怎麼做。",
            "Imagine yourself in the opening scene.",
          ),
          t(
            "选择行动，沿着出现的线索继续。",
            "選擇行動，跟著線索繼續。",
            "Choose an action and follow the next scene.",
          ),
          t(
            "回看哪些决定把你带到了这个结局。",
            "回想哪些決定帶你走到這個結局。",
            "Trace the decisions that led to your ending.",
          ),
        ]
      : [
          t("想象题目里的场景。", "想像題目裡的情境。", "Picture the scene."),
          t(
            "每次选一个最想尝试的做法。",
            "每次選一個最想嘗試的做法。",
            "Pick the option you most want to try.",
          ),
          t(
            "比较各个画像出现的次数。",
            "比較各個角色出現的次數。",
            "Compare the counts for each portrait.",
          ),
        ];
    takeaway = copy?.interpretation ?? txt(r[0].experiment);
    previews = r.map((p) => [txt(p.title), sentence(txt(p.example))]);
    topics = r.map((p) => [txt(p.title), txt(p.strength)]);
    if (r.length === 3) {
      topics.push([detail, txt(q.introduction)]);
      previews.push([detail, focus]);
    }
    features = r
      .slice(0, 3)
      .map((p) => [txt(p.title), sentence(txt(p.summary))]);
    reading = r.slice(0, 3).map((p) => [txt(p.title), txt(p.experiment)]);
    if (r.length > 3) product.profiles[3][1] += " " + txt(r[3].experiment);
    product.notes = r.map((p) => [txt(p.title), txt(p.tradeoff)]);
    const editorial =
      lang === "zh-TW"
        ? (
            await (
              await import("@/lib/i18n/zh-TW/legacyStories")
            ).loadTraditionalLegacyStory(slug)
          )?.editorial
        : (await import("@/components/entertainment/AdditionalStoryEditorials"))
            .additionalStoryEditorials[slug];
    if (editorial)
      library = (
        <details data-ent-boundary>
          <summary>
            {t(
              "故事背景与玩法",
              "故事背景與玩法",
              "Story background and choices",
            )}
          </summary>
          {editorial.sections.map((section) => (
            <div key={section.id}>
              <h3>{txt(section.title)}</h3>
              {section.paragraphs.map((p, i) => (
                <p key={i}>{txt(p)}</p>
              ))}
            </div>
          ))}
        </details>
      );
    links = r.map((p) => resultPath(lang, slug, p.id));
    entry = (
      <StoryTakeEntry
        quiz={q}
        locale={locale}
        displayLocale={lang}
        landingInstructions={{
          ...q.introduction,
          [locale]: edit.instructions
            ? display(edit.instructions)
            : txt(q.introduction),
        }}
      />
    );
  } else {
    const raw = await loadQuestionnaire(slug);
    if (!raw || !isQuestionnaireConfigurationValid(raw)) notFound();
    const q =
      input ??
      (slug === "delulu-test" || slug === "written-coordination-practice"
        ? (
            await import("@/lib/questionnaires/result-content/readings")
          ).prepareQuestionnaireResultReadings(raw)
        : raw);
    const profiles = q.profiles;
    resultIds = profiles.map((v) => v.id);
    const first = profiles[0];
    const sections = first.sections.map<Row>((section) => [
      txt(section.title),
      section.paragraphs.map(txt).join(" "),
    ]);
    const notes = q.guide.map<Row>((section) => [
      txt(section.title),
      section.paragraphs.map(txt).join(" "),
    ]);
    product.title = tr(q.title[locale]);
    product.intro = copy?.lead ?? txt(q.description);
    product.version = q.version;
    product.engine = q.kind;
    product.count = q.questions.length;
    product.facts = [
      q.questions.length + t(" 题", " 題", " questions"),
      q.minutes + t(" 分钟", " 分鐘", " min"),
      free,
    ];
    product.faq =
      edit.faq?.map(([a, b]): Row => [a, b]) ??
      q.faq.map((f) => [txt(f.question), txt(f.answer)]);
    product.profiles = profiles.map((p) => [txt(p.title), txt(p.summary)]);
    const guideIds = [
      "facet-scoring",
      "facet-reading",
      "facet-comparison",
      "ctl-scoring",
      "ctl-complete",
      "ctl-edition",
    ];
    const dedicated = q.kind === "cbi" || slug === "work-role-reflection";
    const chosen = q.guide.map(
      (g, i) =>
        dedicated ||
        guideIds.includes(g.id) ||
        (["mote-type", "skills-audit"].includes(slug) && i < 3),
    );
    const parts = notes.filter((_, i) => chosen[i]);
    product.notes = notes.filter((_, i) => !chosen[i]);
    const full =
      slug === "distributed-work-choices" ||
      slug === "written-coordination-practice";
    library = (
      <>
        {parts.length > 0 && (
          <section aria-labelledby="archive-method-guide">
            <h2 id="archive-method-guide">
              {t(
                "计分与解读细节",
                "計分與解讀細節",
                "Scoring and interpretation details",
              )}
            </h2>
            {parts.map(([title, text]) =>
              ["multiple-intelligences", "culture-fit", "work-ethics"].includes(
                slug,
              ) ? (
                <p key={title}>{text}</p>
              ) : (
                <div className="questionnaire-method-part" key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ),
            )}
          </section>
        )}
        {full &&
          profiles.map((p) => (
            <details
              data-ent-boundary
              key={p.id}
              data-written-full-guide={
                slug === "written-coordination-practice" ? p.id : undefined
              }
              data-distributed-full-guide={
                slug === "distributed-work-choices" ? p.id : undefined
              }
            >
              <summary>{txt(p.title)}</summary>
              {p.id === "map" &&
                isWrittenCoordinationConfigurationValid(raw) && (
                  <WrittenCoordinationGrid
                    grid={
                      lang === "zh-TW"
                        ? {
                            ...raw.coordination.grid,
                            instructions: {
                              ...raw.coordination.grid.instructions,
                              zh: display(
                                (input as WrittenCoordinationQuiz | null)
                                  ?.coordination?.grid.instructions.zh ??
                                  "每個可通行的水平或垂直路段都算一個街段，可雙向通行，不能斜走。B2–B3 和 C4–D4 封閉。第 1 列在北、A 欄在西。這是等長路段的虛構示意圖。",
                              ),
                            },
                          }
                        : raw.coordination.grid
                    }
                    locale={locale}
                    idPrefix="written-guide-grid"
                    traditional={lang === "zh-TW"}
                  />
                )}
              {p.sections.map((sec, i) => (
                <div key={i}>
                  <h3>{txt(sec.title)}</h3>
                  {sec.paragraphs.map((t, j) => (
                    <p key={j}>{txt(t)}</p>
                  ))}
                </div>
              ))}
            </details>
          ))}
      </>
    );
    links = profiles.map((p) => questionnaireGuidePath(lang, slug, p.id));
    focus = txt(q.introduction);
    const rule = q.guide.findIndex((g) => /^(?:.*-)?scoring$/.test(g.id));
    const part = txt(first.title);
    const example =
      profiles.length > 1
        ? t(
            "以「" + part + "」为例。",
            "以「" + part + "」為例。",
            "For example, consider “" + part + "”. ",
          )
        : "";
    method = copy?.method
      ? display(copy.method)
      : rule >= 0
        ? notes[rule][1]
        : example + txt(first.scoreReading);
    takeaway = copy?.interpretation ?? sentence(notes.at(-1)![1]);
    const practice = q.kind === "practice";
    if (practice) {
      const idx = q.guide.findIndex((g) =>
        ["counts", "practice-counts", "practice-count"].includes(g.id),
      );
      if (idx >= 0) {
        method = notes[idx][1];
        product.notes = product.notes.filter((row) => row !== notes[idx]);
      }
    }
    steps = [
      practice
        ? t(
            "先独立作答。",
            "先自己作答。",
            "Work through each problem on your own.",
          )
        : t(
            "先读作答说明，确认适用情境。",
            "先看作答說明，確認適用情境。",
            "Check the instructions and the context they describe.",
          ),
      practice
        ? t(
            "完成后回看答题记录。",
            "完成後回顧作答紀錄。",
            "Review your responses when you finish.",
          )
        : t(
            "根据题目给出的条件选择。",
            "按照題目提供的條件選擇。",
            "Consider the conditions in each item before choosing.",
          ),
      practice
        ? t(
            "对照解析，找出需要复习的步骤。",
            "對照解析，找出需要複習的步驟。",
            "Use the explanations to find steps to revisit.",
          )
        : t(
            "对照指南，留意结果的适用范围。",
            "對照指南，留意結果的適用範圍。",
            "Read the guide for the limits of each result.",
          ),
    ];
    const angles = profiles.map<Row>((p, i) => [
      txt(p.title),
      edit.previews?.[i + 1] ??
        (txt(p.headline).trim() === txt(p.title).trim()
          ? sentence(txt(p.summary))
          : txt(p.headline)),
    ]);
    previews = [...angles, ...sections]
      .slice(0, 4)
      .map(([a, b]) => [a, sentence(b)]);
    features = [...notes, ...sections]
      .slice(0, 3)
      .map(([a, b]) => [a, sentence(b)]);
    topics = [...angles, ...sections.slice(3), ...notes].slice(0, 4);
    reading = [...sections, ...notes].slice(0, 3);
    refs =
      edit.sources ??
      q.references
        ?.filter((r) => !r.hiddenOnLanding)
        .map((r) => [txt(r.title), r.url]) ??
      [];
    let entryQuiz = q;
    if (q.kind === "fscrs22") {
      // The reading projection can omit the original item keys required by
      // the safety notice. Use the same validated form as the standalone test.
      if (lang === "zh-TW") {
        const { loadTraditionalSelfEvaluation } = await import(
          "@/lib/i18n/zh-TW/selfEvaluationQuestionnaires"
        );
        const form = await loadTraditionalSelfEvaluation(slug);
        if (!form) notFound();
        entryQuiz = form.takeQuiz;
      }
      attribution = (
        <QuestionnaireFscrs22Attribution quiz={entryQuiz} locale={locale} />
      );
      refs = refs.filter(
        ([, url]) => !entryQuiz.references?.some((r) => r.url === url),
      );
    } else {
      attribution = await archiveNotice(q, lang);
    }
    if (q.kind === "weton-story35") {
      const { WetonStory35Client } = await import(
        "@/components/questionnaires/WetonStory35Client"
      );
      const { TraditionalQuestionnaireCopy } = await import(
        "@/components/questionnaires/TraditionalQuestionnaireCopy"
      );
      const calendar = (
        <WetonStory35Client quiz={q} locale={locale} calendarOnly />
      );
      tool =
        lang === "zh-TW" ? (
          <TraditionalQuestionnaireCopy>
            {calendar}
          </TraditionalQuestionnaireCopy>
        ) : (
          calendar
        );
    }
    if (
      entryQuiz.instructions &&
      display(entryQuiz.instructions[locale]) !== entryQuiz.instructions[locale]
    ) {
      entryQuiz = {
        ...entryQuiz,
        instructions: {
          ...entryQuiz.instructions,
          [locale]: display(entryQuiz.instructions[locale]),
        },
      };
    }
    entry = (
      <QuestionnaireTakeEntry
        quiz={entryQuiz}
        locale={locale}
        displayLocale={lang}
      />
    );
  }
  product.faq = product.faq?.map(([title, answer]) => [
    display(title),
    display(answer),
  ]);
  product.intro = display(product.intro);
  method = display(method);
  const page = plan(product);
  page.hero.prompt = ["", prompt, ""];
  page.benefits.lead = story
    ? t(
        "从几个角度读同一段故事。",
        "從幾個角度讀同一段故事。",
        "Explore different ways to read the story.",
      )
    : t(
        "作答前可以先了解这些要点。",
        "作答前可以先看看這些重點。",
        "A few things to know before you start.",
      );
  page.benefits.features = features.map(([title, text], i) => ({
    ...page.benefits.features[i],
    title,
    text,
  }));
  page.meaning.paragraphs = [focus];
  page.meaning.topics = cards(topics);
  page.reading.cards = cards(reading);
  page.reading.intro = story ? next : product.profiles![0][0];
  page.reading.notes = product.notes;
  page.scoring = {
    ...page.scoring,
    steps,
    example: method,
    caption: meaning,
    note: story
      ? t(
          "每次体验只描述这一次的选择。",
          "每次體驗只呈現這次的選擇。",
          "Your result reflects this playthrough.",
        )
      : t(
          "下方可直接阅读各项解读。",
          "可直接閱讀下方各項解讀。",
          "You can open the guides below before starting.",
        ),
  };
  const atlas = page.atlas!;
  if (
    [
      "locus-of-control",
      "growth-mindset-fixed-mindset",
      "social-intelligence-test",
    ].includes(slug)
  )
    atlas.title = t("完整连续读法", "完整連續讀法", "Read the full continuum");
  if (slug === "arabic-personality-compass")
    atlas.title = t("12份完整说明", "12 份完整說明", "Twelve full guides");
  if (slug === "spell-school-elective")
    atlas.title = t(
      "四篇完整画像与公开指南",
      "四篇完整介紹與公開指南",
      "Four complete portraits and public guides",
    );
  atlas.headers.push(more);
  atlas.rows.forEach((row, i) =>
    row.cells.push({ text: guide, href: links[i] }),
  );
  page.finish.intro = display(takeaway);
  if (story) {
    page.benefits.title = t(
      "故事中有哪些可能？",
      "故事裡有哪些可能？",
      "What could happen in this story?",
    );
    page.reading.title = t(
      "把故事带回日常",
      "把故事帶回日常",
      "Try it in daily life",
    );
  }
  const samples = cards(previews).map(({ tag, title, text }, i) => [
    tag,
    title,
    edit.previews?.[i + 1] ?? text,
  ]);
  const items = attachArchiveArt(page, samples, resultIds);
  return (
    <Landing
      archive
      page={page}
      schema={
        <ExploreLandingSchema
          id={slug + "-landing-schema"}
          path={"/" + lang + "/tests/explore/" + slug}
          title={product.title}
          description={product.intro}
          locale={lang}
          faq={page.faq.items}
        />
      }
      operation={
        <>
          {edit.label && <p>{edit.label}</p>}
          {edit.notice?.map((s, i) => (
            <p key={i}>{display(s)}</p>
          ))}
          {entry}
          {tool}
        </>
      }
      deck={
        <Samples
          lang={lang}
          samples={samples}
          illustrated={Boolean(items)}
          items={items}
          caption={page.native!.sampleLabel}
          method={page.scoring.label}
        />
      }
      figure={
        <ExampleCard lang={lang} sample={["01", meaning, sentence(focus)]} />
      }
      editorial={
        <>
          {library}
          {attribution}
          {edit.related?.map((link, i) => (
            <p key={link}>
              <a href={link}>
                {more} {i + 1}
              </a>
            </p>
          ))}
          {refs.length > 0 && (
            <details data-ent-boundary>
              <summary>{t("参考资料", "參考資料", "References")}</summary>
              <ol>
                {refs.map(([label, url], i) => (
                  <li key={i}>
                    <a href={url}>{label}</a>
                  </li>
                ))}
              </ol>
            </details>
          )}
        </>
      }
    />
  );
}
