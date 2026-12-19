import { expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import type { ReactNode } from "react";

// Exercise the released entry first, then keep all legacy assertions for rollback.
export async function checkLandingAndRenderFallback(locale: string, render: () => Promise<ReactNode>, slug?: string) {
  const html = renderToStaticMarkup(await render());
  const admission = await import("@/components/entertainment/landing/foundation/admission");
  if (locale !== "zh" || (slug && !admission.admitted(slug, locale))) {
    expect(html).not.toContain("data-ent-foundation");
    return html;
  }
  const dom = document.createElement("div");
  dom.innerHTML = html;
  expect(dom.querySelectorAll("[data-ent-foundation] h1")).toHaveLength(1);
  expect(dom.querySelectorAll(".deck .switch button")).toHaveLength(4);
  expect(dom.querySelectorAll("[data-ent-faq]").length).toBeGreaterThanOrEqual(5);
  expect(dom.querySelector("[data-ent-start]")?.getAttribute("href")).toMatch(/#ent-activity|\/take/);
  if (slug === "8-values-political") {
    expect(dom.textContent).toContain("MIT License");
    expect(dom.querySelectorAll("#questionnaire-method")).toHaveLength(1);
    expect(dom.querySelector("#values-method")).toBeTruthy();
  }
  const gate = vi.spyOn(admission, "admitted").mockReturnValue(false);
  try {
    return renderToStaticMarkup(await render());
  } finally {
    gate.mockRestore();
  }
}
