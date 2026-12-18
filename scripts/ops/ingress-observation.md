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
