import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { loadArchetypePreview, loadPreviewPreset } from "@/app/(localized)/[locale]/career/assessment/preview-v2/previewData";
import registry from "@/content/career94/archetypes-registry.json";
import { ReadingActions, canRenderCareerConversation } from "@/components/career/result-v2/ReadingActions";
import { getLocalizedRoleReadingEvidence } from "@/components/career/result-v2/roleReadingEvidence";
import { getLocalizedChoiceProfile, hasChoiceProfile } from "@/content/career94/choiceCopy";
import englishMilestones from "@/content/career94/action-milestones.en.json";
import { actionChapterCopy, getLocalizedActionPlan } from "@/content/career94/actionChapterCopy";
import { reportReferences } from "@/content/career94/reportReferences";
import traditionalAction from "@/content/career94/report-chapters.zh-TW.json";
import { ActionChapter, StrategyChapter } from "@/components/career/result-v2/ReadingChapters";
import { getConversationFocus } from "@/content/career94/conversationFocus";
import { getLocalizedConversation } from "@/content/career94/localizedConversation";
import { getReportRoleTitle } from "@/content/career94/localizedRoleCopy";
import { CareerResultPreview } from "@/components/career/result-v2/CareerResultPreview";
import { readingRoles, type DeepReportData } from "@/components/career/result-v2/model";
import { getCareerChoiceCriteria } from "@/components/career/result-v2/readingStrategy";
import { careerConversationPrompts } from "@/content/career94/strategy-action.zh-CN";
import { career94Insights } from "@/content/career94/insights.zh-CN";

async function normalReport(index: number) {
  const report = await loadPreviewPreset(index, true);
  if (report.kind !== "deep") throw new Error("Expected a regular report");
  return report;
}

function markup(report: Awaited<ReturnType<typeof loadPreviewPreset>>) {
  if (report.kind !== "deep") throw new Error("Expected a complete report");
  const pdfHref = "/zh/career/assessment/preview-v2/report.pdf";
  return new DOMParser().parseFromString(renderToStaticMarkup(<CareerResultPreview preset={report} pdfHref={pdfHref} />), "text/html");
}

describe("Career94 chapter 05 strategy and chapter 08 action", () => {
  it("focuses on evidence about opportunities while keeping unconfirmed schedules open", async () => {
    const report = await normalReport(0);
    const choice = getCareerChoiceCriteria(report);
    expect(choice.incomeMatters).toBe(true);
    expect(choice.budget).toBe("最多三个月");
    const page = markup(report);
    const chapter = page.querySelector("#chapter-5")!;
    expect([...chapter.querySelectorAll("[data-choice-criterion]")].map(row => row.getAttribute("data-choice-criterion")))
      .toEqual(["tasks", "priorities", "limits", "pending"]);
    expect(chapter.querySelector('[data-choice-criterion="tasks"]')?.textContent).toMatch(/原始记录.*亲自做复测/u);
    expect(chapter.querySelector('[data-choice-criterion="priorities"]')?.textContent).toMatch(/工时可预期性、学习支持.*第一次独立交付由谁复核/u);
    expect(chapter.querySelector("[data-choice-limits]")?.textContent).toContain("不接受定期夜班");
    expect(chapter.querySelector("[data-choice-limits]")?.textContent).not.toContain("频繁过夜出差");
    expect(chapter.querySelector("[data-choice-pending]")?.textContent).toContain("频繁过夜出差");
    expect(chapter.querySelector("button, details, [hidden]")).toBeNull();
    expect(chapter.textContent).toContain("拿两份真实岗位对照");
    expect(chapter.querySelector("[data-choice-pressure]")?.textContent).toMatch(/对照测试时段.*何时完成复测.*真实加班/u);
    expect(chapter.querySelector("[data-choice-team]")?.textContent).toMatch(/保留日志.*首月.*原始材料.*结论由谁复核/u);
    expect(chapter.querySelector("[data-choice-cost]")?.textContent).toMatch(/权限等待.*最多三个月.*必要开支/u);
    for (const item of page.querySelectorAll('[data-environment-guidance="friction"]')) {
      expect(chapter.textContent).not.toContain(item.textContent);
    }
  });

  it("renders a fallback without inventing priorities, work preferences or restrictions", async () => {
    const report = await normalReport(0);
    const neutral = { ...report, answers: { ...report.answers,
      style: { coordination: 50, method_discretion: null, task_switching: 50, external_contact: 50, physical_activity: 50 },
      value: { predictable_hours: 74.99, learning_support: null, visible_benefit: 50, stable_income: 50, advancement_path: 50, flexible_location: 50 },
      context: { ...report.answers.context, night_shifts: "accept" as const, travel: "accept" as const },
    } };
    const choice = getCareerChoiceCriteria(neutral);
    expect(choice).toMatchObject({ incomeMatters: false, limits: [], pending: [] });
    const chapter = markup(neutral).querySelector("#chapter-5")!;
    expect(chapter.querySelector('[data-choice-limits], [data-choice-pending], [data-choice-criterion="priorities"]')).toBeNull();
    expect(chapter.querySelector("[data-choice-pressure] p")).not.toBeNull();
    expect(chapter.querySelector("[data-choice-team] p")).not.toBeNull();
    expect(chapter.textContent).not.toContain("过渡期的收入");
  });

  it("renders seven action steps and three stage-aware AI prompts", async () => {
    for (const index of [0, 1, 2, 5]) {
      const report = await normalReport(index);
      const [lead, backup] = readingRoles(report.directions).primary;
      const page = markup(report);
      const chapter = page.querySelector("#chapter-8")!;
      expect(chapter.firstElementChild?.querySelector("p")).toBeNull();
      expect(chapter.querySelector("#mentor-brief")).toBeNull();
      expect(chapter.textContent).not.toContain("可以找谁一起核对");
      expect(chapter.textContent).toContain("请合格生涯咨询师一起核对");
      const steps = [...chapter.querySelectorAll('ol[aria-label="行动计划"] > li')];
      expect(steps.map(step => step.querySelector("h3")?.textContent)).toEqual([
        "本周", "本月", "未来 3 个月", "未来 6 个月", "未来 12 个月", "持续进行", "年度回顾",
      ]);
      expect(steps[0].querySelectorAll("p")).toHaveLength(2);
      expect(steps.slice(1).every(step => step.querySelectorAll("p").length === 1)).toBe(true);
      if (index === 0) {
        const firstWeek = steps[0].textContent ?? "";
        expect(firstWeek).toContain("真实招聘说明");
        expect(firstWeek).toMatch(/两种解释.*只改一个条件.*未验证范围/u);
        expect(steps[1].textContent).toContain("哪种结果足以停止排查");
      }
      if (report.shape.flat) expect(page.querySelector('#chapter-5 [data-choice-criterion="tasks"]')?.textContent).toContain("先看两份岗位平时各做什么");
      const prompts = [...chapter.querySelectorAll("[data-ai-conversation]")];
      expect(prompts.map(card => card.getAttribute("data-ai-conversation"))).toEqual(["experience", "compare", "next-step"]);
      expect(prompts.every(card => card.querySelectorAll("button").length === 1)).toBe(true);
      const pdf = chapter.querySelector("#reading-action-kit a[download]");
      expect(pdf?.getAttribute("href")).toBe("/zh/career/assessment/preview-v2/report.pdf");
      expect(pdf?.textContent).toBe("下载完整报告 PDF");
      expect(prompts[0].querySelector("button")?.textContent).toBe("复制第 1 轮提示词");
      expect(prompts[0].textContent).toContain("请先阅读我上传的费马 Career94 完整报告 PDF");
      expect(prompts[0].querySelector("[data-ai-report-summary]")).toBeNull();
      expect(chapter.querySelector('#reading-action-kit [role="tablist"], #reading-action-kit form')).toBeNull();
      expect(prompts[1].textContent).toContain(lead.name);
      expect(prompts[1].textContent).toContain(backup.name);
      expect(prompts[1].textContent).toContain("资料写明、合理推测还是待核实");
      expect(prompts[1].textContent).toContain("报告第 05 章「我的选岗标准」");
      expect(prompts[1].textContent).toContain("只有资料明确证实岗位触及底线时才建议划掉");
      expect(prompts[2].textContent).toContain("继续、改方向和暂缓");
      if (index === 0) {
        expect(prompts[0].textContent).toContain("两种解释");
        expect(prompts[1].textContent).toContain("亲自做复测");
        expect(prompts[2].textContent).toContain("两种解释的对照复测记录");
      }
      if (index === 0) expect(prompts[1].textContent).not.toMatch(/I 86|工时可预期性 94|不接受定期夜班/u);
    }
  });

  it("preserves roles with the same title and leaves absent job evidence open", () => {
    const focus = { action: "测试经历。", compareQuestion: "测试问题？", artifact: "测试成果" };
    const roleA = { slug: "role-a", name: "同名岗位", task: "负责数据复算。", trial: "重算一笔。", check: "检查原始来源。" };
    const roleB = { slug: "role-b", name: "同名岗位", task: "负责工时预估。" };
    const compare = (roles: Parameters<typeof careerConversationPrompts>[1]) => careerConversationPrompts("S", roles, focus)[1].paragraphs;
    const both = compare([roleA, roleB]).join("");
    expect(both).toContain("岗位 A 「同名岗位」 和 岗位 B 「同名岗位」");
    expect(both).toMatch(/岗位 A 「同名岗位」。.*负责数据复算.*重算一笔.*岗位 B 「同名岗位」。.*负责工时预估/u);
    expect(both).toContain("分别补充团队和实际分工");
    expect(both).toContain("停用被替换岗位的任务、试做和核对标准");
    const single = compare([roleA, roleA]).join("");
    expect(single).toContain("岗位 B 尚未填写");
    expect(single).not.toContain("负责工时预估");
    expect(compare([]).join("")).toContain("岗位 A 尚未填写");
    expect(compare([{ slug: "role-c", name: "缺材料岗位", check: "无对应试做的核对项" }]).join("")).not.toContain("无对应试做的核对项");
  });

  it("updates all three prompts when reports share a profile but have different jobs", async () => {
    const school = await normalReport(2);
    const low = await normalReport(5);
    expect(school.archetype.id).toBe(low.archetype.id);
    const texts = (report: DeepReportData) => [...markup(report).querySelectorAll("[data-ai-conversation]")].map(card => card.textContent ?? "");
    const prior = texts(school);
    const changed = texts(low);
    for (const [i, copy] of prior.entries()) {
      expect(changed[i]).not.toBe(copy);
      expect(changed[i]).not.toContain("平面设计师");
      expect(changed[i]).toContain("广告销售代表");
    }
  });

  it("uses stage-specific prompts and keeps the tool available for low scores", async () => {
    const school = await normalReport(2);
    const schoolPage = markup(school);
    for (const chapter of ["#chapter-5", "#chapter-8"]) {
      expect(schoolPage.querySelector(chapter)?.textContent).not.toMatch(/辞职|留守现职|跳槽|补学跨行/u);
    }
    const employed = await normalReport(1);
    const workPage = markup(employed);
    for (const chapter of ["#chapter-5", "#chapter-8"]) {
      expect(workPage.querySelector(chapter)?.textContent).not.toMatch(/补学|跨行/u);
    }
    expect(schoolPage.querySelector("[data-ai-conversation=experience]")?.textContent).toContain("课程、社团、实习或个人项目");
    expect(workPage.querySelector("[data-ai-conversation=experience]")?.textContent).toContain("近期交付");
    const lowPage = markup(await loadPreviewPreset(5, true));
    expect(lowPage.querySelector("#chapter-5")).not.toBeNull();
    expect(lowPage.querySelector("#chapter-8 #reading-action-kit")).not.toBeNull();
    const sources = new Set([...schoolPage.querySelectorAll('#chapter-8 ul a[href^="https://"]')].map(link => link.textContent));
    expect(career94Insights.every(card => sources.has(card.evidence_label))).toBe(true);
  });
});

it.each(["zh", "zh-TW", "en"] as const)("resolves %s prompts from this report's own focus and role evidence", async locale => {
  const focusActions = new Set<string>();
  for (const { id } of registry.entries) {
    const report = await loadArchetypePreview(id);
    if (id === "protected") {
      expect(report?.kind).toBe("protected");
      expect(getConversationFocus(locale, id)).toBeUndefined();
      continue;
    }
    if (report?.kind !== "deep") throw new Error(`Missing report ${id}`);
    expect(canRenderCareerConversation(report, locale), id).toBe(true);
    const focus = getConversationFocus(locale, id)!;
    focusActions.add(focus.action);
    const dom = new DOMParser().parseFromString(renderToStaticMarkup(<ReadingActions report={report} locale={locale} />), "text/html");
    const cards = [...dom.querySelectorAll("[data-ai-conversation]")];
    expect(cards.map(card => card.getAttribute("data-ai-conversation"))).toEqual(["experience", "compare", "next-step"]);
    expect(cards.map(card => card.querySelectorAll("button").length)).toEqual([1, 1, 1]);
    expect(cards[0].textContent, id).toContain(focus.action);
    expect(cards[1].textContent, id).toContain(focus.compareQuestion);
    expect(cards[2].textContent, id).toContain(focus.artifact);
    for (const role of readingRoles(report.directions).primary.slice(0, 2)) {
      const evidence = getLocalizedRoleReadingEvidence(locale, role)!;
      expect(cards[1].textContent, id).toContain(getReportRoleTitle(locale, role));
      for (const text of [evidence.task, evidence.trial, evidence.check]) {
        if (text) expect(cards[1].textContent, `${id}/${role.slug}`).toContain(text);
      }
    }
    if (locale === "en") expect(dom.body.textContent, id).not.toMatch(/\p{Script=Han}/u);
  }
  expect(focusActions.size).toBe(74);
});

it.each(["zh-TW", "en"] as const)("keeps %s same-title roles separate and handles missing evidence", locale => {
  const focus = getConversationFocus(locale, "IR_focus")!;
  const a = { slug: "role-a", name: "Role", task: "A-own-task", trial: "A-own-trial", check: "A-own-check" };
  const b = { slug: "role-b", name: "Role", task: "B-own-task", check: "B-check-without-trial" };
  const single = getLocalizedConversation(locale, "S", [a, a], focus)[1].paragraphs.join(" ");
  const both = getLocalizedConversation(locale, "S", [a, b], focus)[1].paragraphs.join(" ");
  expect(single).toMatch(locale === "en" ? /Role B is blank/u : /職缺 B 尚未填寫/u);
  expect(single).not.toContain(b.task);
  expect(both).toMatch(locale === "en" ? /role A “Role” and role B “Role”/u : /職缺 A 「Role」 和 職缺 B 「Role」/u);
  expect(both).toMatch(/A-own-task.*A-own-trial.*A-own-check.*B-own-task/u);
  expect(both).not.toContain(b.check);
  expect(both).toMatch(locale === "en" ? /If I replace A or B, set aside/u : /如果我更換 A 或 B，請停用/u);
});

it.each(["zh-TW", "en"] as const)("updates all %s prompts when the same profile selects different roles", async locale => {
  const original = await normalReport(2);
  const changed = await normalReport(5);
  expect(original.archetype.id).toBe(changed.archetype.id);
  const pair = (report: DeepReportData) => readingRoles(report.directions).primary.slice(0, 2);
  const removed = pair(original).find(role => pair(changed).every(job => job.slug !== role.slug));
  const added = pair(changed).find(role => pair(original).every(job => job.slug !== role.slug));
  expect(removed).toBeDefined();
  expect(added).toBeDefined();
  const paragraphs = (report: DeepReportData) => {
    expect(canRenderCareerConversation(report, locale)).toBe(true);
    const html = renderToStaticMarkup(<ReadingActions report={report} locale={locale} />);
    return [...new DOMParser().parseFromString(html, "text/html").querySelectorAll("[data-ai-conversation]")]
      .map(card => card.textContent ?? "");
  };
  const before = paragraphs(original);
  const after = paragraphs(changed);
  expect(after).toHaveLength(3);
  for (const [index, text] of after.entries()) {
    expect(text).not.toBe(before[index]);
    expect(text).not.toContain(getReportRoleTitle(locale, removed!));
    expect(text).toContain(getReportRoleTitle(locale, added!));
  }
});

it.each(["zh-TW", "en"] as const)("keeps Chapter 05 cases and known or unknown conditions aligned in %s", async locale => {
  expect(registry.entries.filter(({ id }) => hasChoiceProfile(locale, id))).toHaveLength(74);
  for (const { id } of registry.entries) {
    if (id === "protected") continue;
    const report = await loadArchetypePreview(id);
    if (report?.kind !== "deep") throw new Error(`Missing report ${id}`);
    const chapter = (locale: "zh" | "zh-TW" | "en") =>
      new DOMParser().parseFromString(renderToStaticMarkup(<StrategyChapter report={report} locale={locale} />), "text/html");
    const source = chapter("zh");
    const translated = chapter(locale);
    if (locale === "en") expect(translated.body.textContent, id).not.toMatch(/\p{Script=Han}/u);
    const kinds = (doc: Document) => [...doc.querySelectorAll("[data-choice-criterion]")].map(item => item.getAttribute("data-choice-criterion"));
    expect(kinds(translated), id).toEqual(kinds(source));
    const profile = getLocalizedChoiceProfile(locale, id);
    if (locale === "en") expect(profile.question).toBe(getConversationFocus(locale, id)?.compareQuestion);
    expect(translated.querySelector('[data-choice-criterion="tasks"] dd')?.textContent, id).toBe(profile.question);
    for (const kind of ["pressure", "team", "cost"] as const) {
      const item = translated.querySelector(`[data-choice-${kind}]`);
      expect(item?.querySelector("[data-choice-scene]")?.textContent, id).toBe(profile[kind].scene);
      expect(item?.querySelector("[data-choice-tradeoff]")?.textContent, id).toBe(profile[kind].tradeoff);
    }
  }
  const regulated = await normalReport(0);
  const html = renderToStaticMarkup(<StrategyChapter report={regulated} locale={locale} />);
  const chapter = new DOMParser().parseFromString(html, "text/html");
  expect(chapter.querySelector("[data-choice-limits] dt")?.textContent).toBe(locale === "en" ? "Cannot take regular night shifts" : "不接受定期夜班");
  expect(chapter.querySelector("[data-choice-pending] dt")?.textContent).toBe(locale === "en" ? "Still to check: frequent overnight travel" : "頻繁過夜出差待確認");
});

it.each(["zh", "zh-TW", "en"] as const)("renders Chapter 08 in %s from the same 74 report identities", async locale => {
  const ids = registry.entries.map(({ id }) => id).filter(id => id !== "protected");
  expect(Object.keys(traditionalAction.entries)).toEqual(ids);
  expect(Object.keys(englishMilestones)).toEqual(ids);
  const pdfHref = `/${locale}/career/assessment/preview-v2/report.pdf`;
  for (const id of ids) {
    const report = await loadArchetypePreview(id);
    if (report?.kind !== "deep") throw new Error(`Expected complete report for ${id}`);
    const expected = getLocalizedActionPlan(locale, id);
    const focus = getConversationFocus(locale, id);
    expect(focus?.action, id).toBe(expected.action);
    const html = renderToStaticMarkup(<ActionChapter report={report} locale={locale} pdfHref={pdfHref} />);
    const chapter = new DOMParser().parseFromString(html, "text/html").querySelector("#chapter-8");
    expect(chapter?.querySelector("h2")?.textContent, id).toBe(actionChapterCopy[locale].title);
    expect(chapter?.querySelector('[data-chapter-copy="action"]')?.textContent, id).toBe(expected.action);
    expect([...chapter!.querySelectorAll("[data-action-milestone]")].map(node => [node.getAttribute("data-action-milestone"), node.textContent]), id)
      .toEqual(Object.entries(expected.milestones));
    expect([...chapter!.querySelectorAll("[data-ai-conversation]")].map(node => node.getAttribute("data-ai-conversation")), id).toEqual(["experience", "compare", "next-step"]);
    expect(chapter?.querySelector("#reading-action-kit a[download]")?.getAttribute("href"), id).toBe(pdfHref);
    expect(chapter?.querySelector('[data-ai-conversation="experience"]')?.textContent, id).toContain(expected.action);
    expect([...chapter!.querySelectorAll("ul a")].map(link => [link.textContent, link.getAttribute("href")]), id)
      .toEqual(reportReferences.map(reference => [reference[locale], reference.href]));
    if (locale === "en") expect(chapter?.textContent, id).not.toMatch(/\p{Script=Han}/u);
  }
});
