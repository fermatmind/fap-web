import type { Metadata } from "next";
import { canonicalUrl } from "@/lib/site";
import { mbtiSlug } from "@/lib/quiz/mbtiFirst";

import "server-only";
import { loadTestLandingData } from "@/lib/tests/testLandingData";
import { hasFreeFullReportCommercialAuthority } from "@/lib/rollout/scaleRollout";
type Dictionary = typeof import("./copy/zh.json");
export type Copy = Omit<Dictionary, "notes" | "guide"> &
  Partial<Pick<Dictionary, "notes" | "guide">>;
const dictionaries = {
  zh: () => import("./copy/zh.json"),
  en: () => import("./copy/en.json"),
  "zh-TW": () => import("./copy/zh-TW.json"),
};
export type Language = keyof typeof dictionaries;
export async function loadCopy(lang: Language): Promise<Copy> {
  return (await dictionaries[lang]()).default;
}

export async function mbtiMetadata(
  source: Metadata,
  lang: Language,
): Promise<Metadata> {
  const data = await loadTestLandingData(lang === "en" ? "en" : "zh", mbtiSlug);
  if (!data || !hasFreeFullReportCommercialAuthority(data.lookup)) return source;
  const { pageTitle: title, description } = await loadCopy(lang);
  const url = canonicalUrl("/" + lang + "/tests/" + mbtiSlug);
  const languages = Object.fromEntries(
    ["zh", "en", "zh-TW", "x-default"].map((code) => [
      code === "zh" ? "zh-CN" : code,
      canonicalUrl(
        "/" + (code === "x-default" ? "en" : code) + "/tests/" + mbtiSlug,
      ),
    ]),
  );
  return {
    ...source,
    title: { absolute: title },
    description,
    alternates: { ...source.alternates, canonical: url, languages },
    openGraph: {
      ...source.openGraph,
      title,
      description,
      url,
      locale: { zh: "zh_CN", en: "en_US", "zh-TW": "zh_TW" }[lang],
    },
    twitter: { ...source.twitter, title, description },
  };
}
