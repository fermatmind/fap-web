#!/usr/bin/env bash
# Invoked only by the exact-SHA deployment after transport verification.
set -euo pipefail
target=$1
shift
remote=(ssh "$@" "$target")
version=$("${remote[@]}" /usr/bin/node -v)
if [[ "$version" =~ ^v24\.([0-9]+)\.[0-9]+$ ]] && (( BASH_REMATCH[1] >= 24 )); then
  exit 0
fi
[[ "$version" == v24.14.0 ]] || { echo 'Unexpected Node baseline' >&2; exit 1; }

archive=$(mktemp)
trap 'rm -f "$archive"' EXIT
curl --proto '=https' --fail --silent --show-error --max-time 120 --retry 2 \
  https://nodejs.org/dist/v24.24.0/node-v24.24.0-linux-x64.tar.xz -o "$archive"
echo "e18f625c59096773a08eabc889e41a9b44a265478ca3ad36441b66f8216dde17  $archive" | sha256sum -c -
# The old binary stays available for recovery. Do not restart the PM2 daemon:
# its cluster forks reuse its original absolute execPath during rolling reload.
activate=$(cat <<'REMOTE'
set -euo pipefail
old=/usr/local/lib/nodejs/node-v24.14.0-linux-x64/bin/node
new=/usr/local/lib/nodejs/node-v24.24.0-linux-x64/bin/node
[[ $(uname -m) == x86_64 && $(readlink /usr/bin/node) == "$old" ]]
[[ $(/usr/bin/node -v) == v24.14.0 ]]
tmp=$(mktemp)
trap 'rm -f "$tmp"' EXIT
cat > "$tmp"
digest=33a44002e9325102d5c6b62ded489d780fa5de598991538bc3c83187718ce48f
echo "$digest  $tmp" | sha256sum -c -
if [[ ! -e $new ]]; then
  sudo -n install -D -o root -g root -m 0755 "$tmp" "$new"
fi
echo "$digest  $new" | sha256sum -c -
[[ $("$new" -v) == v24.24.0 ]]
if [[ "$1" == https://fermatmind.com ]]; then
  pgrep -u "$(id -u)" -f "^PM2 v.*God Daemon" >/dev/null
  [[ -O $old && -w $(dirname "$old") && ! -L $old ]]
  if [[ ! -e $old.pre-security ]]; then ln "$old" "$old.pre-security"; fi
  [[ $old -ef $old.pre-security ]]
  ln -s "$new" "$old.next.$$"
  mv -Tf "$old.next.$$" "$old"
elif [[ "$1" == https://staging.fermatmind.com ]]; then
  # systemd resolves /usr/bin/node on each service start.
  sudo -n ln -s "$new" "/usr/bin/node.next.$$"
  sudo -n mv -Tf "/usr/bin/node.next.$$" /usr/bin/node
fi
[[ $(/usr/bin/node -v) == v24.24.0 && $(node -v) == v24.24.0 ]]
REMOTE
)
tar -xJOf "$archive" node-v24.24.0-linux-x64/bin/node | "${remote[@]}" "bash -c $(printf '%q' "$activate") -- $(printf '%q' "$PUBLIC_BASE_URL")"
