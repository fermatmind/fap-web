import type { NextRequest } from "next/server";
import { renderPreviewPdf } from "@/app/(localized)/[locale]/career/assessment/preview-v2/renderPreviewPdf";

export const runtime = "nodejs";

export function GET(request: NextRequest) {
  return renderPreviewPdf(request, "zh-TW");
}
