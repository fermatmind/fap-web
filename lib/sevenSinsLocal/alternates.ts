import { createElement as h } from "react";
import { Languages, languageTag } from "@/components/sevenSinsLocal/Languages";
import type { Metadata } from "next";
import { active, labels, objects, origin } from "./registry";
export function peers(suffix: string, enabled = active()) {
  if (!objects.includes(suffix) || !enabled.length) return undefined;
  const links: Record<string, string> = {};
  for (const lang of ["en", "zh", "zh-TW", ...enabled])
    links[languageTag(lang)] = origin + "/" + lang + suffix;
  links["x-default"] = links.en;
  return links;
}
export function withPeers(
  metadata: Metadata,
  suffix: string,
  enabled = active(),
): Metadata {
  const languages = peers(suffix, enabled);
  return languages
    ? { ...metadata, alternates: { ...metadata.alternates, languages } }
    : metadata;
}
export function languageLinks(
  lang: string,
  suffix: string,
  enabled = active(),
) {
  if (!enabled.length || !objects.includes(suffix) || !(lang in labels)) return null;
  return h(Languages, { lang: lang as keyof typeof labels, suffix, enabled });
}
