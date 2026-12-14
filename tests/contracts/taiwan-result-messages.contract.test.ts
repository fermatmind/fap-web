import { describe, expect, it, vi } from "vitest";
import { projectTraditionalResultDisplay, projectTraditionalShareDisplay } from "@/lib/tests/traditionalAssessmentDisplay";
import { loadResultMessages, unavailableCopy } from "@/lib/tests/taiwanResultMessages";
import { parseRiasecPrivateResultAuthority } from "@/lib/riasec/reportSourceAuthority";
import { RESULT_EXPORT_PROMPTS } from "@/lib/result-export/prompts";

vi.mock("opencc-js/cn2t", () => { throw new Error("New reports must not load a converter"); });

describe("independent Taiwan result messages", () => {
  it("accepts the localized Holland compiler while preserving authority checks", () => {
    const source = {
      schema_version: "fap.riasec.private_result_authority.v1",
      authority_id: "FERMATMIND_RIASEC_PRIVATE_RESULT_ZH_CN_CANONICAL",
      mode: "canonical", locale: "zh-CN", compiler_version: "1.10.0",
      compiler_schema: "fap.riasec.private_result.compiler.v1",
      compiled_schema: "fap.riasec.private_result.compiled.v1",
      runtime_contract: "riasec.report.v1",
      source_hash: "a".repeat(64), compiled_hash: "b".repeat(64),
    };
    expect(parseRiasecPrivateResultAuthority(source)?.compilerVersion).toBe("1.10.0");
    expect(parseRiasecPrivateResultAuthority({ ...source, compiled_hash: "" })).toBeNull();
    expect(parseRiasecPrivateResultAuthority({ ...source, compiler_version: "1.11.0" })).toBeNull();
  });

  it("uses only selected display strings, keeps identity, and refuses unknown copy", async () => {
    const source = {
      report: { title: "测试标题甲", body: "简体未知段落丙", score: 73, id: "测试标题甲" },
      result_copy_zh_tw_v1: { "测试标题甲": "測驗標題甲" },
    };
    const result = await projectTraditionalResultDisplay(source, "zh-TW");
    expect(result.report).toEqual({ title: "測驗標題甲", body: unavailableCopy, score: 73, id: "测试标题甲" });
    expect(source.report.title).toBe("测试标题甲");
    expect(await projectTraditionalResultDisplay(source, "en")).toBe(source);
    expect(await projectTraditionalResultDisplay(source, "zh")).toBe(source);
  });

  it.each([null, [], false, "invalid"])("keeps new results strict with a malformed catalog (%j)", async value => {
    const result = await projectTraditionalResultDisplay({
      report: { title: "简体未知标题丙", score: 82 },
      result_copy_zh_tw_v1: value,
    }, "zh-TW");
    expect(result.report).toEqual({ title: unavailableCopy, score: 82 });
  });

  it("keeps every Taiwan UI message nonempty and preserves its named slots", async () => {
    const catalog = (await import("@/lib/tests/result-ui.zh-TW.json")).default;
    const slots = (text: string) => (text.match(/\{\{?[a-zA-Z0-9_.]+\}\}?/g) ?? []).sort();
    const entries = Object.entries(catalog);
    expect(entries.length).toBeGreaterThan(0);
    for (const [source, target] of entries) {
      expect(target.trim(), source).not.toBe("");
      expect(slots(target), source).toEqual(slots(source));
    }
  });

  it("uses the share's own dictionary without retaining another result's translations", async () => {
    const share = { title: "测试标题甲", type_code: "RIA", result_copy_zh_tw_v1: { "测试标题甲": "公開分享標題" } };
    expect(await projectTraditionalShareDisplay(share, "zh-TW")).toMatchObject({ title: "公開分享標題", type_code: "RIA" });
    expect((await projectTraditionalShareDisplay({ ...share, result_copy_zh_tw_v1: {} }, "zh-TW")).title).toBe(unavailableCopy);
  });

  it("preserves numbers and provides the full report export prompts", async () => {
    const copy = await loadResultMessages({ "测试分数": "測驗分數" });
    expect(copy("测试分数 · 87.5%")).toBe("測驗分數 · 87.5%");
    for (const [key, prompt] of Object.entries(RESULT_EXPORT_PROMPTS)) {
      if (key !== "MBTI") expect(copy(prompt.zh), key).not.toBe(unavailableCopy);
    }
  });
});
