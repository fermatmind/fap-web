type WebStorage = "localStorage" | "sessionStorage";

export function readBrowserStorage(storage: WebStorage, key: string): string | null {
  try {
    return window[storage].getItem(key);
  } catch {
    return null;
  }
}

export function writeBrowserStorage(storage: WebStorage, key: string, value: string): boolean {
  try {
    window[storage].setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

export function readBrowserCookies(): string {
  try {
    return document.cookie;
  } catch {
    return "";
  }
}

export function writeBrowserCookie(value: string): void {
  try {
    document.cookie = value;
  } catch {
    // Browser policy can reject even first-party cookies in an embedded page.
  }
}
