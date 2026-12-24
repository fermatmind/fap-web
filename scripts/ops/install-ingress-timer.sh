#!/usr/bin/env bash
# Run only from the approved deploy.yml ingress job, via sudo.
set -Eeuo pipefail
[[ $EUID == 0 && $1 =~ ^[0-9]+$ && $2 =~ ^[0-9a-f]{64}$ ]]
umask 077
state=/var/lib/fm-ingress-renew
install -d -m 0700 "$state"
cd "$state"
tmp=$(mktemp -d)
trap 'rm -rf -- "$tmp"' EXIT
base64 -d <<< "$3" > "$tmp/run.py"
echo "$2  $tmp/run.py" | sha256sum -c -
cat > "$tmp/fm-ingress-renew.service" <<'UNIT'
[Unit]
Description=Renew verified crawler networks in OpenResty
After=network-online.target docker.service
OnFailure=fm-ingress-alert.service
[Service]
Type=oneshot
TimeoutStartSec=5min
ExecStartPre=/usr/bin/touch /run/fm-ingress.lock
ExecStart=/usr/bin/python3 -I /var/lib/fm-ingress-renew/run.py renew
NoNewPrivileges=yes
PrivateTmp=yes
ProtectHome=yes
ProtectSystem=full
ReadWritePaths=/opt/fermatmind/openresty/conf.d /var/lib/fm-ingress-renew
UMask=0077
UNIT
cat > "$tmp/fm-ingress-alert.service" <<'UNIT'
[Unit]
Description=Log OpenResty renewal alarm
[Service]
Type=oneshot
ExecStart=/usr/bin/logger -p daemon.crit -t fm-ingress-renew "Renewal failed. Inspect fm-ingress-renew.service and live expiry immediately."
UNIT
cat > "$tmp/fm-ingress-renew.timer" <<'UNIT'
[Unit]
Description=Check gateway snapshot expiry every six hours
[Timer]
OnCalendar=*-*-* 00,06,12,18:45:00 UTC
Persistent=true
OnBootSec=5min
[Install]
WantedBy=timers.target
UNIT
systemd-analyze verify "$tmp"/fm-ingress-*
units=(fm-ingress-renew.service fm-ingress-renew.timer fm-ingress-alert.service)
for f in "${units[@]}"; do
  if [[ -f /etc/systemd/system/$f ]]; then cp "/etc/systemd/system/$f" "$tmp/old-$f"; fi
done
if [[ -f run.py ]]; then cp run.py "$tmp/old.py"; fi
restore() {
  trap - ERR
  systemctl disable --now fm-ingress-renew.timer || true
  for f in "${units[@]}"; do
    if [[ -f "$tmp/old-$f" ]]; then install -m 0644 "$tmp/old-$f" "/etc/systemd/system/$f"
    else rm -f "/etc/systemd/system/$f"; fi
  done
  systemctl daemon-reload
  if [[ -f "$tmp/old.py" ]]; then
    install -m 0600 "$tmp/old.py" run.py
    systemctl enable --now fm-ingress-renew.timer
  fi
  exit 1
}
trap restore ERR
install -m 0600 "$tmp/run.py" run.py
for f in "${units[@]}"; do install -m 0644 "$tmp/$f" "/etc/systemd/system/$f"; done
systemctl daemon-reload
/usr/bin/python3 -I run.py renew "$1"
systemctl start fm-ingress-renew.service
systemctl enable --now fm-ingress-renew.timer
systemctl is-active --quiet fm-ingress-renew.timer
