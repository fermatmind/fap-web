import copy from "./report-chapters.zh-CN.json";

type ArchetypeId = keyof typeof copy.entries;

export function getReportChapterCopy(id: string) {
  if (!Object.prototype.hasOwnProperty.call(copy.entries, id)) throw new Error(`Missing Career94 chapter copy: ${id}`);
  return copy.entries[id as ArchetypeId];
}

export const protectedChapterCopy = copy.protected;
