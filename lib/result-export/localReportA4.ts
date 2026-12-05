import type { NextRequest } from "next/server";
import { localCoreA4Preview, type LocalCoreA4Sample } from "./localCoreA4Samples";

type PreviewReport = "career" | "riasec" | LocalCoreA4Sample;
type Locale = "zh" | "en" | "zh-TW";

const previews = {
  career: {
    path: "/career/assessment/preview-v2",
    scope: "[data-reading-report]",
    ready: "#chapter-8",
    params: ["preset", "archetype"],
    filename: "FermatMind-Career94",
  },
  riasec: {
    path: "/dev/riasec-reading",
    scope: '[data-testid="riasec-reading-report"]',
    ready: "h2",
    params: ["form", "mode", "profile"],
    filename: "FermatMind-Holland",
  },
} as const;

type PixelRange = [number, number];

export async function downloadLocalReportA4(request: NextRequest, locale: Locale, report: PreviewReport) {
  const { hostname, port, searchParams } = request.nextUrl;
  if (process.env.NODE_ENV !== "development" || !["localhost", "127.0.0.1"].includes(hostname) || !port) {
    return new Response(null, { status: 404 });
  }
  if (searchParams.get("archetype") === "protected" || searchParams.get("preset") === "protected" || searchParams.get("mode") === "static") {
    return new Response(null, { status: 404 });
  }

  const display = searchParams.get("lang") === "zh-TW" ? "zh-TW" : locale;
  const preview = report === "career" || report === "riasec" ? previews[report] : localCoreA4Preview(report, display);
  const source = new URL(`/${locale}${preview.path}`, `http://127.0.0.1:${port}`);
  for (const key of preview.params) {
    const value = searchParams.get(key);
    if (value) source.searchParams.set(key, value);
  }

  try {
    const { chromium } = await import("@playwright/test");
    const browser = await chromium.launch({ timeout: 15_000 });
    try {
      const context = await browser.newContext({ viewport: { width: 1120, height: 850 }, deviceScaleFactor: 1 });
      const page = await context.newPage();
      await page.route("**/*", route => new URL(route.request().url()).origin === source.origin ? route.continue() : route.abort());
      const response = await page.goto(source.href, { waitUntil: "load", timeout: 30_000 });
      if (!response?.ok()) return new Response(null, { status: response?.status() === 404 ? 404 : 503 });
      const body = page.locator(preview.scope);
      await body.locator(preview.ready).first().waitFor({ timeout: 8_000 });
      const textRows = await body.evaluate(async (root): Promise<PixelRange[]> => {
        for (const overlay of document.querySelectorAll<HTMLElement>("[data-site-header], nextjs-portal, [data-private-result-print-hidden]")) {
          if (!root.contains(overlay) && !overlay.contains(root)) overlay.style.display = "none";
        }
        const grid = root.querySelector<HTMLElement>('[data-testid="riasec-deep-report"]');
        const sidebar = grid?.querySelector<HTMLElement>('[data-testid="riasec-report-sidebar"]');
        if (grid && sidebar) {
          const insight = sidebar.querySelector('[data-testid="riasec-dimension-insight"]');
          if (insight) grid.firstElementChild?.firstElementChild?.after(insight);
          sidebar.style.display = "none";
          grid.style.gridTemplateColumns = "minmax(0, 1fr)";
        }
        for (const details of root.querySelectorAll("details")) details.open = true;
        for (const control of root.querySelectorAll<HTMLElement>("[data-a4-omit], a[download], button")) {
          control.style.display = "none";
        }
        await document.fonts.ready;
        const images = Array.from(root.querySelectorAll("img")).filter(image => image.getClientRects().length);
        await Promise.all(images.map(async image => {
          image.loading = "eager";
          await image.decode();
          if (!image.naturalWidth) throw new Error("Report picture is unavailable");
        }));
        const { top, height } = root.getBoundingClientRect();
        if (height < 100 || height > 36_000) throw new Error("Report height is outside the A4 preview limit");
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        const range = document.createRange();
        const rows: PixelRange[] = [];
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
          if (!node.textContent?.trim()) continue;
          range.selectNodeContents(node);
          for (const rect of range.getClientRects()) {
            if (rect.width > 0 && rect.height > 0) rows.push([Math.floor(rect.top - top), Math.ceil(rect.bottom - top)]);
          }
        }
        return rows;
      }, undefined, { timeout: 15_000 });
      const image = await body.screenshot({
        animations: "disabled",
        style: "[data-cookie-banner], [data-site-header], nextjs-portal { visibility: hidden !important; }",
        timeout: 20_000,
      });
      const sheets = await page.evaluate(async ({ png, textRows }) => {
        const photo = new Image();
        photo.src = `data:image/png;base64,${png}`;
        await photo.decode();

        // Keep A4 margins at 10 mm. Candidate breaks must be clear of visible text.
        const limit = Math.floor(photo.width * 277 / 190);
        const forbidden = new Uint8Array(photo.height);
        for (const [top, bottom] of textRows) forbidden.fill(1, Math.max(0, top - 3), Math.max(0, bottom + 3));
        const sample = document.createElement("canvas");
        sample.width = Math.min(photo.width, 540);
        sample.height = photo.height;
        const probe = sample.getContext("2d", { willReadFrequently: true })!;
        probe.drawImage(photo, 0, 0, sample.width, sample.height);

        const cuts: [number, number][] = [];
        for (let start = 0; start < photo.height;) {
          const hardEnd = Math.min(start + limit, photo.height);
          let end = hardEnd;
          if (hardEnd < photo.height) {
            const overflow = photo.height - hardEnd;
            const preferredEnd = overflow < limit / 5 ? start + Math.ceil((limit + overflow) * 0.65) : hardEnd;
            const searchStart = Math.max(start + 1, preferredEnd - 170);
            const pixels = probe.getImageData(0, searchStart, sample.width, preferredEnd - searchStart).data;
            let best = Infinity;
            for (let y = preferredEnd - 3; y >= searchStart + 2; y--) {
              if (forbidden[y]) continue;
              let edges = 0;
              for (let row = y - 2; row <= y + 2; row++) {
                const first = (row - searchStart) * sample.width * 4;
                for (let x = 4; x < sample.width * 4; x += 4) {
                  const a = first + x;
                  const contrast = Math.abs(pixels[a] - pixels[a - 4]) + Math.abs(pixels[a + 1] - pixels[a - 3]) + Math.abs(pixels[a + 2] - pixels[a - 2]);
                  if (contrast > 64) edges++;
                }
              }
              const score = edges + (preferredEnd - y) / 8;
              if (score < best) {
                best = score;
                end = y;
              }
            }
          }
          cuts.push([start, end]);
          start = end;
        }

        const canvas = document.createElement("canvas");
        canvas.width = photo.width;
        return cuts.map(([start, end]) => {
          canvas.height = end - start;
          canvas.getContext("2d")!.drawImage(photo, 0, start, canvas.width, canvas.height, 0, 0, canvas.width, canvas.height);
          return canvas.toDataURL("image/png");
        });
      }, { png: image.toString("base64"), textRows });

      const paper = await context.newPage();
      await paper.setContent(`<!doctype html><html><head><style>
        @page { size: A4; margin: 10mm; }
        body { margin: 0; }
        img { display: block; width: 190mm; height: auto; break-inside: avoid; }
        img + img { break-before: page; }
        </style></head><body>${sheets.map(sheet => `<img src="${sheet}" alt="">`).join("")}</body></html>`);
      await paper.evaluate(async () => { await Promise.all(Array.from(document.images, image => image.decode())); });
      const pdf = await paper.pdf({ preferCSSPageSize: true, printBackground: true });
      return new Response(new Uint8Array(pdf), {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="${preview.filename}-${locale}-A4.pdf"`,
          "Cache-Control": "private, no-store",
          "X-Robots-Tag": "noindex, nofollow",
        },
      });
    } finally {
      await browser.close();
    }
  } catch (error) {
    console.error("Local report A4 generation failed", error);
    const message = locale === "en" ? "The report PDF could not be generated." : "当前无法生成报告 PDF，请稍后重试。";
    return new Response(message, { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }
}
