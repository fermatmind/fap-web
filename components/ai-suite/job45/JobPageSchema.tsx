import { JsonLd } from "@/components/seo/JsonLd";
import { buildToolPath } from "@/lib/ai-suite/registry/tools";
import { buildBreadcrumbJsonLd, buildWebPageJsonLd } from "@/lib/seo/generateSchema";
import { packs } from "../packs";
import type { Language } from "./i18n";
import { jobLabels } from "./JobHero";

export function JobPageSchema({ locale }: { locale: Language }) {
  const slug = "will-ai-replace-my-job";
  const path = buildToolPath(locale, slug);
  const { title, description } = packs[locale][slug].seo;
  const labels = jobLabels(locale);
  return (
    <>
      <JsonLd id="job-webpage" data={buildWebPageJsonLd({ path, locale, title, description })} />
      <JsonLd id="job-breadcrumb" data={buildBreadcrumbJsonLd([
        { name: labels.home, path: locale === "zh" ? "/" : `/${locale}` },
        { name: labels.tests, path: `/${locale}/tests` },
        { name: labels.title, path },
      ])} />
    </>
  );
}
