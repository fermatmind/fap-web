"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useLocale } from "@/components/i18n/LocaleContext";
import { Container } from "@/components/layout/Container";
import { ErrorRecovery, recoveryCopy, useBoundaryReport, useErrorLocale, type BoundaryError } from "./ErrorRecovery";
import type { DisplayLocale } from "@/lib/i18n/locales";

export type PublicContentErrorProps = {
  error: BoundaryError;
  reset: () => void;
  surface: string;
  retryAction?: () => void;
  fallbackLocale?: DisplayLocale;
  backToTests?: boolean;
  testId?: string;
};

export function PublicContentError({ error, reset, retryAction, surface, fallbackLocale, backToTests, testId }: PublicContentErrorProps) {
  const providerLocale = useLocale();
  const locale = useErrorLocale(fallbackLocale ?? providerLocale);
  const copy = recoveryCopy[locale];
  const retryStarted = useRef(false);
  const [retrying, setRetrying] = useState(false);
  useBoundaryReport(error, surface);

  const retry = () => {
    if (!retryAction) {
      reset();
      return;
    }
    if (retryStarted.current) return;
    retryStarted.current = true;
    setRetrying(true);
    retryAction();
  };

  return (
    <Container as="main" className="min-h-[52vh] py-[var(--fm-section-y)]" data-testid={testId}>
      <div
        role="alert"
        data-public-content-error={surface}
        className="mx-auto max-w-2xl rounded-[var(--fm-radius-xl)] border border-[var(--fm-border)] bg-[var(--fm-surface)] p-[var(--fm-pad-card-x)] shadow-[var(--fm-shadow-sm)]"
      >
        <h1 className="m-0 text-2xl font-semibold text-[var(--fm-text)]">{copy.title}</h1>
        <p className="my-4 text-sm leading-6 text-[var(--fm-text-muted)]">{copy.body}</p>
        <ErrorRecovery error={error} locale={locale} retry={retry} retrying={retrying} />
        {backToTests && <Link href={`/${locale}/tests`} className="mt-4 inline-block min-h-11 py-3 underline">{copy.back}</Link>}
      </div>
    </Container>
  );
}
