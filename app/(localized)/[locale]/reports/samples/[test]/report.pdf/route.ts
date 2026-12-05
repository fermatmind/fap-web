import type { NextRequest } from "next/server";
import { isLocalCoreA4Sample } from "@/lib/result-export/localCoreA4Samples";
import { downloadLocalReportA4 } from "@/lib/result-export/localReportA4";

export const runtime = "nodejs";

export async function GET(request: NextRequest, { params }: { params: Promise<{ locale: string; test: string }> }) {
  const { locale, test } = await params;
  if ((locale !== "zh" && locale !== "en" && locale !== "zh-TW") || !isLocalCoreA4Sample(test)) {
    return new Response(null, { status: 404 });
  }
  return downloadLocalReportA4(request, locale, test);
}
