import { resolveSource } from "./sources";
import { admitted } from "./admission";

export function foundationEnabled(slug: string, lang: string) {
  const source = resolveSource(slug, lang);
  if (!source) return false;
  return source === "classic" || admitted(slug, lang);
}
