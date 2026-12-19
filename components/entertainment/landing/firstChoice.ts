import { admitted } from "./foundation/admission";
import { registered } from "./foundation/plan";
import { groups } from "./collection";
import { handoff } from "./handoff";

const supported = ["flower", "difficult-person-test", "moon-phase"];
export function hasInlineChoice(
  slug: string,
): slug is "flower" | "difficult-person-test" | "moon-phase" {
  return supported.includes(slug);
}
export function canResumeChoice(slug: string, lang?: string) {
  if (lang && admitted(slug, lang) && registered(slug, lang)?.inline === 1) return true;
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
// A production /take rewrite can replace the document even for a Next Link.
// Only the new collection uses this single-entry fallback after storage denial.
function collectionPath(path: string) {
  const [, lang, , , slug] = path.split("/");
  if (
    admitted(slug, lang) && registered(slug, lang)?.inline === 1 &&
    path === "/" + lang + "/tests/explore/" + slug + "/take"
  )
    return true;
  return (
    /^\/(?:en|zh|zh-TW)\/tests\/explore\/[^/]+\/take$/.test(path) &&
    !hasInlineChoice(slug) &&
    canResumeChoice(slug)
  );
}

export function stageDeniedChoice(
  path: string,
  version: string,
  q: First,
  id: string,
) {
  const index = q.options.findIndex((o) => o.id === id);
  if (
    !collectionPath(path) ||
    path !== location.pathname + "/take" ||
    index < 0
  )
    return false;
  try {
    const entFirst = {
      path,
      version,
      question: q.id,
      index,
      expires: Date.now() + 60000,
    };
    history.pushState({ entFirst, entReload: path }, "", path + "#continue");
    choice(path, version, q).clear();
    return true;
  } catch {
    return false;
  }
}

export function takeChoice(slug: string, version: string, q: First) {
  if (
    !canResumeChoice(slug, location.pathname.split("/")[1]) ||
    location.hash !== "#continue" ||
    !location.pathname.endsWith("/tests/explore/" + slug + "/take")
  )
    return;
  const { entFirst, ...state } = history.state ?? {};
  try {
    history.replaceState(state, "", location.pathname + location.search);
  } catch {
    choice(location.pathname, version, q).clear();
    return;
  }
  if (entFirst !== undefined) {
    choice(location.pathname, version, q).clear();
    const now = Date.now();
    if (
      !collectionPath(location.pathname) ||
      entFirst?.path !== location.pathname ||
      entFirst.version !== version ||
      entFirst.question !== q.id ||
      !Number.isInteger(entFirst.index) ||
      entFirst.index < 0 ||
      entFirst.index >= q.options.length ||
      !Number.isSafeInteger(entFirst.expires) ||
      entFirst.expires <= now ||
      entFirst.expires > now + 60000
    )
      return;
    return q.options[entFirst.index].id;
  }
  const [id] = choice(location.pathname, version, q).consume();
  if (q.options.some((o) => o.id === id)) return id;
}

// pushState followed by reload can leave the two entries in a single traversal
// group. Never hydrate a landing document as a runner (or the reverse).
export function watchChoiceTraversal(slug: string, runner: boolean) {
  const source = location.pathname;
  const landing = runner ? source.slice(0, -5) : source;
  const take = landing + "/take";
  if (
    !collectionPath(take) ||
    !landing.endsWith("/tests/explore/" + slug) ||
    (runner && (source !== take || history.state?.entReload !== take))
  )
    return;

  const onTraverse = (event: PopStateEvent) => {
    if (
      runner
        ? location.pathname !== landing
        : location.pathname !== take || event.state?.entReload !== take
    )
      return;
    event.stopImmediatePropagation();
    window.removeEventListener("popstate", onTraverse, true);
    location.reload();
  };
  window.addEventListener("popstate", onTraverse, true);
  return () => window.removeEventListener("popstate", onTraverse, true);
}
