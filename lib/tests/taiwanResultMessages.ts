type Copy = (text: string) => string;
export const unavailableCopy = "繁體內容暫時無法載入，請重新整理後再試。";

export function resultMessages(payload: unknown): Record<string, string> | null {
  if (!payload || typeof payload !== "object" || !("result_copy_zh_tw_v1" in payload)) return null;
  const value = payload.result_copy_zh_tw_v1;
  return value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, string> : {};
}

// Use entire authored messages only. Never transliterate unknown text or expose the source.
export async function loadResultMessages(messages: Record<string, string>): Promise<Copy> {
  const local: Record<string, string> = await import("./result-ui.zh-TW.json").then(module => module.default, () => ({}));
  const targets = new Set([...Object.values(local), ...Object.values(messages)]);
  const lookup = (source: string) => {
    if (!/\p{Script=Han}/u.test(source)) return source;
    const value = messages[source] ?? local[source];
    if (typeof value === "string" && value.trim()) return value;
    return targets.has(source) ? source : null;
  };
  return (source: string) => {
    const exact = lookup(source);
    if (exact !== null) return exact;
    // Numeric values, codes and separators are inserted between translated labels.
    const parts = source.split(/(\s*·\s*|\d+(?:\.\d+)?%?|\n)/u).map(lookup);
    return parts.includes(null) ? unavailableCopy : parts.join("");
  };
}
