import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { IqOptionBoard } from "@/components/quiz/iq/IqOptionBoard";
import { IqImageGraphic } from "@/components/quiz/iq/IqStemSvg";
import { IqImageCacheProvider } from "@/components/quiz/iq/IqImageCache";
import { createIqImageCache, fetchIqImageBlob } from "@/lib/iq/imageAsset";
import { setFmToken } from "@/lib/auth/fmToken";

const { refresh } = vi.hoisted(() => ({ refresh: vi.fn() }));
vi.mock("@/lib/auth/fmToken", async (importOriginal) => ({
  ...await importOriginal<typeof import("@/lib/auth/fmToken")>(),
  requestGuestToken: refresh,
}));

const token = "fm_00000000-0000-4000-8000-000000000001";
const origin = "https://api.fermatmind.com";
function imageUrl(question: number, filename = `q${question}-question.webp`) {
  return `${origin}/api/v0.3/iq-owner-original-30/assets/iq_owner_original_30/q${String(question).padStart(2, "0")}/${filename}?attempt_id=fixture-attempt`;
}
function imageResponse() {
  return new Response(new Blob(["webp"]), { headers: { "Content-Type": "image/webp" } });
}

describe("attempt-bound IQ image delivery", () => {
  afterEach(() => { vi.restoreAllMocks(); Reflect.deleteProperty(HTMLImageElement.prototype, "decode"); });
  beforeEach(() => {
    window.history.replaceState({}, "", "/en/tests/iq-test-intelligence-quotient-assessment/take");
    setFmToken(token);
    refresh.mockReset();
    vi.stubGlobal("fetch", vi.fn().mockImplementation(async () => imageResponse()));
    Object.defineProperty(URL, "createObjectURL", { configurable: true, value: vi.fn(() => "blob:iq-fixture") });
    Object.defineProperty(URL, "revokeObjectURL", { configurable: true, value: vi.fn() });
  });

  it("loads all 30 stems and 180 options with authorization and releases their blobs", async () => {
    const assets = Array.from({ length: 30 }, (_, index) => {
      const n = index + 1;
      return [imageUrl(n), ..."abcdef".split("").map((code) => imageUrl(n, `q${n}-option-${code}.webp`))];
    }).flat();
    const view = render(<>{assets.map((src) => <IqImageGraphic key={src} image={{ src, alt: "IQ fixture" }} />)}</>);
    // No protected source may be assigned to an img before its authenticated blob is ready.
    expect(screen.queryAllByRole("img")).toHaveLength(0);
    await waitFor(() => expect(screen.getAllByRole("img")).toHaveLength(210));
    for (const image of screen.getAllByRole("img")) expect(image).toHaveAttribute("src", "blob:iq-fixture");
    view.unmount();
    expect(fetch).toHaveBeenCalledTimes(210);
    for (const [url, init] of vi.mocked(fetch).mock.calls) {
      expect(assets).toContain(url);
      expect(init).toMatchObject({
        headers: { Authorization: `Bearer ${token}` }, redirect: "error", cache: "no-store",
      });
    }
    expect(URL.revokeObjectURL).toHaveBeenCalledTimes(210);
  });

  it("retries an expired token once using the existing guest identity", async () => {
    const renewed = "fm_00000000-0000-4000-8000-000000000002";
    refresh.mockImplementation(async () => { setFmToken(renewed); return renewed; });
    vi.mocked(fetch).mockResolvedValueOnce(new Response(null, { status: 401 }));
    await fetchIqImageBlob(imageUrl(1), new AbortController().signal);
    expect(refresh).toHaveBeenCalledTimes(1);
    expect(refresh).toHaveBeenCalledWith(expect.objectContaining({ anonId: expect.any(String) }));
    expect(vi.mocked(fetch).mock.calls[1]?.[1]?.headers).toMatchObject({ Authorization: `Bearer ${renewed}` });
  });

  it("never sends the token to a different asset host", async () => {
    await expect(fetchIqImageBlob(imageUrl(1).replace(origin, "https://assets.fermatmind.com"), new AbortController().signal)).rejects.toThrow("Invalid IQ image endpoint");
    expect(fetch).not.toHaveBeenCalled();
  });

  it("resolves a relative asset against the configured API origin", async () => {
    await fetchIqImageBlob(imageUrl(1).replace(origin, ""), new AbortController().signal);
    expect(fetch).toHaveBeenCalledWith(imageUrl(1), expect.objectContaining({
      headers: expect.objectContaining({ Authorization: `Bearer ${token}` }),
    }));
  });

  it("preserves an explicitly same-origin asset URL", async () => {
    const sameOriginAsset = imageUrl(1).replace(origin, window.location.origin);
    await fetchIqImageBlob(sameOriginAsset, new AbortController().signal);
    expect(fetch).toHaveBeenCalledWith(sameOriginAsset, expect.objectContaining({
      headers: expect.objectContaining({ Authorization: `Bearer ${token}` }),
    }));
  });

  it("routes an absolute first-party asset through the configured same-origin proxy", async () => {
    vi.stubEnv("NEXT_PUBLIC_USE_SAME_ORIGIN_API_PROXY", "true");
    vi.resetModules();
    try {
      const { fetchIqImageBlob: fetchThroughProxy } = await import("@/lib/iq/imageAsset");
      const { setFmToken: setProxyToken } = await import("@/lib/auth/fmToken");
      setProxyToken(token);
      await fetchThroughProxy(imageUrl(1), new AbortController().signal);
      expect(fetch).toHaveBeenCalledWith(imageUrl(1).replace(origin, ""), expect.objectContaining({
        headers: expect.objectContaining({ Authorization: `Bearer ${token}` }),
        redirect: "error",
      }));
    } finally {
      vi.unstubAllEnvs();
      vi.resetModules();
    }
  });

  it("loads PNG stems and JPEG assets while rejecting active SVG responses", async () => {
    for (const type of ["image/png", "image/jpeg"]) {
      vi.mocked(fetch).mockResolvedValueOnce(new Response(new Blob([type]), { headers: { "Content-Type": type } }));
      await expect(fetchIqImageBlob(imageUrl(8, "q8-question.png"), new AbortController().signal)).resolves.toBeInstanceOf(Blob);
    }
    vi.mocked(fetch).mockResolvedValueOnce(new Response("<svg />", { headers: { "Content-Type": "image/svg+xml" } }));
    await expect(fetchIqImageBlob(imageUrl(1), new AbortController().signal)).rejects.toThrow("Invalid IQ image response");
  });

  it("shows a visible failure for denied or non-image responses", async () => {
    for (const response of [new Response(null, { status: 404 }), new Response("{}", { headers: { "Content-Type": "application/json" } })]) {
      vi.mocked(fetch).mockResolvedValueOnce(response);
      const view = render(<IqImageGraphic image={{ src: imageUrl(1) }} />);
      await screen.findByText(/Image failed to load|图片加载失败/);
      expect(screen.queryByRole("img")).toBeNull();
      view.unmount();
    }
    expect(refresh).not.toHaveBeenCalled();
  });

  it("retries only the failed image without reloading the question or attempt", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(new Response(null, { status: 503 }));
    const view = render(<IqImageCacheProvider><IqImageGraphic image={{ src: imageUrl(1), alt: "Failed stem" }} /></IqImageCacheProvider>);
    fireEvent.click(await screen.findByRole("button", { name: "Retry image: Failed stem" }));
    await screen.findByRole("img", { name: "Failed stem" });
    expect(fetch).toHaveBeenCalledTimes(2);
    expect(vi.mocked(fetch).mock.calls.map(([url]) => url)).toEqual([imageUrl(1), imageUrl(1)]);
    view.unmount();
  });

  it("retries an image render error with a fresh blob instead of the failed cached URL", async () => {
    const view = render(<IqImageCacheProvider><IqImageGraphic image={{ src: imageUrl(1), alt: "Rendered stem" }} /></IqImageCacheProvider>);
    fireEvent.error(await screen.findByRole("img"));
    fireEvent.click(await screen.findByRole("button", { name: "Retry image: Rendered stem" }));
    await screen.findByRole("img", { name: "Rendered stem" });
    expect(fetch).toHaveBeenCalledTimes(2);
    view.unmount();
  });

  it.each(["desktop", "mobile"] as const)("keeps %s image retry separate from choosing an answer", async (layoutMode) => {
    vi.mocked(fetch).mockResolvedValueOnce(new Response(null, { status: 503 }));
    const onChange = vi.fn();
    const view = render(<IqImageCacheProvider><IqOptionBoard questionId="fixture-q1" layoutMode={layoutMode} locale="en" noOptionsLabel="Unavailable" options={[{ code: "A", image: { src: imageUrl(1), alt: "Fixture option A" } }]} onChange={onChange} /></IqImageCacheProvider>);
    const retry = await screen.findByRole("button", { name: "Retry image: Fixture option A" });
    expect(retry.closest('[role="radio"]')).toBeNull();
    fireEvent.click(retry);
    expect(onChange).not.toHaveBeenCalled();
    await screen.findByRole("img", { name: "Fixture option A" });
    fireEvent.click(screen.getByRole("radio", { name: "Option A" }));
    expect(onChange).toHaveBeenCalledExactlyOnceWith("A");
    view.unmount();
  });

  it("cancels obsolete question requests and never displays a late response", async () => {
    let finish!: (response: Response) => void;
    vi.mocked(fetch).mockImplementationOnce(() => new Promise((resolve) => { finish = resolve; }));
    const view = render(<IqImageGraphic image={{ src: imageUrl(1) }} />);
    const signal = vi.mocked(fetch).mock.calls[0]?.[1]?.signal;
    view.rerender(<IqImageGraphic image={{ src: imageUrl(2) }} />);
    await waitFor(() => expect(screen.getByRole("img")).toHaveAttribute("src", "blob:iq-fixture"));
    await act(async () => { finish(imageResponse()); });
    expect(signal?.aborted).toBe(true);
    expect(URL.createObjectURL).toHaveBeenCalledTimes(1);
    view.unmount();
    expect(URL.revokeObjectURL).toHaveBeenCalledTimes(1);
  });

  it("shares decoded images across responsive copies and reuses them immediately on return", async () => {
    const view = render(<IqImageCacheProvider>
      <IqImageGraphic image={{ src: imageUrl(1), alt: "Desktop" }} />
      <IqImageGraphic image={{ src: imageUrl(1), alt: "Mobile" }} />
    </IqImageCacheProvider>);
    await waitFor(() => expect(screen.getAllByRole("img")).toHaveLength(2));
    expect(fetch).toHaveBeenCalledTimes(1);
    view.rerender(<IqImageCacheProvider><span>Next question</span></IqImageCacheProvider>);
    expect(URL.revokeObjectURL).not.toHaveBeenCalled();
    view.rerender(<IqImageCacheProvider><IqImageGraphic image={{ src: imageUrl(1), alt: "Returned" }} /></IqImageCacheProvider>);
    expect(screen.getByRole("img", { name: "Returned" })).toHaveAttribute("src", "blob:iq-fixture");
    expect(fetch).toHaveBeenCalledTimes(1);
    view.unmount();
    expect(URL.revokeObjectURL).toHaveBeenCalledTimes(1);
  });

  it("waits for decoding before making a preload ready and deduplicates concurrent requests", async () => {
    let finishDecode!: () => void;
    Object.defineProperty(HTMLImageElement.prototype, "decode", { configurable: true, value: vi.fn() });
    vi.spyOn(HTMLImageElement.prototype, "decode").mockImplementation(() => new Promise<void>((resolve) => { finishDecode = resolve; }));
    const cache = createIqImageCache();
    const first = cache.load(imageUrl(1));
    expect(cache.load(imageUrl(1))).toBe(first);
    await waitFor(() => expect(HTMLImageElement.prototype.decode).toHaveBeenCalledTimes(1));
    expect(cache.getUrl(imageUrl(1))).toBeUndefined();
    finishDecode();
    await expect(first).resolves.toBe("blob:iq-fixture");
    expect(cache.getUrl(imageUrl(1))).toBe("blob:iq-fixture");
    expect(fetch).toHaveBeenCalledTimes(1);
    cache.dispose();
  });

  it("shows a visible render failure even if a decoded URL remains cached", async () => {
    const view = render(<IqImageCacheProvider><IqImageGraphic image={{ src: imageUrl(1) }} /></IqImageCacheProvider>);
    fireEvent.error(await screen.findByRole("img"));
    await screen.findByText(/Image failed to load|图片加载失败/);
    expect(screen.queryByRole("img")).toBeNull();
    view.unmount();
  });

  it("evicts failed preloads so navigation can retry and keeps attempts separate", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(new Response(null, { status: 404 }));
    const cache = createIqImageCache();
    await expect(cache.load(imageUrl(1))).rejects.toThrow("IQ image unavailable");
    await expect(cache.load(imageUrl(1))).resolves.toBe("blob:iq-fixture");
    await cache.load(imageUrl(1).replace("fixture-attempt", "another-attempt"));
    expect(fetch).toHaveBeenCalledTimes(3);
    cache.dispose();
    expect(URL.revokeObjectURL).toHaveBeenCalledTimes(2);
  });

  it("aborts outstanding preloads when the take session ends and rejects late responses", async () => {
    let finish!: (response: Response) => void;
    vi.mocked(fetch).mockImplementationOnce(() => new Promise((resolve) => { finish = resolve; }));
    const cache = createIqImageCache();
    const pending = cache.load(imageUrl(1));
    const signal = vi.mocked(fetch).mock.calls[0]?.[1]?.signal;
    cache.dispose();
    finish(imageResponse());
    await expect(pending).rejects.toThrow();
    expect(signal?.aborted).toBe(true);
    expect(cache.getUrl(imageUrl(1))).toBeUndefined();
    expect(URL.createObjectURL).not.toHaveBeenCalled();
  });
});
