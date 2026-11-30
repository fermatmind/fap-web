export const RIC_INTEREST_PATH = "/career/interests/ric";
export const RIC_INTEREST_ARTICLE = "ric-holland-code-career-exploration";

const COMBINATION_INTEREST_DIRECTORY_CODES = [
  "icr", "ces", "scr", "cei", "cer", "cir", "ecr", "sic", "cre",
  "iec", "rac", "rce", "rcs", "sir", "cri", "eci", "sce", "sec",
] as const;

export const traditionalCombinationCodes = ["ces", "cei", "sic", "iec", "sec", "sir", "ecr"] as const;
const traditionalCombinations = new Set<string>(traditionalCombinationCodes);
export const BILINGUAL_INTEREST_DIRECTORY_CODES = COMBINATION_INTEREST_DIRECTORY_CODES.filter(
  code => !traditionalCombinations.has(code),
);
export const combinationInterestDirectoryCodes = COMBINATION_INTEREST_DIRECTORY_CODES;

const bilingualPaths = new Set<string>(BILINGUAL_INTEREST_DIRECTORY_CODES.map(code => `/career/interests/${code}`));
const traditionalPaths = new Set<string>(traditionalCombinationCodes.map(code => `/career/interests/${code}`));

export function isTraditionalCombinationInterestPath(path: string): boolean {
  return traditionalPaths.has(path);
}

export function isBilingualInterestDirectoryPath(path: string): boolean {
  return bilingualPaths.has(path);
}

const upgradedInterestPaths = new Set([RIC_INTEREST_PATH, "/career/interests/rci", "/career/interests/irc", "/career/interests/ecs"]);

export function hasInterestDirectory(path: string): boolean {
  return upgradedInterestPaths.has(path) || isBilingualInterestDirectoryPath(path) || isTraditionalCombinationInterestPath(path);
}
