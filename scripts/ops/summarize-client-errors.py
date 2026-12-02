"""Read PM2's current and rotated Web error logs. Run on the web node."""
from collections import Counter
from datetime import datetime
import gzip
import json
from pathlib import Path
import re
import subprocess
import time

cutoff = time.time() - 24 * 60 * 60
logs = set()
for process in json.loads(subprocess.check_output(["pm2", "jlist"], text=True)):
    if process["name"] != "fap-web":
        continue
    error_log = Path(process["pm2_env"]["pm_err_log_path"])
    for log in error_log.parent.glob(error_log.stem + "*"):
        if log.is_file() and log.stat().st_mtime >= cutoff:
            logs.add(log)

if not logs:
    raise SystemExit("No readable fap-web PM2 error logs in the last 24 hours")

timestamp = re.compile(r"^(\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:Z|[+-]\d\d:\d\d)?):\s*")
stack_frame = re.compile(r"/_next/static/chunks/[\w.-]+\.js:\d+:\d+")
error_name = re.compile(r"name: '([A-Za-z]+)'")
top = Counter()
total = 0
for log in sorted(logs):
    opening = gzip.open if log.suffix == ".gz" else open
    legacy = False
    name = "Error"
    with opening(log, "rt", encoding="utf-8", errors="replace") as stream:
        for line in stream:
            date = timestamp.match(line)
            if date:
                if legacy:
                    top[(name, "(no stack)")] += 1
                    legacy = False
                if "[client-error] " not in line or datetime.fromisoformat(date[1].replace("Z", "+00:00")).timestamp() < cutoff:
                    continue
                total += 1
                body = line.split("[client-error] ", 1)[1].rstrip()
                if body.startswith("{"):
                    try:
                        event = json.loads(body)
                    except json.JSONDecodeError:
                        top[("Error", "(unreadable record)")] += 1
                        continue
                    frame = stack_frame.search(event.get("stack") or "")
                    top[(event["name"], frame[0] if frame else "(no stack)")] += 1
                else:
                    legacy = True
                    name = "Error"
            elif legacy:
                if match := error_name.search(line):
                    name = match[1]
                if frame := stack_frame.search(line):
                    top[(name, frame[0])] += 1
                    legacy = False
    if legacy:
        top[(name, "(no stack)")] += 1

print(f"client-error last 24h: {total} ({len(logs)} PM2 log files)")
for (name, frame), count in top.most_common(10):
    print(f"{count:>6}  {name:<20} {frame}")
