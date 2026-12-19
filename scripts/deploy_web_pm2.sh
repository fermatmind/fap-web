#!/usr/bin/env bash
set -euo pipefail

APP_NAME="${APP_NAME:-fap-web}"
APP_DIR="${APP_DIR:-/opt/apps/fap-web}"
APP_USER="${APP_USER:-ubuntu}"
APP_HOST="${APP_HOST:-127.0.0.1}"
APP_PORT="${APP_PORT:-3000}"
CANDIDATE_APP_PORT="${CANDIDATE_APP_PORT:-3101}"
APP_MANAGER="${APP_MANAGER:-pm2}"
SYSTEMD_SERVICE="${SYSTEMD_SERVICE:-${APP_NAME}.service}"
PUBLIC_BASE_URL="${PUBLIC_BASE_URL:-https://fermatmind.com}"
CORE_PUBLIC_PATH="${CORE_PUBLIC_PATH:-/zh/tests/clinical-depression-anxiety-assessment-professional-edition/take}"
SITEMAP_PATH="${SITEMAP_PATH:-/sitemap.xml}"
SITEMAP_URL="${SITEMAP_URL:-${PUBLIC_BASE_URL%/}${SITEMAP_PATH}}"
REVISION_PATH="${REVISION_PATH:-/revision}"
CAREER_RENDERER_PATH="${CAREER_RENDERER_PATH:-/zh/career/jobs/accountants-and-auditors}"
CAREER_RENDERER_TIMEOUT_SEC=60
SITEMAP_CURL_TIMEOUT_SEC="${SITEMAP_CURL_TIMEOUT_SEC:-20}"
HTTP_CONNECT_TIMEOUT_SEC="${HTTP_CONNECT_TIMEOUT_SEC:-5}"
HTTP_REQUEST_TIMEOUT_SEC="${HTTP_REQUEST_TIMEOUT_SEC:-20}"
APP_READY_TIMEOUT_SEC="${APP_READY_TIMEOUT_SEC:-60}"
APP_READY_POLL_INTERVAL_SEC="${APP_READY_POLL_INTERVAL_SEC:-1}"
RUN_SITEMAP_HEALTH="${RUN_SITEMAP_HEALTH:-1}"
DEPLOY_SHA="${DEPLOY_SHA:-}"
EXPECTED_NODE_MAJOR="${EXPECTED_NODE_MAJOR:-24}"
EXPECTED_NODE_BIN="${EXPECTED_NODE_BIN:-/usr/bin/node}"
RUN_CMS_BASELINE_STAGING_SMOKE="${RUN_CMS_BASELINE_STAGING_SMOKE:-0}"
CMS_BASELINE_API_URL="${CMS_BASELINE_API_URL:-${NEXT_PUBLIC_API_URL:-https://staging-api.fermatmind.com}}"
CMS_BASELINE_WEB_URL="${CMS_BASELINE_WEB_URL:-${STAGING_WEB_URL:-${PUBLIC_BASE_URL}}}"
RUN_CONTENT_RELEASE_REVALIDATE_SMOKE="${RUN_CONTENT_RELEASE_REVALIDATE_SMOKE:-0}"
CONTENT_RELEASE_REVALIDATE_URL="${CONTENT_RELEASE_REVALIDATE_URL:-${PUBLIC_BASE_URL}/api/content-release/revalidate}"
CONTENT_RELEASE_REVALIDATE_SECRET="${CONTENT_RELEASE_REVALIDATE_SECRET:-}"
CONTENT_RELEASE_REVALIDATE_LOCALE="${CONTENT_RELEASE_REVALIDATE_LOCALE:-zh-CN}"
CONTENT_RELEASE_REVALIDATE_TYPE="${CONTENT_RELEASE_REVALIDATE_TYPE:-content_page}"
CONTENT_RELEASE_REVALIDATE_SLUG="${CONTENT_RELEASE_REVALIDATE_SLUG:-help-privacy}"
CONTENT_RELEASE_REVALIDATE_PATHS="${CONTENT_RELEASE_REVALIDATE_PATHS:-/help/privacy,/support}"
PREFLIGHT_ONLY="${PREFLIGHT_ONLY:-0}"
STANDALONE_DIR="${CANDIDATE_RELEASE_DIR:-${APP_DIR}/.next/standalone}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROLLING_RELOAD_SCRIPT="${ROLLING_RELOAD_SCRIPT:-${SCRIPT_DIR}/rolling_reload_pm2.sh}"
ANALYTICS_PUBLIC_PATHS="${ANALYTICS_PUBLIC_PATHS:-/zh /zh/personality /zh/articles}"
ANALYTICS_PRIVATE_PATHS="${ANALYTICS_PRIVATE_PATHS:-/zh/result/SYNTHETIC_DO_NOT_USE /zh/orders/lookup /zh/pay/wait /zh/payment/stripe/cancel}"
REQUIRE_THIRD_PARTY_ANALYTICS_BOOTSTRAP="${REQUIRE_THIRD_PARTY_ANALYTICS_BOOTSTRAP:-1}"
REQUIRE_CAREER_RENDERER_REVISION="${REQUIRE_CAREER_RENDERER_REVISION:-1}"
REQUIRE_LLMS_FULL_ARTIFACT="${REQUIRE_LLMS_FULL_ARTIFACT:-0}"
LLMS_FULL_VERIFY_SCRIPT="${LLMS_FULL_VERIFY_SCRIPT:-}"
LLMS_FULL_RECEIPT_PATH="${LLMS_FULL_RECEIPT_PATH:-}"
LLMS_FULL_VERIFY_TIMEOUT_MS="${LLMS_FULL_VERIFY_TIMEOUT_MS:-330000}"
THIRD_PARTY_ANALYTICS_PATTERN='fm-analytics-bootstrap|data-analytics-bootstrap|googletagmanager|hm\.baidu'
PRIVATE_SITEMAP_PATH_PATTERN='<loc>[[:space:]]*https?://[^/<]+(/(en|zh))?/(result|results|order|orders|share|pay|payment|payments|history)(/|[?#]|<)'
PRIVATE_TEST_TAKE_SITEMAP_PATH_PATTERN='<loc>[[:space:]]*https?://[^/<]+(/(en|zh))?/tests/[^/<]+/take(/|[?#]|<)'

log() {
  printf '[deploy_web_pm2] %s\n' "$*"
}

require_bin() {
  if ! command -v "$1" >/dev/null 2>&1; then
    log "missing dependency: $1"
    exit 1
  fi
}

node_major_from_version() {
  local version="$1"
  version="${version#v}"
  printf '%s\n' "${version%%.*}"
}

require_node_major() {
  local label="$1"
  local node_bin="$2"
  local version
  local major

  if [[ ! -x "$node_bin" ]]; then
    log "${label} is not executable: ${node_bin}"
    exit 1
  fi

  version="$("$node_bin" -v 2>/dev/null || true)"
  if [[ -z "$version" ]]; then
    log "failed to read ${label} version from ${node_bin}"
    exit 1
  fi

  major="$(node_major_from_version "$version")"
  if [[ "$major" != "$EXPECTED_NODE_MAJOR" ]]; then
    log "${label} version mismatch: ${node_bin} -> ${version}"
    log "expected Node ${EXPECTED_NODE_MAJOR}.x to match the current repository runtime standard"
    if [[ "$node_bin" == "$EXPECTED_NODE_BIN" ]]; then
      log "${EXPECTED_NODE_BIN} is referenced by PM2/systemd assets and must satisfy the same Node ${EXPECTED_NODE_MAJOR}.x contract"
    else
      log "the deploy shell runtime must also satisfy the same Node ${EXPECTED_NODE_MAJOR}.x contract"
    fi
    log "fix the runtime and rerun deploy"
    exit 1
  fi

  printf '%s\n' "$version"
}

print_runtime_summary() {
  log "runtime summary: node=${PATH_NODE_BIN} (${PATH_NODE_VERSION}), ${EXPECTED_NODE_BIN} (${EXPECTED_NODE_VERSION})"
}

probe_headers() {
  local url="$1"
  local follow_redirects="${2:-0}"
  local headers
  local attempt curl_status
  local -a curl_args=(-fsSI --connect-timeout "$HTTP_CONNECT_TIMEOUT_SEC" --max-time "$HTTP_REQUEST_TIMEOUT_SEC")

  if [[ "$follow_redirects" == "1" ]]; then
    curl_args+=(-L)
  fi

  for attempt in 1 2; do
    if headers="$(curl "${curl_args[@]}" "$url")"; then
      printf '%s\n' "$headers" | sed -n '1,20p'
      return 0
    else
      curl_status=$?
    fi
    if [[ "$follow_redirects" != "1" || "$curl_status" -ne 28 || "$attempt" -eq 2 ]]; then
      return "$curl_status"
    fi
    log "public header probe timed out; retrying once"
  done
}

wait_for_local_app_ready() {
  local deadline
  local probe_url

  deadline="$(( $(date +%s) + APP_READY_TIMEOUT_SEC ))"
  probe_url="http://${APP_HOST}:${APP_PORT}/zh"

  while (( $(date +%s) <= deadline )); do
    if ss -ltn | grep -Eq ":${APP_PORT}([[:space:]]|$)" \
      && curl -fsS \
        --connect-timeout "$HTTP_CONNECT_TIMEOUT_SEC" \
        --max-time "$HTTP_REQUEST_TIMEOUT_SEC" \
        -o /dev/null \
        "$probe_url"; then
      log "local application readiness passed: ${probe_url}"
      return 0
    fi
    sleep "$APP_READY_POLL_INTERVAL_SEC"
  done

  log "local application readiness timed out after ${APP_READY_TIMEOUT_SEC}s: ${probe_url}"
  return 1
}

write_deployed_revision() {
  local revision="$1"
  local target="$2"
  local temporary

  if [[ ! "$revision" =~ ^[0-9a-f]{40}$ ]]; then
    log "refusing to write invalid deployed revision"
    return 1
  fi
  if [[ ! -d "$(dirname "$target")" ]]; then
    log "deployed revision target directory is missing: $(dirname "$target")"
    return 1
  fi

  temporary="$(mktemp "${target}.tmp.XXXXXX")"
  if ! printf '%s\n' "$revision" > "$temporary" \
    || ! chmod 0444 "$temporary" \
    || ! mv -f "$temporary" "$target"; then
    rm -f "$temporary"
    log "failed to persist deployed revision: ${target}"
    return 1
  fi
}

require_deployed_revision_endpoint() {
  local url="$1"
  local expected_revision="$2"
  local payload

  if ! payload="$(curl -fsS \
    --connect-timeout "$HTTP_CONNECT_TIMEOUT_SEC" \
    --max-time "$HTTP_REQUEST_TIMEOUT_SEC" \
    "$url")"; then
    log "deployed revision endpoint request failed: ${url}"
    return 1
  fi
  if ! REVISION_PAYLOAD="$payload" EXPECTED_REVISION="$expected_revision" node <<'NODE'
const payload = JSON.parse(process.env.REVISION_PAYLOAD || "null");
const expected = process.env.EXPECTED_REVISION || "";
if (
  !payload ||
  typeof payload !== "object" ||
  Array.isArray(payload) ||
  Object.keys(payload).join(",") !== "revision" ||
  payload.revision !== expected
) {
  process.exit(1);
}

NODE
  then
    log "deployed revision endpoint mismatch: ${url}"
    return 1
  fi

  log "deployed revision endpoint passed: ${url}"
}

require_career_renderer_revision() {
  local base_url="$1"
  local phase="$2"
  local body_file api_file headers_file api_origin http_code
  body_file="$(mktemp "${TMPDIR:-/tmp}/fap-web-career-renderer.XXXXXX")"
  api_file="$(mktemp "${TMPDIR:-/tmp}/fap-web-career-api.XXXXXX")"
  headers_file="$(mktemp "${TMPDIR:-/tmp}/fap-web-career-headers.XXXXXX")"
  case "${PUBLIC_BASE_URL:-$base_url}" in
    https://staging.fermatmind.com) api_origin=https://staging-api.fermatmind.com ;;
    https://fermatmind.com) api_origin=https://api.fermatmind.com ;;
    *) rm -f "$body_file" "$api_file" "$headers_file"; log "career smoke origin invalid"; return 1 ;;
  esac
  # Download complete decoded HTML; a redirect or a 404 cannot satisfy acceptance.
  http_code="$(curl -fsS --compressed \
    --connect-timeout "$HTTP_CONNECT_TIMEOUT_SEC" --max-time "$CAREER_RENDERER_TIMEOUT_SEC" \
    -D "$headers_file" -w '%{http_code}' -o "$body_file" "${base_url%/}${CAREER_RENDERER_PATH}")" || http_code=000
  if [[ "$http_code" != 200 ]]; then
    rm -f "$body_file" "$api_file" "$headers_file"
    log "career renderer response download failed: phase=${phase} path=${CAREER_RENDERER_PATH}"
    return 1
  fi
  if ! grep -Fq "data-career-renderer-release=\"${DEPLOY_SHA}\"" "$body_file"; then
    rm -f "$body_file" "$api_file" "$headers_file"
    log "career renderer revision mismatch: phase=${phase} path=${CAREER_RENDERER_PATH}"
    return 1
  fi
  http_code="$(curl -fsS --compressed \
    --connect-timeout "$HTTP_CONNECT_TIMEOUT_SEC" --max-time "$CAREER_RENDERER_TIMEOUT_SEC" \
    -w '%{http_code}' -o "$api_file" "${api_origin}/api/v0.5/career/jobs/accountants-and-auditors?locale=zh-CN&projection_contract=career.detail.page.v1")" || http_code=000
  if [[ "$http_code" != 200 ]]; then
    rm -f "$body_file" "$api_file" "$headers_file"
    log "career API response download failed: phase=${phase}"
    return 1
  fi
  local renderer_check="${SCRIPT_DIR}/verify-career-renderer.mjs"
  local site_contract="${SCRIPT_DIR}/site.ts"
  [[ -f "$renderer_check" ]] || renderer_check="${SCRIPT_DIR}/ops/verify-career-renderer.mjs"
  [[ -f "$site_contract" ]] || site_contract="${SCRIPT_DIR}/../lib/site.ts"
  if ! node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON "$renderer_check" "$body_file" "$api_file" "$headers_file" "$PUBLIC_BASE_URL" "$phase" "$site_contract"; then
    rm -f "$body_file" "$api_file" "$headers_file"
    log "career renderer validation failed: phase=${phase}"
    return 1
  fi
  rm -f "$body_file" "$api_file" "$headers_file"
  log "career renderer revision passed: phase=${phase} path=${CAREER_RENDERER_PATH}; content passed"
}

require_analytics_bootstrap_contract() {
  local base_url="$1"
  local phase="$2"
  local path
  local body_file
  local status

  for path in $ANALYTICS_PUBLIC_PATHS; do
    body_file="$(mktemp "${TMPDIR:-/tmp}/fap-web-analytics-public.XXXXXX")"
    # Public HTML can exceed 250 KB uncompressed; request the same compressed
    # representation used by the Career smoke while checking decoded HTML.
    # Retry only curl's transient failures, such as a TLS connect timeout;
    # persistent download, HTTP status, and content failures still reject the release.
    status="$(curl -sSL --compressed --retry 2 --retry-delay 1 \
      --connect-timeout "$HTTP_CONNECT_TIMEOUT_SEC" \
      --max-time "$HTTP_REQUEST_TIMEOUT_SEC" \
      -o "$body_file" \
      -w '%{http_code}' \
      "${base_url%/}${path}")" || {
      rm -f "$body_file"
      log "analytics public smoke download failed: phase=${phase} path=${path}"
      return 1
    }
    if [[ "$status" != "200" ]]; then
      rm -f "$body_file"
      log "analytics public smoke failed: phase=${phase} path=${path} status=${status}"
      exit 1
    fi
    if [[ "$REQUIRE_THIRD_PARTY_ANALYTICS_BOOTSTRAP" == "1" ]] \
      && ! grep -q 'fm-analytics-bootstrap' "$body_file"; then
      rm -f "$body_file"
      log "analytics public bootstrap missing: phase=${phase} path=${path}"
      exit 1
    fi
    if [[ "$REQUIRE_THIRD_PARTY_ANALYTICS_BOOTSTRAP" == "0" ]] \
      && grep -Eiq "$THIRD_PARTY_ANALYTICS_PATTERN" "$body_file"; then
      rm -f "$body_file"
      log "analytics public bootstrap must be absent: phase=${phase} path=${path}"
      exit 1
    fi
    rm -f "$body_file"
    log "analytics public smoke passed: phase=${phase} path=${path}"
  done

  for path in $ANALYTICS_PRIVATE_PATHS; do
    body_file="$(mktemp "${TMPDIR:-/tmp}/fap-web-analytics-private.XXXXXX")"
    status="$(curl -sSL --compressed --retry 2 --retry-delay 1 \
      --connect-timeout "$HTTP_CONNECT_TIMEOUT_SEC" \
      --max-time "$HTTP_REQUEST_TIMEOUT_SEC" \
      -o "$body_file" \
      -w '%{http_code}' \
      "${base_url%/}${path}")" || {
      rm -f "$body_file"
      log "analytics private smoke download failed: phase=${phase} path=${path}"
      return 1
    }
    if [[ "$status" =~ ^5 ]] || grep -Eiq "$THIRD_PARTY_ANALYTICS_PATTERN" "$body_file"; then
      rm -f "$body_file"
      log "analytics private smoke failed: phase=${phase} path=${path} status=${status}"
      exit 1
    fi
    rm -f "$body_file"
    log "analytics private smoke passed: phase=${phase} path=${path} status=${status}"
  done
}

require_candidate_analytics_smoke() {
  local candidate_pid
  local candidate_log
  local candidate_base_url
  local ready=0
  local attempt

  if ss -ltn | grep -Eq ":${CANDIDATE_APP_PORT}[[:space:]]"; then
    # Reap only abandoned preflight children of a recorded failed release.
    # Active releases, foreign processes, and unknown outcomes remain protected.
    APP_DIR="$APP_DIR" CANDIDATE_APP_PORT="$CANDIDATE_APP_PORT" node <<'NODE'
const fs = require('node:fs');
const path = require('node:path');
const root = fs.realpathSync(process.env.APP_DIR);
const active = fs.realpathSync(path.join(root, '.next/standalone'));
const incoming = path.join(root, '.deploy-incoming');
const failed = new Set(fs.readdirSync(incoming).flatMap(name => {
  try {
    const d = JSON.parse(fs.readFileSync(path.join(incoming, name, 'deploy-outcome.json'), 'utf8'));
    return d.status === 'failed' && d.phase === 'preflight' && /^[a-f0-9]{40}$/.test(d.revision) ? [d.revision] : [];
  } catch { return []; }
}));
for (const pid of fs.readdirSync('/proc').filter(name => /^\d+$/.test(name))) {
  try {
    if (fs.statSync(`/proc/${pid}`).uid !== process.getuid()) continue;
    const cwd = fs.realpathSync(`/proc/${pid}/cwd`);
    const directory = path.basename(cwd);
    const revision = directory.slice(0, 40);
    if (!/^[a-f0-9]{40}-[a-f0-9]{64}$/.test(directory) || cwd === active || cwd !== path.join(root, 'releases', directory) || !failed.has(revision)) continue;
    const env = Object.fromEntries(fs.readFileSync(`/proc/${pid}/environ`, 'utf8').split('\0').map(item => {
      const i = item.indexOf('='); return [item.slice(0, i), item.slice(i + 1)];
    }));
    if (env.PORT !== process.env.CANDIDATE_APP_PORT || env.FERMATMIND_DEPLOYED_REVISION_FILE !== path.join(cwd, 'REVISION')) continue;
    if (env.HOSTNAME !== '127.0.0.1' || fs.readFileSync(path.join(cwd, 'REVISION'), 'utf8').trim() !== revision) continue;
    process.kill(Number(pid), 'SIGTERM');
    console.log('candidate_cleanup=failed_preflight_terminated');
  } catch { /* Foreign or exited processes are not candidates. */ }
}
NODE
    for attempt in $(seq 1 5); do
      ss -ltn | grep -Eq ":${CANDIDATE_APP_PORT}[[:space:]]" || break
      sleep 1
    done
    if ss -ltn | grep -Eq ":${CANDIDATE_APP_PORT}[[:space:]]"; then
      log "candidate port is already in use: ${CANDIDATE_APP_PORT}"
      exit 1
    fi
  fi

  candidate_log="$(mktemp "${TMPDIR:-/tmp}/fap-web-analytics-candidate.XXXXXX")"
  candidate_base_url="http://${APP_HOST}:${CANDIDATE_APP_PORT}"
  (
    cd "$STANDALONE_DIR"
    if [[ -f "$STANDALONE_DIR/.tracking-runtime.json" ]]; then
      exec env FERMATMIND_DEPLOYED_REVISION_FILE="$STANDALONE_DIR/REVISION" NODE_ENV=production HOSTNAME="$APP_HOST" PORT="$CANDIDATE_APP_PORT" "$EXPECTED_NODE_BIN" "${TRACKING_RUNTIME_HELPER:?}" serve "$STANDALONE_DIR/.tracking-runtime.json" server.js
    fi
    exec env -u TRACK_INGEST_TOKEN -u TRACK_INGEST_API_ORIGIN FERMATMIND_DEPLOYED_REVISION_FILE="$STANDALONE_DIR/REVISION" NODE_ENV=production HOSTNAME="$APP_HOST" PORT="$CANDIDATE_APP_PORT" "$EXPECTED_NODE_BIN" server.js
  ) >"$candidate_log" 2>&1 &
  candidate_pid=$!

  cleanup_candidate() {
    local pid="$1" candidate_output="$2"
    if kill -0 "$pid" >/dev/null 2>&1; then
      kill "$pid" >/dev/null 2>&1 || true
      wait "$pid" >/dev/null 2>&1 || true
    fi
    rm -f "$candidate_output"
  }
  # Capture values now: EXIT can run after this function's locals are unwound.
  trap "cleanup_candidate $(printf '%q' "$candidate_pid") $(printf '%q' "$candidate_log")" RETURN EXIT

  for attempt in $(seq 1 30); do
    if curl -fsS --max-time 2 "${candidate_base_url}/zh" >/dev/null 2>&1; then
      ready=1
      break
    fi
    if ! kill -0 "$candidate_pid" >/dev/null 2>&1; then
      break
    fi
    sleep 1
  done

  if [[ "$ready" != "1" ]]; then
    log "candidate server failed to become ready"
    sed -n '1,80p' "$candidate_log" >&2 || true
    exit 1
  fi

  require_analytics_bootstrap_contract "$candidate_base_url" "candidate"
  require_tracking_runtime_readback "$candidate_base_url"
  if [[ "$REQUIRE_LLMS_FULL_ARTIFACT" == "1" ]]; then
    require_llms_full_artifact "$candidate_base_url" "${LLMS_FULL_RECEIPT_PATH}.candidate"
  fi
  cleanup_candidate "$candidate_pid" "$candidate_log"
  trap - RETURN EXIT
}

require_tracking_runtime_readback() {
  local base="$1" required="${REQUIRE_TRACKING_RUNTIME_READBACK:-0}" enabled="${REQUIRE_TRACKING_INGEST_RUNTIME:-0}"
  if [[ -e "$STANDALONE_DIR/.tracking-runtime.json" || -L "$STANDALONE_DIR/.tracking-runtime.json" \
     || -e "$STANDALONE_DIR/.tracking-runtime-managed.json" || -L "$STANDALONE_DIR/.tracking-runtime-managed.json" ]]; then
    required=1
    # On LKG reload, its own managed configuration overrides the failed intent.
    if [[ "${REQUIRE_TRACKING_RUNTIME_READBACK:-0}" == 0 ]]; then enabled=1; fi
  fi
  if [[ "$required" == 1 ]]; then
    "$EXPECTED_NODE_BIN" "${TRACKING_RUNTIME_HELPER:?}" readback "$STANDALONE_DIR/.tracking-runtime.json" "$base" "$enabled"
  fi
}

require_llms_full_artifact() {
  local verification_base="${1:-${PUBLIC_BASE_URL%/}}"
  local receipt_path="${2:-$LLMS_FULL_RECEIPT_PATH}"
  local artifact_url="${verification_base}/llms-full.txt"

  if [[ ! -f "$LLMS_FULL_VERIFY_SCRIPT" ]]; then
    log "llms-full verifier is missing"
    return 1
  fi
  if [[ "$LLMS_FULL_RECEIPT_PATH" != /* ]]; then
    log "llms-full receipt path must be absolute"
    return 1
  fi
  if [[ ! "$LLMS_FULL_VERIFY_TIMEOUT_MS" =~ ^[0-9]+$ ]] \
    || (( LLMS_FULL_VERIFY_TIMEOUT_MS < 1000 || LLMS_FULL_VERIFY_TIMEOUT_MS > 330000 )); then
    log "llms-full verification timeout is invalid"
    return 1
  fi

  log "wait for exact llms-full complete artifact"
  timeout --kill-after=15s "$(( (LLMS_FULL_VERIFY_TIMEOUT_MS + 999) / 1000 + 5 ))s" "$EXPECTED_NODE_BIN" "$LLMS_FULL_VERIFY_SCRIPT" \
    "--url=${artifact_url}" \
    "--site-url=${PUBLIC_BASE_URL%/}" \
    "--expected-revision=${DEPLOYED_REVISION}" \
    "--receipt=${receipt_path}" \
    "--revision-url=${verification_base}/revision" \
    "--timeout-ms=${LLMS_FULL_VERIFY_TIMEOUT_MS}" \
    "--poll-interval-ms=3000"
  log "llms-full complete artifact passed"
}

require_sitemap_health() {
  local url="$1"
  local body_file
  local status
  local loc_count
  local attempt curl_status

  body_file="$(mktemp "${TMPDIR:-/tmp}/fap-web-sitemap.XXXXXX")"
  trap 'rm -f "$body_file"' RETURN

  for attempt in 1 2; do
    # A timed-out response may have left a partial document in the output file.
    : > "$body_file"
    if status="$(curl -sS --compressed --max-time "$SITEMAP_CURL_TIMEOUT_SEC" -o "$body_file" -w '%{http_code}' "$url")"; then
      break
    else
      curl_status=$?
    fi
    if [[ "$curl_status" -ne 28 || "$attempt" -eq 2 ]]; then
      log "sitemap health failed: curl request failed url=${url}"
      exit 1
    fi
    log "sitemap request timed out; retrying once"
  done

  if [[ "$status" != "200" ]]; then
    log "sitemap health failed: expected status=200 actual=${status} url=${url}"
    exit 1
  fi

  if ! grep -Eiq '<loc>[[:space:]]*[^<]+' "$body_file"; then
    log "sitemap health failed: no <loc> entries url=${url}"
    exit 1
  fi

  if grep -Eiq "$PRIVATE_SITEMAP_PATH_PATTERN" "$body_file"; then
    log "sitemap health failed: private result/order/share/pay/history URL family found url=${url}"
    exit 1
  fi

  if grep -Eiq "$PRIVATE_TEST_TAKE_SITEMAP_PATH_PATTERN" "$body_file"; then
    log "sitemap health failed: private test take URL found url=${url}"
    exit 1
  fi

  loc_count="$(grep -Eio '<loc>' "$body_file" | wc -l | tr -d '[:space:]')"
  log "sitemap health passed: url=${url} status=${status} loc_count=${loc_count}"
  rm -f "$body_file"
  trap - RETURN
}

require_bin node
if [[ "$APP_MANAGER" == "pm2" ]]; then
  require_bin pm2
elif [[ "$APP_MANAGER" == "systemd" ]]; then
  require_bin systemctl
else
  log "unsupported APP_MANAGER: ${APP_MANAGER}"
  exit 1
fi
if [[ ! "$REQUIRE_LLMS_FULL_ARTIFACT" =~ ^[01]$ ]]; then
  log "REQUIRE_LLMS_FULL_ARTIFACT must be 0 or 1"
  exit 1
fi
require_bin curl
require_bin ss
require_bin timeout

[[ "$HTTP_CONNECT_TIMEOUT_SEC" =~ ^[1-9][0-9]*$ ]] \
  || { log "HTTP_CONNECT_TIMEOUT_SEC must be a positive integer"; exit 1; }
[[ "$HTTP_REQUEST_TIMEOUT_SEC" =~ ^[1-9][0-9]*$ ]] \
  || { log "HTTP_REQUEST_TIMEOUT_SEC must be a positive integer"; exit 1; }
[[ "$APP_READY_TIMEOUT_SEC" =~ ^[1-9][0-9]*$ ]] \
  || { log "APP_READY_TIMEOUT_SEC must be a positive integer"; exit 1; }
[[ "$APP_READY_POLL_INTERVAL_SEC" =~ ^[1-9][0-9]*$ ]] \
  || { log "APP_READY_POLL_INTERVAL_SEC must be a positive integer"; exit 1; }
[[ "$REQUIRE_THIRD_PARTY_ANALYTICS_BOOTSTRAP" =~ ^[01]$ ]] \
  || { log "REQUIRE_THIRD_PARTY_ANALYTICS_BOOTSTRAP must be 0 or 1"; exit 1; }
[[ "$REQUIRE_CAREER_RENDERER_REVISION" =~ ^[01]$ ]] \
  || { log "REQUIRE_CAREER_RENDERER_REVISION must be 0 or 1"; exit 1; }

PATH_NODE_BIN="$(command -v node)"
PATH_NODE_VERSION="$(require_node_major "shell node" "$PATH_NODE_BIN")"
EXPECTED_NODE_VERSION="$(require_node_major "runtime node" "$EXPECTED_NODE_BIN")"
print_runtime_summary

CURRENT_USER="$(id -un)"
if [[ "$CURRENT_USER" != "$APP_USER" ]]; then
  log "run this script as ${APP_USER} (current user: ${CURRENT_USER})"
  exit 1
fi

if [[ ! -d "$APP_DIR" ]]; then
  log "app directory not found: ${APP_DIR}"
  exit 1
fi

cd "$APP_DIR"

if [[ ! "$DEPLOY_SHA" =~ ^[0-9a-f]{40}$ ]]; then
  log "DEPLOY_SHA must be an exact lowercase 40-character commit SHA"
  exit 1
fi
if [[ ! -f "$STANDALONE_DIR/server.js" ]] || [[ ! -f "$STANDALONE_DIR/REVISION" ]]; then
  log "verified standalone release is not active"
  exit 1
fi
DEPLOYED_REVISION="$(tr -d '[:space:]' < "$STANDALONE_DIR/REVISION")"
if [[ ! "$DEPLOYED_REVISION" =~ ^[0-9a-f]{40}$ ]]; then
  log "active artifact revision is invalid"
  exit 1
fi
if [[ "$DEPLOYED_REVISION" != "$DEPLOY_SHA" ]]; then
  log "active artifact revision does not match DEPLOY_SHA"
  exit 1
fi
log "active immutable release: ${DEPLOYED_REVISION:0:12}"
if [[ "$PREFLIGHT_ONLY" == "1" || "${CANDIDATE_PREFLIGHT_PASSED:-0}" != "1" ]]; then
  require_candidate_analytics_smoke
  if [[ -e "$STANDALONE_DIR/.tracking-runtime.json" || -L "$STANDALONE_DIR/.tracking-runtime.json" \
     || -e "$STANDALONE_DIR/.tracking-runtime-managed.json" || -L "$STANDALONE_DIR/.tracking-runtime-managed.json" ]]; then
    "$EXPECTED_NODE_BIN" "${TRACKING_RUNTIME_HELPER:?}" auth-probe "$STANDALONE_DIR/.tracking-runtime.json"
  fi
fi
if [[ "$PREFLIGHT_ONLY" == "1" ]]; then
  log "candidate preflight passed before activation"
  exit 0
fi

if [[ "$APP_MANAGER" == "pm2" ]]; then
  if [[ ! -f ecosystem.config.cjs ]]; then
    log "missing PM2 config: ecosystem.config.cjs"
    exit 1
  fi

  if [[ ! -x "$ROLLING_RELOAD_SCRIPT" ]]; then
    log "missing rolling reload script: ${ROLLING_RELOAD_SCRIPT}"
    exit 1
  fi

  # One fork across both Web workers. Only the activation path owns it.
  traffic_manager() {
    case "$1" in
      describe|pid|restart|delete) set -- "$1" fm-site-traffic ;;
      start) set -- start "$worker" --name fm-site-traffic --cwd "$APP_DIR" \
        --interpreter "$EXPECTED_NODE_BIN" --max-memory-restart 256M --restart-delay 5000 ;;
      *) return 1 ;;
    esac
    env -i HOME="$HOME" PATH="$PATH" PM2_HOME="${PM2_HOME:-$HOME/.pm2}" pm2 "$@"
  }
  worker="$STANDALONE_DIR/scripts/ops/site-traffic-worker.mjs"
  if [[ -f "$worker" ]]; then
    if traffic_manager describe >/dev/null 2>&1; then
      traffic_manager restart
    else
      traffic_manager start
    fi
    ready=0
    for attempt in {1..45}; do
      pid="$(traffic_manager pid)"
      if "$EXPECTED_NODE_BIN" -e '
        try {
          const info = JSON.parse(require("fs").readFileSync(process.argv[1], "utf8"));
          if (info.pid > 0 && info.pid === Number(process.argv[2]) &&
              Math.abs(Date.now()/1000 - info.through) < 90) process.exit(0);
        } catch {}
        process.exit(1);
      ' "$HOME/.local/state/fm-site-traffic/ready.json" "$pid"; then
        ready=1
        break
      fi
      sleep 1
    done
    if [[ "$ready" != 1 ]]; then log "traffic snapshot unavailable"; exit 1; fi
  elif [[ "${PM2_LKG_RESTORE:-0}" == 1 ]]; then
    if traffic_manager describe >/dev/null 2>&1; then traffic_manager delete; fi
  else
    log "missing traffic worker in release"
    exit 1
  fi

  log "rolling reload pm2 app ${APP_NAME}"
  if [[ -f "$STANDALONE_DIR/.tracking-runtime.json" ]]; then
    "$EXPECTED_NODE_BIN" "${TRACKING_RUNTIME_HELPER:?}" guard-pm2 "$STANDALONE_DIR/.tracking-runtime.json"
  fi
  DEPLOY_SHA="$DEPLOY_SHA" APP_DIR="$APP_DIR" PM2_BIN="pm2" PM2_CONFIG="${APP_DIR}/ecosystem.config.cjs" "$ROLLING_RELOAD_SCRIPT" "$APP_NAME"
  if [[ -f "$STANDALONE_DIR/.tracking-runtime.json" ]]; then
    "$EXPECTED_NODE_BIN" "${TRACKING_RUNTIME_HELPER:?}" guard-pm2 "$STANDALONE_DIR/.tracking-runtime.json"
    (umask 077; pm2 save)
    "$EXPECTED_NODE_BIN" "$TRACKING_RUNTIME_HELPER" guard-pm2 "$STANDALONE_DIR/.tracking-runtime.json"
  else
    pm2 save
  fi
else
  log "restart systemd service ${SYSTEMD_SERVICE}"
  sudo -n systemctl restart "$SYSTEMD_SERVICE"
fi

log "runtime checks"
if [[ "$APP_MANAGER" == "pm2" ]]; then
  pm2 status
  if [[ ! -f "$STANDALONE_DIR/.tracking-runtime.json" ]]; then pm2 logs "$APP_NAME" --lines 80 --nostream || true; fi
else
  systemctl is-active --quiet "$SYSTEMD_SERVICE"
  systemctl show "$SYSTEMD_SERVICE" --no-pager --property=ActiveState,SubState,MainPID
fi
wait_for_local_app_ready
require_tracking_runtime_readback "http://${APP_HOST}:${APP_PORT}"
if [[ "$REQUIRE_CAREER_RENDERER_REVISION" == "1" ]]; then
  require_career_renderer_revision "http://${APP_HOST}:${APP_PORT}" "local"
else
  log "skip Career renderer revision (not part of this environment's content cohort)"
fi
ss -ltnp | grep ":${APP_PORT}"
write_deployed_revision "$DEPLOYED_REVISION" "${APP_DIR}/REVISION"

log "probe local endpoints"
probe_headers "http://${APP_HOST}:${APP_PORT}/en"
probe_headers "http://${APP_HOST}:${APP_PORT}/zh"
require_deployed_revision_endpoint "http://${APP_HOST}:${APP_PORT}${REVISION_PATH}" "$DEPLOYED_REVISION"

log "probe public endpoints"
probe_headers "${PUBLIC_BASE_URL}/en" 1
probe_headers "${PUBLIC_BASE_URL}/zh" 1
probe_headers "${PUBLIC_BASE_URL}/en/pay/wait" 1
probe_headers "${PUBLIC_BASE_URL}${CORE_PUBLIC_PATH}" 1
require_deployed_revision_endpoint "${PUBLIC_BASE_URL%/}${REVISION_PATH}" "$DEPLOYED_REVISION"
if [[ "$REQUIRE_LLMS_FULL_ARTIFACT" == "1" ]]; then
  require_llms_full_artifact
else
  log "skip llms-full complete artifact smoke (not required for this environment)"
fi
if [[ "$REQUIRE_CAREER_RENDERER_REVISION" == "1" ]]; then
  require_career_renderer_revision "$PUBLIC_BASE_URL" "public"
fi
require_analytics_bootstrap_contract "$PUBLIC_BASE_URL" "production"
if [[ "$RUN_SITEMAP_HEALTH" == "1" ]]; then
  require_sitemap_health "$SITEMAP_URL"
else
  log "skip sitemap health (RUN_SITEMAP_HEALTH=0)"
fi

if [[ -n "${TRADITIONAL_INDEX_RELEASE_MODE:-}" ]]; then
  traditional_args=("$PUBLIC_BASE_URL" "${TRADITIONAL_INDEX_CONTROL_DIR:?}/traditional-index-release.json" "$TRADITIONAL_INDEX_RELEASE_MODE")
  if [[ "$TRADITIONAL_INDEX_RELEASE_MODE" == production ]]; then
    traditional_args+=("$TRADITIONAL_INDEX_CONTROL_DIR/traditional-index-before.json")
  fi
  "$EXPECTED_NODE_BIN" "$TRADITIONAL_INDEX_CONTROL_DIR/verify-traditional-index-release.mjs" "${traditional_args[@]}"
fi

if [[ "$RUN_CMS_BASELINE_STAGING_SMOKE" == "1" ]]; then
  log "run staging CMS baseline smoke"
  CMS_BASELINE_API_URL="$CMS_BASELINE_API_URL" CMS_BASELINE_WEB_URL="$CMS_BASELINE_WEB_URL" bash scripts/staging_cms_baseline_smoke.sh
else
  log "skip staging CMS baseline smoke (set RUN_CMS_BASELINE_STAGING_SMOKE=1 for staging releases)"
fi

if [[ "$RUN_CONTENT_RELEASE_REVALIDATE_SMOKE" == "1" ]]; then
  log "run content release revalidation smoke"
  CONTENT_RELEASE_REVALIDATE_URL="$CONTENT_RELEASE_REVALIDATE_URL" \
  CONTENT_RELEASE_REVALIDATE_SECRET="$CONTENT_RELEASE_REVALIDATE_SECRET" \
  CONTENT_RELEASE_REVALIDATE_LOCALE="$CONTENT_RELEASE_REVALIDATE_LOCALE" \
  CONTENT_RELEASE_REVALIDATE_TYPE="$CONTENT_RELEASE_REVALIDATE_TYPE" \
  CONTENT_RELEASE_REVALIDATE_SLUG="$CONTENT_RELEASE_REVALIDATE_SLUG" \
  CONTENT_RELEASE_REVALIDATE_PATHS="$CONTENT_RELEASE_REVALIDATE_PATHS" \
  bash scripts/content_release_revalidate_smoke.sh
else
  log "skip content release revalidation smoke (set RUN_CONTENT_RELEASE_REVALIDATE_SMOKE=1 when release invalidation wiring should be verified)"
fi

if [[ "${REQUIRE_CONTENT_RELEASE_REVALIDATION:-0}" == "1" ]]; then
  log "verify signed content release authentication without invalidating content"
  node "${CONTENT_RELEASE_RUNTIME_HELPER:?}" probe "$APP_DIR/.next/standalone/.content-release-runtime.json" "$PUBLIC_BASE_URL/api/content-release/revalidate"
fi
log "deploy completed"
exit 0
