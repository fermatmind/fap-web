#!/usr/bin/env bash
set -euo pipefail

readonly IMAGE="1panel/openresty@sha256:ee8c5117c291c7384a381c32068e1d9a50adc8bf392f9157c42d14bedbbe018b"
readonly CONFIG="${1:-deploy/openresty/fap-web-public.conf}"

[[ -f "$CONFIG" ]] || { printf 'missing ingress config\n' >&2; exit 1; }
command -v docker >/dev/null 2>&1 || { printf 'docker is required\n' >&2; exit 1; }
command -v curl >/dev/null 2>&1 || { printf 'curl is required\n' >&2; exit 1; }

config_path="$(cd "$(dirname "$CONFIG")" && pwd)/$(basename "$CONFIG")"
probe_dir="$(mktemp -d)"
container_id=""
cleanup() {
  [[ -z "$container_id" ]] || docker rm -f "$container_id" >/dev/null
  rm -rf "$probe_dir"
}
trap cleanup EXIT
container_id="$(docker run --rm -d -p 127.0.0.1::443 \
  --entrypoint /bin/sh \
  --mount "type=bind,source=${config_path},target=/tmp/source.conf,readonly" \
  --mount "type=bind,source=${probe_dir},target=/tmp/probe" \
  "$IMAGE" \
  -euc '
    openssl req -x509 -newkey rsa:2048 -nodes -days 1 \
      -subj "/CN=fermatmind.com" -addext "subjectAltName=DNS:fermatmind.com" \
      -keyout /tmp/test.key -out /tmp/probe/test.crt >/dev/null 2>&1
    sed \
      -e "s#/www/sites/fermatmind.com/ssl/fullchain.pem#/tmp/probe/test.crt#g" \
      -e "s#/www/sites/fermatmind.com/ssl/privkey.pem#/tmp/test.key#g" \
      -e "s#/var/log/nginx/access.log#/tmp/probe/site-access.log#g" \
      -e "s#/var/log/nginx/fm-shadow.log#/tmp/probe/shadow.log#g" \
      -e "s/^map .*verified_until .*/map \$http_x_fixture_expired \$fm_verified_until { default 4102444800; 1 1; }/" \
      -e "/now - start >= 86400/i\        if start and v.http_x_fixture_elapsed then start = now - tonumber(v.http_x_fixture_elapsed) end" \
      -e "/location @fm_rate_response/i\    location = /fixture-429 { error_page 418 = @fm_rate_response; return 418; }" \
      /tmp/source.conf > /tmp/candidate.conf
    cat > /tmp/nginx.conf <<EOF
events {}
http {
  # Synthetic peers for this disposable loopback fixture only.
  set_real_ip_from 0.0.0.0/0;
  real_ip_header X-Fixture-IP;
  proxy_cache_path /tmp/fap-web-ingress-cache keys_zone=fermatmind_public:1m;
  include /tmp/candidate.conf;
  server {
    listen 3000;
    location = /zh { default_type text/html; return 200 "<html>public</html>"; }
    location = /zh/results/private { default_type text/html; return 200 "<html>private</html>"; }
    location ~ ^/(?:zh|zh-TW|en)/pay/resume$ {
      add_header X-Fixture-Upstream-URI \$request_uri;
      return 200 "<html>resume</html>";
    }
    location = /_next/static/healthy.js { return 200 "/* healthy */"; }
    location = /_next/static/partial.js { return 206 "/* partial */"; }
    location = /_next/static/not-modified.js { return 304; }
    location = /_next/static/recovered.js {
      if (!-f /tmp/asset-recovered) { return 502; }
      return 200 "/* recovered */";
    }
    location /en/career/ { return 200 "observed upstream"; }
    location / { return 404; }
  }
}
EOF
    openresty -t -c /tmp/nginx.conf
    exec openresty -g "daemon off;" -c /tmp/nginx.conf
  ')"
port="$(docker port "$container_id" 443/tcp)"
port="${port##*:}"
probe() {
  local route="$1"
  shift
  curl --silent --show-error --noproxy '*' --connect-timeout 2 --max-time 5 \
    --cacert "$probe_dir/test.crt" --resolve "fermatmind.com:${port}:127.0.0.1" \
    --dump-header "$probe_dir/headers" --output /dev/null --write-out '%{http_code}' \
    "$@" "https://fermatmind.com:${port}$route"
}
ready=0
for ((attempt = 0; attempt < 30; attempt++)); do
  if [[ -f "$probe_dir/test.crt" ]] && [[ "$(probe /healthz 2>/dev/null || true)" == 200 ]]; then
    ready=1
    break
  fi
  sleep 0.2
done
[[ "$ready" == 1 ]] || { docker logs "$container_id"; printf 'ingress fixture did not start\n' >&2; exit 1; }
assert_response() {
  local route="$1" expected_status="$2" expected_cache="$3" observed
  observed="$(probe "$route")"
  [[ "$observed" == "$expected_status" ]] || { printf 'unexpected asset status: %s\n' "$observed" >&2; exit 1; }
  tr -d '\r' < "$probe_dir/headers" | grep -Fxi "Cache-Control: $expected_cache" >/dev/null \
    || { printf 'unexpected asset cache policy for %s\n' "$route" >&2; exit 1; }
}
for asset in share/mbti_wide_1200x630.png share/mbti_square_600x600.png social/wechat-qr-official-258.jpg; do
  for method in GET HEAD; do
    options=()
    if [[ "$method" == HEAD ]]; then options+=(--head); fi
    status="$(probe "/$asset?ignored=1" "${options[@]}")"
    [[ "$status" == 301 ]]
    tr -d '\r' < "$probe_dir/headers" | grep -Fxi "Location: https://api.fermatmind.com/static/$asset" >/dev/null
    tr -d '\r' < "$probe_dir/headers" | grep -Fxi 'X-Robots-Tag: noindex, nofollow, noarchive' >/dev/null
  done
done
[[ "$(probe /share/unrelated.png)" == 404 ]]

resume_canary="checkout-resume-fixture-canary"
for locale in zh zh-TW en; do
  assert_response "/$locale/pay/resume?order_no=ord_fixture&resume_token=$resume_canary" 200 "no-store, private"
  tr -d '\r' < "$probe_dir/headers" | grep -Fxi 'Referrer-Policy: no-referrer' >/dev/null
  tr -d '\r' < "$probe_dir/headers" | grep -Fxi 'X-Checkout-Resume-Protection: v1' >/dev/null
  tr -d '\r' < "$probe_dir/headers" | grep -Fxi "X-Fixture-Upstream-URI: /$locale/pay/resume?order_no=ord_fixture" >/dev/null
done
[[ "$(probe /zh --referer "https://fermatmind.com/zh/pay/resume?resume_token=$resume_canary")" == 200 ]]
! grep -Fq "$resume_canary" "$probe_dir/site-access.log"
! docker logs "$container_id" 2>&1 | grep -Fq "$resume_canary"

immutable='public, max-age=31536000, immutable'
assert_response /_next/static/healthy.js 200 "$immutable"
assert_response /_next/static/partial.js 206 "$immutable"
assert_response /_next/static/not-modified.js 304 "$immutable"
assert_response /_next/static/missing.js 404 no-store
assert_response /_next/static/recovered.js 502 no-store
docker exec "$container_id" touch /tmp/asset-recovered
assert_response /_next/static/recovered.js 200 "$immutable"

last_uv_digest() {
  tail -n 1 "$probe_dir/site-access.log" | awk -F '"' '{print $(NF-1)}'
}

[[ "$(probe /zh)" == 200 && "$(last_uv_digest)" == "-" ]]
! grep -qi '^Set-Cookie: fm_uv_daily=' "$probe_dir/headers" || exit 1
[[ "$(probe /zh --cookie 'fm_uv_consent=1')" == 200 ]]
cookie_header="$(tr -d '\r' < "$probe_dir/headers" | grep -i '^Set-Cookie: fm_uv_daily=')"
cookie_pattern='fm_uv_daily=([0-9-]{10}_[a-f0-9]{32}); Path=/; Max-Age=[0-9]+; SameSite=Lax; Secure; HttpOnly$'
[[ "$cookie_header" =~ $cookie_pattern ]]
browser_id="${BASH_REMATCH[1]}"
digest="$(last_uv_digest)"
[[ "$digest" =~ ^[0-9-]{10}_[A-Za-z0-9+/]{27}$ ]]
! grep -Fq "$browser_id" "$probe_dir/site-access.log" || exit 1

[[ "$(probe /zh --cookie "fm_uv_consent=1; fm_uv_daily=$browser_id")" == 200 ]]
[[ "$(last_uv_digest)" == "$digest" ]]
! grep -qi '^Set-Cookie: fm_uv_daily=' "$probe_dir/headers" || exit 1
[[ "$(probe /zh --cookie 'fm_uv_consent=1')" == 200 && "$(last_uv_digest)" != "$digest" ]]
[[ "$(probe /zh --cookie "fm_uv_daily=$browser_id")" == 200 && "$(last_uv_digest)" == "-" ]]
[[ "$(probe /zh/results/private --cookie "fm_uv_consent=1; fm_uv_daily=$browser_id")" == 200 && "$(last_uv_digest)" == "-" ]]
! grep -qi '^Set-Cookie: fm_uv_daily=' "$probe_dir/headers" || exit 1
printf 'ingress syntax, verified TLS, static cache recovery, and consented daily browser identity passed\n'

# Exercise the response template separately. Only verified ShapBot can reach this from the public lane.
grep -Fq 'limit_req_dry_run on;' "$CONFIG"
assert_response /fixture-429 429 no-store
grep -qi '^Retry-After: 60' "$probe_dir/headers"
shadow="$probe_dir/shadow.log"
check_shadow() {
  local expected="$1"
  shift
  [[ "$(probe "$@")" == 200 ]]
  tail -1 "$shadow" | grep -F "$expected" || { tail -1 "$shadow"; exit 1; }
}
base=/en/career/example
check_shadow 'unknown document' "$base" -H 'X-Fixture-Elapsed: 86399'
before="$(wc -l < "$shadow")"
for header in "X-Fixture-Expired: 1" "X-Fixture-Elapsed: 93600"; do
  [[ "$(probe "$base" -H "$header" -A ShapBot)" == 200 ]]
  [[ "$(wc -l < "$shadow")" == "$before" ]]
done
check_shadow 'unverified_probe document' "$base" -A FermatMind-SEO-Platform-test -H 'X-Forwarded-For: 139.224.130.204' -H 'X-Fixture-IP: 192.0.2.4'
ads_ip="$(awk '/^geo .fm_net_ads /{found=1} found && /^  [0-9]+[.]/ {split($1,a,"/");print a[1];exit}' "$CONFIG")"
[[ -n "$ads_ip" ]]
for agent in Mediapartners-Google AdsBot-Google; do
  check_shadow 'ads trusted' "$base" -A "$agent" -H "X-Fixture-IP: $ads_ip"
done
check_shadow 'unverified_ads document' "$base" -A AdsBot-Google -H 'X-Fixture-IP: 192.0.2.4'
check_shadow 'probe trusted' "$base" -A FermatMind-SEO-Platform-test -H 'X-Fixture-IP: 139.224.130.204'
check_shadow 'prefetch unknown flight' "$base" -H 'Next-Router-Prefetch: 1'
check_shadow 'rsc unknown flight' "$base?_rsc=fixture"
check_shadow 'would403_eleven' "$base" -A ElevenLabsCrawler
check_shadow 'social share_observe' "$base" -A facebookexternalhit
check_shadow 'unknown meta_agent' "$base" -A Meta-ExternalAgent
check_shadow 'release trusted' "$base" -A FermatMind-Release-Verification/1.0 -H 'X-Fixture-IP: 127.0.0.1'
check_shadow 'unverified_release document' "$base" -A FermatMind-Release-Verification/1.0 -H 'X-Forwarded-For: 127.0.0.1' -H 'X-Fixture-IP: 192.0.2.5'
check_shadow 'ads trusted' "$base" -A Mediapartners-Google -H 'X-Fixture-IP: 192.178.7.133'
check_shadow 'ads_proxy google_observe none -' "$base" -A Mediapartners-Google -H 'X-Fixture-IP: 66.249.84.171'
check_shadow 'prefetch unknown meta_index' "$base" -H 'Next-Router-Prefetch: 1' -A Meta-WebIndexer
check_shadow 'rsc unknown meta_agent' "$base?_rsc=test" -A Meta-ExternalAgent
check_shadow 'webview_observe none -' "$base" -A BytedanceWebview
check_shadow 'bytes_observe none -' "$base" -A Bytespider
check_shadow 'user_observe none -' "$base" -A 'Shap-User/0.1.0 (+https://parallel.ai)'
check_shadow 'ai_observe none -' "$base" -A ExaSearchBot
check_shadow 'ai_observe none -' "$base" -A ClaudeBot
check_shadow 'flight none -' "$base?_rsc=test"
for agent in KeenableBot RiverBot Reflectionbot SemrushBot DataForSeoBot DotBot MJ12bot; do
  check_shadow 'commercial none' "$base" -A "$agent"
done
grep -q 'commercial none REJECTED_DRY_RUN 200' "$shadow"
for pair in kimi:KimiBot kimisearch:Kimi-SearchBot kimiuser:Kimi-User baidu:Baiduspider yandex:YandexBot mirendil:MirendilBot shap:ShapBot; do
  net="${pair%:*}"
  peer="$(awk -v name="\$fm_net_$net" '$1=="geo" {found=$2==name} found && /^  [0-9]+[.]/ {split($1,a,"/");print a[1];exit}' "$CONFIG")"
  [[ -n "$peer" ]]
  if [[ "$net" == shap ]]; then shap_peer="$peer"; continue; fi
  lane=trusted
  if [[ "$net" == shap || "$net" == mirendil ]]; then lane="$net"; fi
  if [[ "$net" == mirendil ]]; then
    for i in {1..4}; do check_shadow "mirendil mirendil" "$base" -A MirendilBot -H "X-Fixture-IP: $peer"; done
    tail -1 "$shadow" | grep -q "REJECTED_DRY_RUN 200"
  fi
  check_shadow "$net $lane" "$base" -A "${pair#*:}" -H "X-Fixture-IP: $peer"
done
for i in {1..10}; do
  [[ "$(probe "$base" -A ShapBot/0.1.0 -H "X-Fixture-IP: 192.0.2.$i")" == 200 ]]
done
# Unverified peers and ParallelBot must not spend the verified budget.
for ua in ParallelBot Shap-User MirendilBot; do
  [[ "$(probe "$base" -A "$ua" -H "X-Fixture-IP: $shap_peer")" == 200 ]]
done
shap_ua="Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ShapBot/0.1.0"
other="$(awk '$1=="geo" {found=$2=="$fm_net_shap"} found && /^  [0-9]+[.]/ && ++i==2 {split($1,a,"/");print a[1];exit}' "$CONFIG")"
[[ -n "$other" && "$other" != "$shap_peer" ]]
check_shadow "shap shap none PASSED" "$base" -A ShapBot -H "X-Fixture-IP: $shap_peer"
check_shadow 'shap shap none PASSED' "$base" -A "$shap_ua" -H "X-Fixture-IP: $other"
check_shadow 'shap shap none PASSED' "$base" -A "$shap_ua" -H "X-Fixture-IP: $shap_peer"
for header in "RSC: 1" "Next-Router-Prefetch: 1" "X-Fixture-Elapsed: 86401"; do
  [[ "$(probe "$base" -A "$shap_ua" -H "X-Fixture-IP: $other" -H "$header")" == 429 ]]
  grep -qi '^Retry-After: 60' "$probe_dir/headers"
  grep -qi '^Cache-Control: no-store' "$probe_dir/headers"
done
[[ "$(probe "$base" -A "$shap_ua" -H "X-Fixture-IP: $other" -H "X-Fixture-Expired: 1")" == 200 ]]
for ua in 'Shap-User/1.0' 'NotShapBot/1.0' 'BytedanceWebview' 'ParallelBot/1.0' 'Meta-WebIndexer' 'FermatMind-Release-Verification/1.0'; do
  [[ "$(probe "$base" -A "$ua" -H "X-Fixture-IP: $other")" == 200 ]]
done
check_shadow "unverified_mirendil ai_observe" "$base" -A MirendilBot
check_shadow "unverified_kimi ai_observe" "$base" -A KimiBot
check_shadow "prefetch unknown flight" "$base" -H "Next-Router-Prefetch: 1" -A Mozilla
for i in {1..105}; do
  [[ "$(probe "/en/career/test-$i" -H 'X-Fixture-IP: 192.0.2.150')" == 200 ]]
done
grep -q 'document none REJECTED_DRY_RUN 200' "$shadow"
tail -1 "$shadow" | grep -q 'slow scan'
[[ "$(probe /zzprobea7f3c91e2b8d4056)" == 404 ]]
tail -1 "$shadow" | grep -q 'would403_probe'
! grep -Eq 'fixture|192\.0\.2\.|/en/|incomplete' "$shadow" || exit 1
printf 'Shadow classification, aggregation, sliding scan and pass-through passed\n'
