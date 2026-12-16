import copy from "@/content/ai-suite/directory.json";
import { buildToolPath, isAiSuiteSlug } from "@/lib/ai-suite/registry/tools";
import type { ProductionLocale } from "@/lib/ai-suite/schemas/types";

export function AiDirectory({ locale }: { locale: ProductionLocale }) {
  const { title, entries } = copy[locale];
  return (
    <section className="mx-auto max-w-5xl px-6 py-8">
      <h2 className="mb-4 text-2xl font-bold">{title}</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {entries.map(
          ([slug, name, summary]) =>
            isAiSuiteSlug(slug) && (
              <a
                key={slug}
                className="rounded-2xl border bg-white p-5 hover:border-emerald-700"
                href={buildToolPath(locale, slug)}
              >
                <strong className="block text-lg text-emerald-950">
                  {name}
                </strong>
                <span className="mt-2 block text-sm text-slate-600">
                  {summary}
                </span>
              </a>
            ),
        )}
      </div>
    </section>
  );
}
