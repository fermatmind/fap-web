import { packSchema, type ContentPack } from "./assetModel";
import { isEditionTarget } from "./admission";
import english from "./copy/editions.en.json";
import traditional from "./copy/editions.zh-TW.json";
import neutral from "./copy/sharedLegacy.json";

const editions: Record<string, Record<string, unknown>> = {
  en: english,
  "zh-TW": traditional,
};

// Historical language-prefixed URLs may be reused only after visual review.
// Keep one physical file, with separate alt text in each content pack.
export function parseEdition(slug: string, lang: string, raw: unknown): ContentPack {
  const pack = packSchema.parse(raw);
  const root = "/images/entertainment/" + slug + "/";
  const reviewed: readonly string[] = Object.hasOwn(neutral, slug)
    ? neutral[slug as keyof typeof neutral] : [];
  function check(value: unknown) {
    if (!value || typeof value !== "object") return;
    for (const [key, child] of Object.entries(value)) {
      if (typeof child !== "string") check(child);
      else if (key === "src" || key === "mobile") {
        const allowed = ["shared",lang].some(folder =>
          child.startsWith(root + folder + "/") && !child.slice((root + folder + "/").length).includes("/"));
        if (!allowed && !reviewed.some(file => child === root + "zh/" + file))
          throw Error("Unreviewed artwork: " + child);
      } else if (key === "href" && !child.startsWith("/" + lang + "/"))
        throw Error("Wrong locale: " + child);
    }
  }
  check(pack);
  if (pack.samples?.length !== 4 || !pack.hero?.intro || !pack.faq)
    throw Error("Incomplete edition: " + lang + "/" + slug);
  return pack;
}

export function readEdition(slug: string, lang: string) {
  if (!isEditionTarget(slug, lang)) return;
  const data = editions[lang];
  if (Object.hasOwn(data, slug)) return parseEdition(slug, lang, data[slug]);
}
