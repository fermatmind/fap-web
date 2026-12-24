type Link = { label: string; href: string };
export type GalleryContent = {
  copy: Record<string, string>;
  people: string[][];
  compareData: string[][];
};
export type ProfileContent = {
  trail: Link[];
  related: Link[];
  figures: number[];
  cta: string;
  faq: string;
  answers: string[];
};
export function readingContent(input: unknown, hub: boolean) {
  if (
    !input ||
    typeof input !== "object" ||
    !("version" in input) ||
    input.version !== 1
  )
    return;
  const data = input as Record<string, unknown>;
  const label = (x: unknown) => typeof x === "string";
  const links = (v: unknown) =>
    Array.isArray(v) &&
    v.every(
      (x) =>
        x &&
        label(x.label) &&
        label(x.href) &&
        (!x.href || /^\/(zh|zh-TW|en)\/personality(?:\/|$)/.test(x.href)),
    );
  const rows = (v: unknown) =>
    Array.isArray(v) &&
    v.length === 10 &&
    v.every((row) => Array.isArray(row) && row.every(label));
  if (
    hub &&
    data.copy &&
    typeof data.copy === "object" &&
    Object.values(data.copy).every(label) &&
    rows(data.people) &&
    rows(data.compareData)
  )
    return data as GalleryContent;
  if (
    !hub &&
    links(data.trail) &&
    links(data.related) &&
    Array.isArray(data.figures) &&
    data.figures.every((n) => Number.isInteger(n) && n >= 1 && n <= 9) &&
    label(data.cta) &&
    label(data.faq) &&
    Array.isArray(data.answers) &&
    data.answers.every(label)
  )
    return data as ProfileContent;
}
