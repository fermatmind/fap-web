#!/usr/bin/env bash
set -euo pipefail

APP_DIR="${APP_DIR:-/opt/apps/fap-web}"
APP_USER="${APP_USER:-ubuntu}"
DEPLOY_SHA="${DEPLOY_SHA:-}"
ARTIFACT_DIGEST="${ARTIFACT_DIGEST:-}"
ARCHIVE_SHA256="${ARCHIVE_SHA256:-}"
RELEASE_MANIFEST_DIGEST="${RELEASE_MANIFEST_DIGEST:-}"
RELEASE_ARCHIVE="${RELEASE_ARCHIVE:-}"
DEPLOY_SCRIPT="${DEPLOY_SCRIPT:-}"
ROLLING_RELOAD_SCRIPT="${ROLLING_RELOAD_SCRIPT:-}"
RELEASES_TO_KEEP="${RELEASES_TO_KEEP:-3}"
REQUIRE_THIRD_PARTY_ANALYTICS_BOOTSTRAP="${REQUIRE_THIRD_PARTY_ANALYTICS_BOOTSTRAP:-1}"
REQUIRE_CAREER_RENDERER_REVISION="${REQUIRE_CAREER_RENDERER_REVISION:-1}"
REQUIRE_LLMS_FULL_ARTIFACT="${REQUIRE_LLMS_FULL_ARTIFACT:-0}"
LLMS_FULL_VERIFY_SCRIPT="${LLMS_FULL_VERIFY_SCRIPT:-}"
LLMS_FULL_RECEIPT_PATH="${LLMS_FULL_RECEIPT_PATH:-}"
LLMS_FULL_VERIFY_TIMEOUT_MS="${LLMS_FULL_VERIFY_TIMEOUT_MS:-330000}"
TRANSPORT_SOURCE="${TRANSPORT_SOURCE:-github-artifact-scp}"
TRANSPORT_OBJECT_KEY="${TRANSPORT_OBJECT_KEY:-}"
TRANSPORT_DURATION_FILE="${TRANSPORT_DURATION_FILE:-}"

log() {
  printf '[install_standalone_release] %s\n' "$*"
}

fail() {
  log "$*"
  exit 1
}

require_bin() {
  command -v "$1" >/dev/null 2>&1 || fail "missing dependency: $1"
}

atomic_replace_link() {
  local source="$1"
  local target="$2"

  if mv -Tf "$source" "$target" 2>/dev/null; then
    # Bash 5.2 can inherit the EXIT trap status from a bare return.
    return 0
  fi
  mv -fh "$source" "$target"
}

[[ "$APP_DIR" == /* ]] || fail "APP_DIR must be absolute"
[[ "$APP_DIR" != "/" ]] || fail "APP_DIR must not be the filesystem root"
[[ "$DEPLOY_SHA" =~ ^[0-9a-f]{40}$ ]] || fail "DEPLOY_SHA must be an exact lowercase SHA"
[[ "$ARTIFACT_DIGEST" =~ ^sha256:[0-9a-f]{64}$ ]] || fail "ARTIFACT_DIGEST must be a SHA-256 digest"
[[ "$ARCHIVE_SHA256" =~ ^[0-9a-f]{64}$ ]] || fail "ARCHIVE_SHA256 must be a SHA-256 digest"
[[ "$RELEASE_MANIFEST_DIGEST" =~ ^sha256:[0-9a-f]{64}$ ]] || fail "RELEASE_MANIFEST_DIGEST must be a SHA-256 digest"
[[ "$TRANSPORT_SOURCE" == "oss" || "$TRANSPORT_SOURCE" == "github-artifact-scp" ]] || fail "invalid transport source"
[[ -z "$TRANSPORT_OBJECT_KEY" || ( "$TRANSPORT_OBJECT_KEY" =~ ^[A-Za-z0-9._/-]+$ && "$TRANSPORT_OBJECT_KEY" != *..* ) ]] || fail "invalid transport object key"
[[ -f "$RELEASE_ARCHIVE" ]] || fail "release archive is missing"
[[ -x "$DEPLOY_SCRIPT" ]] || fail "deploy controller is missing or not executable"
[[ -x "$ROLLING_RELOAD_SCRIPT" ]] || fail "rolling reload controller is missing or not executable"
[[ "$(id -un)" == "$APP_USER" ]] || fail "installer must run as ${APP_USER}"

require_bin tar
require_bin sha256sum
require_bin mv
require_bin ln
require_bin realpath
require_bin stat
require_bin timeout
DEPLOY_VERIFY_TIMEOUT_SECONDS="${DEPLOY_VERIFY_TIMEOUT_SECONDS:-900}"
[[ "$DEPLOY_VERIFY_TIMEOUT_SECONDS" =~ ^[1-9][0-9]*$ ]] && (( DEPLOY_VERIFY_TIMEOUT_SECONDS <= 900 )) || fail "invalid verification deadline"

[[ "$RELEASES_TO_KEEP" =~ ^[1-9][0-9]*$ ]] || fail "RELEASES_TO_KEEP must be a positive integer"
[[ "$REQUIRE_THIRD_PARTY_ANALYTICS_BOOTSTRAP" =~ ^[01]$ ]] \
  || fail "REQUIRE_THIRD_PARTY_ANALYTICS_BOOTSTRAP must be 0 or 1"
[[ "$REQUIRE_CAREER_RENDERER_REVISION" =~ ^[01]$ ]] \
  || fail "REQUIRE_CAREER_RENDERER_REVISION must be 0 or 1"
[[ "$REQUIRE_LLMS_FULL_ARTIFACT" =~ ^[01]$ ]] \
  || fail "REQUIRE_LLMS_FULL_ARTIFACT must be 0 or 1"
(( RELEASES_TO_KEEP >= 2 && RELEASES_TO_KEEP <= 10 )) \
  || fail "RELEASES_TO_KEEP must be between 2 and 10"

actual_archive_sha256="$(sha256sum "$RELEASE_ARCHIVE" | awk '{print $1}')"
[[ "$actual_archive_sha256" == "$ARCHIVE_SHA256" ]] || fail "release archive digest mismatch after transport"

release_name="fap-web-${DEPLOY_SHA}"
while IFS= read -r entry; do
  [[ -n "$entry" ]] || fail "release archive contains an empty path"
  [[ "$entry" != /* ]] || fail "release archive contains an absolute path"
  [[ "$entry" != *"/../"* && "$entry" != "../"* && "$entry" != *"/.." ]] \
    || fail "release archive contains a traversal path"
  case "$entry" in
    "$release_name"|"$release_name/"*) ;;
    *) fail "release archive contains a path outside ${release_name}" ;;
  esac
done < <(tar -tzf "$RELEASE_ARCHIVE")

releases_dir="${APP_DIR%/}/releases"
active_parent="${APP_DIR%/}/.next"
active_link="${active_parent}/standalone"
artifact_hex="${ARTIFACT_DIGEST#sha256:}"
release_dir="${releases_dir}/${DEPLOY_SHA}-${artifact_hex}"
incoming_dir=""
REQUIRE_CONTENT_RELEASE_REVALIDATION="${REQUIRE_CONTENT_RELEASE_REVALIDATION:-0}"
[[ "$REQUIRE_CONTENT_RELEASE_REVALIDATION" =~ ^[01]$ ]] || fail "invalid runtime verification requirement"
REQUIRE_TRACKING_INGEST_RUNTIME="${REQUIRE_TRACKING_INGEST_RUNTIME:-0}"
[[ "$REQUIRE_TRACKING_INGEST_RUNTIME" =~ ^[01]$ ]] || fail "invalid tracking runtime requirement"
previous_target=""
legacy_release=""
active_switched=0
install_complete=0
phase="unpack"
interrupted="none"
rollback_status="not_needed"
DEPLOY_OUTCOME_PATH="${DEPLOY_OUTCOME_PATH:-${APP_DIR}/.deploy-outcome-${DEPLOY_SHA}.json}"

write_outcome() {
  local status="$1" code="$2"
  local transport_seconds=0
  if [[ -n "$TRANSPORT_DURATION_FILE" && -f "$TRANSPORT_DURATION_FILE" ]]; then
    transport_seconds="$(tr -d '[:space:]' < "$TRANSPORT_DURATION_FILE")"
    [[ "$transport_seconds" =~ ^[0-9]+$ ]] || transport_seconds=0
  fi
  printf '{"schema_version":"fermatmind.deploy-outcome.v1","revision":"%s","status":"%s","phase":"%s","exit_code":%s,"signal":"%s","rollback":"%s","transport_source":"%s","transport_object_key":"%s","transport_seconds":%s,"archive_sha256":"%s"}\n' \
    "$DEPLOY_SHA" "$status" "$phase" "$code" "$interrupted" "$rollback_status" "$TRANSPORT_SOURCE" "$TRANSPORT_OBJECT_KEY" "$transport_seconds" "$ARCHIVE_SHA256" > "${DEPLOY_OUTCOME_PATH}.tmp"
  chmod 600 "${DEPLOY_OUTCOME_PATH}.tmp"
  mv -f "${DEPLOY_OUTCOME_PATH}.tmp" "$DEPLOY_OUTCOME_PATH"
}

cleanup_release_history() {
  local active_release
  local releases_root
  local previous_release=""
  local candidate
  local resolved
  local keep_count=0
  local -a protected_releases=()
  local -a candidates=()

  releases_root="$(realpath "$releases_dir")"
  active_release="$(realpath "$active_link")"
  [[ "$active_release" == "${releases_root}/"* ]] || fail "active release escaped releases directory"
  protected_releases+=("$active_release")
  keep_count=1

  if [[ -L "${releases_dir}/previous" ]]; then
    previous_release="$(realpath "${releases_dir}/previous")"
    [[ "$previous_release" == "${releases_root}/"* ]] || fail "previous release escaped releases directory"
    if [[ "$previous_release" != "$active_release" ]]; then
      protected_releases+=("$previous_release")
      keep_count=$((keep_count + 1))
    fi
  fi

  while IFS= read -r candidate; do
    [[ -n "$candidate" ]] || continue
    resolved="$(realpath "$candidate")"
    [[ "$resolved" == "${releases_root}/"* ]] || fail "release candidate escaped releases directory"
    if printf '%s\n' "${protected_releases[@]}" | grep -Fqx "$resolved"; then
      continue
    fi
    candidates+=("$resolved")
  done < <(
    find "$releases_dir" -mindepth 1 -maxdepth 1 -type d ! -name '.incoming.*' -print0 \
      | while IFS= read -r -d '' candidate; do
          printf '%s\t%s\n' "$(stat -c '%Z' "$candidate")" "$candidate"
        done \
      | sort -rn \
      | cut -f2-
  )

  for candidate in "${candidates[@]}"; do
    if (( keep_count < RELEASES_TO_KEEP )); then
      keep_count=$((keep_count + 1))
      continue
    fi
    log "remove inactive release: $(basename "$candidate")"
    rm -rf -- "$candidate"
  done

  for candidate in "${releases_dir}"/.incoming.*; do
    [[ -d "$candidate" ]] || continue
    [[ "$candidate" == "$incoming_dir" ]] && continue
    resolved="$(realpath "$candidate")"
    [[ "$resolved" == "${releases_root}/.incoming."* ]] || fail "incoming release escaped releases directory"
    log "remove stale incoming release: $(basename "$candidate")"
    rm -rf -- "$candidate"
  done
}

cleanup_transport_history() {
  local archive_directory
  local transport_root
  local candidate
  local resolved
  local keep_count=0

  archive_directory="$(realpath "$(dirname "$RELEASE_ARCHIVE")")"
  transport_root="$(realpath "$(dirname "$archive_directory")")"
  case "$(basename "$transport_root")" in
    .deploy-artifacts|.deploy-incoming) ;;
    *) return 0 ;;
  esac
  [[ "$transport_root" == "${APP_DIR%/}/"* ]] || fail "transport directory escaped application root"

  while IFS= read -r candidate; do
    [[ -n "$candidate" ]] || continue
    resolved="$(realpath "$candidate")"
    [[ "$resolved" == "${transport_root}/"* ]] || fail "transport candidate escaped transport root"
    if (( keep_count < RELEASES_TO_KEEP )); then
      keep_count=$((keep_count + 1))
      continue
    fi
    log "remove stale transport directory: $(basename "$candidate")"
    rm -rf -- "$candidate"
  done < <(
    find "$transport_root" -mindepth 1 -maxdepth 1 -type d -print0 \
      | while IFS= read -r -d '' candidate; do
          printf '%s\t%s\n' "$(stat -c '%Z' "$candidate")" "$candidate"
        done \
      | sort -rn \
      | cut -f2-
  )
}

rollback_active_release() {
  local rollback_revision=""

  if [[ "$active_switched" != "1" ]] || [[ "$install_complete" == "1" ]]; then
    return 0
  fi

  rollback_status="failed"
  log "deployment failed; restoring previous release boundary"
  if [[ -n "$previous_target" ]]; then
    ln -s "$previous_target" "${active_link}.rollback" || return 1
    atomic_replace_link "${active_link}.rollback" "$active_link" || return 1
    [[ "$(realpath "$active_link")" == "$(realpath "$previous_target")" ]] || return 1
    if [[ -f "${active_link}/REVISION" ]]; then
      rollback_revision="$(tr -d '[:space:]' < "${active_link}/REVISION")"
    fi
  elif [[ -n "$legacy_release" && -d "$legacy_release" ]]; then
    rm -f "$active_link" || return 1
    mv "$legacy_release" "$active_link" || return 1
  else
    rm -f "$active_link"
  fi

  if [[ "$rollback_revision" =~ ^[0-9a-f]{40}$ ]]; then
    if PM2_LKG_RESTORE=1 APP_DIR="$APP_DIR" DEPLOY_SHA="$rollback_revision" \
       ROLLING_RELOAD_SCRIPT="$ROLLING_RELOAD_SCRIPT" \
       REQUIRE_THIRD_PARTY_ANALYTICS_BOOTSTRAP="$REQUIRE_THIRD_PARTY_ANALYTICS_BOOTSTRAP" \
       REQUIRE_CAREER_RENDERER_REVISION="$REQUIRE_CAREER_RENDERER_REVISION" \
       REQUIRE_LLMS_FULL_ARTIFACT="0" REQUIRE_CONTENT_RELEASE_REVALIDATION="0" REQUIRE_TRACKING_RUNTIME_READBACK="0" TRADITIONAL_INDEX_RELEASE_MODE="" \
       timeout --kill-after=15s 300 "$DEPLOY_SCRIPT"; then
      rollback_status="restored"
      return 0
    fi
    if [[ "$REQUIRE_THIRD_PARTY_ANALYTICS_BOOTSTRAP" == "0" ]] \
      && PM2_LKG_RESTORE=1 APP_DIR="$APP_DIR" DEPLOY_SHA="$rollback_revision" \
         ROLLING_RELOAD_SCRIPT="$ROLLING_RELOAD_SCRIPT" \
         REQUIRE_THIRD_PARTY_ANALYTICS_BOOTSTRAP="1" \
         REQUIRE_CAREER_RENDERER_REVISION="$REQUIRE_CAREER_RENDERER_REVISION" \
         REQUIRE_LLMS_FULL_ARTIFACT="0" REQUIRE_CONTENT_RELEASE_REVALIDATION="0" REQUIRE_TRACKING_RUNTIME_READBACK="0" TRADITIONAL_INDEX_RELEASE_MODE="" \
         timeout --kill-after=15s 300 "$DEPLOY_SCRIPT"; then
      rollback_status="restored"
      log "restored legacy staging LKG with its original analytics contract"
      return 0
    fi
    log "automatic rollback reload failed; operator rollback is required"
    return 1
  fi
}

cleanup() {
  local code=$?
  trap - EXIT HUP INT TERM
  trap '' PIPE
  set +e
  rollback_active_release
  if [[ "$install_complete" == "1" && "$code" == "0" ]]; then
    write_outcome success 0
  else
    write_outcome failed "$code"
  fi
  if [[ -n "$incoming_dir" && -d "$incoming_dir" ]]; then
    rm -rf "$incoming_dir"
  fi
  if [[ "$REQUIRE_TRACKING_INGEST_RUNTIME" == "1" ]]; then rm -f -- "${TRACKING_RUNTIME_SOURCE:?}"; fi
  if [[ -n "${PDF_PRINT_RUNTIME_SOURCE:-}" ]]; then rm -f -- "$PDF_PRINT_RUNTIME_SOURCE"; fi
  exit "$code"
}
trap cleanup EXIT
trap 'interrupted=HUP; exit 129' HUP
trap 'interrupted=INT; exit 130' INT
trap 'interrupted=TERM; exit 143' TERM
write_outcome running 0

mkdir -p "$releases_dir" "$active_parent"
incoming_dir="$(mktemp -d "${releases_dir}/.incoming.${DEPLOY_SHA}.XXXXXX")"
tar -xzf "$RELEASE_ARCHIVE" -C "$incoming_dir"
release_source="${incoming_dir}/${release_name}"

[[ -f "${release_source}/server.js" ]] || fail "release server.js is missing"
[[ -f "${release_source}/REVISION" ]] || fail "release REVISION is missing"
[[ -f "${release_source}/RELEASE_MANIFEST.json" ]] || fail "release manifest is missing"
[[ "$(tr -d '[:space:]' < "${release_source}/REVISION")" == "$DEPLOY_SHA" ]] \
  || fail "release revision does not match requested SHA"
actual_manifest_digest="sha256:$(sha256sum "${release_source}/RELEASE_MANIFEST.json" | awk '{print $1}')"
[[ "$actual_manifest_digest" == "$RELEASE_MANIFEST_DIGEST" ]] \
  || fail "release manifest digest mismatch after transport"

if [[ -e "$release_dir" ]]; then
  [[ -f "${release_dir}/REVISION" ]] || fail "existing immutable release is malformed"
  [[ "$(tr -d '[:space:]' < "${release_dir}/REVISION")" == "$DEPLOY_SHA" ]] \
    || fail "existing immutable release revision mismatch"
  existing_manifest_digest="sha256:$(sha256sum "${release_dir}/RELEASE_MANIFEST.json" | awk '{print $1}')"
  [[ "$existing_manifest_digest" == "$RELEASE_MANIFEST_DIGEST" ]] \
    || fail "existing immutable release manifest mismatch"
else
  mv "$release_source" "$release_dir"
fi

if [[ "$REQUIRE_CONTENT_RELEASE_REVALIDATION" == "1" ]]; then
  [[ -f "${CONTENT_RELEASE_RUNTIME_HELPER:-}" && -f "${CONTENT_RELEASE_RUNTIME_SOURCE:-}" ]] || fail "content release runtime configuration unavailable"
  node "$CONTENT_RELEASE_RUNTIME_HELPER" install "$CONTENT_RELEASE_RUNTIME_SOURCE" "$release_dir/.content-release-runtime.json"
  rm -f -- "$CONTENT_RELEASE_RUNTIME_SOURCE"
fi
if [[ "$REQUIRE_TRACKING_INGEST_RUNTIME" == "1" ]]; then
  [[ "${APP_MANAGER:-pm2}" == "pm2" || "${APP_MANAGER:-pm2}" == "systemd" ]] || fail "unsupported tracking runtime manager"
  [[ -f "${TRACKING_RUNTIME_HELPER:-}" && -f "${TRACKING_RUNTIME_SOURCE:-}" ]] || fail "tracking runtime configuration unavailable"
  if [[ "${APP_MANAGER:-pm2}" == "pm2" ]]; then
    node "$TRACKING_RUNTIME_HELPER" guard-pm2 "$TRACKING_RUNTIME_SOURCE"
  else
    node "$TRACKING_RUNTIME_HELPER" guard-systemd "$TRACKING_RUNTIME_SOURCE"
  fi
  node "$TRACKING_RUNTIME_HELPER" install "$TRACKING_RUNTIME_SOURCE" "$release_dir/.tracking-runtime.json"
  rm -f -- "$TRACKING_RUNTIME_SOURCE"
else
  [[ ! -e "$release_dir/.tracking-runtime.json" && ! -L "$release_dir/.tracking-runtime.json" \
     && ! -e "$release_dir/.tracking-runtime-managed.json" && ! -L "$release_dir/.tracking-runtime-managed.json" ]] || fail "disabled candidate contains managed tracking authority"
fi
[[ -f "${PDF_PRINT_RUNTIME_HELPER:-}" && -f "${PDF_PRINT_RUNTIME_SOURCE:-}" ]] || fail "PDF print runtime configuration unavailable"
node "$PDF_PRINT_RUNTIME_HELPER" install "$PDF_PRINT_RUNTIME_SOURCE" "$release_dir/.env.production.local"
rm -f -- "$PDF_PRINT_RUNTIME_SOURCE"
# Extend only runtime static lookup after verifying the pristine archive. The
# release manifest and its protected files are independent of these expiring links.
chunk_overlap_helper="$(dirname "${BASH_SOURCE[0]}")/prepare-standalone-chunks.mjs"
retained_chunk_sources=()
active_chunk_source=""
if [[ -d "$release_dir/.next/static/chunks" ]]; then
  if [[ -L "$active_link" && -d "$active_link/.next/static/chunks" ]]; then
    active_chunk_source="$(realpath "$active_link")"
    retained_chunk_sources+=("$active_chunk_source")
  fi
  if (( RELEASES_TO_KEEP >= 3 )) && [[ -L "$releases_dir/previous" && -d "$releases_dir/previous/.next/static/chunks" ]]; then
    retained_chunk_sources+=("$(realpath "$releases_dir/previous")")
  fi
  if (( ${#retained_chunk_sources[@]} > 0 )); then
    node "$chunk_overlap_helper" "$releases_dir" "$release_dir" "${retained_chunk_sources[@]}"
  fi
fi

phase="preflight"
write_outcome running 0
PREFLIGHT_ONLY=1 CANDIDATE_RELEASE_DIR="$release_dir" REQUIRE_TRACKING_RUNTIME_READBACK=1 \
  timeout --kill-after=15s 600 "$DEPLOY_SCRIPT"
phase="activate"
write_outcome running 0

if [[ -n "$active_chunk_source" && "$active_chunk_source" != "$release_dir" ]]; then
  # Prepare the rollback target before the candidate can serve public HTML.
  node "$chunk_overlap_helper" "$releases_dir" "$active_chunk_source" "$release_dir"
fi

if [[ -L "$active_link" ]]; then
  previous_target="$(readlink "$active_link")"
elif [[ -e "$active_link" ]]; then
  legacy_release="${releases_dir}/legacy-before-${DEPLOY_SHA}"
  [[ ! -e "$legacy_release" ]] || fail "legacy rollback directory already exists"
  mv "$active_link" "$legacy_release"
  previous_target="$legacy_release"
fi

ln -s "$release_dir" "${active_link}.next"
atomic_replace_link "${active_link}.next" "$active_link"
active_switched=1
phase="verify"
write_outcome running 0

if APP_DIR="$APP_DIR" DEPLOY_SHA="$DEPLOY_SHA" REQUIRE_TRACKING_RUNTIME_READBACK=1 CANDIDATE_PREFLIGHT_PASSED=1 \
  ROLLING_RELOAD_SCRIPT="$ROLLING_RELOAD_SCRIPT" \
  REQUIRE_THIRD_PARTY_ANALYTICS_BOOTSTRAP="$REQUIRE_THIRD_PARTY_ANALYTICS_BOOTSTRAP" \
  REQUIRE_CAREER_RENDERER_REVISION="$REQUIRE_CAREER_RENDERER_REVISION" \
  REQUIRE_LLMS_FULL_ARTIFACT="$REQUIRE_LLMS_FULL_ARTIFACT" \
  LLMS_FULL_VERIFY_SCRIPT="$LLMS_FULL_VERIFY_SCRIPT" \
  LLMS_FULL_RECEIPT_PATH="$LLMS_FULL_RECEIPT_PATH" \
  LLMS_FULL_VERIFY_TIMEOUT_MS="$LLMS_FULL_VERIFY_TIMEOUT_MS" \
  timeout --kill-after=15s "${DEPLOY_VERIFY_TIMEOUT_SECONDS}s" "$DEPLOY_SCRIPT"; then
  log "verification controller exited successfully"
else
  verification_status=$?
  log "verification controller failed: status=${verification_status}"
  exit "$verification_status"
fi

if [[ -n "$previous_target" ]]; then
  ln -s "$previous_target" "${releases_dir}/.previous.next" || fail "previous release link staging failed"
  atomic_replace_link "${releases_dir}/.previous.next" "${releases_dir}/previous" \
    || fail "previous release link activation failed"
  log "previous release link recorded"
fi

install_complete=1
phase="complete"
cleanup_release_history
cleanup_transport_history
log "immutable release activated: sha=${DEPLOY_SHA} artifact=${ARTIFACT_DIGEST}"
