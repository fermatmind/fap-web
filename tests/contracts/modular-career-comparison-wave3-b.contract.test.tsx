import { wave3ComparisonSpecs } from "@/lib/career/modularComparisons/wave3";
import { describeRegisteredComparisons } from "./helpers/registeredModularComparison";

describeRegisteredComparisons(wave3ComparisonSpecs.slice(126), false);
