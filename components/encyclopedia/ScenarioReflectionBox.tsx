import type { EncyclopediaLocale } from "@/lib/encyclopedia/registry";

const labels = {
  zh: ["14 天微观察", "把一次沟通里的事实、期待和回应分开记。", "如果要核对转行或选岗，可使用职业探索工作表。"],
  "zh-TW": ["14 天微觀察", "把一次溝通裡的事實、期待和回應分開記。", "若要查核轉職或選職，可以使用職涯探索工作表。"],
  en: ["A 14-day reflection", "Record the facts, expectations and response separately.", "For a career decision, use the career exploration worksheet."],
};

export function ScenarioReflectionBox({ locale, steps, showCareerWorksheet = true }: {
  locale: EncyclopediaLocale;
  steps: string[];
  showCareerWorksheet?: boolean;
}) {
  const [name, prompt, link] = labels[locale];
  return (
    <aside aria-labelledby="reflection-title" className="rounded-3xl border border-indigo-200 bg-indigo-50 p-5 sm:p-7">
      <h2 id="reflection-title" className="text-xl font-bold">{name}</h2>
      <p className="mt-2">{prompt}</p>
      <ol className="mt-3 list-decimal space-y-2 pl-6">
        {steps.map(step => <li key={step}>{step}</li>)}
      </ol>
      {showCareerWorksheet && (
        <p className="mt-4 text-sm"><a href={"/" + locale + "/career/interest-worksheet"} className="underline">{link}</a></p>
      )}
    </aside>
  );
}
