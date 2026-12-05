import type { DisplayLocale } from "@/lib/i18n/locales";

const coreSamples = {
  mbti: { filename: "MBTI", label: "MBTI 性格测试", ready: '[data-testid="mbti-desktop-clone-shell"]' },
  big5: { filename: "BigFive", label: "大五人格", ready: '[data-testid="big5-result-shell"], [data-testid="big5-result-page-v2-shell"]' },
  enneagram: { filename: "Enneagram", label: "九型人格", ready: '[data-testid="enneagram-result-shell"]' },
  iq30: { filename: "IQ30", label: "IQ 智商测试", ready: '[data-testid="iq-result-shell"]' },
  iq40: { filename: "IQ40", label: "IQ 智商测试（40 题）", ready: '[data-testid="iq-result-shell"]' },
  eq: { filename: "EQ", label: "EQ 情商测试", ready: '[data-eq-redesign="true"], [data-testid="eq-result-v5"]' },
  archetypes: { filename: "Jung", label: "荣格十二原型", ready: "#jung-report-title, [data-testid='jung-report-shell']" },
  disc: { filename: "DISC", label: "DISC 行为测试", ready: "[data-disc-preview-root]" },
} as const;

export type LocalCoreA4Sample = keyof typeof coreSamples;

export function isLocalCoreA4Sample(value: string): value is LocalCoreA4Sample {
  return Object.hasOwn(coreSamples, value);
}

export function localCoreA4Preview(test: LocalCoreA4Sample, display: DisplayLocale) {
  return {
    path: `/reports/samples/${test}`,
    scope: "[data-local-a4-report]",
    ready: test === "big5" && display === "zh" ? "[data-local-big5-report] h1" : coreSamples[test].ready,
    filename: `FermatMind-${coreSamples[test].filename}`,
    params: test === "big5" ? ["lang", "focus"] : ["lang", "sample", "result"],
  };
}

export function localCoreA4Href(locale: string, test: string, query: { lang?: string; sample?: string; result?: string; focus?: string } | undefined) {
  if (process.env.NODE_ENV !== "development" || !isLocalCoreA4Sample(test)) return;
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value) params.set(key, value);
  }
  return `/${locale}/reports/samples/${test}/report.pdf${params.size ? `?${params}` : ""}`;
}

export function localA4Label(locale: DisplayLocale) {
  return locale === "en" ? "Download PDF" : locale === "zh-TW" ? "下載 PDF" : "下载 PDF";
}

export const localCoreA4Index = Object.entries(coreSamples).filter(([id]) => id !== "iq40");
