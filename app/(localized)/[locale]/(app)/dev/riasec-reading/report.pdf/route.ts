import type { NextRequest } from "next/server";
import { downloadLocalReportA4 } from "@/lib/result-export/localReportA4";

export const runtime = "nodejs";

export async function GET(request: NextRequest, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "zh" && locale !== "en") return new Response(null, { status: 404 });
  return downloadLocalReportA4(request, locale, "riasec");
}
