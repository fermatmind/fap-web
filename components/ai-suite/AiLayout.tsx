import "@/app/globals.css";
import { siteFontClassName } from "@/components/layout/siteFonts";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { LocaleProvider } from "@/components/i18n/LocaleContext";
import { createProductPriorityEnvSnapshot } from "@/lib/rollout/scaleRollout";
import type { ProductionLocale } from "@/lib/ai-suite/schemas/types";
import "@/components/ai-suite/styles.css";

// Isolated root: navigating into a photo tool unloads any previous trackers and ad scripts.
export function AiLayout({
  children,
  locale,
}: {
  children: React.ReactNode;
  locale: ProductionLocale;
}) {
  return (
    <html lang={locale === "zh" ? "zh-CN" : locale}>
      <body className={siteFontClassName}>
        <LocaleProvider locale={locale === "en" ? "en" : "zh"}>
          <SiteChrome
            locale={locale}
            productPriority={createProductPriorityEnvSnapshot()}
          >
            {children}
          </SiteChrome>
        </LocaleProvider>
      </body>
    </html>
  );
}
