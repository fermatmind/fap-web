import profiles from "./editorialGuides.json";

// Explicit public guide selection. Newly added profiles keep their original layout.
const selected = new Map<string, readonly string[]>(Object.entries(profiles));

export function usesEditorialGuide(locale: string, slug: string, profile: string) {
  return (locale === "en" || locale === "zh") && selected.get(slug)?.includes(profile) === true;
}
