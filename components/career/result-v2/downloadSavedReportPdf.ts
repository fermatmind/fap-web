import fontkit from "@pdf-lib/fontkit";
import { PDFDocument, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import { reportChrome, type Career94ReportLocale } from "@/content/career94/report-copy";

type Line = { text: string; heading: number };

const headings = new Map(["H1", "H2", "H3", "H4", "H5"].map((tag, index) => [tag, index + 1]));
const blocks = new Set(["ARTICLE", "ASIDE", "DD", "DIV", "DL", "DT", "FOOTER", "HEADER", "LI", "OL", "P", "SECTION", "SMALL", "UL"]);
const A4 = [595.28, 841.89] as const;
const margin = 46;
const bottom = 55;
const pdfFont = { zh: "sc", "zh-TW": "tc", en: "en" } as const;

function collect(root: HTMLElement): Line[] {
  const lines: Line[] = [];
  let pending: string[] = [];
  const flush = () => {
    const text = pending.join(" ").replace(/\s+/gu, " ").trim();
    if (text) lines.push({ text, heading: 0 });
    pending = [];
  };
  function visit(node: Node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent?.trim();
      if (text) pending.push(text);
      return;
    }
    if (!(node instanceof Element) || node.matches("button, svg, canvas, dialog, img, script, style, [role=status], [hidden], [aria-hidden=true], [data-pdf-exclude]")) return;
    const heading = headings.get(node.tagName);
    if (heading) {
      flush();
      const text = node.textContent?.trim();
      if (text) lines.push({ text, heading });
      return;
    }
    if (node instanceof HTMLAnchorElement) {
      flush();
      const url = new URL(node.getAttribute("href") ?? "", "https://www.fermatmind.com");
      const text = node.textContent?.replace(/\s*↗\s*$/u, "").trim();
      if (text && url.protocol === "https:") lines.push({ text: `${text} · ${url.href}`, heading: 0 });
      return;
    }
    const separate = blocks.has(node.tagName);
    if (separate) flush();
    for (const child of node.childNodes) visit(child);
    if (separate) flush();
  }
  for (const section of root.querySelectorAll(":scope > section[id^=chapter-]")) visit(section);
  flush();
  if (root.querySelectorAll(":scope > section[id^=chapter-]").length !== 8 || !lines.some(line => line.heading === 1)) {
    throw new Error("INCOMPLETE_REPORT");
  }
  return lines;
}

function wrap(text: string, font: PDFFont, size: number) {
  const availableWidth = A4[0] - margin * 2;
  const rows: string[] = [];
  let row = "";
  for (const token of text.match(/[（【「『《〈]?\p{Script=Han}[、。，？！；：）】」』》〉]*|[^\s\p{Script=Han}]+|\s+/gu) ?? []) {
    if (font.widthOfTextAtSize(row + token, size) <= availableWidth) {
      row += token;
      continue;
    }
    if (row.trim()) rows.push(row.trim());
    row = "";
    for (const char of token.trimStart()) {
      if (font.widthOfTextAtSize(row + char, size) > availableWidth) {
        rows.push(row);
        row = "";
      }
      row += char;
    }
  }
  if (row.trim()) rows.push(row.trim());
  return rows;
}

export async function downloadSavedReportPdf(root: HTMLElement, locale: Career94ReportLocale) {
  const lines = collect(root);
  const response = await fetch(`/fonts/career94/${pdfFont[locale]}.ttf`);
  if (!response.ok) throw new Error("REPORT_FONT_UNAVAILABLE");

  const document = await PDFDocument.create();
  document.registerFontkit(fontkit);
  document.setTitle(reportChrome[locale].title);
  document.setLanguage(reportChrome[locale].language);
  document.setCreator("FermatMind");
  const font = await document.embedFont(await response.arrayBuffer());
  const glyphs = new Set(font.getCharacterSet());
  for (const { text } of lines) {
    if ([...text].some(char => !glyphs.has(char.codePointAt(0)!))) throw new Error("REPORT_FONT_INCOMPLETE");
  }

  let page: PDFPage;
  let y = 0;
  function newPage() {
    page = document.addPage([...A4]);
    y = A4[1] - margin;
    page.drawRectangle({ x: margin, y: y + 12, height: 3, width: A4[0] - 2 * margin, color: rgb(.10, .32, .28) });
  }
  newPage();
  for (const { text, heading } of lines) {
    const size = heading === 1 ? 24 : heading === 2 ? 17 : heading ? 13 : 10.5;
    const height = size * 1.55;
    const rows = wrap(text, font, size);
    if (heading && y - rows.length * height - 32 < bottom) newPage();
    if (heading) y -= 6;
    for (const row of rows) {
      if (y - height < bottom) newPage();
      page!.drawText(row, { x: margin, y: y - size, font, size, color: heading ? rgb(.08, .28, .23) : rgb(.13, .19, .17) });
      y -= height;
    }
    y -= heading ? 5 : 3;
  }
  const pages = document.getPages();
  pages.forEach((sheet, index) => {
    sheet.drawText(`${index + 1} / ${pages.length}`, { x: A4[0] - margin - 43, y: 31, font, size: 9, color: rgb(.29, .37, .34) });
  });
  const bytes = new Uint8Array(await document.save());
  if (!root.isConnected) return;
  const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
  const anchor = window.document.createElement("a");
  anchor.href = url;
  anchor.download = `FermatMind-Career94-${locale}-report.pdf`;
  window.document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
