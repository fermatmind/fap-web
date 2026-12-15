import { describe, expect, it, vi } from "vitest";
import { apiClient } from "@/lib/api-client";
import { fetchScaleQuestions } from "@/lib/api/v0_3";
import { buildBig5FormDisplayLabel } from "@/lib/big5/formSummary";
import { retryLabel, takeMessage } from "@/lib/tests/takeMessages";
import { loadTraditionalReportText } from "@/lib/tests/traditionalAssessmentDisplay";

describe("Traditional assessment copy", () => {
  it("requires the requested display bank without changing the source locale", async () => {
    const params = { scaleCode: "MBTI", formCode: "mbti_93", anonId: "test-guest", locale: "zh-CN", displayLocale: "zh-TW" } as const;
    const source = { ok: true, locale: "zh-CN", questions: { items: [{ question_id: "Q1", direction: -1 }] } };
    const get = vi.spyOn(apiClient, "get").mockResolvedValueOnce(source)
      .mockResolvedValueOnce({ ...source, display_locale: "zh-TW" });
    try {
      await expect(fetchScaleQuestions(params)).rejects.toThrow("繁體題目");
      const result = await fetchScaleQuestions(params);
      expect(get.mock.calls[0][0]).toContain("form_code=mbti_93&locale=zh-CN&display_locale=zh-TW");
      expect(result.questions.items).toEqual(source.questions.items);
    } finally {
      get.mockRestore();
    }
  });

  it("keeps both Chinese retry paths readable and preserves the wait time", () => {
    expect(takeMessage("zh", "load", "Failed to fetch")).toBe("题目暂时无法加载，请重试。");
    expect(takeMessage("zh-TW", "load", "Failed to fetch")).toBe("題目暫時無法載入，請重試。");
    expect(retryLabel("zh-TW", 12)).toBe("請等待 12 秒");
    expect(retryLabel("zh")).toBe("重试");
    expect(takeMessage("zh-TW", "submit", "请先完成第 7 题再提交。")).toContain("第 7 題");
  });

  it("uses the Big Five form identity for Chinese labels", () => {
    for (const [count, expected] of [[90, "90题标准版"], [120, "120题完整版"]] as const) {
      const summary = { scaleCode: "BIG5_OCEAN", formCode: `big5_${count}`, shortLabel: String(count),
        label: "English label", questionCount: count, estimatedMinutes: 12 };
      expect(buildBig5FormDisplayLabel(summary, { locale: "zh" })).toBe(`大五人格 · ${expected}`);
      expect(buildBig5FormDisplayLabel(summary, { locale: "en" })).toBe("Big Five · English label");
    }
  });

  it("distinguishes people from physical objects in historical reports", async () => {
    const translate = await loadTraditionalReportText();
    expect(translate("服务对象")).toBe("服務對象");
    expect(translate("真实物件")).toBe("真實物件");
  });
});
