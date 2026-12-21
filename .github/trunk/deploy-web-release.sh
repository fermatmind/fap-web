#!/usr/bin/env bash
set -euo pipefail
set +x

for name in DEPLOY_HOST DEPLOY_USER DEPLOY_PORT APP_DIR APP_NAME APP_PORT PUBLIC_BASE_URL DEPLOY_SHA \
  RELEASE_ARCHIVE_SHA256 RELEASE_MANIFEST_DIGEST ARTIFACT_DIGEST; do
  [[ -n "${!name:-}" ]] || { echo "missing $name" >&2; exit 2; }
done
[[ "$DEPLOY_SHA" =~ ^[0-9a-f]{40}$ ]]
[[ "$DEPLOY_PORT" =~ ^[0-9]+$ ]]
[[ "$APP_PORT" =~ ^[0-9]+$ ]]
[[ "$APP_DIR" =~ ^/[A-Za-z0-9._/-]+$ && "$APP_DIR" != *..* ]]
[[ "$APP_NAME" =~ ^[A-Za-z0-9._-]+$ ]]
[[ "$PUBLIC_BASE_URL" =~ ^https://[A-Za-z0-9.-]+(:[0-9]+)?$ ]]
[[ "$RELEASE_ARCHIVE_SHA256" =~ ^[0-9a-f]{64}$ ]]
[[ "$RELEASE_MANIFEST_DIGEST" =~ ^sha256:[0-9a-f]{64}$ ]]
[[ "$ARTIFACT_DIGEST" =~ ^sha256:[0-9a-f]{64}$ ]]
RELEASE_TRANSPORT_MODE="${RELEASE_TRANSPORT_MODE:-local}"
[[ "$RELEASE_TRANSPORT_MODE" == "local" || "$RELEASE_TRANSPORT_MODE" == "oss" ]]
if [[ "$RELEASE_TRANSPORT_MODE" == "local" ]]; then
  [[ -n "${RELEASE_ARCHIVE:-}" ]]
else
  for name in OSS_BUCKET OSS_INTERNAL_ENDPOINT OSS_REGION OSS_OBJECT_KEY OSS_ECS_ROLE_NAME; do
    [[ -n "${!name:-}" ]] || { echo "missing $name" >&2; exit 2; }
  done
  [[ "$OSS_BUCKET" =~ ^[a-z0-9][a-z0-9-]{1,61}[a-z0-9]$ ]]
  [[ "$OSS_INTERNAL_ENDPOINT" =~ ^https://oss-[a-z0-9-]+-internal\.aliyuncs\.com$ ]]
  [[ "$OSS_REGION" =~ ^cn-[a-z0-9-]+$ ]]
  [[ "$OSS_OBJECT_KEY" =~ ^[A-Za-z0-9._/-]+$ && "$OSS_OBJECT_KEY" != *..* ]]
  [[ "$OSS_ECS_ROLE_NAME" =~ ^[A-Za-z0-9._-]{1,64}$ ]]
fi
REQUIRE_LLMS_FULL_ARTIFACT="${REQUIRE_LLMS_FULL_ARTIFACT:-0}"
[[ "$REQUIRE_LLMS_FULL_ARTIFACT" =~ ^[01]$ ]]
REQUIRE_CONTENT_RELEASE_REVALIDATION="${REQUIRE_CONTENT_RELEASE_REVALIDATION:-0}"
[[ "$REQUIRE_CONTENT_RELEASE_REVALIDATION" =~ ^[01]$ ]]
local_runtime_config=""
local_tracking_config=""
remote_tracking_config=""
local_pdf_config=""
remote_pdf_config=""
installer_started=0
installer_terminal=0
cleanup_private_inputs() {
  local code=$?
  trap - EXIT HUP INT TERM
  set +e
  if [[ -n "$local_runtime_config" ]]; then rm -f -- "$local_runtime_config"; rmdir -- "$(dirname "$local_runtime_config")" || true; fi
  if [[ -n "$local_tracking_config" ]]; then rm -f -- "$local_tracking_config"; rmdir -- "$(dirname "$local_tracking_config")" || true; fi
  if [[ -n "$local_pdf_config" ]]; then rm -f -- "$local_pdf_config"; rmdir -- "$(dirname "$local_pdf_config")" || true; fi
  if [[ -n "$remote_pdf_config" && ( "$installer_started" == 0 || "$installer_terminal" == 1 ) ]]; then
    ssh "${ssh_args[@]}" "$DEPLOY_USER@$DEPLOY_HOST" "rm -f -- '$remote_pdf_config'" >/dev/null 2>&1 || code=1
  fi
  if [[ -n "$remote_tracking_config" ]]; then
    if [[ "$installer_started" == 0 || "$installer_terminal" == 1 ]]; then
      # Before installer entry no remote process consumes this input. After
      # entry, only a terminal exact-SHA receipt makes reconnect cleanup safe.
      if ssh "${ssh_args[@]}" "$DEPLOY_USER@$DEPLOY_HOST" "rm -f -- '$remote_tracking_config'" >/dev/null 2>&1; then
        echo "tracking_input_cleanup=removed"
      else
        echo "tracking_input_cleanup=unconfirmed" >&2
        if [[ "$code" == 0 ]]; then code=1; fi
      fi
    else
      echo "tracking_input_cleanup=deferred_until_exact_sha_terminal_outcome" >&2
    fi
  fi
  exit "$code"
}
trap cleanup_private_inputs EXIT
trap 'exit 129' HUP
trap 'exit 130' INT
trap 'exit 143' TERM
if [[ "$REQUIRE_CONTENT_RELEASE_REVALIDATION" == "1" ]]; then
  runtime_tmp="$(mktemp -d "${RUNNER_TEMP:?}/content-release-runtime.XXXXXX")"
  local_runtime_config="$runtime_tmp/input.json"
  node .github/trunk/content-release-runtime.mjs from-env "$local_runtime_config"
fi
REQUIRE_TRACKING_INGEST_RUNTIME="${REQUIRE_TRACKING_INGEST_RUNTIME:-0}"
[[ "$REQUIRE_TRACKING_INGEST_RUNTIME" =~ ^[01]$ ]]
if [[ "$REQUIRE_TRACKING_INGEST_RUNTIME" == "1" ]]; then
  tracking_tmp="$(mktemp -d "${RUNNER_TEMP:?}/tracking-runtime.XXXXXX")"
  local_tracking_config="$tracking_tmp/input.json"
  node .github/trunk/tracking-runtime.cjs from-env "$local_tracking_config"
fi
pdf_tmp="$(mktemp -d "${RUNNER_TEMP:?}/pdf-print-runtime.XXXXXX")"
local_pdf_config="$pdf_tmp/input.env"
node .github/trunk/pdf-print-runtime.mjs from-env "$local_pdf_config"
unset GOTENBERG_RESULT_PRINT_TOKEN_SECRET
# The runner's value is no longer inherited by generic commands or children.
unset TRACK_INGEST_TOKEN

# Resolve the independent authority before activation. A transient read failure
# must not leave an installed release waiting on a new external dependency.
if [[ "$REQUIRE_LLMS_FULL_ARTIFACT" == "1" ]]; then
  expected_career_count="$(node --input-type=module <<'NODE'
import { readCareerCurrentInventoryForDeployment } from './.github/trunk/read-career-current-inventory.mjs';
console.log((await readCareerCurrentInventoryForDeployment()).paths.length);
NODE
  )"
fi

[[ "${GITHUB_RUN_ID:-}" =~ ^[0-9]+$ && "${GITHUB_RUN_ATTEMPT:-}" =~ ^[0-9]+$ ]]
control="${APP_DIR%/}/.deploy-incoming/${GITHUB_RUN_ID}-${GITHUB_RUN_ATTEMPT}-${DEPLOY_SHA:0:12}"
remote_archive="$control/fap-web-${DEPLOY_SHA}.tar.gz"
remote_llms_full_receipt="$control/llms-full-artifact-receipt.json"
local_llms_full_receipt="${LLMS_FULL_RECEIPT_LOCAL_PATH:-${RUNNER_TEMP:?}/llms-full-artifact-receipt.json}"
remote_outcome="$control/deploy-outcome.json"
remote_transport_duration="$control/transport-seconds"
local_outcome="${RUNNER_TEMP:?}/deploy-outcome.json"
ssh_args=(-o ServerAliveInterval=15 -o ServerAliveCountMax=4 -o BatchMode=yes -o StrictHostKeyChecking=yes -o ConnectTimeout=10 -p "$DEPLOY_PORT")

traditional_release_mode=""
traditional_scope="scripts/ops/traditional-index-release.json"
traditional_verify="scripts/ops/verify-traditional-index-release.mjs"
if [[ "$PUBLIC_BASE_URL" == https://fermatmind.com || "$PUBLIC_BASE_URL" == https://staging.fermatmind.com ]]; then
  if [[ -f "$traditional_scope" ]]; then
    public_active_sha="$(curl -fsS --max-time 15 "$PUBLIC_BASE_URL/revision" | jq -er '.revision')"
    [[ "$public_active_sha" =~ ^[a-f0-9]{40}$ ]]
    git cat-file -e "$public_active_sha^{commit}"
    if ! git diff --quiet "$public_active_sha" "$DEPLOY_SHA" -- "$traditional_scope" "$traditional_verify"; then
      traditional_release_mode=staging
      if [[ "$PUBLIC_BASE_URL" == https://fermatmind.com ]]; then
        traditional_release_mode=production
        traditional_before="${RUNNER_TEMP:?}/traditional-index-before.json"
        node "$traditional_verify" "$PUBLIC_BASE_URL" "$traditional_scope" snapshot "$traditional_before"
      fi
    fi
  fi
fi

ssh "${ssh_args[@]}" "$DEPLOY_USER@$DEPLOY_HOST" "mkdir -p '$control' && chmod 700 '$control'"
control_files=(scripts/install_standalone_release.sh scripts/prepare-standalone-chunks.mjs scripts/deploy_web_pm2.sh \
  scripts/rolling_reload_pm2.sh scripts/ops/verify-career-renderer.mjs lib/site.ts scripts/ops/verify-llms-full-artifact.mjs scripts/ops/career-current-inventory.mjs ecosystem.config.cjs .github/trunk/content-release-runtime.mjs \
  .github/trunk/fetch-oss-release.sh .github/trunk/install-ossutil.sh .github/trunk/tracking-runtime.cjs .github/trunk/pdf-print-runtime.mjs)
if [[ -n "$traditional_release_mode" ]]; then
  control_files+=("$traditional_verify" "$traditional_scope")
  if [[ -n "${traditional_before:-}" ]]; then control_files+=("$traditional_before"); fi
fi
if [[ "$RELEASE_TRANSPORT_MODE" == "local" ]]; then control_files=("$RELEASE_ARCHIVE" "${control_files[@]}"); fi
scp -o BatchMode=yes -o StrictHostKeyChecking=yes -o ConnectTimeout=10 -P "$DEPLOY_PORT" \
  "${control_files[@]}" "$DEPLOY_USER@$DEPLOY_HOST:$control/"

if [[ -n "$local_runtime_config" ]]; then
  scp -q -o BatchMode=yes -o StrictHostKeyChecking=yes -o ConnectTimeout=10 -P "$DEPLOY_PORT" \
    "$local_runtime_config" "$DEPLOY_USER@$DEPLOY_HOST:$control/content-release-runtime.json"
fi
if [[ -n "$local_tracking_config" ]]; then
  # Arm precise cleanup before SCP, which may fail after creating a partial file.
  remote_tracking_config="$control/tracking-runtime.json"
  scp -q -o BatchMode=yes -o StrictHostKeyChecking=yes -o ConnectTimeout=10 -P "$DEPLOY_PORT" \
    "$local_tracking_config" "$DEPLOY_USER@$DEPLOY_HOST:$remote_tracking_config"
fi
remote_pdf_config="$control/pdf-print-runtime.env"
scp -q -o BatchMode=yes -o StrictHostKeyChecking=yes -o ConnectTimeout=10 -P "$DEPLOY_PORT" \
  "$local_pdf_config" "$DEPLOY_USER@$DEPLOY_HOST:$remote_pdf_config"
transport_status=0
if [[ "$RELEASE_TRANSPORT_MODE" == "oss" ]]; then
  set +e
  ssh "${ssh_args[@]}" "$DEPLOY_USER@$DEPLOY_HOST" \
    "chmod 700 '$control/fetch-oss-release.sh' '$control/install-ossutil.sh' && \
     ossutil_bin='$APP_DIR/.deploy-tools/ossutil-2.4.0/bin/ossutil' && \
     export OSS_BUCKET='$OSS_BUCKET' OSS_INTERNAL_ENDPOINT='$OSS_INTERNAL_ENDPOINT' \
       OSS_REGION='$OSS_REGION' OSS_OBJECT_KEY='$OSS_OBJECT_KEY' OSS_ECS_ROLE_NAME='$OSS_ECS_ROLE_NAME' DEPLOY_SHA='$DEPLOY_SHA' \
       RELEASE_ARCHIVE='$remote_archive' RELEASE_ARCHIVE_SHA256='$RELEASE_ARCHIVE_SHA256' \
       DEPLOY_OUTCOME_PATH='$remote_outcome' TRANSPORT_DURATION_FILE='$remote_transport_duration' && \
     if [ ! -x \"\$ossutil_bin\" ] && ! RUNNER_TEMP='$APP_DIR/.deploy-tools' bash '$control/install-ossutil.sh' >/dev/null; then \
       bash '$control/fetch-oss-release.sh'; exit \$?; \
     fi && \
     export PATH=\"\$(dirname \"\$ossutil_bin\"):\$PATH\" && \
     timeout --kill-after=30s 900 bash '$control/fetch-oss-release.sh'"
  transport_status=$?
  set -e
fi

if [[ "$transport_status" -eq 0 ]]; then
  if [[ "$PUBLIC_BASE_URL" == https://fermatmind.com || "$PUBLIC_BASE_URL" == https://staging.fermatmind.com ]]; then
    bash .github/trunk/web-node-security.sh "$DEPLOY_USER@$DEPLOY_HOST" "${ssh_args[@]}"
  fi
  installer_started=1
  set +e
  ssh "${ssh_args[@]}" "$DEPLOY_USER@$DEPLOY_HOST" \
  "chmod 700 '$control/'*.sh && install -m 0644 '$control/ecosystem.config.cjs' '$APP_DIR/ecosystem.config.cjs' && \
   APP_DIR='$APP_DIR' APP_USER='$DEPLOY_USER' APP_NAME='$APP_NAME' APP_PORT='$APP_PORT' \
   APP_MANAGER='${APP_MANAGER:-pm2}' SYSTEMD_SERVICE='${SYSTEMD_SERVICE:-fap-web.service}' \
   PUBLIC_BASE_URL='$PUBLIC_BASE_URL' DEPLOY_SHA='$DEPLOY_SHA' ARTIFACT_DIGEST='$ARTIFACT_DIGEST' \
   ARCHIVE_SHA256='$RELEASE_ARCHIVE_SHA256' RELEASE_MANIFEST_DIGEST='$RELEASE_MANIFEST_DIGEST' \
   RELEASE_ARCHIVE='$remote_archive' DEPLOY_SCRIPT='$control/deploy_web_pm2.sh' \
   TRANSPORT_SOURCE='$([[ "$RELEASE_TRANSPORT_MODE" == oss ]] && echo oss || echo github-artifact-scp)' \
   TRANSPORT_OBJECT_KEY='${OSS_OBJECT_KEY:-}' TRANSPORT_DURATION_FILE='$remote_transport_duration' \
   TRADITIONAL_INDEX_RELEASE_MODE='$traditional_release_mode' TRADITIONAL_INDEX_CONTROL_DIR='$control' \
   ROLLING_RELOAD_SCRIPT='$control/rolling_reload_pm2.sh' RUN_SITEMAP_HEALTH='${RUN_SITEMAP_HEALTH:-1}' \
   REQUIRE_LLMS_FULL_ARTIFACT='$REQUIRE_LLMS_FULL_ARTIFACT' \
   REQUIRE_CONTENT_RELEASE_REVALIDATION='$REQUIRE_CONTENT_RELEASE_REVALIDATION' \
   CONTENT_RELEASE_RUNTIME_SOURCE='$control/content-release-runtime.json' \
   CONTENT_RELEASE_RUNTIME_HELPER='$control/content-release-runtime.mjs' \
   REQUIRE_TRACKING_INGEST_RUNTIME='$REQUIRE_TRACKING_INGEST_RUNTIME' \
   TRACKING_RUNTIME_SOURCE='$control/tracking-runtime.json' \
   TRACKING_RUNTIME_HELPER='$control/tracking-runtime.cjs' \
   PDF_PRINT_RUNTIME_SOURCE='$control/pdf-print-runtime.env' \
   PDF_PRINT_RUNTIME_HELPER='$control/pdf-print-runtime.mjs' \
   LLMS_FULL_VERIFY_SCRIPT='$control/verify-llms-full-artifact.mjs' \
   DEPLOY_OUTCOME_PATH='$remote_outcome' \
   LLMS_FULL_RECEIPT_PATH='$remote_llms_full_receipt' LLMS_FULL_VERIFY_TIMEOUT_MS='330000' \
   REQUIRE_THIRD_PARTY_ANALYTICS_BOOTSTRAP='${REQUIRE_THIRD_PARTY_ANALYTICS_BOOTSTRAP:-1}' \
   REQUIRE_CAREER_RENDERER_REVISION='${REQUIRE_CAREER_RENDERER_REVISION:-1}' \
   CORE_PUBLIC_PATH='${CORE_PUBLIC_PATH:-/zh/personality/intj-a}' timeout --kill-after=360s 1800 bash '$control/install_standalone_release.sh'"
  transport_status=$?
  set -e
fi
# An interrupted SSH session is ambiguous. Reconnect only to read its exact-SHA
# outcome; never repeat installation or switching the active release.
for attempt in $(seq 1 24); do
  if scp -q -o BatchMode=yes -o StrictHostKeyChecking=yes -o ConnectTimeout=10 -P "$DEPLOY_PORT" \
    "$DEPLOY_USER@$DEPLOY_HOST:$remote_outcome" "$local_outcome"; then
    if jq -e --arg sha "$DEPLOY_SHA" '.schema_version == "fermatmind.deploy-outcome.v1" and .revision == $sha and (.status == "success" or .status == "failed")' "$local_outcome" >/dev/null; then
      installer_terminal=1
      break
    fi
  fi
  if [ "$transport_status" -ne 255 ]; then break; fi
  echo "deploy_reconciliation=waiting_for_remote_outcome attempt=$attempt"
  sleep 15
done
[[ -s "$local_outcome" ]] || { echo "deploy_reconciliation=outcome_missing" >&2; exit 1; }
jq -e --arg sha "$DEPLOY_SHA" '.schema_version == "fermatmind.deploy-outcome.v1" and .revision == $sha and .status == "success" and .phase == "complete" and .exit_code == 0' "$local_outcome" >/dev/null
curl --fail --silent --show-error --connect-timeout 10 --max-time 20 "$PUBLIC_BASE_URL/revision" \
  | jq -e --arg sha "$DEPLOY_SHA" '.revision == $sha' >/dev/null

if [ "$REQUIRE_LLMS_FULL_ARTIFACT" = 1 ]; then
  scp -o BatchMode=yes -o StrictHostKeyChecking=yes -o ConnectTimeout=10 -P "$DEPLOY_PORT" \
    "$DEPLOY_USER@$DEPLOY_HOST:$remote_llms_full_receipt" "$local_llms_full_receipt"

  jq -e --arg sha "$DEPLOY_SHA" --argjson career_count "$expected_career_count" '
    .schema_version == "fermatmind.llms-full-artifact-receipt.v1" and
    .revision == $sha and .mode == "complete" and .source == "cache" and
    (.body_sha256 | test("^[0-9a-f]{64}$")) and (.bytes | numbers and . > 0) and
    .counts.career == $career_count and .counts.big_five == 104 and .counts.enneagram == 116 and
    (.counts | keys | sort) == ["big_five","career","enneagram"] and
    (.duration_ms | numbers and . >= 0) and
    (keys | sort) == ["body_sha256","bytes","counts","duration_ms","mode","revision","schema_version","source","verified_at"]
  ' "$local_llms_full_receipt" >/dev/null
  if [ -n "${GITHUB_OUTPUT:-}" ]; then
    echo "llms_full_receipt=$local_llms_full_receipt" >> "$GITHUB_OUTPUT"
  fi
fi
