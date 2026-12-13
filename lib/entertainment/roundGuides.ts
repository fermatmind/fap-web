export const paths = [
  "reaction-time-test/devices",
  "cps-test/peak-vs-average",
  "would-you-rather/with-friends",
  "autobattler-playstyle-quiz/styles",
]
  .flatMap((pair) => [pair, pair.split("/")[0] + "/guide"])
  .map((pair) => "/tests/explore/" + pair);
export function roundGuide(path: string) {
  return paths.includes(
    path
      .replace(/^\/(en|zh|zh-TW)\//, "/")
      .replace("/tests/play/", "/tests/explore/")
      .replace(/\/$/, ""),
  );
}
