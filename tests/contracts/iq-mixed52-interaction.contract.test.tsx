import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { IqMemoryOptions } from "@/components/quiz/iq/IqMemoryOptions";
import { IqProfileDialog } from "@/components/quiz/iq/IqProfileDialog";
import { IqResultShell } from "@/components/result/iq/IqResultShell";
import { buildIqMixed52Example } from "@/lib/iq/resultPreviewSamples";

beforeEach(() => {
  Object.defineProperties(HTMLDialogElement.prototype, {
    showModal: { configurable: true, value(this: HTMLDialogElement) { this.setAttribute("open", ""); } },
    close: { configurable: true, value(this: HTMLDialogElement) { this.removeAttribute("open"); } },
  });
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

it("offers three optional fields and allows an empty submission", () => {
  const onSubmit = vi.fn();
  render(<IqProfileDialog locale="en" onBack={vi.fn()} onSubmit={onSubmit} initial={{}} />);
  expect(screen.getAllByRole("combobox")).toHaveLength(3);
  fireEvent.change(screen.getByLabelText("Age group"), { target: { value: "65_plus" } });
  fireEvent.click(screen.getByRole("button", { name: "Save and see results" }));
  expect(onSubmit).toHaveBeenLastCalledWith({ age_band: "65_plus" });
  fireEvent.click(screen.getByRole("button", { name: "Skip and see results" }));
  expect(onSubmit).toHaveBeenLastCalledWith({});
});

it("only reveals memory options after the stimulus disappears", () => {
  vi.useFakeTimers();
  const onExpose = vi.fn();
  render(<IqMemoryOptions locale="en" exposed={false} onExpose={onExpose} stimulus="3  6  9">
    <button type="button">Choose sequence</button>
  </IqMemoryOptions>);
  expect(screen.queryByRole("button", {name: "Choose sequence"})).toBeNull();
  fireEvent.click(screen.getByRole("button", {name: "Show sequence"}));
  expect(onExpose).toHaveBeenCalledOnce();
  expect(screen.queryByRole("button", {name: "Choose sequence"})).toBeNull();
  act(() => vi.advanceTimersByTime(5500));
  expect(screen.queryByText(/3\s+6\s+9/u)).toBeNull();
  expect(screen.getByRole("button", {name: "Choose sequence"})).toBeInTheDocument();
});

it("shows totals and eight measured groups without an estimated IQ", () => {
  render(<IqResultShell locale="en" reportData={buildIqMixed52Example()} resultData={null} accessView={null} />);
  expect(screen.getByTestId("iq-correct-count")).toHaveTextContent("34/52");
  expect(screen.getByTestId("iq-performance-atn")).toHaveTextContent("1/3");
  expect(screen.getByTestId("iq-performance-wmr")).toHaveTextContent("3/4");
  expect(screen.queryByTestId("iq-standard-score-module")).toBeNull();
  expect(screen.queryByTestId("iq-percentile-unavailable")).toBeNull();
});
