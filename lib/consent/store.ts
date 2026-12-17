import { readBrowserCookies, writeBrowserCookie, readBrowserStorage, removeBrowserStorage, writeBrowserStorage } from "@/lib/browser/storage";

export type AnalyticsConsent = "unknown" | "granted" | "denied";

type ConsentRecord = {
  analytics: AnalyticsConsent;
  updatedAt: string;
};

const CONSENT_KEY = "fm_consent_v1";

let documentChoice: ConsentRecord | null = null;

function isBrowser() {
  return typeof window !== "undefined";
}

function defaultConsent(): ConsentRecord {
  return {
    analytics: "unknown",
    updatedAt: new Date().toISOString(),
  };
}

export function getConsent(): ConsentRecord {
  if (!isBrowser()) return defaultConsent();

  try {
    if (documentChoice) return documentChoice;
    if (window.location.hash === "#analytics-off") {
      // Preserve a withdrawal through client-side navigation when all writes failed.
      documentChoice = { ...defaultConsent(), analytics: "denied" };
      return documentChoice;
    }
    if (readBrowserCookies().split(/;\s*/).includes("fm_analytics_off=1")) {
      return { ...defaultConsent(), analytics: "denied" };
    }
    const raw = readBrowserStorage("sessionStorage", CONSENT_KEY) ?? readBrowserStorage("localStorage", CONSENT_KEY);
    if (!raw) return defaultConsent();

    const parsed = JSON.parse(raw) as Partial<ConsentRecord>;
    if (
      parsed.analytics === "granted" ||
      parsed.analytics === "denied" ||
      parsed.analytics === "unknown"
    ) {
      return {
        analytics: parsed.analytics,
        updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : new Date().toISOString(),
      };
    }

    return defaultConsent();
  } catch {
    return defaultConsent();
  }
}

export function setAnalyticsConsent(analytics: AnalyticsConsent): ConsentRecord {
  const record: ConsentRecord = {
    analytics,
    updatedAt: new Date().toISOString(),
  };

  if (isBrowser()) {
    if (window.location.hash === "#analytics-off") {
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    }
    if (readBrowserCookies().split(/;\s*/).includes("fm_analytics_off=1")) {
      writeBrowserCookie("fm_analytics_off=; Path=/; Max-Age=0; SameSite=Lax; Secure");
    }
    const value = JSON.stringify(record);
    documentChoice = null;
    removeBrowserStorage("sessionStorage", CONSENT_KEY);
    if (!writeBrowserStorage("localStorage", CONSENT_KEY, value)) {
      removeBrowserStorage("localStorage", CONSENT_KEY);
      if (!writeBrowserStorage("sessionStorage", CONSENT_KEY, value)) {
        documentChoice = record;
        if (analytics === "denied") {
          // Even a read-only storage area may still contain a previous grant.
          writeBrowserCookie("fm_analytics_off=1; Path=/; SameSite=Lax; Secure");
          if (!readBrowserCookies().split(/;\s*/).includes("fm_analytics_off=1")) {
            window.history.replaceState(window.history.state, "", "#analytics-off");
          }
        }
      }
    }
  }

  return record;
}

export function hasAnalyticsConsent(): boolean {
  return getConsent().analytics === "granted";
}
