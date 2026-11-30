const attemptIdPattern = "[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}";
const attemptId = new RegExp(`^${attemptIdPattern}$`, "i");
const savedResultPath = new RegExp(`^/(?:(?:zh|zh-TW|en)/)?career/assessment/result/${attemptIdPattern}(?:/report)?/?$`, "i");

export function isSavedCareerAssessmentId(value: string) {
  return attemptId.test(value);
}

export function isSavedCareerAssessmentPath(pathname: string) {
  return savedResultPath.test(pathname);
}
