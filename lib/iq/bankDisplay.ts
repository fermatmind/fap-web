import {
  IQ_BETA_50_BANK_ID,
  IQ_CANONICAL_SCALE_CODE,
  IQ_OWNER_ORIGINAL_30_BANK_ID,
  IQ_MERGED_40_BANK_ID,
  IQ_MIXED_52_BANK_ID,
  IQ_PUBLIC_SLUG,
} from "@/lib/iq/constants";
import type { Locale } from "@/lib/i18n/locales";

export type IqBankDisplayKey = "owner_original_30" | "merged_40" | "mixed_52" | "beta_50";
export type IqBankAvailability = "available" | "future_placeholder";
export type IqBankId = typeof IQ_OWNER_ORIGINAL_30_BANK_ID | typeof IQ_MERGED_40_BANK_ID | typeof IQ_MIXED_52_BANK_ID | typeof IQ_BETA_50_BANK_ID;

export type IqBankDisplayModel = {
  key: IqBankDisplayKey;
  bankId: IqBankId;
  formCode: IqBankId;
  scaleCode: typeof IQ_CANONICAL_SCALE_CODE;
  slug: typeof IQ_PUBLIC_SLUG;
  availability: IqBankAvailability;
  itemCount: number;
  isDefault: boolean;
  isTakeEnabled: boolean;
  ctaState: "start" | "coming_soon";
  labels: {
    en: string;
    zh: string;
  };
  shortLabels: {
    en: string;
    zh: string;
  };
  descriptions: {
    en: string;
    zh: string;
  };
};

export type IqBankDisplayText = {
  label: string;
  shortLabel: string;
  description: string;
  ctaLabel: string;
  statusLabel: string;
};

export type IqBankLandingChoice = IqBankDisplayModel & IqBankDisplayText & {
  href: string | null;
  testId: string;
  targetAction: string;
};

export const IQ_BANK_DISPLAY_MODELS: readonly IqBankDisplayModel[] = [
  {
    key: "owner_original_30",
    bankId: IQ_OWNER_ORIGINAL_30_BANK_ID,
    formCode: IQ_OWNER_ORIGINAL_30_BANK_ID,
    scaleCode: IQ_CANONICAL_SCALE_CODE,
    slug: IQ_PUBLIC_SLUG,
    availability: "available",
    itemCount: 30,
    isDefault: false,
    isTakeEnabled: true,
    ctaState: "start",
    labels: {
      en: "Owner Original 30",
      zh: "原创 30 题",
    },
    shortLabels: {
      en: "Owner original 30",
      zh: "原创 30 题",
    },
    descriptions: {
      en: "FermatMind owner-original 30-item IQ assessment form currently available for the public test flow.",
      zh: "FermatMind 原创 30 题 IQ 测评表单，当前可用于公开测评流程。",
    },
  },
  {
    key: "merged_40",
    bankId: IQ_MERGED_40_BANK_ID,
    formCode: IQ_MERGED_40_BANK_ID,
    scaleCode: IQ_CANONICAL_SCALE_CODE,
    slug: IQ_PUBLIC_SLUG,
    availability: "available",
    itemCount: 40,
    isDefault: false,
    isTakeEnabled: true,
    ctaState: "start",
    labels: { en: "Free Reasoning Test · 40 Questions", zh: "推理免费测试 · 40 题" },
    shortLabels: { en: "40-question form", zh: "40 题版" },
    descriptions: {
      en: "A mix of visual, numerical, and verbal reasoning questions. Results show the number and percentage of correct answers.",
      zh: "包含图形、数字和文字推理题。结果显示答对题数和正确率。",
    },
  },
  {
    key: "mixed_52",
    bankId: IQ_MIXED_52_BANK_ID,
    formCode: IQ_MIXED_52_BANK_ID,
    scaleCode: IQ_CANONICAL_SCALE_CODE,
    slug: IQ_PUBLIC_SLUG,
    availability: "available",
    itemCount: 52,
    isDefault: true,
    isTakeEnabled: true,
    ctaState: "start",
    labels: { en: "52-question reasoning test", zh: "52 题综合推理测试" },
    shortLabels: { en: "52-question form", zh: "52 题版" },
    descriptions: {
      en: "52 questions and tasks covering eight types of reasoning and performance.",
      zh: "52 道题目与任务，查看八种题型的作答表现。",
    },
  },
  {
    key: "beta_50",
    bankId: IQ_BETA_50_BANK_ID,
    formCode: IQ_BETA_50_BANK_ID,
    scaleCode: IQ_CANONICAL_SCALE_CODE,
    slug: IQ_PUBLIC_SLUG,
    availability: "future_placeholder",
    itemCount: 50,
    isDefault: false,
    isTakeEnabled: false,
    ctaState: "coming_soon",
    labels: {
      en: "IQ Beta 50",
      zh: "IQ Beta 50 题",
    },
    shortLabels: {
      en: "50-item validation beta",
      zh: "50 题验证版 beta",
    },
    descriptions: {
      en: "Future validation-oriented IQ beta form. It stays unavailable until it is ready for public use.",
      zh: "未来验证导向的 IQ beta 表单；公开使用就绪前不会开放答题入口。",
    },
  },
] as const;

const IQ_BANK_LANDING_DISPLAY_KEYS = new Set<IqBankDisplayKey>(["mixed_52"]);

function buildIqBankTakeHref(takeHref: string, formCode: IqBankId): string {
  const [path, queryString = ""] = takeHref.split("?");
  const params = new URLSearchParams(queryString);
  params.set("form", formCode);
  return `${path}?${params.toString()}`;
}

export function getIqDefaultBankDisplayModel(): IqBankDisplayModel {
  return IQ_BANK_DISPLAY_MODELS.find((model) => model.isDefault) ?? IQ_BANK_DISPLAY_MODELS[0];
}

export function getIqBankDisplayModel(value: string | null | undefined): IqBankDisplayModel | null {
  const normalized = String(value ?? "").trim().toUpperCase();
  if (!normalized) return null;

  return IQ_BANK_DISPLAY_MODELS.find((model) => {
    return model.bankId === normalized || model.formCode === normalized || model.key.toUpperCase() === normalized;
  }) ?? null;
}

export function isIqBankTakeEnabled(value: string | null | undefined): boolean {
  return getIqBankDisplayModel(value)?.isTakeEnabled === true;
}

export function getIqBankDisplayText(model: IqBankDisplayModel, locale: Locale): IqBankDisplayText {
  const isZh = locale === "zh";

  return {
    label: model.labels[locale],
    shortLabel: model.shortLabels[locale],
    description: model.descriptions[locale],
    ctaLabel: model.key === "mixed_52" ? isZh ? "免费开始 52 题" : "Start the free 52-question test"
      : model.ctaState === "start"
      ? isZh
        ? model.isDefault ? "开始当前 30 题" : "开始 40 题"
        : model.isDefault ? "Start current 30-item form" : "Start 40-question form"
      : isZh
        ? "即将开放"
        : "Coming soon",
    statusLabel: model.availability === "available"
      ? isZh
        ? "当前可用"
        : "Available now"
      : isZh
        ? "未来占位"
        : "Future placeholder",
  };
}

export function getIqBankLandingChoices({
  locale,
  takeHref,
}: {
  locale: Locale;
  takeHref: string;
}): IqBankLandingChoice[] {
  return IQ_BANK_DISPLAY_MODELS
    .filter((model) => IQ_BANK_LANDING_DISPLAY_KEYS.has(model.key))
    .map((model) => ({
      ...model,
      ...getIqBankDisplayText(model, locale),
      href: model.isTakeEnabled ? buildIqBankTakeHref(takeHref, model.formCode) : null,
      testId: `test-detail-landing-cta-${model.key}`,
      targetAction: model.isTakeEnabled ? `start_${model.key}` : `preview_${model.key}`,
    }));
}
