import stacks from "./cognitiveStacks.json";
export const cognitiveSlug = "jung-cognitive-functions-test";
export const cognitiveIds = [
  "ni",
  "ne",
  "ti",
  "te",
  "fi",
  "fe",
  "si",
  "se",
  ...Object.keys(stacks),
];
export const cognitivePath = (locale: string, id: string) =>
  `/${locale}/tests/${cognitiveSlug}/results/${id.toLowerCase()}`;
export function cognitiveDetail(path: string) {
  const root = "/tests/" + cognitiveSlug + "/results/";
  return (
    path.startsWith(root) && cognitiveIds.includes(path.slice(root.length))
  );
}
