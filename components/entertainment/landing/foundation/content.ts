import zh from "./copy/zh.json";
import { pilot } from "./modes";

// A variant can serve many products. Never use the copy of another product as a fallback.
export function contentFor(slug: string, locale: string) {
  const spec = pilot(slug, locale);
  if (!spec || !Object.hasOwn(zh, slug))
    throw Error(slug + "/" + locale + "/missing copy");
  const record = zh[slug as keyof typeof zh];
  const {
    prompt,
    action,
    facts,
    steps,
    samples,
    topics,
    reading,
    highlight,
    cover,
    scene,
    example,
  } = record;
  if (
    topics.length !== 4 ||
    reading.length !== 3 ||
    [...topics, ...reading].some((x) => x.length !== 2) ||
    !cover.startsWith("/images/") ||
    prompt.split(highlight).length !== 2 ||
    highlight === prompt ||
    steps.length !== 3 ||
    samples.length !== 3 ||
    samples.some((x) => x.length !== 3) ||
    new Set(samples.map((x) => x[0])).size !== 3 ||
    ![
      record.lead,
      record.tip,
      highlight,
      scene,
      example,
      ...topics.flat(),
      ...reading.flat(),
      prompt,
      action,
      facts,
      ...steps,
      ...samples.flat(),
    ].every((x) => typeof x === "string" && x.trim())
  )
    throw Error(slug + "/invalid copy");
  // Question count is owned by the engine, not the translated string.
  if (spec.count > 0 && !facts.startsWith(spec.count + " "))
    throw Error(slug + "/count mismatch");
  return record;
}
