import type { DisplayLocale } from "@/lib/i18n/locales";
import { BIG_FIVE_PUBLIC_ROUTE_ENTRIES } from "../bigFivePublicRoutes";
import structure from "./structure.json";
import zh from "./zh.json";
import tw from "./zh-TW.json";
import en from "./en.json";

const languages = { zh, "zh-TW": tw, en } satisfies Record<
  DisplayLocale,
  typeof zh
>;
const paths = new Map(
  BIG_FIVE_PUBLIC_ROUTE_ENTRIES.map((entry) => [entry.code, entry.pathSuffix]),
);
const citations = [
  ["[1]　Johnson · 2014", "https://doi.org/10.1016/j.jrp.2014.05.003"],
  ["[2]　Soto · 2019", "https://pubmed.ncbi.nlm.nih.gov/30950321/"],
];
export function traitDirectory(locale: DisplayLocale) {
  const copy = languages[locale];
  const home = "/" + locale + "/personality/big-five";
  function href(code: string) {
    const suffix = paths.get(code);
    if (suffix === undefined) throw Error("Unknown trait route " + code);
    return home + suffix;
  }
  return {
    ...copy,
    traditional: "/zh-TW/personality/big-five",
    root: "/" + locale,
    home,
    index: href("facets"),
    image: "/images/big-five/overview-character.webp",
    references: citations.map(([label, url], i) => ({
      label,
      url,
      title: copy.sources[i],
    })),
    questions: copy.faq.map(([question, answer, link], i) => ({
      question,
      answer,
      link,
      target: ["", "O", "C"][i],
    })),
    groups: structure.map(({ id, code, positions, facets }, i) => {
      const domain = copy.domains[i];
      return {
        ...domain,
        id,
        href: href(code),
        term: code[0].toUpperCase() + code.slice(1),
        image:
          "/images/big-five/" +
          (code === "neuroticism" ? "emotionality" : code) +
          "-character.webp",
        bands: ["low", "mid", "high"].map((band, j) => ({
          label: copy.levels[j + 1],
          href: href(code + "-" + band),
          example: domain.examples[j],
        })),
        entries: facets.map((facet, j) => ({
          key: id + (j + 1),
          href: href(facet),
          label: domain.items[j][0],
          prompt: domain.items[j][1],
          position: positions[j],
          level: copy.levels[positions[j] + 1],
        })),
      };
    }),
  };
}

/** Use the gallery only when every directory destination is backed by the localized CMS asset. */
export function resolveDirectory(
  locale: DisplayLocale,
  links: readonly { href: string }[],
) {
  const destinations = new Set(links.map((x) => x.href));
  const directory = traitDirectory(locale);
  return [directory.index, ...directory.groups.map((g) => g.href)].every(
    (href) => destinations.has(href),
  )
    ? directory
    : null;
}
