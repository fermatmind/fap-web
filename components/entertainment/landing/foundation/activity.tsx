import { notFound } from "next/navigation";
import { loadQuestionnaire } from "@/lib/questionnaires/loaders";
import { isQuestionnaireConfigurationValid } from "@/lib/questionnaires/scoring";
import { isBirthNumberConfigurationValid } from "@/lib/questionnaires/birthNumber";
import { isNatalChartConfigurationValid } from "@/lib/questionnaires/natalChart";
import { isDataEntryConfigurationValid } from "@/lib/questionnaires/dataEntry";
import { isImagery12ConfigurationValid } from "@/lib/questionnaires/imagery12";
import {
  prepareQuestionnaireResultReadings,
  prepareResultProfile,
} from "@/lib/questionnaires/result-content/readings";
import { QuizExample } from "./Representative";
import { pilot } from "./modes";

// Dispatch by interaction. Only the native engine receives its full configuration.
export async function activity(slug: string) {
  const spec = pilot(slug, "zh");
  const q = await loadQuestionnaire(slug);
  if (!q || !spec) notFound();
  if (spec.inline) {
    if (!isQuestionnaireConfigurationValid(q)) notFound();
    return <QuizExample quiz={q} />;
  }
  const profiles = () => q.profiles.map((p) => prepareResultProfile(slug, p));
  switch (spec.kind) {
    case "date": {
      if (!isBirthNumberConfigurationValid(q)) notFound();
      const { BirthNumberClient } = await import(
        "@/components/questionnaires/BirthNumberClient"
      );
      return (
        <QuizExample
          quiz={q}
          operation={
            <BirthNumberClient
              locale="zh"
              quiz={q}
              readingProfiles={q.profiles.map((p) => ({
                ...p,
                ...prepareResultProfile(slug, p),
              }))}
            />
          }
        />
      );
    }
    case "chart": {
      if (!isNatalChartConfigurationValid(q)) notFound();
      const { NatalChartClient } = await import(
        "@/components/questionnaires/NatalChartClient"
      );
      return (
        <QuizExample
          quiz={q}
          operation={
            <NatalChartClient
              locale="zh"
              quiz={q}
              readingProfiles={q.profiles.map((p) => ({
                ...p,
                ...prepareResultProfile(slug, p),
                id: p.id,
              }))}
            />
          }
        />
      );
    }
    case "transcription": {
      if (!isDataEntryConfigurationValid(q)) notFound();
      const { DataEntryClient } = await import(
        "@/components/questionnaires/DataEntryClient"
      );
      return (
        <QuizExample
          quiz={q}
          operation={
            <DataEntryClient
              locale="zh"
              quiz={prepareQuestionnaireResultReadings(q)}
            />
          }
        />
      );
    }
    case "imagery": {
      if (!isImagery12ConfigurationValid(q)) notFound();
      const { Imagery12Client } = await import(
        "@/components/questionnaires/Imagery12Client"
      );
      return (
        <QuizExample
          quiz={q}
          operation={
            <Imagery12Client
              locale="zh"
              quiz={q}
              readingProfiles={profiles()}
            />
          }
        />
      );
    }
    default:
      notFound();
  }
}
