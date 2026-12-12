---
name: fap-web-contract-tests
description: Use for fap-web contract test work involving API fixtures, public contracts, MBTI, Big Five, Enneagram, RIASEC, SEO contract freeze checks, or compatibility validation.
---

## Purpose
Keep fap-web contract tests aligned with backend public APIs and flagship scale compatibility.

## When to use
- Use for `pnpm test:contract`, Big Five freeze, Enneagram freeze, MBTI compatibility, RIASEC public form, fixture, and API contract changes.
- Use when a frontend change depends on backend response shape or public content enumeration.

## When not to use
- Do not use to bless a frontend fallback that diverges from backend authority.
- Do not use to update snapshots without proving the source contract changed intentionally.

## Hard invariants
- Do not modify unrelated files.
- Do not stage unrelated dirty files.
- Do not process Informational findings unless explicitly requested.
- Do not expose exploit-ready details in public PR titles/bodies.
- Do not merge unless required checks pass and scope is clean.
- Do not close security findings unless source/test evidence proves fixed.
- Stop if active Critical/High/Medium appears during Low/Informational work.
- Do not weaken previously fixed security boundaries.
- Required checks for fap-web are build, contracts, verify-big5-contract-freeze, and verify-enneagram-contract-freeze.
- Contract updates must reflect backend/public API authority, not consumer-side inference.

## Standard workflow
1. Identify the contract, fixture, endpoint, scale, and expected compatibility guarantee.
2. Verify whether the backend contract intentionally changed before updating expectations.
3. Keep contract tests targeted and avoid masking regressions with broad fixture churn.
4. Preserve MBTI, Big Five, Enneagram, and RIASEC existing behavior unless explicitly changing the shared contract.
5. Run common acceptance commands and focused contract checks.

## Flagship landing regression checks

For a flagship section, trace the locale route through the shell to the actual renderer. A page may select a dedicated component before the generic slot switch. Pair variant validation with a rendered HTML assertion for data the renderer reads outside the block. Keep product-specific counts and examples in the product tests.

- Check the active form and public projection per locale before changing fixtures. Compare the visible example across sections by trait and facet code. Keep reference-group selection separate from the output scale.
- Check code membership against the form independently before comparing two sections fed by the same data. Exercise a negative case that preserves counts, such as a highlighted facet wired to the wrong example. Verify source destinations and the scoring anchor, not just link counts. Check FAQ text against the permitted schema on indexable pages and verify suppression independently.
- For layout changes, compare the same viewport, state, fonts and decoded images. Scroll lazy content into view before capture. Investigate missing images or hydration errors before replacing any baseline. Check narrow screens, expanded content, each preview tab and the last column of scrollable tables. Report pixel differences separately from source and content review.

## Acceptance commands

Run from the active fap-web worktree root with the authorized API environment. For a skill-only edit, validate the changed instructions and run the relevant focused checks.
```bash
pnpm typecheck
pnpm build
pnpm test:contract
git diff --check
```

## Output contract
- Always report changed files, acceptance commands run, PR URL if a PR was created, CI status, Deploy Application or deploy/runtime status when relevant, merge commit if merged, branch cleanup status when cleanup is requested, revalidation status for security-related work, stop reason when blocked, and confirmation that no unrelated files were touched.
- Report contract touched, authority source, fixture changes, validation commands, compatibility risk, and deferred backend work.

## Stop conditions
- Stop if active Critical/High/Medium appears during Low/Informational work, required checks fail, Deploy Application or deploy/runtime status regresses where relevant, the worktree is dirty in a way that cannot be isolated, scope drift appears, product/runtime behavior is ambiguous, closure would lack source/test evidence, or production deploy/rollback is requested without explicit manual confirmation.
- Stop if authority is unclear, snapshots mask a regression, freeze checks fail, or a shared flagship behavior regresses.
