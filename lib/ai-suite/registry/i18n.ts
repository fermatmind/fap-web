import type { AiSuiteLocale } from "../schemas/types";

export function isRtlLocale(locale: AiSuiteLocale, pseudoMode?: "expanded" | "rtl"): boolean {
  if (locale === "pseudo-xx") {
    return pseudoMode === "rtl";
  }
  return false;
}

export function getHtmlLang(locale: AiSuiteLocale): string {
  switch (locale) {
    case "en":
      return "en";
    case "zh":
      return "zh-CN";
    case "zh-TW":
      return "zh-TW";
    case "pseudo-xx":
      return "en-x-pseudo";
  }
}

export function interpolate(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{([a-zA-Z0-9_]+)\}/g, (match, key) => {
    if (Object.prototype.hasOwnProperty.call(vars, key)) {
      return String(vars[key]);
    }
    return match;
  });
}

export function extractPlaceholders(text: string): string[] {
  const found = new Set<string>();
  const re = /\{([a-zA-Z0-9_]+)\}/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    found.add(m[1]);
  }
  return Array.from(found).sort();
}

export interface ParityIssue {
  path: string;
  reason: string;
}

/**
 * Strictly validates that a target locale JSON pack matches `en.master.json` in:
 * - key structure
 * - value types
 * - array lengths
 * - interpolation placeholders ({var})
 * - stable IDs (`id` fields in arrays of objects)
 */
export function validateLocaleParity(
  master: unknown,
  candidate: unknown,
  currentPath = "$"
): ParityIssue[] {
  const issues: ParityIssue[] = [];

  if (master === null || candidate === null) {
    if (master !== candidate) {
      issues.push({ path: currentPath, reason: "null mismatch" });
    }
    return issues;
  }

  if (Array.isArray(master)) {
    if (!Array.isArray(candidate)) {
      issues.push({ path: currentPath, reason: "expected array" });
      return issues;
    }
    if (master.length !== candidate.length) {
      issues.push({
        path: currentPath,
        reason: `array length mismatch: master=${master.length}, candidate=${candidate.length}`,
      });
    }
    const len = Math.min(master.length, candidate.length);
    for (let i = 0; i < len; i++) {
      const mItem = master[i];
      const cItem = candidate[i];
      if (
        mItem &&
        cItem &&
        typeof mItem === "object" &&
        typeof cItem === "object" &&
        !Array.isArray(mItem) &&
        !Array.isArray(cItem) &&
        "id" in mItem
      ) {
        if ((mItem as { id: unknown }).id !== (cItem as { id: unknown }).id) {
          issues.push({
            path: `${currentPath}[${i}].id`,
            reason: `stable id mismatch: master=${String((mItem as { id: unknown }).id)}, candidate=${String((cItem as { id: unknown }).id)}`,
          });
        }
      }
      issues.push(...validateLocaleParity(mItem, cItem, `${currentPath}[${i}]`));
    }
    return issues;
  }

  if (typeof master === "object") {
    if (typeof candidate !== "object" || Array.isArray(candidate)) {
      issues.push({ path: currentPath, reason: "expected object" });
      return issues;
    }
    const mObj = master as Record<string, unknown>;
    const cObj = candidate as Record<string, unknown>;
    const mKeys = Object.keys(mObj).sort();
    const cKeys = Object.keys(cObj).sort();

    for (const k of mKeys) {
      if (!(k in cObj)) {
        issues.push({ path: `${currentPath}.${k}`, reason: "missing key" });
      }
    }
    for (const k of cKeys) {
      if (!(k in mObj)) {
        issues.push({ path: `${currentPath}.${k}`, reason: "extra key" });
      }
    }
    for (const k of mKeys) {
      if (k in cObj) {
        if (k === "locale" || k === "slug") {
          continue;
        }
        issues.push(...validateLocaleParity(mObj[k], cObj[k], `${currentPath}.${k}`));
      }
    }
    return issues;
  }

  if (typeof master !== typeof candidate) {
    issues.push({
      path: currentPath,
      reason: `type mismatch: master=${typeof master}, candidate=${typeof candidate}`,
    });
    return issues;
  }

  if (typeof master === "string" && typeof candidate === "string") {
    if (master.trim().length > 0 && candidate.trim().length === 0) {
      issues.push({ path: currentPath, reason: "empty translation string" });
    }
    const mPh = extractPlaceholders(master);
    const cPh = extractPlaceholders(candidate);
    if (mPh.join(",") !== cPh.join(",")) {
      issues.push({
        path: currentPath,
        reason: `placeholder mismatch: master=[${mPh.join(",")}], candidate=[${cPh.join(",")}]`,
      });
    }
  }

  return issues;
}

/**
 * Deterministic pseudo-localization generator preserving `{placeholders}` and expanding text ~35%
 * to stress-test layout overflow, wrapping, and RTL mirroring.
 */
export function pseudoLocalizeString(input: string): string {
  const charMap: Record<string, string> = {
    a: "à", e: "ë", i: "ï", o: "ô", u: "û",
    A: "À", E: "Ë", I: "Ï", O: "Ô", U: "Û",
    c: "ç", n: "ñ", s: "š", y: "ÿ",
  };
  let out = "";
  let inBrace = false;
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (ch === "{") {
      inBrace = true;
      out += ch;
      continue;
    }
    if (ch === "}") {
      inBrace = false;
      out += ch;
      continue;
    }
    if (inBrace) {
      out += ch;
      continue;
    }
    out += charMap[ch] ?? ch;
  }
  const padLen = Math.max(3, Math.ceil(input.length * 0.3));
  const pad = "·".repeat(Math.min(padLen, 18));
  return `[${out} ${pad}]`;
}
