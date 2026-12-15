import type { DisplayLocale } from "@/lib/i18n/locales";
import { ReportPreview } from "./Interactive";
export function SamplePage({ locale }: { locale: DisplayLocale }) {
  return (
    <main>
      <ReportPreview locale={locale} standalone />
    </main>
  );
}
