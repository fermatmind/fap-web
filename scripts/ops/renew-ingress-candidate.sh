#!/usr/bin/env bash
# Offline only. Run daily with an optional deduplicated DNS seed stream on stdin.
set -euo pipefail
dest="${1:?provide a private output directory outside the checkout}"
umask 077
mkdir -p "$dest"
dest=$(cd "$dest" && pwd -P)
case "$dest/" in "$(pwd -P)/"*) echo "external directory required" >&2; exit 1;; esac
src=deploy/openresty/fap-web-public.conf
(( $# <= 2 )) || exit 1
if [[ ${2:-} == --check || ${2:-} == --if-due ]]; then
  expiry=$(awk '$1=="map" && $3=="$fm_verified_until" {sub(/;$/, "", $6); print $6}' "$src")
  [[ $expiry =~ ^[0-9]{10}$ ]] || { echo "invalid snapshot expiry" >&2; exit 1; }
  remaining=$((expiry - $(date +%s)))
  printf 'source_seconds_remaining=%s\n' "$remaining"
  if (( remaining > 86400 )); then exit 0; fi
  echo 'renewal due; production needs separate verification and approval' >&2
  if [[ $2 == --check ]]; then exit 2; fi
elif [[ $# != 1 ]]; then exit 1; fi
mkdir "$dest/renew.lock"
trap 'rmdir "$dest/renew.lock"' EXIT
temp=$(mktemp -d "$dest/build.XXXXXXXX")
trap 'rm -rf -- "$temp"; rmdir "$dest/renew.lock"' EXIT
cp "$src" "$temp/base"
python3 scripts/ops/refresh-ingress-bots.py --candidate "$temp/candidate.conf"
python3 - "$temp/base" "$temp/candidate.conf" <<'PYTHON'
from pathlib import Path
import re, sys, time
def split(path):
    before, block = Path(path).read_bytes().split(b'# BEGIN verified networks')
    nets, after = block.split(b'# END verified networks')
    expiry, = re.findall(rb'map \$host \$fm_verified_until { default ([0-9]{10}); }', nets)
    return (before, after), int(expiry), sorted(re.findall(rb'^geo \$fm_net_(\w+) {', nets, re.M))
old, prev, providers = split(sys.argv[1])
new, expiry, fresh = split(sys.argv[2])
if old != new or not providers or fresh != providers or not max(prev, time.time()+86400) < expiry <= time.time()+172800:
    sys.exit('invalid renewal or gateway policy changed')
PYTHON
node scripts/ops/validate-web-public-ingress-config.mjs --config "$temp/candidate.conf"
bash scripts/ops/test-web-public-ingress-openresty.sh "$temp/candidate.conf"
cmp "$src" "$temp/base"
[[ ! -d "$dest/verified.conf" ]]
mv "$temp/candidate.conf" "$dest/verified.conf"
