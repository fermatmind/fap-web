import { getPublicIqEntry } from "@/lib/iq/publicEntry";
import { DISC_LANDING_PATH } from "@/lib/questionnaires/discRoutes";
import { CAREER_ASSESSMENT_LANDING_PATH } from "@/lib/career/assessmentEntry";
import { getSelfUnderstandingMenu } from "@/lib/navigation/selfUnderstandingResources";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { filterVisiblePublicTestEntries } from "@/lib/tests/publicTestEntryVisibility";

export type HeaderNavKey = "tests" | "articles" | "personality" | "career" | "help" | "business";

export type HeaderDropdownMenuItem = {
  href: string;
  label: string;
  forceVisible?: boolean;
};

export type HeaderDropdownMenu = {
  key: HeaderNavKey;
  items: HeaderDropdownMenuItem[];
};

type HeaderDropdownRegistry = Record<HeaderNavKey, HeaderDropdownMenuItem[]>;

const HEADER_DROPDOWN_MENUS: Record<DisplayLocale, HeaderDropdownRegistry> = {
  "zh-TW": {
    tests: [
      { href: "/tests", label: "全部測驗" },
      { href: "/tests/mbti-personality-test-16-personality-types", label: "MBTI 性格測驗" },
      { href: "/tests/holland-career-interest-test-riasec", label: "霍蘭德職業興趣測驗" },
      { href: CAREER_ASSESSMENT_LANDING_PATH, label: "職涯測驗" },
      { href: "/tests/iq-test-intelligence-quotient-assessment", label: getPublicIqEntry("zh-TW").title },
      { href: "/tests/big-five-personality-test-ocean-model", label: "大五人格測驗" },
      { href: "/tests/enneagram-personality-test-nine-types", label: "九型人格測驗" },
      { href: DISC_LANDING_PATH, label: "DISC 行為測驗" },
      { href: "/tests/eq-test-emotional-intelligence-assessment", label: "情緒智力測驗" },
      { href: "/tests/jung-cognitive-functions-test", label: "榮格八維測驗" },
      { href: "/tests/explore/mental-age", label: "心理年齡測驗" },
    ],
    articles: [
      { href: "/articles", label: "全部文章" },
      { href: "/articles/mbti-basics", label: "MBTI 入門" },
      { href: "/articles/mbti-growth-guide", label: "MBTI 成長指南" },
      { href: "/articles/big-five-tool-guide", label: "大五測驗說明" },
      { href: "/articles/eq-test-tool-guide", label: "EQ 測驗說明" },
    ],
    personality: [
      { href: "/topics", label: "所有專題" },
      { href: "/personality", label: "MBTI 與 16 型人格" },
      { href: "/topics/big-five", label: "大五人格專題" },
      { href: "/personality/enneagram", label: "九型人格與成長" },
      { href: "/articles/riasec-holland-career-interest-test-explained", label: "職業興趣" },
      { href: "/articles/what-is-iq-and-how-it-is-measured", label: "IQ 與認知" },
      { href: "/articles/eq-test-tool-guide", label: "情緒與人際能力" },
      { href: "/topics#jung", label: "榮格八維與十二原型" },
      { href: "/articles/disc-behavior-under-work-pressure", label: "DISC 行為風格" },
    ],
    career: [
      { href: "/career/tests", label: "選擇職涯測驗" },
      { href: "/career/recommendations", label: "職涯建議" },
      { href: "/career", label: "職涯資料庫" },
      { href: "/career/guides", label: "職涯指南" },
    ],
    help: [
      { href: "/support/contact", label: "聯絡支援" },
      { href: "/email/preferences", label: "電子郵件與資料管理" },
    ],
    business: [],
  },
  en: {
    tests: [
      { href: "/tests", label: "Tests hub" },
      { href: "/tests/mbti-personality-test-16-personality-types", label: "MBTI personality test" },
      { href: "/tests/holland-career-interest-test-riasec", label: "RIASEC career interest test" },
      { href: CAREER_ASSESSMENT_LANDING_PATH, label: "Career Assessment" },
      { href: "/tests/iq-test-intelligence-quotient-assessment", label: getPublicIqEntry("en").title },
      { href: "/tests/big-five-personality-test-ocean-model", label: "Big Five personality test" },
      { href: "/tests/enneagram-personality-test-nine-types", label: "Enneagram test" },
      { href: DISC_LANDING_PATH, label: "DISC behavioral assessment" },
      { href: "/tests/eq-test-emotional-intelligence-assessment", label: "EQ assessment" },
      { href: "/tests/jung-cognitive-functions-test", label: "Jungian Cognitive Functions Test" },
      { href: "/tests/explore/mental-age", label: "Mental Age Test" },
    ],
    articles: [
      { href: "/articles", label: "All articles" },
      { href: "/articles/mbti-basics", label: "MBTI basics" },
      { href: "/articles/mbti-growth-guide", label: "MBTI growth guide" },
      { href: "/articles/big-five-tool-guide", label: "Big Five test guide" },
      { href: "/articles/eq-test-tool-guide", label: "EQ test guide" },
    ],
    personality: getSelfUnderstandingMenu("en"),
    career: [
      { href: "/career/tests", label: "Choose career tests" },
      { href: "/career/recommendations", label: "Career fit" },
      { href: "/career", label: "Occupation library" },
      { href: "/career/guides", label: "Career Guides" },
    ],
    help: [
      { href: "/email/preferences", label: "Email & data management" },
    ],
    business: [
      { href: "/business", label: "Business overview" },
    ],
  },
  zh: {
    tests: [
      { href: "/tests", label: "全部测试" },
      { href: "/tests/mbti-personality-test-16-personality-types", label: "MBTI 性格测试" },
      { href: "/tests/holland-career-interest-test-riasec", label: "霍兰德职业兴趣测试" },
      { href: CAREER_ASSESSMENT_LANDING_PATH, label: "职业测试" },
      { href: "/tests/iq-test-intelligence-quotient-assessment", label: getPublicIqEntry("zh").title },
      { href: "/tests/big-five-personality-test-ocean-model", label: "大五人格测试" },
      { href: "/tests/enneagram-personality-test-nine-types", label: "九型人格测试" },
      { href: DISC_LANDING_PATH, label: "DISC 行为测试" },
      { href: "/tests/eq-test-emotional-intelligence-assessment", label: "情商测试" },
      { href: "/tests/jung-cognitive-functions-test", label: "荣格八维测试" },
      { href: "/tests/explore/mental-age", label: "心理年龄测试" },
    ],
    articles: [
      { href: "/articles", label: "全部文章" },
      { href: "/articles/mbti-basics", label: "MBTI 入门" },
      { href: "/articles/mbti-growth-guide", label: "MBTI 成长指南" },
      { href: "/articles/big-five-tool-guide", label: "大五工具说明" },
      { href: "/articles/eq-test-tool-guide", label: "EQ 工具说明" },
    ],
    personality: getSelfUnderstandingMenu("zh"),
    career: [
      { href: "/career/tests", label: "职业测试选型" },
      { href: "/career/recommendations", label: "职业匹配" },
      { href: "/career", label: "职业库" },
      { href: "/career/guides", label: "职业指南" },
    ],
    help: [
      { href: "/email/preferences", label: "邮箱与数据管理" },
    ],
    business: [
      { href: "/business", label: "企业服务" },
    ],
  },
};

export function getHeaderDropdownMenus(locale: DisplayLocale): HeaderDropdownMenu[] {
  const source = HEADER_DROPDOWN_MENUS[locale];
  const order: HeaderNavKey[] = ["tests", "articles", "personality", "career", "help", "business"];

  return order.map((key) => ({
    key,
    items:
      key === "tests"
        ? Array.from(
            new Map(
              filterVisiblePublicTestEntries(source[key])
                .concat(source[key].filter((item) => item.forceVisible))
                .map((item) => [`${item.href}:${item.label}`, item])
            ).values()
          )
        : key === "articles"
          ? [...source[key], { href: "/research", label: locale === "en" ? "Monthly Reports" : locale === "zh" ? "月度报告" : "月度報告" }]
          : source[key],
  }));
}
