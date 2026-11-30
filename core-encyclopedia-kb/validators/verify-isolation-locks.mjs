import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";

const base = process.argv[2] || "origin/main";
const allowed = [
  /^\.agents\/skills\/fermatmind-core-encyclopedia\//,
  /^tests\/contracts\/(?:core-encyclopedia-phase0|public-sitemap-route|personality-enneagram-authority-v2)\.contract\.test\.ts$/,
  /^core-encyclopedia-kb\//,
  /^(?:lib|components)\/encyclopedia\//,
  /^app\/sitemap-learn\.xml\/route\.ts$/,
  /^lib\/career\/(?:interestRelease(?:Codes)?|interestDirectoryRoutes)\.ts$/,
  /^lib\/i18n\/traditionalRoutes\.ts$/,
  /^tests\/contracts\/(?:career-tests-single-entry|career-tests-official-tools|riasec-growth-sprint)\.contract\.test\.tsx$/,
  /^app\/\(localized\)\/\[locale\]\/career\/tests\/page\.tsx$/,
  /^lib\/seo\/(?:publicSitemap|stagingDiscoverability|traditionalSearchMetadata)\.ts$/,
  /^components\/personality\/PublicContentAssetRenderer\.tsx$/,
  /^app\/\(localized\)\/\[locale\]\/personality\/enneagram\/\[\.\.\.slug\]\/page\.tsx$/,
  /^app\/\(traditional\)\/zh-TW\/personality\/\[framework\]\/\[\[\.\.\.slug\]\]\/page\.tsx$/,
  /^scripts\/ops\/check-mbti-pdf-print-asset-hash\.mjs$/,
  /^next\.config\.mjs$/,
  /^proxy\.ts$/,
  /^app\/(?:\(localized\)\/\[locale\]|\(traditional\)\/zh-TW)\/career\/interests\/\[code\]\/page\.tsx$/,
  /^app\/(?:\(localized\)\/\[locale\]|\(traditional\)\/zh-TW)\/learn\/(?:riasec|career-planning\/career-change-risk-ladder|jung-archetypes(?:\/(?:caregiver|sage|\[slug\]))?)\/page\.tsx$/,
  /^app\/(?:\(localized\)\/\[locale\]|\(traditional\)\/zh-TW)\/personality\/enneagram\/(?:type-4|wings\/4w5)\/page\.tsx$/,
];
const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trimEnd().split("\n").filter(Boolean);
const paths = new Set([...git("diff", "--name-only", base), ...git("ls-files", "--others", "--exclude-standard")]);
for (const path of paths) assert(allowed.some(regex => regex.test(path)), "Frozen or unrelated source: " + path);
console.log("Isolation scope verified over", paths.size, "changed paths");
