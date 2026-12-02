"use client";

import { PublicContentError, type PublicContentErrorProps } from "@/components/states/PublicContentError";

export default function TestLandingError(props: Pick<PublicContentErrorProps, "error" | "reset">) {
  return <PublicContentError {...props} surface="test-landing" backToTests testId="test-landing-error-shell" />;
}
