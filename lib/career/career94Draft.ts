import type { Career94Answer } from "./career94FirstQuestion";

export const career94DraftKey = "fermat-career-assessment/career_v1";

const firstAnswerKey = `${career94DraftKey}/first-answer`;
type FirstAnswer = { id: string; answer: Career94Answer };
let firstAnswer: FirstAnswer | undefined;

export function handoffCareer94FirstAnswer(id: string, answer: Career94Answer, acrossDocument = false) {
  firstAnswer = { id, answer };
  if (acrossDocument) {
    try {
      // Keep the first answer across a full document navigation.
      sessionStorage.setItem(firstAnswerKey, JSON.stringify(firstAnswer));
    } catch {
      // Storage may be unavailable. The normal questionnaire still opens.
    }
  }
}

export function consumeCareer94FirstAnswer() {
  const pending = firstAnswer;
  firstAnswer = undefined;
  try {
    const raw = sessionStorage.getItem(firstAnswerKey);
    if (!raw) return pending;
    sessionStorage.removeItem(firstAnswerKey);
    if (pending) return pending;
    const stored: unknown = JSON.parse(raw);
    if (typeof stored === "object" && stored !== null && "id" in stored && "answer" in stored &&
      typeof stored.id === "string" && typeof stored.answer === "number" &&
      Number.isInteger(stored.answer) && stored.answer >= 1 && stored.answer <= 5) {
      return { id: stored.id, answer: stored.answer };
    }
  } catch {
    // The questionnaire validates an answer against the live question before saving it.
  }
  return pending;
}

export function saveCareer94Draft(answers: Record<string, Career94Answer>, index: number, storageKey = career94DraftKey) {
  try {
    sessionStorage.setItem(storageKey, JSON.stringify({ answers, index }));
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
