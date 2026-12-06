import { describe, expect, it } from "vitest";
import { assessmentDisplayLocale, assessmentDisplayPath, projectTraditionalQuestionDisplay, projectTraditionalResultDisplay, projectTraditionalShareDisplay } from "@/lib/tests/traditionalAssessmentDisplay";
import { normalizeQuizQuestions } from "@/lib/quiz/normalizeQuestions";
import { NextRequest } from "next/server";
import { proxy } from "@/proxy";
import { traditionalEquivalent, traditionalPath } from "@/lib/i18n/traditionalRoutes";

describe("Traditional assessment display", () => {

  it("serves the 52-question IQ report example in Traditional Chinese", async () => {
    const path = "/zh-TW/reports/samples/iq52";
    expect(traditionalPath(path)).toBe(path);
    expect((await proxy(new NextRequest(`https://fermatmind.com${path}`))).status).toBe(200);
  });
  it("converts the field consumed by the Chinese reader while retaining the scoring payload", async () => {
    const source = {
      ok: true,
      locale: "zh-CN",
      region: "CN_MAINLAND",
      pack_id: "original_pack",
      form_code: "riasec_60",
      manifest_hash: "original_hash",
      questions: { items: [{
        question_id: "Q01",
        text: "这是一条备用题目",
        text_zh: "我愿意安装软件和修理设备",
        text_en: "I am willing to install software and repair equipment",
        direction: -1,
        order: 1,
        options: [
          { code: "A", text: "备用选项", text_zh: "非常喜欢", score: 2 },
          { code: "B", text: "不喜欢", text_zh: "不喜欢", score: 0 },
        ],
        stem: { prompt_zh: "请选择一个答案", image: { src: "/iq/test.svg", alt: "示例图片" } },
      }] },
      meta: { option_anchors: [{ code: "A", label: "非常喜欢" }], disclaimer_hash: "unchanged" },
    };
    const original = structuredClone(source);
    const displayed = await projectTraditionalQuestionDisplay(source, "zh-TW");
    expect(source).toEqual(original);
    expect(displayed).toMatchObject({ locale: "zh-CN", region: "CN_MAINLAND", pack_id: "original_pack", form_code: "riasec_60", manifest_hash: "original_hash" });
    expect(displayed.questions.items[0]).toMatchObject({
      question_id: "Q01",
      direction: -1,
      order: 1,
      text_zh: "我願意安裝軟體和修理裝置",
      text_en: source.questions.items[0].text_en,
      options: [{ code: "A", text_zh: "非常喜歡", score: 2 }, { code: "B", text_zh: "不喜歡", score: 0 }],
      stem: { image: { src: "/iq/test.svg", alt: "示例圖片" } },
    });
    const [quiz] = normalizeQuizQuestions({ items: displayed.questions.items, locale: "zh" });
    expect(quiz.title).toBe("我願意安裝軟體和修理裝置");
    expect(quiz.options[0]).toMatchObject({ id: "A", text: "非常喜歡" });
    expect(displayed.meta).toEqual({ option_anchors: [{ code: "A", label: "非常喜歡" }], disclaimer_hash: "unchanged" });
    expect(await projectTraditionalQuestionDisplay(source, "zh")).toBe(source);
    expect(await projectTraditionalQuestionDisplay(source, "en")).toBe(source);
  });

  it("keeps existing route behavior and uses the exact Traditional prefix for the Traditional reader", () => {
    expect(assessmentDisplayLocale("/zh-TW/tests/mbti/take")).toBe("zh-TW");
    expect(assessmentDisplayLocale("/en/tests/mbti/take")).toBe("en");
    expect(assessmentDisplayPath("/result/a?keep=1", "zh-TW", "zh")).toBe("/zh-TW/result/a?keep=1");
    expect(assessmentDisplayPath("/result/a", "zh", "zh")).toBe("/zh/result/a");
  });
  it("localizes authorized narrative while preserving scores, eligibility, price and source authority", async () => {
    const input = {
      type_code: "INTJ",
      locked: true,
      modules_allowed: ["preview"],
      currency: "CNY",
      price: 999,
      report: {
        locale: "zh-CN",
        summary: "用软件整理结果。",
        dimensions: [{ code: "E", label: "外向倾向", score: 61 }],
        sections: [{ id: "preview", title: "阅读结果", bullets: ["选择两项活动。"] }],
        source: { label: "原文的来源名称" },
      },
      mbti_preview_v1: { mode: "module_preview", sections: [{ visible_preview_cards: [{ id: "card", title: "认识自己", access_level: "preview" }] }] },
      meta: { locale: "zh-CN", source_hash: "original", market: "CN_MAINLAND" },
      offer: { sku: "original", currency: "CNY", price_cents: 999 },
    };
    const out = await projectTraditionalResultDisplay(input, "zh-TW");
    expect(out).toMatchObject({
      type_code: "INTJ", locked: true, modules_allowed: ["preview"], currency: "CNY", price: 999,
      meta: input.meta, offer: input.offer,
      report: {
        locale: "zh-CN", summary: "用軟體整理結果。",
        dimensions: [{ code: "E", label: "外向傾向", score: 61 }],
        sections: [{ id: "preview", title: "閱讀結果", bullets: ["選擇兩項活動。"] }],
        source: input.report.source,
      },
      mbti_preview_v1: { mode: "module_preview", sections: [{ visible_preview_cards: [{ id: "card", title: "認識自己", access_level: "preview" }] }] },
    });
    expect(await projectTraditionalResultDisplay(input, "zh")).toBe(input);
  });

  it("localizes the RIASEC 60Q desktop modules while preserving scores and asset identity", async () => {
    const input = {
      riasec_public_projection_v2: {
        locale: "zh-CN",
        scores: { dimensions: [{ code: "A", label: "艺术型", score: 40 }] },
        activity_explorer_v0_1: { dimension_activity_families: [{ activity_families: ["查证与分析问题"] }] },
        deep_content_slots_v1: {
          slots: [{
            slot_id: "untouched",
            content: {
              desktop_insight_reading: "操作设备。",
              atlas_reading: "研究现场。",
              atlas_examples: ["核对数据。", "整理记录。", "确认原因。"],
              atlas_next_step: "询问团队。",
              atlas_next_steps: ["询问团队。", "核对数据。", "设计调查。", "检查记录。"],
              desktop_insight_questions: ["核对数据。", "设计调查。", "检查记录。"],
              desktop_reading_v1: {
                headline: "比较工作",
                scene: "观察实际操作。",
                screen: "阅读招聘说明。",
                question: "谁来操作设备？",
                trial: "设计一个模型。",
                decision: "选择下一项。",
                career_lens: "比较任务和环境。",
                hero_job_tip: "确认职责。",
              },
              work_division_v1: {
                scene: "组织活动。",
                tradeoff: "从排查到交付。",
                question: "谁负责？",
              },
            },
          }],
        },
      },
    };
    const projected = (await projectTraditionalResultDisplay(input, "zh-TW")).riasec_public_projection_v2;
    expect(projected.locale).toBe("zh-CN");
    expect(projected.scores.dimensions).toEqual([{ code: "A", label: "藝術型", score: 40 }]);
    expect(projected.activity_explorer_v0_1.dimension_activity_families).toEqual([{ activity_families: ["查證與分析問題"] }]);
    expect(projected.deep_content_slots_v1.slots[0]).toMatchObject({
      slot_id: "untouched",
      content: {
        desktop_insight_reading: "操作裝置。",
        atlas_reading: "研究現場。",
        atlas_examples: ["核對資料。", "整理記錄。", "確認原因。"],
        atlas_next_step: "詢問團隊。",
        atlas_next_steps: ["詢問團隊。", "核對資料。", "設計調查。", "檢查記錄。"],
        desktop_insight_questions: ["核對資料。", "設計調查。", "檢查記錄。"],
        desktop_reading_v1: {
          headline: "比較工作", scene: "觀察實際操作。", screen: "閱讀招聘說明。",
          question: "誰來操作裝置？", trial: "設計一個模型。", decision: "選擇下一項。",
          career_lens: "比較任務和環境。", hero_job_tip: "確認職責。",
        },
        work_division_v1: { scene: "組織活動。", tradeoff: "從排查到交付。", question: "誰負責？" },
      },
    });
  });

  it("uses native Taiwan interest excerpts without converting or altering the measured result", async () => {
    const authored = {
      atlas_reading: "這次作答中，實地試用可能會吸引你。",
      atlas_job_check: "拿一份職缺來看。",
      atlas_examples: ["確認實物成品"],
      atlas_next_step: "核對職缺。",
      atlas_next_steps: ["核對職缺。"],
    };
    const slot = { slot_id: "R", content: {
      atlas_reading: "拿设备实际操作。",
      desktop_insight_reading: "操作设备。",
      atlas_zh_tw: authored,
    } };
    const scores = { dimensions: [{ code: "R", label: "现实型", score: 67.5 }] };
    const payload = { riasec_public_projection_v2: { scores, deep_content_slots_v1: { slots: [slot] } } };
    const projected = (await projectTraditionalResultDisplay(payload, "zh-TW")).riasec_public_projection_v2;
    expect(projected.scores.dimensions[0].score).toBe(67.5);
    expect(projected.deep_content_slots_v1.slots[0]).toEqual({
      slot_id: "R", content: { desktop_insight_reading: "操作裝置。", ...authored },
    });
    expect(await projectTraditionalResultDisplay(payload, "zh")).toBe(payload);
  });

  it("projects only visible MBTI snapshot copy and preserves report identity", async () => {
    const snapshot = {
      hero: { profileIdentity: { code: "ENFP-T", nickname: "灵感发电机", keywords: ["创意"] } },
      chapters: { career: {
        intro: ["讨论新项目时先观察。"],
        traitsUnlock: { items: [{ id: "原标识", expression: "讨论新项目。", realWorldSignal: "选择下一步。" }] },
      } },
      _meta: { package_hash: "原始证据" },
    };
    const input = { mbti_pdf_content: snapshot, report: { nickname: "原昵称" } };
    const output = await projectTraditionalResultDisplay(input, "zh-TW");
    expect(output.mbti_pdf_content).toMatchObject({
      hero: { profileIdentity: { code: "ENFP-T", nickname: "靈感發電機", keywords: ["創意"] } },
      chapters: { career: {
        intro: ["討論新專案時先觀察。"],
        traitsUnlock: { items: [{ id: "原标识", expression: "討論新專案。", realWorldSignal: "選擇下一步。" }] },
      } },
      _meta: snapshot._meta,
    });
    expect(output.report).toEqual(input.report);
    expect(await projectTraditionalResultDisplay(input, "zh")).toBe(input);
  });

  it("keeps Traditional result routes private and limits take routes to the core cohort", async () => {
    const path = "/zh-TW/result/00000000-0000-4000-8000-000000000001";
    const response = await proxy(new NextRequest(`https://example.com${path}`));
    expect(response.status).toBe(200);
    expect(response.headers.get("x-robots-tag")).toContain("noindex");
    expect(response.headers.get("cache-control")).toContain("no-store");
    expect(response.headers.get("referrer-policy")).toBe("no-referrer");
    expect(response.headers.get("x-middleware-request-x-fm-private-analytics-suppressed")).toBe("true");
    expect(response.headers.get("x-middleware-request-x-anon-id")).toBeTruthy();
    expect(traditionalEquivalent(path)).toBeNull();
    expect(traditionalPath("/zh-TW/tests/holland-career-interest-test-riasec/take")).toBe("/zh-TW/tests/holland-career-interest-test-riasec/take");
    expect(traditionalPath("/zh-TW/tests/non-core/take")).toBeNull();
  });

});

it("translates public share display copy without altering identity or source bindings", async () => {
  const authority = { mode: "canonical", source_hash: "synthetic-source" };
  const input = {
    share_id: "synthetic_share",
    share_url: "https://fermatmind.com/zh/share/synthetic_share",
    locale: "zh-CN",
    type_code: "INTJ",
    title: "公开报告",
    summary: "查看 40% 的结果",
    big5_private_result_authority: authority,
    big5_public_projection_v1: {
      trait_vector: [{ label: "开放性", code: "O", percent: 40 }],
      _meta: { description: "保留源绑定" },
    },
    landing_surface_v1: {
      summary_blocks: [{ title: "继续阅读", body: "查看测评说明" }],
      primary_cta_path: "/zh/tests/example",
    },
  };
  const output = await projectTraditionalShareDisplay(input, "zh-TW");
  expect(output.title).toBe("公開報告");
  expect(output.summary).toBe("檢視 40% 的結果");
  expect(output.big5_public_projection_v1.trait_vector).toEqual([{ label: "開放性", code: "O", percent: 40 }]);
  expect(output.big5_public_projection_v1._meta).toBe(input.big5_public_projection_v1._meta);
  expect(output.big5_private_result_authority).toBe(authority);
  expect(output.landing_surface_v1.summary_blocks[0].title).toBe("繼續閱讀");
  expect(output.landing_surface_v1.primary_cta_path).toBe(input.landing_surface_v1.primary_cta_path);
  expect([output.share_id, output.share_url, output.locale, output.type_code])
    .toEqual([input.share_id, input.share_url, input.locale, input.type_code]);
  expect(await projectTraditionalShareDisplay(input, "en")).toBe(input);
});
