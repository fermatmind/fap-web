import type { MbtiEditorial } from "./mbtiLandingEditorial";
import type { TrioKind } from "./trioLanding";

const references = {
  "faq-big5-calculation": ["trio-method", "查看 OCEAN 五维与侧面的计分", "See how Big Five traits and facets are scored"],
  "faq-big5-scores": ["trio-method", "区分题本分数与参考百分位", "Read about Big Five scores and percentiles"],
  "faq-big5-career": ["faq", "查看大五结果的职业使用边界", "Read how to use Big Five results at work"],
  "faq-enneagram-model": ["faq", "查看九型人格的定义", "Read what the Enneagram measures"],
  "faq-enneagram-calculation": ["trio-method", "查看 105 题九型人格的计分", "See how the 105-question Enneagram test is scored"],
  "faq-enneagram-retest": ["faq", "查看九型重测与日常用途", "Read how to interpret close Enneagram scores"],
  "faq-eq-model": ["faq", "查看情商自评的四项范围", "Read what the four EQ scores measure"],
  "faq-eq-calculation": ["trio-method", "查看情商四维计分公式", "See how the four EQ scores are calculated"],
  "faq-eq-scores": ["trio-method", "区分情商量尺分与标准分", "Read the difference between EQ scale and standard scores"],
  "faq-eq-growth": ["trio-insight", "练习核对对方的意思", "Practice checking your interpretation in a conversation"],
} as const;

export function spaceTrioChineseCopy(text: string): string {
  // Keep Markdown destinations and literal expressions intact.
  return text.split(/(`[^`]+`|\]\([^)]+\)|https?:\/\/[^\s)>]+)/u).map((part, index) =>
    index % 2 ? part : part
      .replace(/([\u4e00-\u9fff])([A-Za-z0-9])/gu, "$1 $2")
      .replace(/([A-Za-z0-9])([\u4e00-\u9fff])/gu, "$1 $2"),
  ).join("");
}

const americanIqSpelling: Record<string, string> = {
  minimise: "minimize", practise: "practice", organise: "organize",
  centred: "centered", emphasise: "emphasize",
};

export function reviseTrioPublishedDetails(content: MbtiEditorial, kind: TrioKind, locale: "zh" | "en"): MbtiEditorial {
  const format = locale === "zh" ? spaceTrioChineseCopy : (text: string) => text.replace(/(?<=\p{L})'(?=\p{L})/gu, "’");
  const comparison = content.comparison;
  return {
    ...content,
    title: format(content.title),
    intro: format(content.intro),
    comparison: comparison ? {
      caption: format(comparison.caption),
      columns: comparison.columns.map(format),
      rows: comparison.rows.map(row => row.map(format)),
      note: format(comparison.note),
    } : undefined,
    items: content.items.map(item => {
      const fragment = item.link?.href.startsWith("#") ? item.link.href.slice(1) : "";
      const target = references[fragment as keyof typeof references];
      const link = target ? {href: `#${target[0]}`, label: target[locale === "zh" ? 1 : 2]} : item.link;
      let body = item.body;
      if (kind === "big5") {
        body = body.replace("两个版本都保留 30 个侧面结构。", "现行 90 题覆盖 30 个侧面。")
          .replace("Both versions retain the 30-facet structure.", "The current 90-question form covers 30 facets.");
      }
      if (kind === "iq") {
        body = locale === "zh"
          ? body.replace("具体作答与提交要求以题页提示为准。", "")
            .replace("[开始30题免费测试]", "[免费开始原创 30 题]")
          : body.replace("Follow the actual question-page instructions for answering and submitting.", "")
            .replace(/\b(minimise|practise|organise|centred|emphasise)\b/giu, word => {
              const replacement = americanIqSpelling[word.toLowerCase()];
              return word[0] === word[0].toUpperCase() ? replacement[0].toUpperCase() + replacement.slice(1) : replacement;
            });
      }
      if (kind === "eq") {
        body = locale === "zh"
          ? body.replace("报告的数字展示以该版本实际字段为准，不能把公式中的所有中间量都当成页面显示项。", "")
          : body.replace("The fields shown in a report depend on its version; not every intermediate quantity in the calculation appears on screen.", "");
      }
      return {...item, title: format(item.title), body: format(body.trim()), link: link && {...link, label: format(link.label)}};
    }),
  };
}
