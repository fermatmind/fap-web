import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, it, vi, expect } from "vitest";
import { Speed } from "@/components/quickplay/Speed";
import { Share } from "@/components/quickplay/Share";
import { trackEvent } from "@/lib/analytics";
vi.mock("@/lib/analytics", () => ({ trackEvent: vi.fn() }));
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.clearAllMocks();
  vi.useRealTimers();
  localStorage.clear();
});
function setup(tool: 0 | 1) {
  vi.useFakeTimers();
  vi.spyOn(Math, "random").mockReturnValue(0);
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  const pad = render(<Speed l="en" tool={tool} />).container.querySelector(
    "button[data-state]",
  )!;
  const key = (repeat = false) => fireEvent.keyDown(pad, { key: " ", repeat });
  const tap = () =>
    fireEvent(
      pad,
      Object.assign(
        new MouseEvent("pointerdown", { button: 0, bubbles: true }),
        { isPrimary: true, pointerType: "touch" },
      ),
    );
  const wait = (n: number) =>
    act(() => {
      vi.advanceTimersByTime(n);
    });
  return { pad, key, tap, wait };
}
it("keeps practice separate and ignores repeated keys and stale timers", () => {
  const { pad, key, wait } = setup(0);
  fireEvent.click(screen.getByRole("checkbox"));
  key();
  key(true);
  expect(pad.getAttribute("data-state")).toBe("wait");
  key();
  expect(pad.getAttribute("data-state")).toBe("jump");
  key();
  fireEvent.blur(window);
  wait(5000);
  expect(pad.getAttribute("data-state")).toBe("pause");
  for (let i = 0; i < 6; i++) {
    key();
    wait(1750);
    key();
  }
  expect(pad.getAttribute("data-state")).toBe("done");
  expect(screen.getByText("False starts 0")).toBeTruthy();
  fireEvent.click(screen.getByText("Download PNG"));
  expect(screen.getByText(/Copy the text instead/)).toBeTruthy();
});
it("isolates interrupted CPS sessions, duplicate events and cooldown", () => {
  const { pad, tap, wait } = setup(1);
  tap();
  fireEvent.blur(window);
  tap();
  fireEvent.click(pad);
  wait(4999);
  tap();
  wait(1);
  tap();
  expect(pad.getAttribute("data-state")).toBe("lock");
  wait(1499);
  tap();
  expect(screen.queryByText("Download PNG")).toBeNull();
  wait(1);
  expect(pad.textContent).toContain("0.40 CPS");
  expect(vi.mocked(trackEvent).mock.calls.map((x) => x[0])).toEqual([
    "quick_game_start",
    "quick_game_retry",
    "quick_game_start",
    "quick_game_complete",
  ]);
});
it("falls back to manual copy and clears stale feedback when picks change", async () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  const view = render(<Share tool={2} l="en" lines={["A"]} />);
  fireEvent.click(screen.getByText("Copy"));
  expect(
    ((await screen.findByRole("textbox")) as HTMLTextAreaElement).value,
  ).toContain("A");
  view.rerender(<Share tool={2} l="en" lines={["B"]} />);
  expect(screen.queryByRole("textbox")).toBeNull();
});
