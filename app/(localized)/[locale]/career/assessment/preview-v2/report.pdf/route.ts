import type { NextRequest } from "next/server";
import { renderPreviewPdf } from "../renderPreviewPdf";

export const runtime = "nodejs";

export async function GET(request: NextRequest, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "zh" && locale !== "en") return new Response(null, { status: 404 });
  return renderPreviewPdf(request, locale);
}
