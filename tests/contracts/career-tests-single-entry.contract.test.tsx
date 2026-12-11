import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();
const LEGACY_RIASEC_ROUTE_SEGMENT = ["career", "tests", "riasec"].join("/");

function read(relPath: string): string {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

describe("career tests single entry contract", () => {
  it("offers a task-based choice and keeps the stable RIASEC path", () => {
    const source = read("app/(localized)/[locale]/career/tests/page.tsx");

    for (const task of ["想看喜欢的工作活动", "转行或选岗", "沟通与协作", "观察连续行为特质"]) expect(source).toContain(task);
    expect(source).not.toContain("适合还没有明确方向，想先得到一个起点的人");
    expect(source).not.toContain("For people who do not have a clear direction yet");
    expect(source).toContain("career-tests-selection-map");
    expect(source).toContain("CAREER_ASSESSMENT_LANDING_PATH");
    expect(source).toContain("/tests/holland-career-interest-test-riasec");
    expect(source).not.toContain("Career interest test</p>");
    expect(source).not.toContain("CAREER INTEREST TEST");
    expect(source).not.toContain("当前稳定入口");
    expect(source).not.toContain("Current stable entry");
    expect(source).not.toContain(LEGACY_RIASEC_ROUTE_SEGMENT);
  });

  it("keeps the visible breadcrumb trail on the career tests index", () => {
    const source = read("app/(localized)/[locale]/career/tests/page.tsx");

    expect(source).toContain("Breadcrumb");
    expect(source).toContain('withLocale("/career")');
    expect(source).toContain("职业探索工具");
    expect(source).toContain("Career exploration tools");
  });

  it("removes the topics index entry from the article header menu", () => {
    const source = read("lib/navigation/headerDropdownMenus.ts");

    expect(source).not.toContain('{ href: "/topics", label: "主题聚合" }');
    expect(source).not.toContain('{ href: "/topics", label: "Topic clusters" }');
  });
});
