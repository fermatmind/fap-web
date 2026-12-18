import { render, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Sample, { generateMetadata } from "@/app/(traditional)/zh-TW/reports/samples/[test]/page";

vi.mock("@/app/(localized)/[locale]/reports/samples/[test]/page", () => ({
  default: async () => <main>Fixed report</main>,
  generateMetadata: async () => ({ robots: { index: false, follow: false } }),
}));

describe("Traditional MBTI report sample", () => {
  it("keeps the sample title after async report mount and releases it on navigation", async () => {
    const params = Promise.resolve({ test: "mbti" });
    const title = "MBTI 測驗報告範例（ISFJ-T）｜費馬測試";
    expect(await generateMetadata({ params })).toMatchObject({
      title: { absolute: title }, robots: { index: false, follow: false },
    });
    const oldTitle = document.title;
    const oldPath = location.href;
    history.replaceState(null, "", "/zh-TW/reports/samples/mbti");
    document.title = title;
    const view = render(await Sample({ params }));
    const result = "ISFJ-T MBTI 测评结果 | FermatMind";
    try {
      expect(view.getByRole("link", { name: "開始免費 MBTI 測驗" }).getAttribute("href"))
        .toBe("/zh-TW/tests/mbti-personality-test-16-personality-types#take-the-test");
      document.title = result;
      await waitFor(() => expect(document.title).toBe(title));
      view.unmount();
      document.title = result;
      await Promise.resolve();
      expect(document.title).toBe(result);
    } finally {
      view.unmount();
      history.replaceState(null, "", oldPath);
      document.title = oldTitle;
    }
  });

  it("leaves the other sample routes untouched", async () => {
    const params = Promise.resolve({ test: "eq" });
    expect(await generateMetadata({ params })).toEqual({ robots: { index: false, follow: false } });
    const view = render(await Sample({ params }));
    expect(view.queryByRole("link")).toBeNull();
    view.unmount();
  });
});
