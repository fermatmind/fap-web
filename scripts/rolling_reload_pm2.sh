#!/usr/bin/env bash
set -euo pipefail

APP_NAME="${1:-${APP_NAME:-fap-web}}"
APP_DIR="${APP_DIR:-/opt/apps/fap-web}"
PM2_BIN="${PM2_BIN:-pm2}"
PM2_CONFIG="${PM2_CONFIG:-${APP_DIR}/ecosystem.config.cjs}"
ROLLING_TIMEOUT_SEC="${ROLLING_TIMEOUT_SEC:-60}"
EXPECTED_EXEC_PATH="${APP_DIR%/}/.next/standalone/server.js"
EXPECTED_EXEC_MODE="cluster"

timestamp() {
  date -u +"%Y-%m-%dT%H:%M:%SZ"
}

log() {
  printf '[rolling_reload_pm2] %s %s\n' "$(timestamp)" "$*"
}

require_bin() {
  if ! command -v "$1" >/dev/null 2>&1; then
    log "missing dependency: $1"
    exit 1
  fi
}

resolve_desired_instances() {
  local raw="${PM2_INSTANCES:-}"
  local fallback

  fallback="$(getconf _NPROCESSORS_ONLN 2>/dev/null || nproc 2>/dev/null || printf '2')"
  if [[ ! "$fallback" =~ ^[0-9]+$ ]]; then
    fallback='2'
  fi
  if (( fallback < 2 )); then
    fallback='2'
  fi

  if [[ ! "$raw" =~ ^[0-9]+$ ]]; then
    printf '%s' "$fallback"
    return
  fi
  if (( raw < 2 )); then
    printf '2'
    return
  fi
  printf '%s' "$raw"
}

current_app_shape() {
  local raw
  raw="$("$PM2_BIN" jlist 2>/dev/null || true)"
  printf '%s' "$raw" | node -e '
const fs = require("fs");
const app = process.argv[1];
const raw = fs.readFileSync(0, "utf8");
let rows = [];
try {
  rows = JSON.parse(raw);
} catch {
  process.stdout.write("-\t0\t-\tnot_found\n");
  process.exit(0);
}
const appRows = rows.filter((item) => item && item.name === app);
const total = appRows.length;
const online = appRows.filter(
  (item) => item && item.pm2_env && item.pm2_env.status === "online"
).length;
const modes = [...new Set(
  appRows
    .map((item) => String(item && item.pm2_env && item.pm2_env.exec_mode ? item.pm2_env.exec_mode : ""))
    .filter(Boolean)
    .map((value) => value.replace(/_mode$/, ""))
)];
const paths = [...new Set(
  appRows
    .map((item) => String(item && item.pm2_env && item.pm2_env.pm_exec_path ? item.pm2_env.pm_exec_path : ""))
    .filter(Boolean)
)];
const mode = modes.length === 1 ? modes[0] : (modes.length > 1 ? "mixed" : "-");
const path = paths.length === 1 ? paths[0] : (paths.length > 1 ? "mixed" : "-");
const status = total === 0 ? "not_found" : (online === total ? "online" : "degraded");
process.stdout.write([mode, total, path, status].join("\t") + "\n");
' "$APP_NAME"
}

load_current_app_shape() {
  local line

  line="$(current_app_shape)"
  [[ -n "$line" ]]
  IFS=$'\t' read -r CURRENT_MODE CURRENT_INSTANCES CURRENT_PATH CURRENT_STATUS <<< "$line"
  [[ -n "${CURRENT_MODE:-}" ]]
  [[ -n "${CURRENT_INSTANCES:-}" ]]
  [[ -n "${CURRENT_PATH:-}" ]]
  [[ -n "${CURRENT_STATUS:-}" ]]
}

app_exists() {
  load_current_app_shape
  [[ "$CURRENT_STATUS" != "not_found" ]]
}

app_is_drifted() {
  load_current_app_shape
  if [[ "$CURRENT_STATUS" != "online" ]]; then
    return 0
  fi
  if [[ "$CURRENT_MODE" != "$EXPECTED_EXEC_MODE" ]]; then
    return 0
  fi
  if [[ "$CURRENT_PATH" != "$EXPECTED_EXEC_PATH" ]]; then
    return 0
  fi
  if (( CURRENT_INSTANCES < DESIRED_INSTANCES )); then
    return 0
  fi
  return 1
}

recreate_from_config() {
  log "detected drift, recreating from ecosystem config mode=${CURRENT_MODE} instances=${CURRENT_INSTANCES} path=${CURRENT_PATH} status=${CURRENT_STATUS}"
  "$PM2_BIN" delete "$APP_NAME" >/dev/null 2>&1 || true
  "$PM2_BIN" start "$PM2_CONFIG" --only "$APP_NAME" --update-env >/dev/null
}

reload_existing_app() {
  log "app already aligned, performing rolling reload"
  if ! "$PM2_BIN" reload "$PM2_CONFIG" --only "$APP_NAME" --update-env >/dev/null; then
    log "reload failed, fallback to restart app=${APP_NAME}"
    "$PM2_BIN" restart "$PM2_CONFIG" --only "$APP_NAME" --update-env >/dev/null
  fi
}

assert_app_converged() {
  local deadline
  deadline="$(( $(date +%s) + ROLLING_TIMEOUT_SEC ))"

  while (( $(date +%s) <= deadline )); do
    load_current_app_shape
    log "post-check: mode=${CURRENT_MODE}, instances=${CURRENT_INSTANCES}, path=${CURRENT_PATH}, status=${CURRENT_STATUS}"
    if [[ "$CURRENT_STATUS" == "online" ]] \
      && [[ "$CURRENT_MODE" == "$EXPECTED_EXEC_MODE" ]] \
      && [[ "$CURRENT_PATH" == "$EXPECTED_EXEC_PATH" ]] \
      && (( CURRENT_INSTANCES >= DESIRED_INSTANCES )); then
      log "convergence succeeded"
      return 0
    fi
    sleep 1
  done

  load_current_app_shape
  log "post-check: mode=${CURRENT_MODE}, instances=${CURRENT_INSTANCES}, path=${CURRENT_PATH}, status=${CURRENT_STATUS}"
  log "convergence failed expected_mode=${EXPECTED_EXEC_MODE} expected_min_instances=${DESIRED_INSTANCES} expected_path=${EXPECTED_EXEC_PATH}"
  return 1
}

# The installer and its LKG path both supply an immutable release. Keep the
# standalone autoheal entrypoint separate: it doesn't own a release transition.
handoff_release() {
  node - "$APP_NAME" "$APP_DIR" "$PM2_BIN" "$PM2_CONFIG" "$DESIRED_INSTANCES" "$DEPLOY_SHA" <<'NODE'
const fs = require('node:fs');
const http = require('node:http');
const { spawnSync } = require('node:child_process');
const { setTimeout: sleep } = require('node:timers/promises');
const [name, dir, bin, config, count, sha] = process.argv.slice(2);
const script = dir + '/.next/standalone/server.js';
const active = dir + '/.next/standalone';
const release = fs.realpathSync(active);
const app = require(config).apps.find(a => a.name === name);
const port = Number(app.env.PORT);
const limit = app.max_memory_restart;
requireState(/^[1-9][0-9]*M$/.test(limit), 'invalid PM2 memory threshold');
const limitBytes = parseInt(limit, 10) * 1024 * 1024;
function requireState(ok, message) {
  if (!ok) throw new Error(message);
}
function checkRelease() {
  requireState(/^[a-f0-9]{40}$/.test(sha) && fs.realpathSync(active) === release &&
    fs.readFileSync(release + '/REVISION', 'utf8').trim() === sha, 'release changed');
}
function run(args, env) {
  const r = spawnSync(bin, args, { env, timeout: 45000, encoding: 'utf8', maxBuffer: 16 << 20 });
  requireState(r.status === 0, 'PM2 command failed');
  return r.stdout;
}
function workers() {
  const rows = JSON.parse(run(['jlist'])).filter(r => r.name === name);
  requireState(rows.length === Number(count) && rows.length >= 2 &&
    new Set(rows.map(r => r.pm_id)).size === rows.length &&
    rows.every(r => Number.isInteger(r.pm_id) && r.pm_id >= 0 &&
      r.pm2_env.exec_mode === 'cluster_mode' && r.pm2_env.pm_exec_path === script),
    'unexpected cluster shape');
  return rows;
}
function cwd(pid) {
  try { return fs.readlinkSync('/proc/' + pid + '/cwd'); } catch { return ''; }
}
// A shared listener can serve every probe from one healthy sibling. Match
// the established loopback socket to a worker before accepting its revision.
function owns(pid, client) {
  const hex = n => n.toString(16).toUpperCase().padStart(4, '0');
  const row = fs.readFileSync('/proc/net/tcp', 'utf8').trim().split('\n')
    .map(l => l.trim().split(/\s+/)).find(a => a[1] === '0100007F:' + hex(port) &&
      a[2] === '0100007F:' + hex(client) && a[3] === '01');
  if (!row || !Number(row[9])) return false;
  const folder = '/proc/' + pid + '/fd/';
  return fs.readdirSync(folder).some(fd => {
    try { return fs.readlinkSync(folder + fd) === 'socket:[' + row[9] + ']'; }
    catch { return false; }
  });
}
function probe(pid, revision) {
  return new Promise(resolve => {
    const agent = new http.Agent({ keepAlive: true });
    const done = ok => { clearTimeout(timer); agent.destroy(); resolve(ok); };
    const timer = setTimeout(() => done(false), 12000);
    http.get({ agent, host: '127.0.0.1', port, path: '/revision' }, res => {
      let body = '';
      const client = res.socket.localPort;
      res.on('data', chunk => { body += chunk; });
      res.on('error', () => done(false));
      res.on('end', () => {
        try { done(res.statusCode === 200 && JSON.parse(body).revision === revision && owns(pid, client)); }
        catch { done(false); }
      });
    }).on('error', () => done(false));
  });
}
async function ready(row, target) {
  const { pid, pm2_env: env } = row;
  if (!(pid > 0) || env.status !== 'online') return false;
  const path = cwd(pid);
  if (!path || (target && path !== release)) return false;
  if (target && env.max_memory_restart !== limitBytes) return false;
  if (target && !Object.entries(app.env).every(([k,v]) => env[k] === v && env.env[k] === v)) return false;
  let expected;
  try { expected = fs.readFileSync(path + '/REVISION', 'utf8').trim(); }
  catch { return false; }
  if (!/^[0-9a-f]{40}$/.test(expected) || (target && expected !== sha)) return false;
  // Avoid phase-lock with another client on the same round-robin listener.
  const deadline = Date.now() + (target ? 30000 : 4000);
  while (Date.now() < deadline) {
    const replies = await Promise.all(Array.from({ length: Number(count) }, () => probe(pid, expected)));
    if (replies.some(Boolean)) return true;
    await sleep(550 + Math.floor(Math.random() * 300));
  }
  return false;
}
async function main() {
  checkRelease();
  const initial = workers();
  // Keep an actually serving worker until a replacement has answered.
  // Directory order alone cannot identify a failed second slot on rollback.
  const restoring = process.env.PM2_LKG_RESTORE === '1';
  const live = await Promise.all(initial.map(r => ready(r, false)));
  const healthy = new Set(initial.filter((_, i) => live[i]).map(r => r.pid));
  initial.sort((a,b) => Number(healthy.has(a.pid)) - Number(healthy.has(b.pid)) ||
    Number(cwd(a.pid) === release) - Number(cwd(b.pid) === release));
  const replaced = new Map();
  // Give the first replacement time to warm under traffic on a limit change.
  const changingLimit = initial.some(r => r.pm2_env.max_memory_restart !== limitBytes);
  for (const slot of initial) {
    if (changingLimit && !restoring && replaced.size === 1) await sleep(20000);
    const current = workers();
    const peer = current.find(r => r.pm_id !== slot.pm_id &&
      (replaced.size ? replaced.get(r.pm_id) === r.pid : healthy.has(r.pid)));
    // Only the installer's verified prior target may bootstrap one slot
    // when no serving peer remains. The next slot always requires proof.
    if (!(restoring && !healthy.size && !replaced.size)) {
      requireState(peer && await ready(peer, replaced.size > 0), 'no verified serving peer');
    }
    checkRelease();
    const old = current.find(r => r.pm_id === slot.pm_id);
    requireState(old, 'slot disappeared');
    // ID-based PM2 reload does not read ecosystem files. Supply exactly the
    // active environment, including explicit empty values for revoked keys.
    const env = { ...app.env };
    for (const key of ['HOME', 'PATH', 'USER', 'PM2_HOME']) {
      if (process.env[key]) env[key] = process.env[key];
    }
    run(['reload', String(slot.pm_id), '--update-env', '--max-memory-restart', limit], env);
    const next = workers().find(r => r.pm_id === slot.pm_id);
    requireState(next && next.pid !== old.pid && await ready(next, true), 'replacement not ready');
    requireState(!old.pid || !fs.existsSync('/proc/' + old.pid), 'previous worker still present');
    replaced.set(slot.pm_id, next.pid);
    console.log('verified replacement slot=' + slot.pm_id + ' pid=' + next.pid + ' revision=' + sha);
  }
  for (const row of workers()) {
    requireState(replaced.get(row.pm_id) === row.pid && await ready(row, true), 'final worker verification failed');
  }
  checkRelease();
}
main().catch(error => {
  console.error('PM2 handoff stopped:', error instanceof SyntaxError ? 'invalid input' : error.message);
  process.exitCode = 1;
});
NODE
}

require_bin "$PM2_BIN"
require_bin node

if [[ ! -f "$PM2_CONFIG" ]]; then
  log "missing PM2 config: ${PM2_CONFIG}"
  exit 1
fi

DESIRED_INSTANCES="$(resolve_desired_instances)"
CURRENT_MODE="-"
CURRENT_INSTANCES="0"
CURRENT_PATH="-"
CURRENT_STATUS="not_found"

if [[ -n "${DEPLOY_SHA:-}" ]]; then
  handoff_release
  exit 0
fi

if ! app_exists; then
  log "app not found, starting from ecosystem config"
  "$PM2_BIN" start "$PM2_CONFIG" --only "$APP_NAME" --update-env >/dev/null
elif app_is_drifted; then
  recreate_from_config
else
  reload_existing_app
fi

assert_app_converged
