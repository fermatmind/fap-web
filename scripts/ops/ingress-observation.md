# Public ingress observation

This trial has no enforcement transition. The first generic request starts a 24 h
shared clock. Graceful reload keeps that clock. A cold restart resets shared memory,
so check process continuity and restrict analysis to the original 24 h. The
snapshot has a separate hard expiry 48 h after preparation. Empty keys disable
accounting after expiry. Revert the scoped ingress diff via delivery to reclaim zones.
Never switch dry run off as a shortcut. Existing OG controls are independent.

Read fm-shadow.log (including rotations) as space-separated epoch, family,
request kind, claimed or verified identity, lane, scan state, native simulation,
actual status, seconds. No identifiers in this additional stream. Count
REJECTED_DRY_RUN separately from actual 429 and would403 lanes. Compare
prefetch and RSC separately from documents. Report busy, capacity and incomplete
as missing evidence. A UA or prefetch header alone cannot prove human traffic.
Check trusted, social, unknown and unverified buckets before any enforcement.
Review access and error logs under existing privacy controls for attribution.

Before each observation window refresh offline. Use the sixth double-quote field
of the public traffic log (UA) to select only YandexBot and Baiduspider. Pipe
deduplicated lines of provider (yandex or baidu), space, peer IP to
python3 scripts/ops/refresh-ingress-bots.py (check only) or add --write in an
isolated worktree. Inspect network deltas and expiries, run the ingress validator
and container fixture, then use normal delivery. Never publish on a failed
refresh. Recheck daily for extended experiments. No network access in request Lua.

## Separate memory investigation

Measure anonymous public GET reuse at 30 and 60 seconds for careers, reference
and quiz pages before considering changes. Current per-request CSP nonces,
private/no-store, Set-Cookie, authentication, private cookies, RSC variants,
consent and locale differences are hard exclusions until independently proven safe.
Do not enable caching in this experiment.

## Second shadow window

The new clock key p0v2_start does not inherit the expired first window.
Refresh the snapshot before release; it must cover the entire observation.
A new snapshot never resets the clock. Keep native dry-run enabled. Revert the
candidate through the normal release path if observation disrupts traffic.

- Match the exact versioned release UA with an existing controlled probe
  origin or loopback only. Do not trust a residential runner or X-Forwarded-For.
  Route approved checks through the controlled source, limit to two concurrent
  requests and sample production only. External unverified_release remains
  in document simulation and must be reviewed before enforcement.
- Match Mediapartners against Google special and common crawler networks.
  Google-owned user-triggered proxies are observe-only, not authenticated.
  Shap-User is also observe-only until signature verification is available.
- Use independent platform keys with burst two for ShapBot (6/min),
  Meta-WebIndexer and Mirendil (30/min each), Meta-ExternalAgent and
  the commercial pool (12/min each). Process these before RSC and prefetch.
  Keep ordinary flight, Bytespider, WebViews and social fetches observation only.

## First enforcement batch

Keep native dry-run on. Only the verified ShapBot token on the published
network may convert a simulated rejection to an actual 429 in access phase.
The shared 6/minute lane retains burst two. Inspect actual status and lane
together. Unverified traffic, ParallelBot and Shap-User do not spend the pool.
This gate outlives the second shadow clock but fails open at snapshot expiry.
Refresh before expiry using the same delivery path. Roll back via a scoped
revert of this batch, never by disabling native dry-run.
