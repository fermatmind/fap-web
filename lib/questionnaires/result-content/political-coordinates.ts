import content from "./political-coordinates.json";
import type { QuestionnaireProfile, QuestionnaireSection } from "../types";

export function politicalCoordinatesResultProfile(profile: QuestionnaireProfile): QuestionnaireProfile {
  if (!Object.hasOwn(content, profile.id)) return profile;
  const additions: QuestionnaireSection[] = content[profile.id as keyof typeof content];
  return { ...profile, sections: profile.sections.map(section => {
    const addition = additions.find(item => item.id === section.id);
    return addition ? { ...section, paragraphs: [...section.paragraphs, ...addition.paragraphs] } : section;
  }) };
}
