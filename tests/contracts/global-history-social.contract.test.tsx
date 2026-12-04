import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { GlobalHistoryResultV2 } from "@/components/entertainment/GlobalHistoryResultV2";
import { HISTORY_DATASET_DOI, globalHistoryResultPath } from "@/lib/entertainment/global-history/config";
import { historyTypeCount } from "@/lib/entertainment/global-history/dataset-sample";
import { globalHistoryGeoEditorial } from "@/lib/entertainment/global-history/geo-editorial";
import { globalHistoryResultKey } from "@/lib/entertainment/global-history/local-result";
import { findHistoryPerson } from "@/lib/entertainment/global-history/people";
import { getHistoryResult } from "@/lib/entertainment/global-history/result-v2";

const tracking = vi.hoisted(() => {
  vi.stubEnv("NEXT_PUBLIC_ANALYTICS_ENABLED", "true");
  return vi.fn();
});
vi.mock("@/lib/tracking/client", () => ({ trackClientEvent: tracking }));
vi.mock("@/lib/tracking/internalTraffic", async (load) => ({
  ...await load<typeof import("@/lib/tracking/internalTraffic")>(),
  shouldAllowBrowserAnalyticsRuntime: () => ({ allowed: true }),
}));
vi.mock("@/lib/tracking/vibeCafe", () => ({ trackVibeCafePageView: vi.fn() }));
vi.mock("@/lib/entertainment/activity", () => ({ recordEntertainmentActivity: vi.fn() }));
vi.mock("next/navigation", async (load) => ({
  ...await load<typeof import("next/navigation")>(),
  usePathname: () => window.location.pathname,
  useRouter: () => ({ push: vi.fn() }),
}));

const initialPath = window.location.pathname;
const originalShare = Object.getOwnPropertyDescriptor(navigator, "share");
const originalClipboard = Object.getOwnPropertyDescriptor(navigator, "clipboard");

afterEach(() => {
  cleanup();
  sessionStorage.clear();
  localStorage.removeItem("fm_consent_v1");
  window.history.replaceState(null, "", initialPath);
  if (originalShare) Object.defineProperty(navigator, "share", originalShare);
  else Reflect.deleteProperty(navigator, "share");
  if (originalClipboard) Object.defineProperty(navigator, "clipboard", originalClipboard);
  else Reflect.deleteProperty(navigator, "clipboard");
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  tracking.mockClear();
});

function renderMatchedShare(coarsePointer: boolean) {
  const person = findHistoryPerson("martin-luther-king-jr")!;
  const result = getHistoryResult(person)!;
  sessionStorage.setItem(globalHistoryResultKey, JSON.stringify({ id: person.id, vector: [0, 1, 2, 3, 4, 5], privateEmail: "person@example.com" }));
  vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: coarsePointer })));
  const share = vi.fn().mockResolvedValue(undefined);
  const copy = vi.fn().mockResolvedValue(undefined);
  Object.defineProperty(navigator, "share", { configurable: true, value: share });
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: copy } });
  render(<GlobalHistoryResultV2 person={person} result={result} locale="en" traditionalCopy={text => text} />);
  const title = `${person.name.en} · ${result.personality_benchmark.inferred_mbti} · ${result.personality_benchmark.title.en}`;
  const fact = globalHistoryGeoEditorial[person.id]?.decision.fact.en;
  expect(fact).toBeDefined();
  const count = historyTypeCount(result.personality_benchmark.inferred_mbti);
  const sample = `Share of the 488-figure editorial roster · ${count} / 488 (${(count / 488 * 100).toFixed(1)}%)`;
  return { share, copy, title, fact, sample, path: globalHistoryResultPath("en", person.id) };
}

it("shows the matched portrait and invokes mobile system share with public evidence, roster share and canonical URL", async () => {
  const { share, copy, title, fact, sample, path } = renderMatchedShare(true);
  expect(screen.getByRole("heading", { level: 1, name: "Martin Luther King Jr." })).toBeVisible();
  const traits = screen.getByRole("list", { name: "Core traits" });
  expect(traits.children).toHaveLength(3);
  expect(traits).toHaveTextContent("Birmingham Letter");
  expect(screen.queryByText("Copy profile citation")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Share result" }));
  await waitFor(() => expect(share).toHaveBeenCalledWith({
    title, text: `${title}\n${fact}\n${sample}\nDOI: ${HISTORY_DATASET_DOI}`, url: expect.stringContaining(path),
  }));
  expect(screen.getByRole("link", { name: `DOI: ${HISTORY_DATASET_DOI}` }))
    .toHaveAttribute("href", "/en/tests/explore/global-history-quiz/personality-atlas");
  expect(copy).not.toHaveBeenCalled();
});

it("copies the complete desktop share text and shows confirmation", async () => {
  const { share, copy, title, fact, sample, path } = renderMatchedShare(false);
  fireEvent.click(screen.getByRole("button", { name: "Share result" }));
  expect(await screen.findByText("Share text copied")).toBeVisible();
  expect(copy).toHaveBeenCalledWith(expect.stringContaining(`${title}\n${fact}\n${sample}\n`));
  expect(copy.mock.calls[0][0]).toContain(path);
  expect(copy.mock.calls[0][0]).not.toMatch(/person@example.com|0,1,2,3,4,5|story match/);
  expect(share).not.toHaveBeenCalled();
});
