import type { Locator } from "@playwright/test";

export async function clickRatingOption(radio: Locator) {
  // Leave the previous card's hover area before targeting a new radio.
  await radio.page().mouse.move(1, 1);
  await radio.click();
}
