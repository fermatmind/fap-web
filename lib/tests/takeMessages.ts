import type { DisplayLocale } from "@/lib/i18n/locales";

export function retryLabel(locale: DisplayLocale, seconds?: number | null): string {
  if (seconds && seconds > 0) {
    if (locale === "zh-TW") return `請等待 ${seconds} 秒`;
    return locale === "zh" ? `请等待 ${seconds} 秒` : `Wait ${seconds}s`;
  }
  return locale === "zh-TW" ? "重試" : locale === "zh" ? "重试" : "Retry";
}

export function takeMessage(locale: DisplayLocale, stage: "load" | "start" | "submit" | "draft", message?: string | null) {
  if (locale === "en") return message;
  const tw = locale === "zh-TW";
  const source = message ?? "";
  if (stage === "draft") return tw ? "目前的草稿已失效，請重新開始。" : "当前草稿已失效，请重新开始。";
  if (/暂未确认提交成功|Submission could not be confirmed/.test(source)) {
    return tw ? "尚未確認是否提交成功。答案仍保留在此頁，請重新提交。" : "暂未确认提交成功。答案仍保留在当前页面，请重新提交。";
  }
  const missing = source.match(/请先完成第 (\d+) 题再提交/);
  if (missing) return tw ? `請先完成第 ${missing[1]} 題再提交。` : source;
  if (/请先完成所有题目|Please answer every question/.test(source)) return tw ? "請先完成所有題目再提交。" : "请先完成所有题目再提交。";
  if (/请求过于频繁|Too many requests|rate limit/i.test(source)) {
    const seconds = source.match(/(\d+)\s*(?:秒|seconds)/)?.[1];
    if (seconds) return tw ? `請求過於頻繁，請等待 ${seconds} 秒後重試。` : `请求过于频繁，请等待 ${seconds} 秒后重试。`;
    return tw ? "請求過於頻繁，請稍後再試。" : "请求过于频繁，请稍后重试。";
  }
  if (/会话已过期|登录已过期|session expired/i.test(source)) return tw ? "連線已逾時，請重新整理頁面。" : "会话已过期，请刷新页面。";
  if (/已停止|不再开放|已下线|retired/i.test(source)) return tw ? "此題本已停止開放，請返回測驗介紹選擇現行版本。" : "此题本已停止开放，请返回测评介绍选择当前版本。";
  if (!tw && /\p{Script=Han}/u.test(source)) return source;
  if (stage === "submit") return tw ? "暫時無法提交，請稍後再試。" : "暂时无法提交，请稍后重试。";
  if (stage === "start") return tw ? "暫時無法開始測驗，請稍後再試。" : "暂时无法开始测评，请稍后重试。";
  return tw ? "題目暫時無法載入，請重試。" : "题目暂时无法加载，请重试。";
}
