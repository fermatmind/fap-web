import { listModularComparisonSpecs } from "@/lib/career/modularComparisons";
import { wave3ComparisonSpecs } from "@/lib/career/modularComparisons/wave3";
import { describeRegisteredComparisons } from "../fixtures/career/registeredModularComparison";

describeRegisteredComparisons(listModularComparisonSpecs().filter(spec => !wave3ComparisonSpecs.includes(spec)).slice(126), true);
