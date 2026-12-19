// Content never grants release. The owner opts in a reviewed locale/slug.
// The same build-time value must reach both the landing and the client runner.
const approved = new Set<string>();
export function admitted(slug: string, lang: string) {
  return process.env.NEXT_PUBLIC_ENT_ACTIVITY_PREVIEW === "1" ||
    approved.has(lang + "/" + slug);
}
