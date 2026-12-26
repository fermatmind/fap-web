import type { AssessmentRelease } from "./assessmentRelease";

export type FormCopy = {
  release: AssessmentRelease;
  strings: Readonly<Record<string, string>>;
  progress: string;
};

export function formText(copy: FormCopy, source: string) {
  const value = copy.strings[source];
  if (typeof value !== "string" || !value.trim()) throw new Error("MISSING_FORM_COPY");
  return value;
}

export function progressText(copy: FormCopy, current: number) {
  return copy.progress.replace("{current}", String(current)).replace("{total}", String(copy.release.count));
}

export function formDraftKey(base: string, release: AssessmentRelease) {
  return [base,release.locale,release.form,release.revision,release.questions,release.scoring,release.result]
    .map(encodeURIComponent).join(":");
}

export function selectStandalone(keys:readonly string[],storage:Storage){
  const saved=keys.flatMap((key,index)=>storage.getItem(key)===null?[]:[index]);
  if(saved.length>1)throw new Error("AMBIGUOUS_DRAFT");
  return saved[0]??0;
}
