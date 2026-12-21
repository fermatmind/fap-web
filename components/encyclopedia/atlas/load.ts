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
  "zh/learn/disc": () => import("./copy/zh/disc.json").then((m) => m.default),
  "zh-TW/learn/disc": () =>
    import("./copy/zh-TW/disc.json").then((m) => m.default),
  "en/learn/disc": () => import("./copy/en/disc.json").then((m) => m.default),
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
  "zh/learn/iq-scale": () =>
    import("./copy/zh/iq-scale.json").then((m) => m.default),
  "zh-TW/learn/iq-scale": () =>
    import("./copy/zh-TW/iq-scale.json").then((m) => m.default),
  "en/learn/iq-scale": () =>
    import("./copy/en/iq-scale.json").then((m) => m.default),
  "zh/learn/eq": () => import("./copy/zh/eq.json").then((m) => m.default),
  "zh-TW/learn/eq": () => import("./copy/zh-TW/eq.json").then((m) => m.default),
  "en/learn/eq": () => import("./copy/en/eq.json").then((m) => m.default),
  "zh/learn/disc/d": () => import("./copy/zh/d.json").then((m) => m.default),
  "zh-TW/learn/disc/d": () =>
    import("./copy/zh-TW/d.json").then((m) => m.default),
  "en/learn/disc/d": () => import("./copy/en/d.json").then((m) => m.default),
  "zh/learn/disc/i": () => import("./copy/zh/i.json").then((m) => m.default),
  "zh-TW/learn/disc/i": () =>
    import("./copy/zh-TW/i.json").then((m) => m.default),
  "en/learn/disc/i": () => import("./copy/en/i.json").then((m) => m.default),
  "zh/learn/disc/s": () => import("./copy/zh/s.json").then((m) => m.default),
  "zh-TW/learn/disc/s": () =>
    import("./copy/zh-TW/s.json").then((m) => m.default),
  "en/learn/disc/s": () => import("./copy/en/s.json").then((m) => m.default),
  "zh/learn/disc/c": () => import("./copy/zh/c.json").then((m) => m.default),
  "zh-TW/learn/disc/c": () =>
    import("./copy/zh-TW/c.json").then((m) => m.default),
  "en/learn/disc/c": () => import("./copy/en/c.json").then((m) => m.default),
  "zh/learn/disc/legend": () =>
    import("./copy/zh/legend.json").then((m) => m.default),
  "zh-TW/learn/disc/legend": () =>
    import("./copy/zh-TW/legend.json").then((m) => m.default),
  "en/learn/disc/legend": () =>
    import("./copy/en/legend.json").then((m) => m.default),
  "zh/learn/disc/profile": () =>
    import("./copy/zh/profile.json").then((m) => m.default),
  "zh-TW/learn/disc/profile": () =>
    import("./copy/zh-TW/profile.json").then((m) => m.default),
  "en/learn/disc/profile": () =>
    import("./copy/en/profile.json").then((m) => m.default),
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
  "zh/learn/iq-tasks": () =>
    import("./copy/zh/iq-tasks.json").then((m) => m.default),
  "zh-TW/learn/iq-tasks": () =>
    import("./copy/zh-TW/iq-tasks.json").then((m) => m.default),
  "en/learn/iq-tasks": () =>
    import("./copy/en/iq-tasks.json").then((m) => m.default),
  "zh/learn/eq/self-awareness": () =>
    import("./copy/zh/self-awareness.json").then((m) => m.default),
  "zh-TW/learn/eq/self-awareness": () =>
    import("./copy/zh-TW/self-awareness.json").then((m) => m.default),
  "en/learn/eq/self-awareness": () =>
    import("./copy/en/self-awareness.json").then((m) => m.default),
  "zh/learn/eq/regulation": () =>
    import("./copy/zh/regulation.json").then((m) => m.default),
  "zh-TW/learn/eq/regulation": () =>
    import("./copy/zh-TW/regulation.json").then((m) => m.default),
  "en/learn/eq/regulation": () =>
    import("./copy/en/regulation.json").then((m) => m.default),
  "zh/learn/eq/empathy": () =>
    import("./copy/zh/empathy.json").then((m) => m.default),
  "zh-TW/learn/eq/empathy": () =>
    import("./copy/zh-TW/empathy.json").then((m) => m.default),
  "en/learn/eq/empathy": () =>
    import("./copy/en/empathy.json").then((m) => m.default),
  "zh/learn/eq/relationship-management": () =>
    import("./copy/zh/relationship-management.json").then((m) => m.default),
  "zh-TW/learn/eq/relationship-management": () =>
    import("./copy/zh-TW/relationship-management.json").then((m) => m.default),
  "en/learn/eq/relationship-management": () =>
    import("./copy/en/relationship-management.json").then((m) => m.default),
};
