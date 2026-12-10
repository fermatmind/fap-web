import Link from "next/link";
import { notFound } from "next/navigation";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { resolveApiBaseUrl } from "@/lib/api-base";
import { assembleRiasecResultViewModel, getRenderableRiasecDeepContentSlots } from "@/lib/riasec/resultAssembler";
import { projectTraditionalResultDisplay } from "@/lib/tests/traditionalAssessmentDisplay";
import { HollandCareerChapters } from "./HollandCareerChapters";
import { getRiasecReadingLayout, riasecReadingSlotVisibility } from "./readingContent";
import { RiasecReadingReport } from "./RiasecReadingReport";

export async function RiasecReportSample({ locale }: { locale: DisplayLocale }) {
  const sourceLocale = locale === "en" ? "en" : "zh";
  const response = await fetch(`${resolveApiBaseUrl()}/v0.5/riasec-assessment/sample?locale=${sourceLocale === "en" ? "en" : "zh-CN"}`, { cache: "no-store", signal: AbortSignal.timeout(15000) });
  if (!response.ok) notFound();
  const data = await projectTraditionalResultDisplay(await response.json(), locale);
  const model = assembleRiasecResultViewModel(data, sourceLocale);
  const [investigative, artistic, realistic] = ["I", "A", "R"].map(code =>
    model.dimensions.find(dimension => dimension.code === code && dimension.scoreAvailable)?.score,
  );
  if (data.sample !== true || model.formCode !== "riasec_60" || model.topCode !== "IAR" ||
    investigative !== 75 || artistic !== 75 || realistic !== 70) notFound();

  const t = (zh: string, tw: string, en: string) => locale === "en" ? en : locale === "zh-TW" ? tw : zh;
  const readSlug = locale === "en" ? "what-is-riasec-holland-code-career-interest-test" : "riasec-holland-career-interest-test-explained";
  const exits = [
    [`/articles/${readSlug}`, t("读懂霍兰德三字码", "看懂三字何倫碼", "Read your Holland Code")],
    ["/career/compare?c1=industrial-designers&c2=graphic-designers", t("比较工业设计师与平面设计师", "比較工業設計師與平面設計師", "Compare industrial and graphic designers")],
    ["/career/interest-worksheet#my-worksheet", t("填写职业探索工作表", "填寫職涯探索工作表", "Fill in the career exploration worksheet")],
    ["/tests/holland-career-interest-test-riasec", t("开始霍兰德测试", "開始霍蘭德測驗", "Start the Holland test")],
  ];

  const dimensionSlots = getRenderableRiasecDeepContentSlots(model).filter(slot =>
    slot.slotKey === "dimension_deep_copy" &&
    riasecReadingSlotVisibility(model, slot) !== "hidden",
  );

  const { useCareerChapters } = getRiasecReadingLayout(model, sourceLocale, dimensionSlots);

  return (
    <main className="mx-auto max-w-7xl px-4 pb-12">
      <header className="my-5 space-y-3 rounded-xl bg-amber-50 p-5 text-amber-950" data-testid="holland-sample-summary">
        <h1 className="text-2xl font-semibold">{t("霍兰德职业兴趣报告", "霍蘭德職業興趣報告", "Holland Career Interest Report")}</h1>
        <p><strong>{t("固定示例报告", "固定範例報告", "Fixed example report")}</strong> · {t("使用虚构分数展示 60 题报告的读法。", "使用虛構分數展示 60 題報告的讀法。", "Fictional scores show how to read the 60-question report.")}</p>
        <p><strong>{model.topCode}</strong> · {t("I 与 A 并列", "I 與 A 並列", "I and A are tied")} · I={investigative} / A={artistic} / R={realistic}</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
          {exits.map(([path, label]) => (
            <li key={path}><Link className="underline underline-offset-4" href={`/${locale}${path}`}>{label}</Link></li>
          ))}
        </ul>
      </header>
      <RiasecReadingReport viewModel={model} locale={sourceLocale} displayLocale={locale} actions={null}
        publicSampleChapters={useCareerChapters ? <HollandCareerChapters vm={model} dimensionSlots={dimensionSlots} locale={locale} /> : null} />
    </main>
  );
}
