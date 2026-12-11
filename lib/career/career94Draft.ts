import type { Career94Answer } from "./career94FirstQuestion";

export const career94DraftKey = "fermat-career-assessment/career_v1";

type FirstAnswer = { id: string; answer: Career94Answer };
let firstAnswer: FirstAnswer | undefined;

export function handoffCareer94FirstAnswer(id: string, answer: Career94Answer) {
  firstAnswer = { id, answer };
}

export function consumeCareer94FirstAnswer() {
  const pending = firstAnswer;
  firstAnswer = undefined;
  return pending;
}

export function saveCareer94Draft(answers: Record<string, Career94Answer>, index: number) {
  try {
    sessionStorage.setItem(career94DraftKey, JSON.stringify({ answers, index }));
  } catch {
    // The questionnaire can continue with its in-memory state.
  }
}

export function hasCareer94Draft() {
  try {
    const draft = JSON.parse(sessionStorage.getItem(career94DraftKey) ?? "null");
    return Object.keys(draft?.answers ?? {}).length > 0;
  } catch {
    return false;
  }
}
