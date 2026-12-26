import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import CareerTestsPage, { generateMetadata } from "@/app/(localized)/[locale]/career/tests/page";
import { CAREER_ASSESSMENT_LANDING_PATH } from "@/lib/career/assessmentEntry";

const codes = "ari ac r i a s e c rc rci ric irc ecs ce si icr ces scr cei cer cir ecr sic cre iec rac rce rcs sir cri eci sce sec".split(" ");

describe("Career94 selector copy and route contract", () => {
  it.each([
    ["en", "Career Exploration Tools Compared: Holland, Career Planning, AI & MBTI", "Compare career exploration tools and browse interest codes"],
    ["zh", "职业探索工具怎么选：霍兰德、职业规划测试、AI 与 MBTI 对照", "比较职业探索工具，按兴趣代码查工作任务"],
    ["zh-TW", "職涯探索工具怎麼選：霍蘭德、職涯規劃測驗、AI 與 MBTI 對照", "比較職涯探索工具，依興趣代碼查工作任務"],
  ])("keeps the %s route and its ordered code links", async (locale, title, heading) => {
    const props = { params: Promise.resolve({ locale }) };
    const metadata = await generateMetadata(props);
    const html = renderToStaticMarkup(await CareerTestsPage(props));
    const dom = new DOMParser().parseFromString(html, "text/html");
    expect(metadata.title).toBe(title);
    expect(String(metadata.alternates?.canonical)).toContain(`/${locale}/career/tests`);
    for (const lang of ["en", "zh-CN", "zh-TW", "x-default"]) expect(metadata.alternates?.languages).toHaveProperty(lang);
    expect(metadata.robots).toMatchObject({ index: true, follow: true });
    expect([...dom.querySelectorAll("h1")].map(h1 => h1.textContent)).toEqual([heading]);
    expect(dom.querySelectorAll('a[href="#career-tests-comparison"]')).toHaveLength(1);
    expect(dom.querySelectorAll('a[href="#career-interest-pilot-links"]')).toHaveLength(1);
    const directory = dom.querySelector("#career-interest-pilot-links")?.parentElement;
    expect([...directory!.querySelectorAll("a")].map(a => a.getAttribute("href"))).toEqual(codes.map(code => `/${locale}/career/interests/${code}`));
    expect(dom.querySelector(`a[href="/${locale}${CAREER_ASSESSMENT_LANDING_PATH}"]`)).not.toBeNull();
    expect(dom.querySelector(`a[href="/${locale}/tests/holland-career-interest-test-riasec"]`)).not.toBeNull();
    expect(dom.querySelector(`a[href="/${locale}/tests/will-ai-replace-my-job"]`)).not.toBeNull();
    expect(dom.querySelector(`a[href="/${locale}/learn/career-planning/work-style-conditions-field-guide"]`)).not.toBeNull();
    if (locale === "zh-TW") {
      expect(html).toContain("AI 職業取代測驗");
      expect(html).not.toContain("AI 職業替代");
    }
    expect(dom.querySelectorAll("details")).toHaveLength(3);
    expect(html).not.toContain("程式碼");
    const graph = JSON.parse(dom.querySelector("#career-tests-graph")!.textContent ?? "")["@graph"];
    expect(graph[0]).toMatchObject({ "@type": "CollectionPage", name: title, description: metadata.description });
    expect(graph[1]["@type"]).toBe("BreadcrumbList");
  });
});
