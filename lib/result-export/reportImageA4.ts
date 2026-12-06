import { toCanvas } from "html-to-image";
import { PDFDocument } from "pdf-lib";
import { downloadResultPdf } from "./download";

const A4 = [595.28, 841.89] as const;
const desktopViewport = { width: 1280, height: 900 };
const margin = 28.35;
const printableWidth = A4[0] - 2 * margin;
const excluded = [
  "dialog", "form", "script", "input", "select", "textarea", "a[download]",
  "[data-pdf-exclude]", "[data-a4-omit]", "[data-local-a4-omit]", "[data-result-recovery]",
  '[data-testid="result-export-panel"]', '[data-testid="riasec-report-sidebar"]', '[aria-hidden="true"][role="status"]',
].join(",");

function textRows(root: HTMLElement) {
  const rootTop = root.getBoundingClientRect().top;
  const range = root.ownerDocument.createRange();
  const walker = root.ownerDocument.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const rows: [number, number][] = [];
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (!node.textContent?.trim()) continue;
    range.selectNodeContents(node);
    for (const rect of range.getClientRects()) {
      if (rect.width > 0 && rect.height > 0) rows.push([rect.top - rootTop, rect.bottom - rootTop]);
    }
  }
  return rows;
}

function pageCuts(image: HTMLCanvasElement, rows: [number, number][], scale: number) {
  const pageHeight = Math.floor(image.width * (A4[1] - 2 * margin) / printableWidth);
  const used = new Uint8Array(image.height);
  for (const [top, bottom] of rows) {
    used.fill(1, Math.max(0, Math.floor(top * scale) - 3), Math.max(0, Math.ceil(bottom * scale) + 3));
  }

  const sample = document.createElement("canvas");
  sample.width = Math.min(image.width, 540);
  sample.height = image.height;
  const probe = sample.getContext("2d", { willReadFrequently: true });
  if (!probe) throw new Error("REPORT_CANVAS_UNAVAILABLE");
  probe.drawImage(image, 0, 0, sample.width, sample.height);
  const width = sample.width * 4;
  const slices: { start: number; end: number }[] = [];

  for (let start = 0; start < image.height;) {
    const limit = Math.min(start + pageHeight, image.height);
    let end = limit;
    if (limit < image.height) {
      const remaining = image.height - limit;
      const preferred = remaining < pageHeight / 5 ? start + Math.ceil((pageHeight + remaining) * 0.65) : limit;
      const first = Math.max(start + 1, preferred - Math.round(170 * scale));
      const pixels = probe.getImageData(0, first, sample.width, preferred - first).data;
      let best = Infinity;
      for (let y = preferred - 3; y >= first + 2; y--) {
        if (used[y]) continue;
        let edges = 0;
        for (let row = y - 2; row <= y + 2; row++) {
          const offset = (row - first) * width;
          for (let x = 4; x < width; x += 4) {
            const i = offset + x;
            const contrast = Math.abs(pixels[i] - pixels[i - 4]) + Math.abs(pixels[i + 1] - pixels[i - 3]) + Math.abs(pixels[i + 2] - pixels[i - 2]);
            if (contrast > 64) edges++;
          }
        }
        const score = edges + (preferred - y) / 8;
        if (score < best) {
          best = score;
          end = y;
        }
      }
    }
    slices.push({ start, end });
    start = end;
  }
  sample.width = 0;
  return slices;
}

async function captureReport(source: HTMLElement) {
  if (!source.isConnected || source.querySelector("[data-holland-chapters-loading]")) {
    throw new Error("REPORT_NOT_READY");
  }

  // The iframe viewport controls media queries. A wide element alone still uses mobile CSS.
  const template = document.implementation.createHTMLDocument();
  const policy = template.createElement("meta");
  policy.httpEquiv = "Content-Security-Policy";
  policy.content = "script-src 'none'; object-src 'none'; frame-src 'none'";
  template.head.append(policy);
  const base = template.createElement("base");
  base.href = document.baseURI;
  template.head.append(base);
  for (const [original, copy] of [[document.documentElement, template.documentElement], [document.body, template.body]]) {
    for (const { name, value } of original.attributes) copy.setAttribute(name, value);
  }
  template.documentElement.style.overflow = "hidden";
  template.documentElement.style.setProperty("-webkit-text-size-adjust", "100%");
  template.documentElement.style.setProperty("text-size-adjust", "100%");
  for (const style of document.querySelectorAll<HTMLLinkElement | HTMLStyleElement>('link[rel="stylesheet"], style')) {
    if (style instanceof HTMLLinkElement && style.disabled) continue;
    template.head.append(template.importNode(style, true));
  }

  const frame = document.createElement("iframe");
  // WebKit needs DOM image load callbacks in the frame. Its CSP blocks scripts in the cloned markup.
  frame.setAttribute("sandbox", "allow-same-origin allow-scripts");
  frame.setAttribute("aria-hidden", "true");
  frame.tabIndex = -1;
  Object.assign(frame.style, {
    position: "fixed", top: "0", left: "-20000px", border: "0", pointerEvents: "none",
    width: `${desktopViewport.width}px`, height: `${desktopViewport.height}px`, maxWidth: "none",
  });
  try {
    const loaded = new Promise<void>(resolve => frame.addEventListener("load", () => resolve(), { once: true }));
    frame.srcdoc = `<!doctype html>${template.documentElement.outerHTML}`;
    document.body.append(frame);
    await loaded;
    const printDocument = frame.contentDocument;
    if (!printDocument?.body) throw new Error("REPORT_CAPTURE_UNAVAILABLE");
    if (Array.from(printDocument.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')).some(link => !link.sheet)) {
      throw new Error("REPORT_STYLES_UNAVAILABLE");
    }

    const root = printDocument.importNode(source, true);
    const originalCanvases = source.querySelectorAll("canvas");
    root.querySelectorAll("canvas").forEach((canvas, index) => {
      const original = originalCanvases[index];
      if (original?.width && original.height) canvas.getContext("2d")?.drawImage(original, 0, 0);
    });
    const sidebar = root.querySelector('[data-testid="riasec-report-sidebar"]');
    const grid = root.querySelector<HTMLElement>('[data-testid="riasec-deep-report"]');
    if (sidebar && grid) {
      const insight = sidebar.querySelector('[data-testid="riasec-dimension-insight"]');
      if (insight) grid.firstElementChild?.firstElementChild?.after(insight);
      sidebar.remove();
      grid.style.gridTemplateColumns = "minmax(0, 1fr)";
    }
    root.querySelectorAll(excluded).forEach(element => element.remove());
    root.querySelectorAll("details").forEach(details => { details.open = true; });
    let branch: HTMLElement = root;
    for (let ancestor = source.parentElement; ancestor && ancestor !== document.body; ancestor = ancestor.parentElement) {
      const wrapper = printDocument.importNode(ancestor, false);
      wrapper.append(branch);
      branch = wrapper;
    }
    printDocument.body.append(branch);
    const width = Math.ceil(root.getBoundingClientRect().width);
    if (width < 200) throw new Error("REPORT_CAPTURE_SIZE");
    await printDocument.fonts.ready;
    await Promise.all(Array.from(root.querySelectorAll("img"), async image => {
      if (image.getClientRects().length > 0) {
        image.loading = "eager";
        await image.decode();
        if (!image.naturalWidth) throw new Error("REPORT_IMAGE_UNAVAILABLE");
      }
    }));

    const height = Math.ceil(root.getBoundingClientRect().height);
    if (height < 100 || height > 36_000) throw new Error("REPORT_CAPTURE_SIZE");
    const pixelRatio = Math.min(2, 16_384 / height, Math.sqrt(15_000_000 / (height * width)));
    const rows = textRows(root);
    const image = await toCanvas(root, {
      width, height, pixelRatio, backgroundColor: "#ffffff", includeQueryParams: true,
      preferredFontFormat: "woff2",
    });
    return { image, rows, scale: image.height / height };
  } finally {
    frame.remove();
  }
}

export async function downloadReportImageA4(root: HTMLElement, filename: string, authorize: () => Promise<boolean>) {
  if (!await authorize()) throw new Error("REPORT_DOWNLOAD_DENIED");
  const { image, rows, scale } = await captureReport(root);
  const pdf = await PDFDocument.create();
  pdf.setCreator("FermatMind");
  pdf.setSubject("FermatMind report image A4 v1");
  const sheet = document.createElement("canvas");
  sheet.width = image.width;
  try {
    for (const { start, end } of pageCuts(image, rows, scale)) {
      sheet.height = end - start;
      const canvas = sheet.getContext("2d");
      if (!canvas) throw new Error("REPORT_CANVAS_UNAVAILABLE");
      canvas.drawImage(image, 0, start, sheet.width, sheet.height, 0, 0, sheet.width, sheet.height);
      const picture = await pdf.embedPng(sheet.toDataURL("image/png"));
      const height = sheet.height * printableWidth / sheet.width;
      pdf.addPage([...A4]).drawImage(picture, { x: margin, y: A4[1] - margin - height, width: printableWidth, height });
    }
    const bytes = new Uint8Array(await pdf.save());
    if (!root.isConnected || !await authorize()) throw new Error("REPORT_DOWNLOAD_DENIED");
    await downloadResultPdf(new Blob([bytes], { type: "application/pdf" }), filename);
  } finally {
    image.width = 0;
    sheet.width = 0;
  }
}
