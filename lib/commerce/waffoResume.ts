import { abortAfter } from "@/lib/browser/compat";
import { buildApiUrl } from "@/lib/api-base";
import type { OrderStatusResponse } from "@/lib/api/v0_3";
import { hasAnalyticsConsent } from "@/lib/consent/store";

const RESUME_KEY = "checkout_resume";

export const isWeChat = (agent: string) => /MicroMessenger(?:\/|$)/i.test(agent);
export const isMobileCheckout = (agent: string) => /Android|iPhone|iPad|iPod|Mobile|MicroMessenger/i.test(agent);

export function buildCheckoutResumePath(locale: string, orderNo: string, token?: string | null, share = false): string {
  const query = new URLSearchParams({ order_no: orderNo });
  if (token && share) query.set("resume_token", token);
  const fragment = token && !share ? "#"+new URLSearchParams({ [RESUME_KEY]: token }).toString() : "";
  return "/" + locale + "/pay/resume?" + query.toString() + fragment;
}

export function readWaffoResumeToken(hash: string): string | null {
  return validateResumeToken(new URLSearchParams(hash.replace(/^#/, "")).get(RESUME_KEY));
}

function waffoBrowserPath(orderNo: string): string {
  return "/api/commerce/waffo/" + encodeURIComponent(orderNo);
}

export async function getWaffoBrowserOrder(orderNo: string, locale?: string): Promise<OrderStatusResponse | null> {
  const query = locale ? "?" + new URLSearchParams({ locale }) : "";
  const response = await fetch(waffoBrowserPath(orderNo) + query, {
    cache: "no-store", credentials: "same-origin", redirect: "error", signal: abortAfter(18000),
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Unable to check the Waffo browser order");
  return response.json() as Promise<OrderStatusResponse>;
}

export async function authorizeWaffoBrowser(orderNo: string, resumeToken: string): Promise<OrderStatusResponse> {
  const response = await fetch(waffoBrowserPath(orderNo), {
    method: "POST", cache: "no-store", credentials: "same-origin", redirect: "error", referrerPolicy: "no-referrer",
    headers: { "X-Payment-Recovery-Token": resumeToken },
    signal: abortAfter(18000),
  });
  const order = response.status === 204 ? await getWaffoBrowserOrder(orderNo) : null;
  if (!order) throw new Error("Waffo checkout authorization unavailable");
  return order;
}

export function validateResumeToken(token: string | null): string | null {
  return token && /^[A-Za-z0-9_-]{1,1600}\.[A-Za-z0-9_-]{43}$/.test(token) ? token : null;
}

export function storeCheckoutResume(orderNo: string, token: string): void {
  try { window.sessionStorage.setItem("fm.checkout_access." + orderNo, token); } catch {}
}

export function storedCheckoutResume(orderNo: string): string | null {
  try { return validateResumeToken(window.sessionStorage.getItem("fm.checkout_access." + orderNo)); } catch { return null; }
}

function resumeStorageKey(orderNo: string): string {
  return "fm.checkout_resume." + orderNo;
}

export function rememberWaffoReturn(orderNo: string, token: string): void {
  try {
    window.sessionStorage.setItem(resumeStorageKey(orderNo), token);
  } catch {
    // The original first-party continue link remains available.
  }
}

export function takeWaffoReturn(orderNo: string): string | null {
  try {
    const key = resumeStorageKey(orderNo);
    const token = window.sessionStorage.getItem(key);
    window.sessionStorage.removeItem(key);
    return token ? readWaffoResumeToken(RESUME_KEY + "=" + token) : null;
  } catch {
    return null;
  }
}

type Stage = "attempt_open" | "return" | "resume";

export function observeCheckoutResume(token: string | null, stage: Stage): void {
  if (!token || !hasAnalyticsConsent() || process.env.NEXT_PUBLIC_ANALYTICS_ENABLED !== "true") return;
  void fetch(buildApiUrl("/v0.3/orders/payment-observation"), {
    method: "POST",
    keepalive: true,
    cache: "no-store",
    credentials: "omit",
    referrerPolicy: "no-referrer",
    headers: { "Content-Type": "application/json", "X-Payment-Recovery-Token": token },
    body: JSON.stringify({ stage, consent: "granted" }),
  }).catch(() => undefined);
}
