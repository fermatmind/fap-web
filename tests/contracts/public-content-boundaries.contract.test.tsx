import fs from "node:fs";
import path from "node:path";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { LocaleProvider } from "@/components/i18n/LocaleContext";
import { PublicContentError } from "@/components/states/PublicContentError";
import { PublicContentLoading } from "@/components/states/PublicContentLoading";

const reportBrowserError = vi.hoisted(() => vi.fn());

vi.mock("@/lib/observability/browserErrorReport", async (original) => ({
  ...await original<typeof import("@/lib/observability/browserErrorReport")>(),
  reportBrowserError,
}));

const read = (relativePath: string) =>
  fs.readFileSync(path.join(process.cwd(), relativePath), "utf8");

const families = ["articles", "topics", "career", "tests", "support", "research"] as const;

describe("public content route boundaries", () => {
  beforeEach(() => {
    reportBrowserError.mockReset();
    window.history.replaceState(null, "", "/");
  });

  it("renders a localized accessible loading shell without editorial fallback", () => {
    render(
      <LocaleProvider locale="zh">
        <PublicContentLoading />
      </LocaleProvider>
    );

    expect(screen.getByRole("status", { name: "正在加载页面内容" })).toHaveAttribute("aria-busy", "true");
    expect(screen.getByRole("status")).toHaveAttribute("data-public-content-loading", "true");
  });

  it("captures a bounded public error and exposes retry", () => {
    const reset = vi.fn();
    const error = Object.assign(new Error("temporary"), { digest: "digest-1" });

    render(
      <LocaleProvider locale="en">
        <PublicContentError error={error} reset={reset} surface="topics" />
      </LocaleProvider>
    );

    expect(screen.getByRole("alert")).toHaveAttribute("data-public-content-error", "topics");
    expect(reportBrowserError).toHaveBeenCalledWith(error, "topics");
    const retryButton = screen.getByRole("button", { name: "Reload" });
    fireEvent.click(retryButton);
    fireEvent.click(retryButton);
    expect(reset).toHaveBeenCalledTimes(2);
    expect(retryButton).toBeEnabled();
  });

  it("locks a Career detail retry while its real route reload is in progress", () => {
    const reset = vi.fn();
    const retryAction = vi.fn();
    const error = new Error("temporary");

    render(
      <LocaleProvider locale="en">
        <PublicContentError
          error={error}
          reset={reset}
          retryAction={retryAction}
          surface="career"
        />
      </LocaleProvider>
    );

    const retryButton = screen.getByRole("button", { name: "Reload" });
    fireEvent.click(retryButton);
    fireEvent.click(retryButton);

    expect(retryAction).toHaveBeenCalledOnce();
    expect(reset).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Reloading…" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Reloading…" })).toHaveAttribute("aria-busy", "true");
  });

  it("uses the route locale and reveals the exact URL locally if Clipboard is unavailable", async () => {
    window.history.replaceState(null, "", "/zh-TW/tests?source=webview#start");
    const error = new TypeError("Map.groupBy is not a function");
    render(<PublicContentError error={error} reset={vi.fn()} surface="tests" />);
    expect(screen.getByRole("heading", { name: "暫時無法載入此頁面" })).toBeVisible();
    expect(screen.getByText("err: TypeError / groupBy")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "複製目前連結" }));
    expect(await screen.findByText(window.location.href)).toBeVisible();
  });

  it("makes Career errors start a new route request without frontend content fallback", () => {
    const source = read("app/(localized)/[locale]/career/error.tsx");

    expect(source).toContain("window.location.reload()");
    expect(source).toContain('surface="career" retryAction={reloadCareerRoute}');
    expect(source).not.toContain("fallback");
  });

  it("keeps errors bounded without streaming public navigation behind a loading shell", () => {
    for (const family of families) {
      const root = `app/(localized)/[locale]/${family}`;
      const error = read(`${root}/error.tsx`);
      if (family === "support" || family === "research") {
        expect(read(`${root}/loading.tsx`)).toContain("<PublicContentLoading />");
      } else {
        expect(fs.existsSync(path.join(process.cwd(), root, "loading.tsx"))).toBe(false);
      }
      expect(error).toContain('"use client"');
      if (family === "career") {
        expect(error).toContain('<PublicContentError {...props} surface="career" retryAction={reloadCareerRoute} />');
      } else {
        expect(error).toContain(`<PublicContentError {...props} surface="${family}" />`);
      }
    }
  });

  it("keeps the interactive assessment runner's loading shell", () => {
    expect(read("app/(localized)/[locale]/tests/[slug]/take/loading.tsx")).toContain("<PublicContentLoading />");
  });

  it("keeps personality errors bounded without a route loading shell that hides server-rendered comparison content", () => {
    const root = "app/(localized)/[locale]/personality";
    const error = read(`${root}/error.tsx`);

    expect(fs.existsSync(path.join(process.cwd(), root, "loading.tsx"))).toBe(false);
    expect(error).toContain('"use client"');
    expect(error).toContain('<PublicContentError {...props} surface="personality" />');
  });
});
