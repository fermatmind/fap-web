import type { Drill } from "./Practice";
export type Copy = Drill & {
  title: string;
  lead: string;
  scene: string;
  end: string;
  ref: string[];
  note: string;
  figure?: string;
  intro?: string;
  columns?: string[];
};
export const loaders: Record<string, () => Promise<Copy>> = {
  "zh/learn/riasec/code": () =>
    import("./copy/zh/code.json").then((m) => m.default),
  "zh-TW/learn/riasec/code": () =>
    import("./copy/zh-TW/code.json").then((m) => m.default),
  "en/learn/riasec/code": () =>
    import("./copy/en/code.json").then((m) => m.default),
  "zh/learn/jung-cognitive-functions": () =>
    import("./copy/zh/jung-cognitive-functions.json").then((m) => m.default),
  "zh-TW/learn/jung-cognitive-functions": () =>
    import("./copy/zh-TW/jung-cognitive-functions.json").then((m) => m.default),
  "en/learn/jung-cognitive-functions": () =>
    import("./copy/en/jung-cognitive-functions.json").then((m) => m.default),
  "zh/personality/enneagram/compare": () =>
    import("./copy/zh/compare.json").then((m) => m.default),
  "zh-TW/personality/enneagram/compare": () =>
    import("./copy/zh-TW/compare.json").then((m) => m.default),
  "en/personality/enneagram/compare": () =>
    import("./copy/en/compare.json").then((m) => m.default),
  "zh/learn/riasec/realistic": () =>
    import("./copy/zh/realistic.json").then((m) => m.default),
  "zh-TW/learn/riasec/realistic": () =>
    import("./copy/zh-TW/realistic.json").then((m) => m.default),
  "en/learn/riasec/realistic": () =>
    import("./copy/en/realistic.json").then((m) => m.default),
  "zh/learn/riasec/investigative": () =>
    import("./copy/zh/investigative.json").then((m) => m.default),
  "zh-TW/learn/riasec/investigative": () =>
    import("./copy/zh-TW/investigative.json").then((m) => m.default),
  "en/learn/riasec/investigative": () =>
    import("./copy/en/investigative.json").then((m) => m.default),
  "zh/learn/riasec/artistic": () =>
    import("./copy/zh/artistic.json").then((m) => m.default),
  "zh-TW/learn/riasec/artistic": () =>
    import("./copy/zh-TW/artistic.json").then((m) => m.default),
  "en/learn/riasec/artistic": () =>
    import("./copy/en/artistic.json").then((m) => m.default),
  "zh/learn/riasec/social": () =>
    import("./copy/zh/social.json").then((m) => m.default),
  "zh-TW/learn/riasec/social": () =>
    import("./copy/zh-TW/social.json").then((m) => m.default),
  "en/learn/riasec/social": () =>
    import("./copy/en/social.json").then((m) => m.default),
  "zh/learn/riasec/enterprising": () =>
    import("./copy/zh/enterprising.json").then((m) => m.default),
  "zh-TW/learn/riasec/enterprising": () =>
    import("./copy/zh-TW/enterprising.json").then((m) => m.default),
  "en/learn/riasec/enterprising": () =>
    import("./copy/en/enterprising.json").then((m) => m.default),
  "zh/learn/riasec/conventional": () =>
    import("./copy/zh/conventional.json").then((m) => m.default),
  "zh-TW/learn/riasec/conventional": () =>
    import("./copy/zh-TW/conventional.json").then((m) => m.default),
  "en/learn/riasec/conventional": () =>
    import("./copy/en/conventional.json").then((m) => m.default),
  "zh/learn/jung-cognitive-functions/compare/ni-vs-ne": () =>
    import("./copy/zh/ni-vs-ne.json").then((m) => m.default),
  "zh-TW/learn/jung-cognitive-functions/compare/ni-vs-ne": () =>
    import("./copy/zh-TW/ni-vs-ne.json").then((m) => m.default),
  "en/learn/jung-cognitive-functions/compare/ni-vs-ne": () =>
    import("./copy/en/ni-vs-ne.json").then((m) => m.default),
  "zh/learn/jung-cognitive-functions/compare/si-vs-se": () =>
    import("./copy/zh/si-vs-se.json").then((m) => m.default),
  "zh-TW/learn/jung-cognitive-functions/compare/si-vs-se": () =>
    import("./copy/zh-TW/si-vs-se.json").then((m) => m.default),
  "en/learn/jung-cognitive-functions/compare/si-vs-se": () =>
    import("./copy/en/si-vs-se.json").then((m) => m.default),
  "zh/learn/jung-cognitive-functions/compare/ti-vs-te": () =>
    import("./copy/zh/ti-vs-te.json").then((m) => m.default),
  "zh-TW/learn/jung-cognitive-functions/compare/ti-vs-te": () =>
    import("./copy/zh-TW/ti-vs-te.json").then((m) => m.default),
  "en/learn/jung-cognitive-functions/compare/ti-vs-te": () =>
    import("./copy/en/ti-vs-te.json").then((m) => m.default),
  "zh/learn/jung-cognitive-functions/compare/fi-vs-fe": () =>
    import("./copy/zh/fi-vs-fe.json").then((m) => m.default),
  "zh-TW/learn/jung-cognitive-functions/compare/fi-vs-fe": () =>
    import("./copy/zh-TW/fi-vs-fe.json").then((m) => m.default),
  "en/learn/jung-cognitive-functions/compare/fi-vs-fe": () =>
    import("./copy/en/fi-vs-fe.json").then((m) => m.default),
};
