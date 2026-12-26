import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { CookieBanner } from "@/components/legal/CookieBanner";
import { assessmentPaths } from "@/lib/i18n/assessmentPaths";
import { isCookieBannerPath } from "@/lib/consent/bannerPaths";
import { getBrowserAnalyticsSuppressionDecision, shouldLoadBrowserAnalyticsScripts } from "@/lib/tracking/browserAnalyticsSuppression";

const route = vi.hoisted(() => ({ pathname: "/es", search:"" }));
vi.mock("next/navigation", () => ({ useSearchParams: () => new URLSearchParams(route.search), usePathname: () => route.pathname }));
const native = {locale:"es",message:"prompt",accept:"yes",decline:"no",change:"edit"};
afterEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
  route.pathname = "/es";
  route.search = "";
});

it.each(["es","ar","fa","ur","hi","bn","mr","ta","ru","vi","th","tl"])("allows a prompt on public %s paths without starting analytics after consent", locale => {
  for (const path of ["", ...Object.values(assessmentPaths).flatMap(path => [path,path+"/take"])]) {
    const pathname = "/"+locale+path;
    expect(isCookieBannerPath(pathname)).toBe(true);
    expect(getBrowserAnalyticsSuppressionDecision({pathname}).suppressed).toBe(true);
    expect(shouldLoadBrowserAnalyticsScripts({pathname,consent:true,env:"production",host:"fermatmind.com",allowedHosts:["fermatmind.com"]}).allowed).toBe(false);
  }
  for (const suffix of ["/orders/1","/result/1","/print","/tests/seven-deadly-sins","/internal","/pdf-download"]) {
    expect(isCookieBannerPath("/"+locale+suffix)).toBe(false);
  }
});

it.each(["yes","no"])("keeps a %s choice across routes and allows changes on return", async choice => {
  const view=render(<CookieBanner native={native}/>);
  fireEvent.click(await screen.findByText(choice));
  expect(await screen.findByText("edit")).toBeVisible();
  route.pathname="/es"+assessmentPaths.iq;
  view.rerender(<CookieBanner native={native}/>);
  expect(screen.queryByText("prompt")).toBeNull();
  route.pathname="/es";
  view.rerender(<CookieBanner native={native}/>);
  fireEvent.click(await screen.findByText("edit"));
  fireEvent.click(await screen.findByText("no"));
  expect(JSON.parse(localStorage.getItem("fm_consent_v1")!).analytics).toBe("denied");
});

it("does not turn a hidden prompt into consent", () => {
  route.pathname="/es/result/123";
  const view=render(<CookieBanner native={native}/>);
  expect(screen.queryByText("prompt")).toBeNull();
  route.pathname="/es";
  route.search="token=private";
  view.rerender(<CookieBanner native={native}/>);
  expect(screen.queryByText("prompt")).toBeNull();
  expect(localStorage.getItem("fm_consent_v1")).toBeNull();
});
