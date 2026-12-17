import landing1 from "@/content/tests/landing-copy/career94/zh.json";
export const axisLabels = {
  R: [landing1["career94Flagship.heroSample.axisLabels.R.0"], landing1["career94Flagship.heroSample.axisLabels.R.1"]],
  I: [landing1["career94Flagship.heroSample.axisLabels.I.0"], landing1["career94Flagship.heroSample.axisLabels.I.1"]],
  A: [landing1["career94Flagship.heroSample.axisLabels.A.0"], landing1["career94Flagship.heroSample.axisLabels.A.1"]],
  S: [landing1["career94Flagship.heroSample.axisLabels.S.0"], landing1["career94Flagship.heroSample.axisLabels.S.1"]],
  E: [landing1["career94Flagship.heroSample.axisLabels.E.0"], landing1["career94Flagship.heroSample.axisLabels.E.1"]],
  C: [landing1["career94Flagship.heroSample.axisLabels.C.0"], landing1["career94Flagship.heroSample.axisLabels.C.1"]],
} as const;

export const samples = [
  {
    label: landing1["career94Flagship.heroSample.samples.0.label"],
    interest: landing1["career94Flagship.heroSample.samples.0.interest"],
    scores: [["I", 93], ["R", 82], ["C", 71], ["A", 61], ["E", 46], ["S", 39]],
    candidates: [[landing1["career94Flagship.heroSample.samples.0.candidates.0.0"], landing1["career94Flagship.heroSample.samples.0.candidates.0.1"]], [landing1["career94Flagship.heroSample.samples.0.candidates.1.0"], landing1["career94Flagship.heroSample.samples.0.candidates.1.1"]]],
    style: [landing1.sampleStyle0[0], landing1.sampleStyle0[1]],
    conditions: [landing1["career94Flagship.heroSample.samples.0.conditions.0"], landing1["career94Flagship.heroSample.samples.0.conditions.1"]],
  },
  {
    label: landing1["career94Flagship.heroSample.samples.1.label"],
    interest: landing1["career94Flagship.heroSample.samples.1.interest"],
    scores: [["E", 93], ["S", 86], ["C", 75], ["I", 57], ["A", 46], ["R", 39]],
    candidates: [[landing1["career94Flagship.heroSample.samples.1.candidates.0.0"], landing1["career94Flagship.heroSample.samples.1.candidates.0.1"]], [landing1["career94Flagship.heroSample.samples.1.candidates.1.0"], landing1["career94Flagship.heroSample.samples.1.candidates.1.1"]]],
    style: [landing1.sampleStyle1[0], landing1.sampleStyle1[1]],
    conditions: [landing1["career94Flagship.heroSample.samples.1.conditions.0"], landing1["career94Flagship.heroSample.samples.1.conditions.1"]],
  },
  {
    label: landing1["career94Flagship.heroSample.samples.2.label"],
    interest: landing1["career94Flagship.heroSample.samples.2.interest"],
    scores: [["A", 93], ["I", 86], ["R", 75], ["E", 54], ["S", 46], ["C", 39]],
    candidates: [[landing1["career94Flagship.heroSample.samples.2.candidates.0.0"], landing1["career94Flagship.heroSample.samples.2.candidates.0.1"]], [landing1["career94Flagship.heroSample.samples.2.candidates.1.0"], landing1["career94Flagship.heroSample.samples.2.candidates.1.1"]]],
    style: [landing1.sampleStyle2[0], landing1.sampleStyle2[1]],
    conditions: [landing1["career94Flagship.heroSample.samples.2.conditions.0"], landing1["career94Flagship.heroSample.samples.2.conditions.1"]],
  },
] as const;

export const zhHeroSample = {
  locale: "zh", axisLabels, samples,
  labels: {
    title: landing1["career94Flagship.heroSample.labels.title"],
    switcher: landing1["career94Flagship.heroSample.labels.switcher"],
    interest: landing1["career94Flagship.heroSample.labels.interest"],
    code: landing1.codeLabel,
    fiction: landing1["career94Flagship.heroSample.labels.fiction"],
    free: landing1["career94Flagship.heroSample.labels.free"],
    candidates: landing1["career94Flagship.heroSample.labels.candidates"],
    top: landing1["career94Flagship.heroSample.labels.top"],
    remaining: landing1["career94Flagship.heroSample.labels.remaining"],
    deep: landing1["career94Flagship.heroSample.labels.deep"],
    filter: landing1["career94Flagship.heroSample.labels.filter"],
    style: landing1.workStyle,
    conditions: landing1["career94Flagship.heroSample.labels.conditions"],
  },
} as const;
