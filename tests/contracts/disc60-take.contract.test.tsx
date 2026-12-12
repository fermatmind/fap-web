import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { webcrypto } from "node:crypto";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { DiscFirstQuestion, DiscTake } from "@/components/disc60/DiscTake";
import { createDraft, key, readDraft } from "@/components/disc60/draft";
import items from "@/components/disc60/questions.json";

const { push, submit } = vi.hoisted(() => ({push: vi.fn(), submit: vi.fn()}));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));
vi.mock("@/lib/api/v0_3", () => ({ saveDiscAssessment: submit }));
vi.mock("@/lib/analytics", () => ({ trackEvent: vi.fn() }));
vi.mock("@/lib/entertainment/activity", () => ({ recordEntertainmentActivity: vi.fn() }));

beforeEach(() => {
  vi.stubGlobal("crypto", webcrypto);
  window.sessionStorage.clear();
  window.localStorage.clear();
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("keeps public content free of scoring keys and rejects corrupted, stale or cross-session progress", () => {
  expect(items).toHaveLength(60);
  for (const [index, item] of items.entries()) {
    expect(Object.keys(item).sort()).toEqual(["id", "text"]);
    expect(item.id).toBe("DISC_L60_" + String(index+1).padStart(3, "0"));
    expect(Object.keys(item.text).sort()).toEqual(["en", "zh", "zh-TW"]);
  }
  const draft = createDraft("zh", "actor");
  expect(readDraft(JSON.stringify(draft), "zh", "actor")).toEqual(draft);
  for (const invalid of [
    {owner: "changed"}, {locale: "en"}, {form_version: "1.0.0"}, {bank_revision: "older"},
    {current_group: 9}, {current_group: 10}, {saved_at: Date.now() - 86400000}, {client_ref: ""}, {answers: {other: "1"}},
    {answers: {DISC_L60_001: "6"}}, {answers: {DISC_L60_001: 2}}, {submission_state: "review"},
  ]) expect(readDraft(JSON.stringify({...draft, ...invalid}), "zh", "actor")).toBeNull();
});

it.each(["zh", "zh-TW", "en"] as const)("hands off one answer once, restores progress and protects existing answers for %s", async locale => {
  render(<DiscFirstQuestion locale={locale} />);
  const first = screen.getAllByRole("radio")[3];
  await waitFor(() => expect(first).toBeEnabled());
  fireEvent.click(first);
  expect(push).toHaveBeenCalledWith(`/${locale}/tests/explore/disc/take`);
  cleanup();
  render(<DiscTake locale={locale} />);
  const radios = await screen.findAllByRole("radio");
  expect(radios).toHaveLength(30);
  expect(radios[3]).toBeChecked();
  await waitFor(() => expect(radios[5]).toHaveFocus());
  fireEvent.keyDown(radios[5], {key: "2"});
  expect(radios[6]).toBeChecked();
  fireEvent.click(screen.getByTestId("disc60-next"));
  await waitFor(() => expect(radios[10]).toHaveFocus());
  cleanup();
  render(<DiscTake locale={locale} />);
  expect((await screen.findAllByRole("radio"))[6]).toBeChecked();
  cleanup();
  render(<DiscFirstQuestion locale={locale} />);
  expect(await screen.findByTestId("disc60-resume")).toHaveTextContent("2/60");
  expect(screen.queryAllByRole("radio")).toHaveLength(0);
  fireEvent.click(screen.getByTestId("disc60-restart"));
  fireEvent.click(screen.getByTestId("disc60-confirm"));
  expect(sessionStorage.getItem(key(locale))).toBeNull();
});

it("checks six answers per group and retries a failed submission with the same reference after reload", async () => {
  render(<DiscTake locale="en" />);
  await screen.findByTestId("disc60-next");
  for (let group = 0; group < 10; group++) {
    const radios = screen.getAllByRole("radio");
    for (let i = 0; i < 6; i++) fireEvent.click(radios[5*i + i%5]);
    fireEvent.click(screen.getByTestId("disc60-next"));
  }
  submit.mockRejectedValueOnce(new Error("offline")).mockResolvedValueOnce({attempt_id: "local-test"});
  fireEvent.click(screen.getByTestId("disc60-submit"));
  await screen.findByTestId("disc60-retry");
  expect(Object.keys(submit.mock.calls[0][0])).toHaveLength(60);
  cleanup();
  render(<DiscTake locale="en" />);
  const retry = await screen.findByTestId("disc60-retry");
  fireEvent.click(retry);
  fireEvent.click(retry);
  await waitFor(() => expect(push).toHaveBeenCalledWith("/en/result/local-test"));
  expect(submit).toHaveBeenCalledTimes(2);
  expect(submit.mock.calls[1][2]).toEqual(submit.mock.calls[0][2]);
  expect(sessionStorage.getItem(key("en"))).toBeNull();
});

it("discards a pending replay if the private guest key rotates independently", async () => {
  render(<DiscTake locale="en" />);
  await screen.findByTestId("disc60-next");
  fireEvent.click(screen.getAllByRole("radio")[0]);
  const pending = JSON.parse(sessionStorage.getItem(key("en"))!);
  pending.answers = Object.fromEntries(items.map(item=>[item.id,"3"]));
  pending.current_group = 9;
  pending.submission_state = "submitting";
  sessionStorage.setItem(key("en"),JSON.stringify(pending));
  const oldKey = localStorage.getItem("fm_career_guest_key_v1");
  expect(oldKey).toMatch(/^[0-9a-f]{64}$/);
  expect(sessionStorage.getItem(key("en"))).not.toContain(oldKey);
  cleanup();
  localStorage.setItem("fm_career_guest_key_v1","d".repeat(64));
  render(<DiscTake locale="en" />);
  expect(await screen.findByRole("alert")).toHaveTextContent("unavailable");
  expect(screen.queryByTestId("disc60-retry")).toBeNull();
  expect(sessionStorage.getItem(key("en"))).toBeNull();
});

it("does not offer a false start when neither anonymous ID store works", async () => {
  const cookie = vi.spyOn(document, "cookie", "get").mockReturnValue("");
  const local = vi.spyOn(Storage.prototype, "getItem").mockReturnValue(null);
  try {
    render(<DiscFirstQuestion locale="en" />);
    expect(await screen.findByRole("alert")).toHaveTextContent("allow local storage or cookies");
    expect(screen.queryByRole("radio")).toBeNull();
  } finally {
    cookie.mockRestore();
    local.mockRestore();
  }
});
