import type { NextRequest } from "next/server";
import type { Career94ReportLocale } from "@/content/career94/report-copy";

const unavailable = {
  zh: "当前无法生成报告 PDF，请稍后重试。",
  "zh-TW": "目前無法產生報告 PDF，請稍後再試。",
  en: "The report PDF could not be generated. Try again later.",
} as const;

export async function renderPreviewPdf(request: NextRequest, locale: Career94ReportLocale) {
  if (process.env.NODE_ENV !== "development") return new Response(null, { status: 404 });
  const { hostname, port, searchParams } = request.nextUrl;
  if (!["localhost", "127.0.0.1"].includes(hostname) || !port || searchParams.get("archetype") === "protected") {
    return new Response(null, { status: 404 });
  }
  const previewUrl = new URL(`/${locale}/career/assessment/preview-v2`, `http://127.0.0.1:${port}`);
  for (const key of ["preset", "archetype"]) {
    const value = searchParams.get(key);
    if (value) previewUrl.searchParams.set(key, value);
  }

  try {
    const { chromium } = await import("@playwright/test");
    const browser = await chromium.launch({ timeout: 15_000 });
    try {
      const page = await browser.newPage({ viewport: { width: 1100, height: 850 } });
      page.setDefaultTimeout(15_000);
      await page.route("**/*", route => new URL(route.request().url()).origin === previewUrl.origin
        ? route.continue() : route.abort());
      const result = await page.goto(previewUrl.href, { waitUntil: "load", timeout: 30_000 });
      if (!result?.ok()) return new Response(null, { status: result?.status() === 404 ? 404 : 503 });
      await page.locator("[data-reading-report] #chapter-8").waitFor({ timeout: 5_000 });
      await page.evaluate(() => document.fonts.ready);
      const pdf = await page.pdf({
        format: "A4",
        margin: { top: "12mm", right: "12mm", bottom: "12mm", left: "12mm" },
        printBackground: true,
      });
      return new Response(new Uint8Array(pdf), {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="FermatMind-Career94-${locale}-report.pdf"`,
          "Cache-Control": "private, no-store",
          "X-Robots-Tag": "noindex, nofollow",
        },
      });
    } finally {
      await browser.close();
    }
  } catch {
    return new Response(unavailable[locale], { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }
}
