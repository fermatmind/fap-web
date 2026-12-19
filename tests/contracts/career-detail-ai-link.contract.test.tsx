import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { CareerDossierAiImpact } from "@/components/career/display/CareerDossierAiImpact";
import {
  CAREER_PAGE_CONTRACT,
  CAREER_PAGE_LIGHTWEIGHT_CONTRACT,
  careerDetailGovernance,
  type CareerPage,
} from "@/lib/career/careerPage";
import { buildSelectedCareerDisplaySurfaceFixture } from "./careerDisplaySurface.fixture";

const slug = "accountants-and-auditors";
const sha = "a".repeat(64);
const fixture = buildSelectedCareerDisplaySurfaceFixture({ slug, locale: "zh" });
const table = fixture.page.content.ai_impact_table as unknown as {
  task_rows: Record<string, string>[];
  answer: string;
};

describe.each([CAREER_PAGE_CONTRACT, CAREER_PAGE_LIGHTWEIGHT_CONTRACT] as const)("AI link %s", version => {
  it.each(["en", "zh", "zh-TW"] as const)("requires a verified %s page and a usable task table", locale => {
    const page = {
      contractVersion: version,
      displayLocale: locale === "zh-TW" ? locale : undefined,
      content: {
        locale: locale === "en" ? "en" : "zh",
        subject: { canonicalSlug: slug },
        sourceContentSha256: sha,
        contentState: "enhanced",
        blocks: [{ availability: "available", items: [{ availability: "available", type: "text" }] }],
        sources: [],
        facts: [],
      },
    } as unknown as CareerPage;
    const binding = { entity_id: slug, locale, content_version: version, content_fingerprint: sha };
    const raw = {
      bundle_version: version,
      publish_status: "published",
      seo_contract: { index_eligible: true },
      verified_locales: [locale === "zh" ? "zh-CN" : locale],
      ai_link_eligible: true,
      qualification_binding: binding,
    };
    const links = (wire: Record<string, unknown>, value = table) => {
      const html = renderToStaticMarkup(
        <CareerDossierAiImpact value={value} locale={page.content.locale}
          contentV3={{ ...page.content, displayLocale: page.displayLocale }}
          aiLinkEligible={careerDetailGovernance(wire, page).aiLinkEligible} />
      );
      return html.match(/href="[^"]*will-ai-replace-my-job[^"]*"/g) ?? [];
    };
    expect(links(raw)).toEqual([`href="/${locale}/tests/will-ai-replace-my-job"`]);
    expect(links(raw, { ...table, answer: "Practise on fictional data before using the tool." })).toHaveLength(1);
    const other = locale === "en" ? "zh" : "en";
    const drift = version === CAREER_PAGE_CONTRACT ? CAREER_PAGE_LIGHTWEIGHT_CONTRACT : CAREER_PAGE_CONTRACT;
    for (const patch of [
      { publish_status: "withdrawn" }, { publish_status: "PUBLISHED" }, { publish_status: undefined }, { ai_link_eligible: "true" },
      { ai_link_eligible: false }, { verified_locales: [] }, { verified_locales: [other] },
      { verified_locales: [locale, null] }, { verified_locales: undefined }, { qualification_binding: undefined }, { bundle_version: drift },
      { seo_contract: { index_eligible: false } },
      ...[{ entity_id: "other" }, { locale: other }, { content_version: drift }, { content_fingerprint: "b".repeat(64) }]
        .map(change => ({ qualification_binding: { ...binding, ...change } })),
    ]) expect(links({ ...raw, ...patch })).toEqual([]);

    const qualifications = {
      en: "industrial boiler stoker G1, power station boiler stoker G2, boiler water treatment G3",
      zh: "工业锅炉司炉G1、电站锅炉司炉G2、锅炉水处理G3、快开门式压力容器操作（R1）、移动式压力容器充装（R2）",
      "zh-TW": "工業鍋爐司爐G1、電站鍋爐司爐G2、鍋爐水處理G3、快開門式壓力容器操作（R1）、移動式壓力容器充裝（R2）",
    }[locale];
    expect(links(raw, { ...table, answer: qualifications })).toHaveLength(1);
    for (const marker of ["G1 G2", "R1 R2", "D1 D2", "AT26-V1"]) {
      expect(links(raw, { ...table, answer: qualifications + " " + marker })).toEqual([]);
    }
    const rows = table.task_rows;
    const training = {
      en: { 工作方向: "Personnel training", 任务: "Fictional inspection exercises", 当前变化: "Tools can generate simulated Q&As." },
      zh: { 工作方向: "员工培训", 任务: "虚构话术练习", 当前变化: "工具可生成典型问答。" },
      "zh-TW": { 工作方向: "人員訓練", 任务: "虛構檢查練習", 当前变化: "工具可生成模擬問答。" },
    }[locale];
    const exercise = { ...rows[3], ...training };
    const trained = { ...table, task_rows: [...rows.slice(0, -1), exercise] };
    expect(links(raw, trained)).toHaveLength(1);
    expect(links({ ...raw, ai_link_eligible: false }, trained)).toEqual([]);
    expect(links(raw, { ...trained, answer: "AT26-V1" })).toEqual([]);
    const workflow = [
      ["Intake", "reserve roll-forward", "Reconcile opening and closing balances.", "Verify the valuation period."],
      ["Draft", "claim triangles", "Highlight missing development periods.", "Review loss dates."],
      ["Review", "rate indications", "Compare indicated rates across studies.", "Link factors to approved studies."],
      ["Handoff", "assumption register", "Index revisions by valuation date.", "Record unresolved assumptions."],
    ].map(([工作方向, 任务, 当前变化, 人的控制点]) => ({ 工作方向, 任务, 当前变化, 人的控制点 }));
    expect(links(raw, { ...table, task_rows: workflow })).toHaveLength(1);
    const example = {
      en: { 任务: "Organize a fictional appointment list", 人的控制点: "Verify patient identity and time slots" },
      zh: { 任务: "整理虚构预约清单", 人的控制点: "核患者身份和时段" },
      "zh-TW": { 任务: "整理虛構預約清單", 人的控制点: "核患者身分和時段" },
    }[locale];
    const record = { ...workflow[0], 工作方向: "Scheduling", ...example };
    const documentRows = [record, ...workflow.slice(1)];
    const documentTable = { ...table, task_rows: documentRows };
    expect(links(raw, documentTable)).toHaveLength(1);
    expect(links({ ...raw, qualification_binding: undefined }, documentTable)).toEqual([]);
    expect(links({ ...raw, publish_status: "withdrawn" }, documentTable)).toEqual([]);
    const categoryRows = [...documentRows, { ...record, 工作方向: "Security", 任务: "Check fictional numbers and times", 人的控制点: "Check against inputs" }]
      .map((row, i) => i < 3 ? { ...row, 当前变化: "Editorial assistance suggestion" } : row);
    expect(links(raw, { ...table, task_rows: categoryRows })).toHaveLength(1);
    for (const task_rows of [
      [{ ...record, 任务: "Editorial suggestion: organize fictional files" }, ...workflow.slice(1)],
      [{ ...record, 任务: "Fictional work order" }, ...workflow.slice(1)],
      [{ ...record, 人的控制点: "Automatic approval" }, ...workflow.slice(1)],
      [{ ...record, 人的控制点: "Check fictional inputs" }, ...workflow.slice(1)],
      [{ ...record, 人的控制点: workflow[1].人的控制点 }, ...workflow.slice(1)],
      [record, { ...workflow[1], 任务: "Draft fictional contact notes" }, ...workflow.slice(2)],
      categoryRows.map(row => ({ ...row, 当前变化: "Editorial assistance suggestion" })),
      categoryRows.map((row, i) => i < 3 ? { ...row, 当前变化: "Editorial hypothesis: use the same sample record." } : row),
      [{ ...record, 当前变化: "AT26-V1" }, ...workflow.slice(1)],
    ]) expect(links(raw, { ...table, task_rows })).toEqual([]);

    const practice = {
      en: ["Training and retrospective", "Practice error reporting with fictional cases", "Tools can assist retrospectives", "Trainers assess skills"],
      zh: ["训练与复盘", "用虚构案例练习错误上报", "工具可辅助复盘", "培训人员评估实际能力"],
      "zh-TW": ["訓練與復盤", "用虛構案例練習錯誤上報", "工具可輔助復盤", "培訓人員評估實際能力"],
    }[locale];
    const review = { 工作方向: practice[0], 任务: practice[1], 当前变化: practice[2], 人的控制点: practice[3] };
    expect(links(raw, { ...table, task_rows: [...rows, review] })).toHaveLength(1);
    for (const task_rows of [
      [...rows, { ...review, 人的控制点: "No assessment" }],
      [...rows, { ...review, 当前变化: "Format records" }],
      [...trained.task_rows, review],
      workflow.map(row => ({ ...row, 人的控制点: "Check all data" })),
      workflow.map((row, i) => ({ ...row, 当前变化: ["Organize matching fields.", "Group unfinished entries.", "Mark mismatched rows.", "Format an exception list."][i] })),
      workflow.map(row => ({ ...row, 当前变化: row.任务 })),
      [...rows.slice(0, -1), { ...exercise, 工作方向: "Dispatch" }],
      [...rows.slice(0, -1), { ...exercise, 当前变化: "Format records" }],
      [...rows.slice(0, -1), { ...exercise, 任务: "Fictional work order" }],
      [...trained.task_rows, { ...exercise, 任务: "Fictional safety exercise" }],
      [...trained.task_rows, { ...rows[0], 任务: "AT26-V1" }],
      rows.slice(1), [...rows, rows[0]], rows.map(row => ({ ...row, 当前变化: "The same generic sentence for every single task." })),
      rows.map((row, i) => ({ ...row, 工作方向: ["Intake", "Draft", "Review", "Handoff"][i] })),
      ...["N/A", "编辑G01试验", "another occupation", "a different occupation", "虛構材料", "Check D1 and D2", "1<=q<3", "fictional work order", "A/B room 1", "Editorial cooperation example"].map(任务 => [...rows.slice(0, -1), { ...rows[3], 任务 }]),
    ]) expect(links(raw, { ...table, task_rows })).toEqual([]);
  });
});
