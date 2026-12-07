const PROFILE_ROUTES: ReadonlySet<string> = new Set([
  "/zh/personality/intj",
  "/zh-TW/personality/intj",
  "/en/personality/intj",
]);

const COMPARISON_ROUTES: ReadonlySet<string> = new Set([
  "/zh/personality/intp-a-vs-intp-t",
  "/zh-TW/personality/intp-a-vs-intp-t",
  "/en/personality/intp-a-vs-intp-t",
]);

export function usesMbtiRichReader(path: string, kind: "profile" | "comparison"): boolean {
  return (kind === "profile" ? PROFILE_ROUTES : COMPARISON_ROUTES).has(path);
}
