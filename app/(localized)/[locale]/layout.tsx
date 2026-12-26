import { isAddedLocale } from "@/lib/i18n/assessmentPaths";
import { editionNavigation, shellCopy } from "@/lib/i18n/editions";
import { getEditionDict } from "@/lib/i18n/getDict";
import { contentLocales } from "@/lib/i18n/locales";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CookieBanner } from "@/components/legal/CookieBanner";
import type { Metadata } from "next";
import { siteFontClassName } from "@/components/layout/siteFonts";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { AnalyticsScripts } from "@/components/analytics/AnalyticsScripts";
import { AnalyticsPageViewTracker } from "@/hooks/useAnalytics";
import { DeferredCookieBanner } from "@/components/legal/DeferredCookieBanner";
import { LocaleProvider } from "@/components/i18n/LocaleContext";
import { Providers } from "@/app/providers";
import { isSupportedLocale, type Locale } from "@/lib/i18n/locales";
import { DEFAULT_SHARE_IMAGE_URL } from "@/lib/cms/media";
import { createProductPriorityEnvSnapshot } from "@/lib/rollout/scaleRollout";
import { SITE_URL, isConfiguredStagingSiteUrl } from "@/lib/site";
import { PRIVATE_ANALYTICS_SUPPRESSION_HEADER } from "@/lib/tracking/browserAnalyticsSuppression";
import "../../globals.css";
import "./edition.css";

const RESULT_PAGE_SNAPSHOT_SHELL_HEADER = "x-fermat-result-print-snapshot-shell";
const WECHAT_IOS_RESULT_ROOT_HEADER = "x-fm-wechat-ios-result-root";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "FermatMind — Free Personality Tests and Career Assessments",
    template: "%s | FermatMind",
  },
  description:
    "Scientifically-backed personality tests, career assessments, and IQ tests. Discover your MBTI type, Big Five traits, Enneagram type, and get personalized career recommendations.",
  robots: isConfiguredStagingSiteUrl()
    ? {
        index: false,
        follow: false,
        nocache: true,
      }
    : undefined,
  openGraph: {
    siteName: "FermatMind",
    type: "website",
    images: [DEFAULT_SHARE_IMAGE_URL],
  },
  twitter: {
    card: "summary_large_image",
    images: [DEFAULT_SHARE_IMAGE_URL],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BAIDU_SITE_VERIFICATION
      ? {
          "baidu-site-verification": process.env.NEXT_PUBLIC_BAIDU_SITE_VERIFICATION,
        }
      : undefined,
  },
};

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "zh" }];
}

export default async function LocalizedRootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (isAddedLocale(locale)) {
    const routePath=(await headers()).get("x-fm-assessment-path");
    if (!routePath || routePath.split("/")[1]!==locale) notFound();
    const shell = shellCopy(locale);
    const nav = editionNavigation(locale);
    const dict = shell && getEditionDict(locale, shell);
    if (!shell || !dict || !nav) notFound();
    const { tag, script } = contentLocales[locale];
    return <html lang={tag} dir={script === "Arab" ? "rtl" : "ltr"} data-edition-script={script}>
      <body className={siteFontClassName}>
        <SiteHeader edition={nav} />
        {children}
        <SiteFooter edition={nav} />
        <CookieBanner native={{ locale, ...dict.cookie, change: shell.CookieBanner.change }} />
      </body>
    </html>;
  }
  if (!isSupportedLocale(locale)) {
    notFound();
  }
  const requestHeaders = await headers();
  const nonce = requestHeaders.get("x-nonce") ?? undefined;
  const suppressAnalyticsBootstrap = requestHeaders.get(PRIVATE_ANALYTICS_SUPPRESSION_HEADER) === "true";
  const useResultPrintSnapshotShell = requestHeaders.get(RESULT_PAGE_SNAPSHOT_SHELL_HEADER) === "true";
  const isWeChatIosResult = !useResultPrintSnapshotShell && requestHeaders.get(WECHAT_IOS_RESULT_ROOT_HEADER) === "true";
  const resolvedLocale: Locale = locale;
  const productPriority = createProductPriorityEnvSnapshot();

  return (
    // The in-app browser can adjust document-level styling before React attaches.
    <html lang={resolvedLocale} suppressHydrationWarning={isWeChatIosResult}>
      <head>
        <meta name="google-adsense-account" content="ca-pub-4177231401395141" />
        <link rel="preconnect" href="https://static.lingcecdn.com" />
        <link rel="dns-prefetch" href="https://static.lingcecdn.com" />
      </head>
      <body
        className={siteFontClassName}
        data-pdf-snapshot-shell={useResultPrintSnapshotShell ? "true" : undefined}
      >
        <AnalyticsScripts nonce={nonce} suppressServerBootstrap={suppressAnalyticsBootstrap} />
        <Providers>
          <LocaleProvider locale={resolvedLocale}>
            {!suppressAnalyticsBootstrap ? <AnalyticsPageViewTracker eventName="landing_pv" /> : null}
            {useResultPrintSnapshotShell ? (
              children
            ) : (
              <>
                <DeferredCookieBanner locale={resolvedLocale} />
                <SiteChrome locale={resolvedLocale} productPriority={productPriority} allowWebViewImageStyles={isWeChatIosResult}>{children}</SiteChrome>
              </>
            )}
          </LocaleProvider>
        </Providers>
      </body>
    </html>
  );
}
