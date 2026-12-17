import aiDirectory from "@/content/ai-suite/directory.json";
import { buildToolPath } from "@/lib/ai-suite/registry/tools";
import { photoCards, popularQuizzes, quickCards } from "./popularQuizzes";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildItemListJsonLd } from "@/lib/seo/generateSchema";
import { TestDirectory } from "@/components/tests/TestDirectory";
import { directoryDescription, directoryQuizzes, entertainmentDirectoryQuestionnaires } from "@/lib/entertainment/directory";
import questionnaires from "@/lib/questionnaires/catalog.json";
import { getFreeTestPrimaryLabel } from "@/lib/marketing/testsHubContent";
import type { HubTestCardItem } from "@/lib/marketing/testsHubContent";
import { taiwanDirectoryEntry } from "@/lib/i18n/zh-TW/testsDirectory";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { isArchivedEntertainmentPath } from "@/lib/seo/discoverabilityExposurePolicy";

export const FUN_CATEGORIES: Record<string, { en: string; zh: string; "zh-TW": string }> = {
  framework: { en: "Personality frameworks & behavior", zh: "人格框架与行为", "zh-TW": "人格架構與行為" },
  nature: { en: "Animals & nature", zh: "动物与自然", "zh-TW": "動物與自然" },
  fantasy: { en: "Fantasy & stories", zh: "幻想与故事", "zh-TW": "幻想與故事" },
  social: { en: "Friends & teams", zh: "社交与团队", "zh-TW": "社交與團隊" },
  everyday: { en: "Everyday choices", zh: "日常选择", "zh-TW": "日常選擇" },
  relationships: { en: "Connection & relationships", zh: "相处与关系", "zh-TW": "相處與關係" },
  metaphor: { en: "Responses & preferences", zh: "行为与偏好", "zh-TW": "行為與偏好" },
};

const TOOL_SLUGS = new Set([
  "career-match",
  "life-path-number",
  "nine-star-ki",
  "natal-chart",
  "nakshatra-spica-reference",
  "typing-speed",
  "ten-key-test",
  "data-entry",
]);

const catalog = [
  {
    slug: "friendship-quiz",
    category: "social",
    title: { en: "How Well Do You Know Me? Friendship Quiz", zh: "朋友默契测试" },
    description: {
      en: "Make a two-choice quiz about yourself. Invite friends to guess, compare categories and share a score card. No sign-up.",
      zh: "自己出题，朋友来猜。六类二选一，查看类别对照、并列榜单与分数卡，无需注册。",
    },
    minQuestionCount: 30,
    questionCount: 150,
    minutes: "5–25",
    pathname: "/tests/explore/friendship-quiz",
  },
  ...entertainmentDirectoryQuestionnaires.map((quiz) => ({
    ...quiz,
    minQuestionCount: quiz.questionCount,
    pathname: quiz.slug === "career-match" ? "/career/match" : `/tests/explore/${quiz.slug}`,
  })),
  ...directoryQuizzes
    .filter(
      (quiz) => !questionnaires.some((native) => native.slug === quiz.slug),
    )
    .map((quiz) => ({ ...quiz, pathname: quiz.slug === "career-match" ? "/career/match" : `/tests/explore/${quiz.slug}` })),
];

export const MORE_TEST_PRODUCT_COUNT = catalog.length;

const taiwanToolMeta: Record<string, string> = {
  "caliper-style-assessment-test": "16 組四項陳述 · 約 8 分鐘 · 完整解讀免費",
  "career-match": "興趣主題＋2–3 個職業 · 免費比較",
  "nakshatra-spica-reference": "已知出生時間與時區 · 27 篇完整文化指南 · 全部免費",
  "natal-chart": "已知時間與地點 · 十天體星盤 · 全部免費",
  "nine-star-ki": "年份與立春分界 · 九篇完整文化指南 · 全部免費",
  "life-path-number": "兩種日期規則 · 十二篇完整指南 · 全部免費",
  "data-entry": "2 種虛構記錄模式 · 每輪 60 秒 · 全部免費",
  "typing-speed": "英文及中文兩種輸入模式 · 每輪 60 秒 · 全部免費",
  "ten-key-test": "3 種輸入模式 · 每輪 60 秒 · 全部免費",
};


function aiJobCard(locale: DisplayLocale): HubTestCardItem {
  const slug = "will-ai-replace-my-job";
  const entry = aiDirectory[locale].entries.find(([key]) => key === slug);
  if (!entry) throw new Error(`Missing AI job directory entry for ${locale}`);
  const copy = {
    zh: ["AI 职业替代测试", "工作任务与自动化风险", "最多 16 题", "查看 AI 职业替代测试"],
    "zh-TW": ["AI 職業取代測驗", "工作任務與自動化風險", "最多 16 題", "查看 AI 職業取代測驗"],
    en: ["Will AI Replace My Job?", "Job tasks and automation risk", "Up to 16 questions", "View AI job risk test"],
  };
  const [title, outputLabel, questionsLabel, primaryLabel] = copy[locale];
  return {
    key: slug,
    href: buildToolPath(locale, slug),
    title, outputLabel, questionsLabel, primaryLabel,
    description: entry[2],
    durationLabel: "",
    previewVariant: "summary",
  };
}

export function MoreTests({
  locale,
  coreTests = [],
  heroTitle,
}: {
  locale: DisplayLocale;
  coreTests?: HubTestCardItem[];
  heroTitle?: string;
}) {
  const sourceLocale = locale === "zh-TW" ? "zh" : locale;
  const items = catalog.map((q) => {
    const source = {
      slug: q.slug,
      title: q.title[sourceLocale],
      description: directoryDescription(q)[sourceLocale],
      href: `/${sourceLocale}${q.pathname}`,
    };
    return {
    ...source,
    ...(locale === "zh-TW" ? taiwanDirectoryEntry(source) : {}),
    kind: TOOL_SLUGS.has(q.slug) ? ("tool" as const) : ("test" as const),
    category: q.category,
    meta:
      locale === "zh-TW"
        ? taiwanToolMeta[q.slug] ?? `${q.minQuestionCount === q.questionCount ? q.questionCount : `${q.minQuestionCount}–${q.questionCount}`} 題 · 約 ${q.minutes} 分鐘 · 全部免費`
        : q.slug === "caliper-style-assessment-test"
          ? locale === "zh"
            ? "16组四陈述 · 约8分钟 · 完整读法免费"
            : "16 four-statement blocks · About 8 min · Full guides free"
          : q.slug === "career-match"
            ? locale === "zh"
              ? "兴趣主题＋2—3个职业 · 免费比较"
              : "Interest themes + 2–3 roles · Free comparison"
            : q.slug === "nakshatra-spica-reference"
              ? locale === "zh"
                ? "已知出生时间与时区 · 27篇完整文化指南 · 全部免费"
                : "Known birth time & zone · 27 complete cultural guides · fully free"
              : q.slug === "natal-chart"
                ? locale === "zh"
                  ? "已知时间与地点 · 十天体星盘 · 全部免费"
                  : "Known time and place · Ten-body chart · fully free"
                : q.slug === "nine-star-ki"
                  ? locale === "zh"
                    ? "年份与立春界点 · 九篇完整文化指南 · 全部免费"
                    : "Year & Spring boundary · Nine complete cultural guides · fully free"
                  : q.slug === "life-path-number"
                    ? locale === "zh"
                      ? "两种日期规则 · 十二篇完整指南 · 全部免费"
                      : "Two date rules · Twelve complete guides · fully free"
                    : q.slug === "data-entry"
                      ? locale === "zh"
                        ? "2种虚构记录模式 · 每轮60秒 · 全部免费"
                        : "2 fictional record modes · 60 seconds per round · fully free"
                      : q.slug === "typing-speed"
                        ? locale === "zh"
                          ? "英/中文两种输入模式 · 每轮60秒 · 全部免费"
                          : "English & Chinese modes · 60 seconds per round · fully free"
                        : q.slug === "ten-key-test"
                          ? locale === "zh"
                            ? "3种输入模式 · 每轮60秒 · 全部免费"
                            : "3 entry modes · 60 seconds per round · fully free"
                          : locale === "zh"
                            ? `${q.minQuestionCount === q.questionCount ? q.questionCount : `${q.minQuestionCount}–${q.questionCount}`} 题 · 约 ${q.minutes} 分钟 · 全部免费`
                            : `${q.minQuestionCount === q.questionCount ? q.questionCount : `${q.minQuestionCount}–${q.questionCount}`} questions · about ${q.minutes} min · fully free`,
    };
  });
  const available = [...items, ...quickCards(locale)];
  const popular = coreTests.length ? [...photoCards(locale), ...popularQuizzes.map(slug => {
    const card = available.find(item => item.slug === slug);
    if (!card) throw new Error(`Missing popular quiz: ${slug}`);
    return card;
  })] : [];
  const indexedItems = items.filter((item) => !isArchivedEntertainmentPath(item.href));

  return (
    <>
    {locale !== "zh-TW" && <JsonLd id={`exploration-tests-${locale}`} data={buildItemListJsonLd({ path: `/${locale}/tests`, idSuffix: "exploration-test-itemlist", title: locale === "zh" ? "测试与实用工具" : "Tests and practical tools", description: locale === "zh" ? "目录中的公开测试与实用工具。" : "Public tests and practical tools in this directory.", locale, items: indexedItems.sort((a, b) => Object.keys(FUN_CATEGORIES).indexOf(a.category) - Object.keys(FUN_CATEGORIES).indexOf(b.category)).map(item => ({ name: item.title, path: item.href, description: item.description })) })} />}
    <TestDirectory
      popular={popular}
      items={items}
      categories={FUN_CATEGORIES}
      locale={locale}
      coreTests={(coreTests.length ? [...coreTests, aiJobCard(locale)] : []).map((item) => ({
        ...item,
        primaryLabel: getFreeTestPrimaryLabel(item, locale),
      }))}
      heroTitle={heroTitle}
    />
    </>
  );
}
