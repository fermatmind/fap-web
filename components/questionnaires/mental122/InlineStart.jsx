"use client";
export function scaleOptions(l) {
  const labels =
    l === 2
      ? ["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"]
      : ["非常不同意", "不同意", "中立", "同意", "非常同意"];
  return labels.map((text, i) => ({ code: String(i), text }));
}

const key = "fm.mental122.inline.v1";
let pendingInline = "";
export function rememberInline(path, answers, version = "") {
  pendingInline = JSON.stringify({ path, version, time: Date.now(), answers });
}
// The ad-enabled landing and the private quiz may load in separate documents.
// Consume once in this tab. Never put answers in URLs or analytics.
export function consumeInlineAnswers(version = "") {
  const resume = location.hash === "#continue";
  if (resume)
    history.replaceState(
      history.state,
      "",
      location.pathname + location.search,
    );
  try {
    const memory = pendingInline;
    pendingInline = "";
    const raw = memory || sessionStorage.getItem(key);
    if (!raw) return [];
    if (!memory) sessionStorage.removeItem(key);
    if (!resume) return [];
    const { path, time, answers, version: saved } = JSON.parse(raw);
    // Accept legacy unversioned drafts only during the existing one-minute window.
    if (saved !== undefined && saved !== version) return [];
    const elapsed = Date.now() - time;
    if (path !== location.pathname || !(elapsed >= 0 && elapsed < 60000))
      return [];
    if (
      Array.isArray(answers) &&
      answers.length >= 1 &&
      answers.length <= 3 &&
      answers.every((v) => typeof v === "string" && /^[0-4]$/.test(v))
    )
      return answers;
  } catch {
    // Direct starts also work with storage disabled.
  }
  return [];
}

export function continueInline(start, answers, version = "") {
  try {
    sessionStorage.setItem(
      key,
      JSON.stringify({ path: start, version, time: Date.now(), answers }),
    );
  } catch {
    return false;
  }
  location.replace(start + "#continue");
  return true;
}
