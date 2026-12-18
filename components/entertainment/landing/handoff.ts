import type { EntryKind } from "./registry";
export type Draft = { scope: string; answers: string[]; expires: number };
export interface StartHandoffAdapter {
  kind: EntryKind;
  save(answers: string[]): boolean;
  size(): number;
  consume(): string[];
  clear(): void;
}
export function handoff(
  kind: EntryKind,
  scope: string,
  valid: (answers: string[]) => boolean,
  ttl = 3600000,
): StartHandoffAdapter {
  const key = "ent.start.v1:" + scope;
  let memory: Draft | undefined;
  function clear() {
    memory = undefined;
    try {
      sessionStorage.removeItem(key);
    } catch {
      /* denied */
    }
  }
  function read() {
    let value = memory;
    try {
      if (!value) value = JSON.parse(sessionStorage.getItem(key) ?? "null");
    } catch {
      /* blocked */
    }
    return value?.scope === scope &&
      value.expires > Date.now() &&
      Array.isArray(value.answers) &&
      valid(value.answers)
      ? value.answers
      : [];
  }
  return {
    kind,
    clear,
    size: () => read().length,
    save(answers) {
      if (!valid(answers)) throw Error("Invalid handoff");
      clear();
      memory = { scope, answers: [...answers], expires: Date.now() + ttl };
      try {
        sessionStorage.setItem(key, JSON.stringify(memory));
        memory = undefined;
        return true;
      } catch {
        return false;
      }
    },
    consume() {
      const answers = read();
      clear();
      return answers;
    },
  };
}
