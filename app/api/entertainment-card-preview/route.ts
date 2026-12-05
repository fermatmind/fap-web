import { isCardSummary } from "@/lib/questionnaires/unifiedCard/scene.mjs";

const bodyLimit = 16 * 1024;
const noStore = { "Cache-Control": "no-store" };
const failure = (status: number) => new Response(null, { status, headers: noStore });

export async function POST(request: Request) {
  if (process.env.NEXT_PUBLIC_UNIFIED_CARD_PREFLIGHT !== "1") return failure(404);
  if (request.headers.get("Content-Type") !== "application/json") return failure(415);
  const configured = process.env.ENTERTAINMENT_CARD_RENDERER_ORIGIN;
  if (!configured || !/^(https:\/\/cards\.fermatmind\.com|http:\/\/127\.0\.0\.1:\d+)$/.test(configured)) return failure(503);

  const reader = request.body?.getReader();
  if (!reader) return failure(400);
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let total = 0;
  let input = "";
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > bodyLimit) {
        await reader.cancel();
        return failure(413);
      }
      input += decoder.decode(value, { stream: true });
    }
    input += decoder.decode();
    if (!isCardSummary(JSON.parse(input))) return failure(400);
  } catch {
    return failure(400);
  }

  try {
    const upstream = await fetch(`${configured}${configured.startsWith("https:") ? "/v1/card-preview" : "/v1/render"}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Origin: "https://fermatmind.com" },
      body: input,
      cache: "no-store",
      signal: request.signal,
    });
    if (!upstream.ok) return failure(upstream.status === 429 ? 429 : 503);
    const type = upstream.headers.get("Content-Type");
    if (type !== "image/png" && type !== "image/jpeg") return failure(502);
    return new Response(upstream.body, { headers: { ...noStore, "Content-Type": type } });
  } catch {
    return failure(503);
  }
}
