import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Career94FreeReport } from "@/app/(localized)/[locale]/career/assessment/Career94FreeReport";
import Career94SamplePage, { generateMetadata } from "@/app/(localized)/[locale]/reports/samples/[test]/page";
import projection from "./fixtures/riasec/deep-copy-v1.projection.json";

vi.mock("@/components/result/riasec/RiasecReadingReport", () => ({ RiasecReadingReport: ({ reportTitle }: { reportTitle?: string }) => <h1>{reportTitle}</h1> }));

describe("Career94 separate sample reader", () => {
  beforeEach(() => { sessionStorage.clear(); });
  afterEach(() => { vi.unstubAllGlobals(); });

  it("uses only the public questionnaire and non-persisting scorer, with no order or result save", async () => {
    const items = Array.from({ length: 94 }, (_, index) => ({
      id: `q${index + 1}`, section: index < 42 ? "interest" : index < 86 ? "style" : "context",
      axis: "I", reverse: index === 0,
    }));
    const fetcher = vi.fn()
      .mockResolvedValueOnce({ ok: true, json: async () => ({ form_version: "career_v1", items }) })
      .mockResolvedValueOnce({ ok: true, json: async () => ({ riasec_public_projection_v2: projection }) });
    vi.stubGlobal("fetch", fetcher);
    render(<Career94FreeReport locale="zh" sample />);
    expect(await screen.findByRole("heading", { name: "职业兴趣报告示例" })).toBeVisible();
    expect(screen.getByText(/不是你的测试结果/)).toBeVisible();
    expect(fetcher).toHaveBeenCalledTimes(2);
    expect(fetcher.mock.calls[0][0]).toMatch(/\/questions$/);
    expect(fetcher.mock.calls[1][0]).toMatch(/\/score$/);
    const request = fetcher.mock.calls[1][1];
    const body = JSON.parse(request.body);
    expect(request.credentials).toBe("omit");
    expect(body).toMatchObject({ form_version: "career_v1", include_report: true, locale: "zh", answers: { q1: 1, q2: 5, q87: null } });
    expect(sessionStorage.length).toBe(0);
  });

  it("shows a retryable error instead of fabricated report content when the native service fails", async () => {
    const fetcher = vi.fn().mockResolvedValue({ ok: false });
    vi.stubGlobal("fetch", fetcher);
    render(<Career94FreeReport locale="zh" sample />);
    expect(await screen.findByRole("alert")).toHaveTextContent("示例报告暂时无法加载");
    expect(screen.queryByRole("heading", { name: "职业兴趣报告示例" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "重试" }));
    await waitFor(() => expect(fetcher).toHaveBeenCalledTimes(2));
    expect(fetcher.mock.calls.every(([url]) => url.endsWith("/questions"))).toBe(true);
  });

  it.each([
    ["zh", "职业兴趣与工作方式报告样张", "免费开始 94 题测试", "zh"],
    ["en", "Career94 sample report: IRA interest profile", "Start the free 94-question test", "en"],
    ["zh-TW", "Career94 職涯測驗報告範例：IRA 興趣輪廓", "免費開始（簡體中文作答）", "zh"],
  ])("serves the %s synthetic sample without network, session or result dependencies", async (locale, heading, cta, formLocale) => {
    const params = Promise.resolve({ locale, test: "career94" });
    const metadata = await generateMetadata({ params });
    expect(metadata).toMatchObject({
      title: { absolute: expect.stringContaining(locale === "en" ? "FermatMind" : locale === "zh" ? "费马测试" : "費馬測試") },
      description: expect.stringContaining(locale === "en" ? "fictional" : locale === "zh" ? "虚构 IRA" : "虛構"),
      alternates: { canonical: expect.stringContaining(`/${locale}/reports/samples/career94`) },
      robots: { index: false, follow: true },
    });
    const fetcher = vi.fn();
    vi.stubGlobal("fetch", fetcher);
    const { container } = render(await Career94SamplePage({ params }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(heading);
    expect(screen.getAllByRole("link", {name: cta})).toHaveLength(2);
    for (const button of screen.getAllByRole("link", {name: cta})) {
      expect(button).toHaveAttribute("href", `/${formLocale}/career/assessment/take`);
    }
    expect(container.querySelectorAll("li[data-letter]")).toHaveLength(6);
    expect(container.querySelectorAll("[data-career-deep-preview] svg:not(.lucide)")).toHaveLength(11);
    expect(container.querySelectorAll('[data-variant="days"] > li')).toHaveLength(4);
    expect(container.querySelectorAll('a[href*="/career/assessment/result/"]')).toHaveLength(0);
    expect(fetcher).not.toHaveBeenCalled();
    expect(sessionStorage.length).toBe(0);
  });

  it("does not call the network or fabricate a result when a private browser report is absent", () => {
    const fetcher = vi.fn();
    vi.stubGlobal("fetch", fetcher);
    render(<Career94FreeReport locale="zh" />);
    expect(screen.getByRole("alert")).toHaveTextContent("没有可读取的结果");
    expect(fetcher).not.toHaveBeenCalled();
  });
});
