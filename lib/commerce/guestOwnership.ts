import { readBrowserStorage, writeBrowserStorage } from "@/lib/browser/storage";

const KEY = "fm_career_guest_key_v1";
const validKey = /^[a-f0-9]{64}$/;
let assessmentKey: string | undefined;

// A private browser credential, independent of the public analytics anon_id.
// Only assessment entry can create an in-memory credential. Purchase still requires durable storage.
export function careerGuestHeaders(create = false, allowInMemory = false): Record<string, string> {
  if (typeof window === "undefined") return {};
  const storedKey = readBrowserStorage("localStorage", KEY);
  if (storedKey && validKey.test(storedKey)) return { "X-Career-Guest-Token": storedKey };
  if (!create) return allowInMemory && assessmentKey ? { "X-Career-Guest-Token": assessmentKey } : {};

  const key = assessmentKey ?? Array.from(crypto.getRandomValues(new Uint8Array(32)), byte => byte.toString(16).padStart(2, "0")).join("");
  if (writeBrowserStorage("localStorage", KEY, key)) {
    assessmentKey = undefined;
    return { "X-Career-Guest-Token": key };
  }
  if (!allowInMemory) throw new Error("BROWSER_STORAGE_REQUIRED");
  assessmentKey = key;
  return { "X-Career-Guest-Token": key };
}
