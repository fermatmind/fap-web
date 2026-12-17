import englishLayout from "@/content/tests/iq-master/layout.en.json";
import traditionalLayout from "@/content/tests/iq-master/layout.zh-TW.json";
import chineseLayout from "@/content/tests/iq-master/layout.zh.json";
import archetypes from "@/content/tests/iq-master/archetypes.zh.json";
import en from "@/content/tests/iq-master/en.master.json";
import zh from "@/content/tests/iq-master/zh.json";
import traditional from "@/content/tests/iq-master/zh-TW.json";
export type Product = keyof typeof en.products;
export type Language = "zh" | "en" | "zh-TW";
export const iqLayout = {en:englishLayout,zh:chineseLayout,"zh-TW":traditionalLayout} satisfies Record<Language, typeof englishLayout>;
export const catalog = {en,zh,"zh-TW":traditional} satisfies Record<Language, typeof en>;
export const counts = {career:94,holland:60,mbti:"93 / 144",big5:90,enneagram:105,iq:52,eq:60,disc:60,cognitive:64,job:16} satisfies Record<Product,number|string>;

// The archetypes pilot is available only through the simplified Chinese route.
export type LandingProduct = Product | "archetypes";
export function landingCopy(locale: Language, product: LandingProduct): { title: string; question: string; intro: string; example: string[]; trust?: string[] } {
  if (product !== "archetypes") return catalog[locale].products[product];
  if (locale !== "zh") throw new Error("Missing archetype landing translation");
  return archetypes;
}
