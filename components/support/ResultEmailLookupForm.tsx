"use client";

import Link from "next/link";
import { type FormEvent, useMemo, useState } from "react";
import { Alert } from "@/components/ui/alert";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { ApiError } from "@/lib/api-client";
import { accountNavigationPath } from "@/lib/account/navigation";
import { normalizeSupportedScaleCode, SCALE_CANONICAL_SLUG_MAP } from "@/lib/assessmentSlugMap";
import { lookupResultsByEmail, type ResultEmailLookupItem } from "@/lib/api/v0_3";
import { normalizeCommerceReportPath } from "@/lib/commerce/redirectUrls";
import { localizedPath, type DisplayLocale, type Locale } from "@/lib/i18n/locales";
import { captureError } from "@/lib/observability/sentry";
import { isCoreAssessmentSlug } from "@/lib/tests/coreAssessmentSlugs";
import { stashResultAccessTokenForAttempt } from "@/lib/result/resultAccessTokenHandoff";
import { cn } from "@/lib/utils";

function normalizeText(value: unknown): string {
  return String(value ?? "").trim();
}

function normalizeLookupEmail(value: string): string {
  return value.trim().toLowerCase();
}

function resolveScaleLabel(item: ResultEmailLookupItem, locale: DisplayLocale): string {
  return normalizeText(item.scale_code)
    || normalizeText(item.scale_code_legacy)
    || normalizeText(item.scale_code_v2)
    || (locale === "zh-TW" ? "結果" : "Result");
}

function formatDate(locale: DisplayLocale, value: string | null | undefined): string {
  const normalized = normalizeText(value);
  if (!normalized) {
    return locale === "zh-TW" ? "未提供時間" : locale === "zh" ? "时间未返回" : "Time not returned";
  }

  const date = new Date(normalized);
  if (Number.isNaN(date.getTime())) {
    return normalized;
  }

  return new Intl.DateTimeFormat(locale === "zh" ? "zh-CN" : locale === "en" ? "en-US" : locale, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function withLocaleIfNeeded(path: string, locale: Locale): string {
  if (/^\/(?:en|zh)(?:\/|$)/.test(path)) {
    return path;
  }

  return localizedPath(path, locale);
}

function resolveResultHref(item: ResultEmailLookupItem, locale: DisplayLocale): string | null {
  const sourceLocale = locale === "zh-TW" ? "zh" : locale;
  const resultAccessToken = normalizeText(item.result_access_token);
  const directHref = normalizeCommerceReportPath(item.result_url);
  const attemptId = normalizeText(item.attempt_id);
  const href = directHref ? withLocaleIfNeeded(directHref, sourceLocale)
    : resultAccessToken && attemptId ? localizedPath(`/result/${encodeURIComponent(attemptId)}`, sourceLocale) : null;
  if (!href || locale !== "zh-TW") return href;

  const scale = normalizeSupportedScaleCode(item.scale_code)
    ?? normalizeSupportedScaleCode(item.scale_code_legacy)
    ?? normalizeSupportedScaleCode(item.scale_code_v2);
  if (!scale || !isCoreAssessmentSlug(SCALE_CANONICAL_SLUG_MAP[scale])) return href;
  return href.replace(/^\/zh\/result\/([A-Za-z0-9_-]{1,128})(?=[?#]|$)/u, "/zh-TW/result/$1");
}

export function ResultEmailLookupForm({ locale }: { locale: DisplayLocale }) {
  const [email, setEmail] = useState("");
  const [items, setItems] = useState<ResultEmailLookupItem[] | null>(null);
  const [searchedEmail, setSearchedEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const labels = useMemo(() => {
    if (locale === "zh-TW") {
      return {
        cardDescription: "請輸入儲存結果時使用的電子郵件地址。若目前的工作階段無法直接顯示結果，我們會將安全存取連結寄到該信箱。",
        email: "電子郵件地址",
        submit: "查詢結果",
        submitting: "正在查詢…",
        noMatches: "如果有符合的已儲存結果，我們會將安全存取連結寄到該信箱。請查看收件匣與垃圾郵件。",
        matchesPrefix: "找到以下已儲存的結果：",
        openResult: "開啟結果",
        unavailable: "結果連結暫時無法使用",
        type: "類型",
        submittedAt: "送出時間",
        validation: "請輸入電子郵件地址。",
        genericError: "目前無法查詢結果，請稍後再試。",
        rateLimited: "查詢次數過多，請稍後再試。",
      };
    }
    const isZh = locale === "zh";
    return {
      cardDescription: isZh
        ? "输入保存结果时使用的邮箱。若当前会话无法直接显示结果，我们会向该邮箱发送安全访问链接。"
        : "Enter the email used to save your results. If this session cannot display them directly, we will send secure access links to that address.",
      email: isZh ? "邮箱" : "Email",
      submit: isZh ? "查找结果" : "Find results",
      submitting: isZh ? "正在查找..." : "Finding...",
      noMatches: isZh
        ? "如果存在匹配的已保存结果，安全访问链接将发送到该邮箱。请检查收件箱和垃圾邮件。"
        : "If matching saved results exist, secure access links will be sent to that email. Check your inbox and spam folder.",
      matchesPrefix: isZh ? "找到以下已保存结果：" : "Saved results found:",
      openResult: isZh ? "打开结果" : "Open result",
      unavailable: isZh ? "结果链接暂不可用" : "Result link unavailable",
      type: isZh ? "类型" : "Type",
      submittedAt: isZh ? "提交时间" : "Submitted",
      validation: isZh ? "请输入邮箱。" : "Enter an email address.",
      genericError: isZh ? "暂时无法查找结果，请稍后再试。" : "Unable to find saved results. Try again later.",
      rateLimited: isZh ? "请求过于频繁，请稍后再试。" : "Too many lookup attempts. Try again later.",
    };
  }, [locale]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalizedEmail = normalizeLookupEmail(email);
    if (!normalizedEmail) {
      setError(labels.validation);
      setItems(null);
      return;
    }

    setSubmitting(true);
    setError(null);
    setItems(null);
    setSearchedEmail(normalizedEmail);

    try {
      const response = await lookupResultsByEmail({
        email: normalizedEmail,
        locale,
      });
      setItems(Array.isArray(response.items) ? response.items : []);
    } catch (cause) {
      const message =
        cause instanceof ApiError && cause.status === 429
          ? labels.rateLimited
          : labels.genericError;
      setError(message);
      captureError(cause, {
        route: "/results/lookup",
        stage: "lookup_results_by_email",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardDescription>{labels.cardDescription}</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" data-testid="result-email-lookup-form" onSubmit={handleSubmit}>
            <label className="block space-y-2">
              <span className="text-sm font-medium text-[var(--fm-text)]">{labels.email}</span>
              <input
                data-testid="result-email-lookup-input"
                type="email"
                value={email}
                autoComplete="email"
                inputMode="email"
                required
                className="h-12 w-full rounded-[8px] border border-[var(--fm-border)] bg-white px-3 text-sm text-[var(--fm-text)] shadow-inner outline-none transition focus:border-[var(--fm-trust-blue)] focus:ring-2 focus:ring-[var(--fm-focus)]"
                onChange={(event) => setEmail(event.target.value)}
              />
            </label>
            {error ? <Alert data-testid="result-email-lookup-error">{error}</Alert> : null}
            <Button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto"
              data-testid="result-email-lookup-submit"
            >
              {submitting ? labels.submitting : labels.submit}
            </Button>
          </form>
        </CardContent>
      </Card>

      <p className="text-sm text-[var(--fm-text-muted)]">
        <Link className="underline" href={accountNavigationPath("/account?section=reports", locale)}>
          {locale === "zh-TW" ? "登入帳戶，查看已儲存的付費報告"
            : locale === "zh" ? "登录账户，查看已保存的付费报告" : "Sign in to see saved paid reports"}
        </Link>
      </p>

      {items ? (
        <section className="space-y-3" data-testid="result-email-lookup-results">
          <p className="text-sm text-[var(--fm-text-muted)]">
            {items.length === 0 ? labels.noMatches : labels.matchesPrefix}
          </p>
          {items.length > 0 ? (
            <div className="space-y-3">
              {items.map((item, index) => {
                const href = resolveResultHref(item, locale);
                const linkedLocale = locale === "zh-TW" && href
                  ? (href.startsWith("/zh-TW/") ? "zh-TW" : href.startsWith("/en/") ? "en" : "zh-CN")
                  : undefined;
                const scaleLabel = resolveScaleLabel(item, locale);
                const typeCode = normalizeText(item.type_code);
                const itemKey = normalizeText(item.attempt_id) || normalizeText(item.result_id) || `${searchedEmail}-${index}`;

                return (
                  <article
                    key={itemKey}
                    className="rounded-[8px] border border-[var(--fm-border)] bg-[var(--fm-surface)] p-4 shadow-[var(--fm-shadow-sm)]"
                    data-testid="result-email-lookup-item"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0 space-y-1">
                        <h2 className="m-0 text-base font-semibold text-[var(--fm-text)]">{scaleLabel}</h2>
                        <dl className="m-0 grid gap-1 text-sm text-[var(--fm-text-muted)]">
                          {typeCode ? (
                            <div className="flex gap-2">
                              <dt>{labels.type}</dt>
                              <dd className="m-0 font-medium text-[var(--fm-text)]">{typeCode}</dd>
                            </div>
                          ) : null}
                          <div className="flex gap-2">
                            <dt>{labels.submittedAt}</dt>
                            <dd className="m-0">{formatDate(locale, item.submitted_at ?? item.computed_at ?? null)}</dd>
                          </div>
                        </dl>
                      </div>
                      {href ? (
                        <Link
                          href={href}
                          hrefLang={linkedLocale}
                          prefetch={false}
                          className={cn(buttonVariants({ variant: "secondary" }), "w-full sm:w-auto")}
                          data-testid="result-email-lookup-open"
                          onClick={() => {
                            stashResultAccessTokenForAttempt(itemKey, item.result_access_token);
                          }}
                        >
                          {labels.openResult}{linkedLocale === "en" ? "（英文）" : linkedLocale === "zh-CN" ? "（簡體中文）" : ""}
                        </Link>
                      ) : (
                        <span className="text-sm font-medium text-[var(--fm-text-muted)]">{labels.unavailable}</span>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          ) : null}
        </section>
      ) : null}
    </div>
  );
}
