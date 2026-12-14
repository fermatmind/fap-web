import type { Metadata } from "next";
import { expect } from "vitest";
import { isExcludedResult } from "@/lib/seo/resultSearchPolicy";

export function expectGuideLanguages(
  metadata: Metadata,
  links: { en: string; "zh-CN": string; "x-default"?: string },
) {
  const canonical = String(metadata.alternates?.canonical);
  const urls = {
    en: links.en,
    "zh-CN": links["zh-CN"],
    "zh-TW": links["zh-CN"].replace("/zh/", "/zh-TW/"),
  };
  expect(Object.values(urls)).toContain(canonical);
  const eligible = Object.entries(urls).filter(([, url]) => !isExcludedResult(new URL(url).pathname));
  const index = eligible.some(([, url]) => url === canonical);
  expect(metadata.robots).toMatchObject({ index, follow: true });
  if (!index || eligible.length < 2) {
    expect(metadata.alternates?.languages).toBeUndefined();
    return;
  }
  const expected = Object.fromEntries(eligible);
  if (expected.en) expected["x-default"] = links["x-default"] ?? expected.en;
  expect(metadata.alternates?.languages).toEqual(expected);
}
