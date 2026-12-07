import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  resolveTaiwanCoreCardLanguage,
  TestDirectory,
} from "@/components/tests/TestDirectory";
import type { HubTestCardItem } from "@/lib/marketing/testsHubContent";

const categories = {
  framework: { en: "Frameworks", zh: "性格框架", "zh-TW": "性格框架" },
};

function makeCoreCard(overrides: Partial<HubTestCardItem> & Pick<HubTestCardItem, "key" | "title" | "href" | "primaryLabel">): HubTestCardItem {
  return {
    description: "Description",
    questionsLabel: "60 題",
    durationLabel: "約 8 分鐘",
    outputLabel: "結果",
    previewVariant: "bars",
    ...overrides,
  };
}

const zhTwCoreCards: HubTestCardItem[] = [
  makeCoreCard({
    key: "mbti-personality-test-16-personality-types",
    title: "MBTI 性格測試",
    href: "/zh-TW/tests/mbti-personality-test-16-personality-types",
    primaryLabel: "開始免費 MBTI 測驗",
  }),
  makeCoreCard({
    key: "big-five-personality-test-ocean-model",
    title: "大五人格測試",
    href: "/zh-TW/tests/big-five-personality-test-ocean-model",
    primaryLabel: "開始免費 大五人格 測驗",
  }),
  makeCoreCard({
    key: "holland-career-interest-test-riasec",
    title: "霍蘭德職業興趣測試（RIASEC）",
    href: "/zh-TW/tests/holland-career-interest-test-riasec",
    primaryLabel: "開始免費 霍蘭德職業興趣 測驗",
  }),
  makeCoreCard({
    key: "enneagram-personality-test-nine-types",
    title: "九型人格測試",
    href: "/zh-TW/tests/enneagram-personality-test-nine-types",
    primaryLabel: "開始免費 九型人格 測驗",
  }),
  makeCoreCard({
    key: "iq-test-intelligence-quotient-assessment",
    title: "智力測驗",
    href: "/zh-TW/tests/iq-test-intelligence-quotient-assessment",
    primaryLabel: "開始免費 智商 測驗",
  }),
  makeCoreCard({
    key: "eq-test-emotional-intelligence-assessment",
    title: "情緒智力測試（EQ）",
    href: "/zh-TW/tests/eq-test-emotional-intelligence-assessment",
    primaryLabel: "開始免費 情緒智力 測驗",
  }),
  makeCoreCard({
    key: "disc",
    title: "DISC 行為測驗",
    href: "/zh-TW/tests/disc-behavioral-style-test",
    primaryLabel: "查看 DISC 測驗",
  }),
  makeCoreCard({
    key: "career-assessment",
    title: "費馬職業測驗",
    href: "/zh-TW/tests/career-planning-and-work-style-test",
    primaryLabel: "查看費馬職業測驗",
  }),
];

describe("TestDirectory /zh-TW/tests card language presentation contract", () => {
  it("classifies verified zh-TW, Jung/career split-language, zh-CN fallback, and unknown routes without isCoreAssessmentSlug or CSS-class inference", () => {
    expect(resolveTaiwanCoreCardLanguage("/zh-TW/tests/mbti-personality-test-16-personality-types")).toEqual({
      hrefLang: "zh-TW",
      state: "zh-TW",
    });
    expect(resolveTaiwanCoreCardLanguage("/zh-TW/tests/disc-behavioral-style-test")).toEqual({
      hrefLang: "zh-TW",
      state: "zh-TW",
    });
    expect(resolveTaiwanCoreCardLanguage("/zh-TW/tests/career-planning-and-work-style-test")).toEqual({
      hrefLang: "zh-TW",
      state: "zh-TW-landing-zh-CN-take",
    });
    // Jung production route: zh-TW landing -> /zh/tests/jung-archetypes/take
    expect(resolveTaiwanCoreCardLanguage("/zh-TW/tests/jung-archetypes")).toEqual({
      hrefLang: "zh-TW",
      state: "zh-TW-landing-zh-CN-take",
    });
    expect(resolveTaiwanCoreCardLanguage("/zh-TW/tests/jung-test")).toEqual({
      hrefLang: "zh-TW",
      state: "zh-TW-landing-zh-CN-take",
    });
    // Verified /zh/ Simplified Chinese fallback
    expect(resolveTaiwanCoreCardLanguage("/zh/tests/legacy-simplified-only")).toEqual({
      hrefLang: "zh-CN",
      state: "zh-CN-fallback",
    });
    // Unknown taking language: preserve accurate direct target hrefLang and stay neutral
    expect(resolveTaiwanCoreCardLanguage("/zh-TW/tests/unverified-pilot")).toEqual({
      hrefLang: "zh-TW",
      state: "unknown",
    });
    expect(resolveTaiwanCoreCardLanguage("/en/tests/english-pilot")).toEqual({
      hrefLang: "en",
      state: "unknown",
    });
    expect(resolveTaiwanCoreCardLanguage("/tests/unprefixed-pilot")).toEqual({
      hrefLang: undefined,
      state: "unknown",
    });
  });

  it("renders accurate hreflang, visible text, and aria-label for the 7 updated zh-TW cards, Jung counterexample, unknown routes, and zh-CN fallback", () => {
    const coreWithCounterexamples: HubTestCardItem[] = [
      ...zhTwCoreCards,
      makeCoreCard({
        key: "jung-archetypes",
        title: "榮格十二原型測驗",
        href: "/zh-TW/tests/jung-archetypes",
        primaryLabel: "開始免費 榮格原型 測驗",
      }),
      makeCoreCard({
        key: "unverified-pilot",
        title: "未核實作答語言測驗",
        href: "/zh-TW/tests/unverified-pilot",
        primaryLabel: "開始免費未核實測驗",
      }),
      makeCoreCard({
        key: "english-pilot",
        title: "英文測驗入口",
        href: "/en/tests/english-pilot",
        primaryLabel: "Start English pilot",
      }),
      makeCoreCard({
        key: "unprefixed-pilot",
        title: "未帶語系前綴測驗",
        href: "/tests/unprefixed-pilot",
        primaryLabel: "Start unprefixed pilot",
      }),
      makeCoreCard({
        key: "legacy-cn-only",
        title: "舊版簡中測驗",
        href: "/zh/tests/legacy-cn-only",
        primaryLabel: "開始免費舊版測驗",
      }),
    ];
    const markup = renderToStaticMarkup(
      <TestDirectory
        locale="zh-TW"
        categories={categories}
        coreTests={coreWithCounterexamples}
        items={[
          {
            slug: "response-color",
            category: "framework",
            title: "色彩性格測驗",
            description: "繁中探索測驗",
            href: "/zh-TW/tests/explore/response-color",
            hrefLang: "zh-TW",
            meta: "24 題",
          },
          {
            slug: "legacy-cn-fun",
            category: "framework",
            title: "簡中回退探索測驗",
            description: "簡中探索測驗",
            href: "/zh/tests/explore/legacy-cn-fun",
            hrefLang: "zh-CN",
            meta: "18 題",
          },
        ]}
      />,
    );

    const doc = new DOMParser().parseFromString(markup, "text/html");
    const coreLinks = [...doc.querySelectorAll("a.catalog-core-start")];
    expect(coreLinks).toHaveLength(13);

    // 6 core assessments with verified zh-TW landing + zh-TW taking
    for (const card of zhTwCoreCards.slice(0, 6)) {
      const link = coreLinks.find((el) => el.getAttribute("href") === card.href);
      expect(link, `missing core link for ${card.key}`).toBeDefined();
      expect(link?.getAttribute("hreflang")).toBe("zh-TW");
      expect(link?.textContent?.trim()).toBe("開始測驗");
      expect(link?.getAttribute("aria-label")).toBe(card.primaryLabel);
    }

    // DISC: verified zh-TW landing + zh-TW taking
    const discLink = coreLinks.find((el) => el.getAttribute("href") === "/zh-TW/tests/disc-behavioral-style-test");
    expect(discLink?.getAttribute("hreflang")).toBe("zh-TW");
    expect(discLink?.textContent?.trim()).toBe("查看 DISC 測驗");
    expect(discLink?.getAttribute("aria-label")).toBe("查看 DISC 測驗");

    // Career Assessment: zh-TW landing page -> zh-CN taking flow
    const careerLink = coreLinks.find((el) => el.getAttribute("href") === "/zh-TW/tests/career-planning-and-work-style-test");
    expect(careerLink?.getAttribute("hreflang")).toBe("zh-TW");
    expect(careerLink?.textContent?.trim()).toBe("查看費馬職業測驗（作答為簡體中文）");
    expect(careerLink?.getAttribute("aria-label")).toBe("查看費馬職業測驗（作答為簡體中文）");

    // Counterexample 1: Jung production route (zh-TW landing -> /zh/tests/jung-archetypes/take)
    const jungLink = coreLinks.find((el) => el.getAttribute("href") === "/zh-TW/tests/jung-archetypes");
    expect(jungLink?.getAttribute("hreflang")).toBe("zh-TW");
    expect(jungLink?.textContent?.trim()).toBe("開始測驗（作答為簡體中文）");
    expect(jungLink?.getAttribute("aria-label")).toBe("開始免費 榮格原型 測驗（作答為簡體中文）");

    // Counterexample 2: Unknown /zh-TW/ taking language -> neutral copy, never falsely claims Simplified Chinese
    const unknownTwLink = coreLinks.find((el) => el.getAttribute("href") === "/zh-TW/tests/unverified-pilot");
    expect(unknownTwLink?.getAttribute("hreflang")).toBe("zh-TW");
    expect(unknownTwLink?.textContent?.trim()).toBe("查看測驗");
    expect(unknownTwLink?.getAttribute("aria-label")).toBe("查看測驗 · 未核實作答語言測驗");

    // Non-/zh-TW/ non-/zh/ targets: never forced to zh-CN
    const englishLink = coreLinks.find((el) => el.getAttribute("href") === "/en/tests/english-pilot");
    expect(englishLink?.getAttribute("hreflang")).toBe("en");
    expect(englishLink?.textContent?.trim()).toBe("查看測驗");
    expect(englishLink?.getAttribute("aria-label")).toBe("查看測驗 · 英文測驗入口");

    const unprefixedLink = coreLinks.find((el) => el.getAttribute("href") === "/tests/unprefixed-pilot");
    expect(unprefixedLink?.getAttribute("hreflang")).toBeNull();
    expect(unprefixedLink?.textContent?.trim()).toBe("查看測驗");
    expect(unprefixedLink?.getAttribute("aria-label")).toBe("查看測驗 · 未帶語系前綴測驗");

    // True zh-CN fallback core card
    const fallbackCore = coreLinks.find((el) => el.getAttribute("href") === "/zh/tests/legacy-cn-only");
    expect(fallbackCore?.getAttribute("hreflang")).toBe("zh-CN");
    expect(fallbackCore?.textContent?.trim()).toBe("開始測驗（簡體中文）");
    expect(fallbackCore?.getAttribute("aria-label")).toBe("開始免費舊版測驗（簡體中文）");

    // Themed cards: zh-TW clean vs zh-CN fallback consistent across text and aria-label
    const themedLinks = [...doc.querySelectorAll("a.catalog-item-start")];
    expect(themedLinks).toHaveLength(2);
    expect(themedLinks[0].getAttribute("hreflang")).toBe("zh-TW");
    expect(themedLinks[0].textContent?.trim()).toBe("開始測驗");
    expect(themedLinks[0].getAttribute("aria-label")).toBe("開始測驗 · 色彩性格測驗");

    expect(themedLinks[1].getAttribute("hreflang")).toBe("zh-CN");
    expect(themedLinks[1].textContent?.trim()).toBe("開始測驗（簡體中文）");
    expect(themedLinks[1].getAttribute("aria-label")).toBe("開始測驗 · 簡中回退探索測驗（簡體中文）");
  });

  it("keeps zh and en core directory card copy, aria-label, and absent hreflang unchanged", () => {
    const zhMarkup = renderToStaticMarkup(
      <TestDirectory
        locale="zh"
        categories={categories}
        coreTests={[
          makeCoreCard({
            key: "mbti-personality-test-16-personality-types",
            title: "MBTI 性格测试",
            href: "/zh/tests/mbti-personality-test-16-personality-types",
            primaryLabel: "开始免费 MBTI 测试",
          }),
          makeCoreCard({
            key: "career-assessment",
            title: "费马职业测试",
            href: "/zh/tests/career-planning-and-work-style-test",
            primaryLabel: "查看费马职业测试",
          }),
        ]}
        items={[]}
      />,
    );
    const zhDoc = new DOMParser().parseFromString(zhMarkup, "text/html");
    const zhLinks = [...zhDoc.querySelectorAll("a.catalog-core-start")];
    expect(zhLinks[0].getAttribute("hreflang")).toBeNull();
    expect(zhLinks[0].textContent?.trim()).toBe("开始测试");
    expect(zhLinks[0].getAttribute("aria-label")).toBe("开始免费 MBTI 测试");
    expect(zhLinks[1].getAttribute("hreflang")).toBeNull();
    expect(zhLinks[1].textContent?.trim()).toBe("查看费马职业测试");
    expect(zhLinks[1].getAttribute("aria-label")).toBe("查看费马职业测试");

    const enMarkup = renderToStaticMarkup(
      <TestDirectory
        locale="en"
        categories={categories}
        coreTests={[
          makeCoreCard({
            key: "mbti-personality-test-16-personality-types",
            title: "MBTI Personality Test",
            href: "/en/tests/mbti-personality-test-16-personality-types",
            primaryLabel: "Take the Free MBTI Test",
          }),
          makeCoreCard({
            key: "disc",
            title: "DISC Behavioral Assessment",
            href: "/en/tests/disc-behavioral-style-test",
            primaryLabel: "View DISC assessment",
          }),
        ]}
        items={[]}
      />,
    );
    const enDoc = new DOMParser().parseFromString(enMarkup, "text/html");
    const enLinks = [...enDoc.querySelectorAll("a.catalog-core-start")];
    expect(enLinks[0].getAttribute("hreflang")).toBeNull();
    expect(enLinks[0].textContent?.trim()).toBe("Start test");
    expect(enLinks[0].getAttribute("aria-label")).toBe("Start the free test");
    expect(enLinks[1].getAttribute("hreflang")).toBeNull();
    expect(enLinks[1].textContent?.trim()).toBe("View DISC assessment");
    expect(enLinks[1].getAttribute("aria-label")).toBe("View DISC assessment");
  });
});
