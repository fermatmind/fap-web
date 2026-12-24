import { cache } from "react";
import { apiClient } from "@/lib/api-client";
import { PUBLIC_API_CACHE_OPTIONS } from "@/lib/publicApiCache";
import {
  encyclopediaLocales,
  type EncyclopediaLocale,
} from "@/lib/encyclopedia/registry";
import {
  atlas,
  jungDetails,
  interestPaths,
  editionFormat,
} from "@/lib/encyclopedia/atlas";
import type { EditionData } from "./Edition";

// Metadata and the reader must use the same revision within one render.
const readEdition = cache(async (locale: EncyclopediaLocale, path: string) => {
  const format = editionFormat(path);
  const family = jungDetails.has(path)
    ? "jung"
    : interestPaths.has(path)
      ? "riasec"
      : atlas[path].group;
  const key =
    family === "jung"
      ? format === "functions"
        ? "jung"
        : "jung-" + path.split("/").at(-1)!.replace("-vs-", "-")
      : format === "occupation"
        ? "riasec-" + path.split("/").at(-1)
        : path.slice("/learn/".length).replaceAll("/", "-");
  const data = await apiClient.getPublic<EditionData>(
    `/v0.5/${family}-encyclopedia/${locale}/${key}`,
    { ...PUBLIC_API_CACHE_OPTIONS, skipAuth: true, locale },
  );
  if (
    !data?.title ||
    (format === "functions" && data.psyche?.panel?.roles.length !== 12) ||
    (format === "cognitive" && (!data.psyche?.art || !data.intro?.length)) ||
    (format === "interests" && data.interest?.panels?.length !== 2) ||
    (format === "occupation" && (!data.interest?.art || !data.intro?.length)) ||
    (format === "fieldbook" && (!data.activity || !data.intro?.length)) ||
    !data.lead ||
    !data.schema ||
    !Array.isArray(data.sections) ||
    !data.sections.length ||
    !Array.isArray(data.resources) ||
    (format === "dialogue" && data.quiz?.comments?.length !== 9) ||
    (format === "gallery" && data.quiz?.timeline?.scenes.length !== 5) ||
    (format === "range" && !Array.isArray(data.stats))
  ) {
    throw new Error("Incomplete encyclopedia edition: " + locale + path);
  }
  return data;
});

export const editions: Record<string, () => Promise<EditionData>> =
  Object.fromEntries(
    [
      ...Object.entries(atlas)
        .filter(
          ([, entry]) =>
            entry.format && ["iq", "eq", "disc", "jung"].includes(entry.group),
        )
        .map(([path]) => path),
      ...interestPaths,
      ...jungDetails,
    ].flatMap((path) =>
      encyclopediaLocales.map((locale) => [
        locale + path,
        () => readEdition(locale, path),
      ]),
    ),
  );
