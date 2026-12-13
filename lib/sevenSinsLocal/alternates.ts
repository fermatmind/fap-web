import { createElement as h } from "react";
import type { Metadata } from "next";
import { active, labels, objects, origin } from "./registry";
export function peers(suffix: string, enabled = active()) {
  if (!objects.includes(suffix) || !enabled.length) return undefined;
  const links: Record<string, string> = {};
  for (const lang of ["en", "zh", "zh-TW", ...enabled])
    links[lang === "zh" ? "zh-CN" : lang] = origin + "/" + lang + suffix;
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
  if (!enabled.length || !objects.includes(suffix)) return null;
  return h(
    "nav",
    {
      "aria-label": "FermatMind · 🌐",
      style: {
        display: "flex",
        gap: "4px 16px",
        flexWrap: "wrap",
        paddingBlock: "12px",
        justifyContent: "center",
      },
    },
    (["en", "zh", "zh-TW", ...enabled] as (keyof typeof labels)[]).map((l) =>
      h(
        "a",
        {
          key: l,
          lang: l === "zh" ? "zh-CN" : l,
          href: "/" + l + suffix,
          "aria-current": lang === l ? "page" : undefined,
          style: {
            fontWeight: lang === l ? 700 : 400,
            textDecoration: lang === l ? "none" : "underline",
            paddingBlock: 8,
          },
        },
        labels[l],
      ),
    ),
  );
}
