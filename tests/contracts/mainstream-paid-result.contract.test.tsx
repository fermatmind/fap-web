import cognitive from "@/components/cognitive/sample.json";
import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { MainstreamPaidResult } from "@/components/commerce/MainstreamPaidResult";
import type { RiasecPurchase } from "@/lib/api/v0_3";
vi.mock("@/app/(localized)/[locale]/career/assessment/Career94Purchase", () => ({ Career94Checkout: ({ displayLocale }: {displayLocale: string}) => <p>Checkout {displayLocale}</p> }));
vi.mock("@/components/commerce/CareerRefundPanel", () => ({ CareerRefundPanel: () => <h2>Refund request</h2> }));
beforeEach(() => { vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null); });
const purchase: RiasecPurchase = { attempt_id: "owned-attempt", unlocked: false, order_no: null, payment_state: null, offers: [{ provider: "alipay", sku: "MBTI_WEB_REPORT_CNY_299", currency: "CNY", amount_cents: 299 }] };
describe("mainstream per-attempt full report purchase", () => {
  it.each(["zh", "zh-TW", "en"] as const)("keeps full content out of the unpaid render in %s", locale => {
    render(<MainstreamPaidResult data={{ok:true, meta:{scale_code:"MBTI"}, result:{type_code:"INTJ", scores_pct:{EI:75}}}} purchase={purchase} locale={locale}><p>Private full report</p></MainstreamPaidResult>);
    expect(screen.queryByText("Private full report")).not.toBeInTheDocument();
    expect(screen.getByText("INTJ")).toBeVisible();
    expect(document.querySelector("[data-report-purchase-entry]")).toBeNull();
    expect(screen.getByText(`Checkout ${locale}`)).toBeVisible();
  });
  it.each(["BIG5_OCEAN", "ENNEAGRAM", "IQ_RAVEN", "IQ_INTELLIGENCE_QUOTIENT", "EQ_60", "JUNG_ARCHETYPES", "JUNG_COGNITIVE_FUNCTIONS", "DISC_BEHAVIOR"])(
    "shows the backend quote and links directly to the payment controls for %s",
    scale => {
      const offers = [{ provider: "waffo", sku: "REPORT_USD", currency: "USD", amount_cents: 499 },
        { provider: "alipay", sku: "REPORT_CNY", currency: "CNY", amount_cents: 369 }] satisfies RiasecPurchase["offers"];
      const { rerender } = render(<MainstreamPaidResult data={{ ok: true, meta: { scale_code: scale }, ...(scale==="JUNG_COGNITIVE_FUNCTIONS" ? { result:{cognitive_summary:cognitive.profile}} : {}) }} purchase={{ ...purchase, offers }} locale="zh" />);
      expect(screen.getByRole("link", { name: "¥3.69 解锁完整报告" })).toHaveAttribute("href", "#unlock-payment-options");
      expect(document.getElementById("unlock-payment-options")).toContainElement(screen.getByText("Checkout zh"));
      rerender(<MainstreamPaidResult data={{ ok: true, meta: { scale_code: scale } }} purchase={{ ...purchase, offers: [] }} locale="zh" />);
      expect(screen.queryByRole("link", { name: "¥3.69 解锁完整报告" })).toBeNull();
    },
  );
  it("keeps refunds out of the report and follows the server access decision", () => {
    const paid = { ...purchase, unlocked: true, order_no: "owned-order", payment_state: "paid" } satisfies RiasecPurchase;
    const { rerender } = render(<MainstreamPaidResult data={{ok:true, meta:{scale_code:"MBTI"}}} purchase={paid} locale="en"><p>Private full report</p></MainstreamPaidResult>);
    expect(screen.getByText("Private full report")).toBeVisible();
    expect(screen.queryByRole("heading", {name:"Refund request"})).not.toBeInTheDocument();
    rerender(<MainstreamPaidResult data={{ok:true, meta:{scale_code:"MBTI"}}} purchase={{...paid, unlocked:false, payment_state:"refunded"}} locale="en"><p>Private full report</p></MainstreamPaidResult>);
    expect(screen.queryByText("Private full report")).not.toBeInTheDocument();
    expect(screen.getByText(/This order was refunded/)).toBeVisible();
    expect(screen.queryByText("Checkout en")).not.toBeInTheDocument();
  });
  it("uses one fixed sample for all MBTI results and prevents orders in design preview", () => {
    render(<MainstreamPaidResult data={{ok:true, meta:{scale_code:"MBTI"}, result:{type_code:"INTJ", scores_pct:{EI:75}}}} purchase={purchase} locale="zh-TW" preview />);
    expect(screen.queryByText("Checkout zh-TW")).not.toBeInTheDocument();
    expect(screen.getByRole("link", {name:/查看完整示例報告/})).toHaveAttribute("href", "/zh-TW/reports/samples/mbti");
    expect(screen.getAllByRole("button").every(button => button.hasAttribute("disabled"))).toBe(true);
  });

  it.each(["zh", "zh-TW", "en"] as const)("links EQ design previews to the matching report language in %s", locale => {
    const href = `/${locale}/dev/eq-result?result=aware_but_unregulated`;
    render(<MainstreamPaidResult data={{ok:true, meta:{scale_code:"EQ_60"}}} purchase={purchase} locale={locale} preview previewSampleHref={href} />);
    const name = locale === "en" ? /View the complete sample report/ : locale === "zh-TW" ? /查看完整示例報告/ : /查看完整示例报告/;
    expect(screen.getByRole("link", {name})).toHaveAttribute("href", href);
    expect(screen.getAllByRole("button").every(button => button.hasAttribute("disabled"))).toBe(true);
  });
  it("keeps live report links and checkout independent of the development destination", () => {
    render(<MainstreamPaidResult data={{ok:true, meta:{scale_code:"EQ_60"}}} purchase={purchase} locale="en" previewSampleHref="/en/dev/eq-result" />);
    expect(screen.getByRole("link", {name:/View the complete sample report/})).toHaveAttribute("href", "/en/reports/samples/eq");
    expect(screen.getByText("Checkout en")).toBeVisible();
  });

  it.each(["zh", "zh-TW", "en"] as const)("uses actual EQ overview scores without disabling checkout in %s", locale => {
    const dimensions = Object.fromEntries(["zh-CN", "zh-TW", "en"].map(language => [language, ["SA", "ER", "EM", "RM"].map((code,i) => ({code,name:code,score:111-i*5,band_label:"competent"}))]));
    const data = {ok:true,meta:{scale_code:"EQ_60"},eq60_unlock_v1:{schema:"eq60.unlock.v1",low_confidence:false,dimensions}};
    render(<MainstreamPaidResult data={data} purchase={purchase} locale={locale}/>);
    expect(screen.getByText(`Checkout ${locale}`)).toBeVisible();
    expect(screen.getByRole("heading", {level:1})).toHaveTextContent(locale === "en" ? "Self-awareness" : locale === "zh-TW" ? "自我覺察" : "自我觉察");
    expect(screen.getAllByText(/111/).length).toBeGreaterThan(0);
    expect(document.querySelector('a[href*="/dev/"]')).toBeNull();
    expect(screen.queryByText("Private full report")).not.toBeInTheDocument();
  });

  it.each([
    ["zh", "IQ_RAVEN", 30, 9, "30%", "答对 9/30 题"],
    ["zh-TW", "IQ_RAVEN", 30, 9, "30%", "答對 9/30 題"],
    ["en", "IQ_RAVEN", 30, 9, "30%", "9/30 correct"],
    ["zh", "IQ_INTELLIGENCE_QUOTIENT", 40, 9, "22.5%", "答对 9/40 题"],
    ["zh-TW", "IQ_INTELLIGENCE_QUOTIENT", 40, 9, "22.5%", "答對 9/40 題"],
    ["en", "IQ_INTELLIGENCE_QUOTIENT", 40, 9, "22.5%", "9/40 correct"],
  ] as const)("shows the complete locked IQ result in %s for %s", (locale, scale, total, correct, accuracy, sentence) => {
    const data = { ok: true, meta: { scale_code: scale }, result: { summary: { correct, total, percent_correct: 99, duration_ms: 30000, model_reference_score: 104 } } };
    render(<MainstreamPaidResult data={data} purchase={purchase} locale={locale}><p>Private full report</p></MainstreamPaidResult>);
    expect(screen.getByTestId("iq-standard-score-value")).toHaveTextContent("104");
    document.querySelector("details#scoring")?.setAttribute("open", "");
    expect(screen.getByText(sentence, {exact: false})).toBeVisible();
    expect(screen.getByText(/0[.,]5 (?:分钟|分鐘|min)/)).toBeVisible();
    expect(screen.getByText(`Checkout ${locale}`)).toBeVisible();
    expect(document.querySelector(`a[href="/${locale}/reports/samples/iq52"]`)).not.toBeNull();
    expect(screen.queryByText(/Private full report|131 IQ|#10\/56/)).not.toBeInTheDocument();
    expect(screen.getByTestId("iq-score-marker")).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: /JobCannon/ })).not.toBeInTheDocument();
    const editorial = screen.getByTestId("iq-result-editorial");
    const ranking = within(editorial).getByTestId("iq-country-ranking");
    expect(ranking.children).toHaveLength(10);
    expect(ranking).toHaveTextContent("106.97");
    expect(ranking).toHaveTextContent("102.26");
    expect(ranking).not.toHaveTextContent(accuracy);
    expect(editorial).toHaveTextContent(accuracy);
    expect(editorial).toHaveTextContent("104");
    expect(editorial).toHaveTextContent("150～190");
    if (total === 40) expect(editorial).toHaveTextContent("25%");
    else expect(editorial).not.toHaveTextContent("25%");
    expect(document.getElementById("insight-preview")).toBeNull();
    expect(document.querySelector('a[href*="jobcannon.io"], a[href*="owned-attempt"]')).toBeNull();
    expect(document.querySelector('a[href*="intent/tweet"]')?.getAttribute("href"))
      .toContain(encodeURIComponent(`https://fermatmind.com/${locale}/reports/samples/iq52`));
    expect(document.querySelector('a[href$="/support/payment-refund"]')).toBeVisible();

  });

  it.each(["zh", "zh-TW", "en"] as const)("shows the score card ahead of checkout until the 52-question report is unlocked in %s", locale => {
    const data = { ok: true, meta: { scale_code: "IQ_INTELLIGENCE_QUOTIENT" }, result: { summary: { correct: 21, total: 52, model_reference_score: 81 } } };
    const { rerender } = render(<MainstreamPaidResult data={data} purchase={purchase} locale={locale}><p>Private full report</p></MainstreamPaidResult>);
    const unlock = screen.getByTestId("iq52-unlock-first");
    const scoreCard = within(unlock).getByTestId("iq52-score-card");
    expect(within(scoreCard).getByTestId("iq52-reference-score")).toHaveTextContent("81");
    expect(within(scoreCard).getByTestId("iq-score-marker")).toBeInTheDocument();
    expect(scoreCard.nextElementSibling).toHaveAttribute("id", "mainstream-purchase");
    expect(unlock).toContainElement(screen.getByText(`Checkout ${locale}`));
    expect(unlock.querySelector("[data-report-purchase-entry]")).not.toBeNull();
    expect(screen.queryByTestId("iq-standard-score-value")).not.toBeInTheDocument();
    expect(screen.queryByTestId("iq-result-editorial")).not.toBeInTheDocument();
    expect(screen.queryByText("Private full report")).not.toBeInTheDocument();

    rerender(<MainstreamPaidResult data={data} purchase={{ ...purchase, unlocked: true }} locale={locale}><p>Private full report</p></MainstreamPaidResult>);
    expect(screen.getByText("Private full report")).toBeVisible();
    expect(screen.queryByTestId("iq52-unlock-first")).not.toBeInTheDocument();
  });

  it.each([null, "blocked_unscored"])("keeps checkout and omits the curve when the result has no usable reference score (%s)", status => {
    const summary = { correct: 21, total: 52, status, model_reference_score: status ? 81 : null };
    const data = { ok: true, meta: { scale_code: "IQ_INTELLIGENCE_QUOTIENT" }, result: { summary } };
    render(<MainstreamPaidResult data={data} purchase={purchase} locale="zh" />);
    expect(screen.queryByTestId("iq52-reference-score")).not.toBeInTheDocument();
    expect(screen.queryByTestId("iq-score-marker")).not.toBeInTheDocument();
    expect(Boolean(screen.queryByTestId("iq52-correct-count"))).toBe(status === null);
    expect(screen.getByText("Checkout zh")).toBeVisible();
  });

  it.each([["valid", "105"], ["caution", "<70"], ["invalid", null]])("uses the authoritative IRT score instead of the legacy estimate (%s)", (status, label) => {
    const summary = { correct: 34, total: 52, model_reference_score: 115,
      irt_reference: { model_version: "iq52-irt-v1.1", status, display_score: label } };
    const data = { ok: true, meta: { scale_code: "IQ_INTELLIGENCE_QUOTIENT" }, result: { summary } };
    render(<MainstreamPaidResult data={data} purchase={purchase} locale="en" />);
    const card = screen.getByTestId("iq52-score-card");
    expect(within(card).queryByTestId("iq52-reference-score")?.textContent).not.toBe("115");
    expect(card).toHaveTextContent("65.4% accuracy");
    if (label === null) expect(within(card).queryByTestId("iq52-reference-score")).not.toBeInTheDocument();
    else expect(within(card).getByTestId("iq52-reference-score")).toHaveTextContent(label);
  });

  it("renders a zero result from a legacy numeric summary without guessing the form from the scale", () => {
    const data = { ok: true, meta: { scale_code: "IQ_INTELLIGENCE_QUOTIENT" }, result: { summary: { raw_score: "0", total: "30" } } };
    render(<MainstreamPaidResult data={data} purchase={purchase} locale="en" />);
    expect(screen.getByTestId("iq-accuracy")).toHaveTextContent("0%");
    expect(screen.queryByTestId("iq-score-marker")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: /View the complete sample report/ })).toHaveAttribute("href", "/en/reports/samples/iq52");
  });

  it("keeps checkout for a missing or invalid IQ summary", () => {
    const data = { ok: true, meta: { scale_code: "IQ_RAVEN" }, result: { summary: { correct: 31, total: 30 } } };
    render(<MainstreamPaidResult data={data} purchase={purchase} locale="en" />);
    expect(screen.queryByTestId("reasoning-preview-score")).not.toBeInTheDocument();
    expect(document.getElementById("result-share")).toBeNull();
    expect(screen.getByText("Checkout en")).toBeVisible();
  });

  it("renders the full IQ report content when purchased", () => {
    const data = { ok: true, meta: { scale_code: "IQ_RAVEN" }, result: { summary: { correct: 9, total: 30 } } };
    render(<MainstreamPaidResult data={data} purchase={{ ...purchase, unlocked: true }} locale="en"><p>Full IQ report</p></MainstreamPaidResult>);
    expect(screen.getByText("Full IQ report")).toBeVisible();
    expect(screen.queryByTestId("reasoning-preview-score")).not.toBeInTheDocument();
  });

});
