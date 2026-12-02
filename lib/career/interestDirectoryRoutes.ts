export const CAREER_INTEREST_PILOTS = ["ari", "ac"] as const;

export const RIC_INTEREST_PATH = "/career/interests/ric";
export const RIC_INTEREST_ARTICLE = "ric-holland-code-career-exploration";

export const traditionalCombinationCodes = [
  "icr", "ces", "scr", "cei", "cer", "cir", "ecr", "sic", "cre",
  "iec", "rac", "rce", "rcs", "sir", "cri", "eci", "sce", "sec",
] as const;

const traditionalPaths = new Set<string>(traditionalCombinationCodes.map(code => `/career/interests/${code}`));

export function isTraditionalCombinationInterestPath(path: string): boolean {
  return traditionalPaths.has(path);
}

const upgradedInterestPaths = new Set([RIC_INTEREST_PATH, "/career/interests/rci", "/career/interests/irc", "/career/interests/ecs"]);

export function hasInterestDirectory(path: string): boolean {
  return upgradedInterestPaths.has(path) || isTraditionalCombinationInterestPath(path);
}
