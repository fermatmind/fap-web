import copy from "./archetype-copy.zh-CN.json";

type LegacyCopy = { headline: string; subhead: string; drive_note: string; style_note: string; reality_hint: string };
type PortraitCopy = { portrait: string; tension_note: string; core_objects?: string; traits?: readonly string[] };

export function getArchetypeCopy(id: string): LegacyCopy & PortraitCopy {
  const entry = copy.entries[id as keyof typeof copy.entries];
  if (!Object.prototype.hasOwnProperty.call(copy.entries, id)) throw new Error(`Missing Career94 portrait copy: ${id}`);
  return entry;
}
