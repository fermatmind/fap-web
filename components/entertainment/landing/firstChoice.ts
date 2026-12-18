import { groups } from "./collection";
import { handoff } from "./handoff";

const supported = ["flower", "difficult-person-test", "moon-phase"];
export function hasInlineChoice(
  slug: string,
): slug is "flower" | "difficult-person-test" | "moon-phase" {
  return supported.includes(slug);
}
export function canResumeChoice(slug: string) {
  // Native comparison, ink and colour controls cannot consume a text choice.
  if (
    ["connection-ideals", "inkblot-personality-quiz", "color-season"].includes(
      slug,
    )
  )
    return false;
  return (
    hasInlineChoice(slug) ||
    groups.portrait.some((s) => s === slug) ||
    groups.character.some((s) => s === slug) ||
    groups.archetype.some((s) => s === slug)
  );
}
type First = { id: string; options: readonly { id: string }[] };
let pending: ReturnType<typeof handoff> | undefined;
let active: string | undefined;
function choice(path: string, version: string, q: First) {
  const scope = path + ":" + version + ":" + q.id;
  if (active !== scope || !pending) {
    active = scope;
    pending = handoff(
      "quiz",
      scope,
      (a) => a.length === 1 && q.options.some((o) => o.id === a[0]),
      60000,
    );
  }
  return pending;
}
export function saveChoice(
  path: string,
  version: string,
  q: First,
  value: string,
) {
  return choice(path, version, q).save([value]);
}
export function takeChoice(slug: string, version: string, q: First) {
  if (
    !canResumeChoice(slug) ||
    location.hash !== "#continue" ||
    !location.pathname.endsWith("/tests/explore/" + slug + "/take")
  )
    return;
  history.replaceState(history.state, "", location.pathname + location.search);
  const [id] = choice(location.pathname, version, q).consume();
  if (q.options.some((o) => o.id === id)) return id;
}
