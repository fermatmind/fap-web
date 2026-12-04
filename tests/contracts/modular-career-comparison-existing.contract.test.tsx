import { legacyModularComparisonSpecs } from "@/lib/career/modularComparisons/legacy";
import { describeRegisteredComparisons } from "../fixtures/career/registeredModularComparison";

describeRegisteredComparisons(legacyModularComparisonSpecs.slice(126), true);
