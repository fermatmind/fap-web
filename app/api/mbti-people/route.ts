import { getRows, historyTypes } from "@/lib/mbti/history";

export async function GET(request: Request) {
  const type = new URL(request.url).searchParams.get("type");
  if (!type || !historyTypes.includes(type))
    return Response.json([], { status: 400 });
  const lang = new URL(request.url).searchParams.get("lang");
  if (lang !== "en" && lang !== "zh" && lang !== "zh-TW")
    return Response.json([], { status: 400 });
  const rows = await getRows(lang);
  return Response.json(
    rows.filter((row) => row.type === type),
    { headers: { "Cache-Control": "private, max-age=3600" } },
  );
}
