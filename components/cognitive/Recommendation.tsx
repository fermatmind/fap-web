import type { DisplayLocale } from "@/lib/i18n/locales";
export function CognitiveRecommendation({ locale }: { locale: DisplayLocale }) {
  return (
    <aside className="mx-auto my-8 max-w-4xl px-5 text-center print:hidden">
      <a
        className="font-semibold text-teal-800 underline underline-offset-4"
        href={`/${locale}/tests/jung-cognitive-functions-test`}
      >
        {locale === "en"
          ? "Beyond four letters · Explore your eight cognitive functions →"
          : locale === "zh-TW"
            ? "想進一步了解你的思考方式？試試榮格八維測驗 →"
            : "想进一步了解你的思考方式？试试荣格八维测试 →"}
      </a>
    </aside>
  );
}
