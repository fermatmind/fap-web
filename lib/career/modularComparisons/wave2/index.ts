import type { ModularComparisonSpec } from "../../modularComparison";
import { wave2Batch01 } from "./batch01";
import { wave2Batch02 } from "./batch02";
import { wave2Batch03 } from "./batch03";
import { wave2Batch04 } from "./batch04";
import { wave2Batch05 } from "./batch05";
import { wave2Batch06 } from "./batch06";
import { wave2Batch07 } from "./batch07";
import { wave2Batch08 } from "./batch08";
import { wave2Batch09 } from "./batch09";
import { wave2Batch10 } from "./batch10";
import { wave2Batch11 } from "./batch11";
import { wave2Batch12 } from "./batch12";
import { wave2Batch13 } from "./batch13";
import { wave2Batch14 } from "./batch14";

const authoredWave2Specs: readonly ModularComparisonSpec[] = [
  ...wave2Batch01,
  ...wave2Batch02,
  ...wave2Batch03,
  ...wave2Batch04,
  ...wave2Batch05,
  ...wave2Batch06,
  ...wave2Batch07,
  ...wave2Batch08,
  ...wave2Batch09,
  ...wave2Batch10,
  ...wave2Batch11,
  ...wave2Batch12,
  ...wave2Batch13,
  ...wave2Batch14,
];

export const wave2ComparisonSpecs: readonly ModularComparisonSpec[] =
  authoredWave2Specs.map((spec) => ({
    ...spec,
    desktopExercise: { ...spec.desktopExercise, collapseAnswersInitially: true },
  }));
