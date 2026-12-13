import { expect, type Locator } from "@playwright/test";

export async function expectReadableSvgLabels(labels: Locator, minCssPx: number) {
  await expect(labels.first()).toBeVisible();
  for (const label of await labels.all()) {
    const metrics = await label.evaluate(el => {
      const text = el as SVGTextElement;
      const bounds = text.getBoundingClientRect();
      const plot = text.ownerSVGElement!.getBoundingClientRect();
      const matrix = text.getScreenCTM()!;
      return {
        label: text.textContent ?? "",
        size: parseFloat(getComputedStyle(text).fontSize) * Math.hypot(matrix.c, matrix.d),
        fits: bounds.left >= plot.left && bounds.right <= plot.right &&
          bounds.top >= plot.top && bounds.bottom <= plot.bottom,
      };
    });
    expect(metrics.size, metrics.label).toBeGreaterThanOrEqual(minCssPx);
    expect(metrics.fits, metrics.label).toBe(true);
  }
}
