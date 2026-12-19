import { openSync, closeSync, fstatSync, statSync, readSync, readFileSync, mkdirSync, renameSync, writeFileSync } from "node:fs";
import { createHash, randomBytes } from "node:crypto";
import { homedir } from "node:os";
import { join } from "node:path";
import { isIP } from "node:net";


const LOG_PATH = "/opt/fermatmind/openresty/logs/access.log";
const MAX_UNIQUE = 250_000;
const SHANGHAI_OFFSET_MS = 8 * 60 * 60 * 1000;
const LOG_LINE = /^(\S+) \S+ \S+ \[(\d{2})\/([A-Za-z]{3})\/(\d{4}):(\d{2}:\d{2}:\d{2}) ([+-]\d{4})\] "(\S+) ([^ "\s]+) [^"]+" (\d{3}) \d+ "[^"]*" "([^"]*)"(?: "[^"]*" "(-|\d{4}-\d{2}-\d{2}_[A-Za-z0-9+/]{27})")?/;
const PRIVATE_SEGMENT = /\/(?:api|account|admin|cms-preview|email|history|internal|ops|orders?|pay|payment|reports?|results?|share)(?:\/|$)/i;
const AUTOMATED_AGENT = /bot\b|crawler|spider|headless|lighthouse|slurp|facebookexternalhit|preview|pingdom/i;

export function isPublicPageRequest(target, agent) {
  const [path, query] = target.split("?", 2);
  return (path === "/" || /^\/(?:zh|en|zh-TW)(?:\/|$)/.test(path))
    && !PRIVATE_SEGMENT.test(path)
    && !/\.[a-z0-9]{1,8}$/i.test(path)
    && !/%(?:2f|5c|2e)/i.test(path)
    && !/(?:^|&)(?:_rsc|__nextDataReq)=/.test(query ?? "")
    && agent.startsWith("Mozilla/")
    && !AUTOMATED_AGENT.test(agent);
}

const directory = join(homedir(), ".local/state/fm-site-traffic");
const hash = value => createHash("sha256").update(value).digest("hex");
const identity = s => s.dev + ":" + s.ino;
const timestamp = m => Date.parse(m[2] + " " + m[3] + " " + m[4] + " " + m[5] + " GMT" + m[6]);

function atomic(path, data) {
  writeFileSync(path + ".tmp", JSON.stringify(data), { mode: 0o600 });
  renameSync(path + ".tmp", path);
}

function block(fd, start, end) {
  const bytes = Buffer.alloc(end - start);
  if (readSync(fd, bytes, 0, bytes.length, start) !== bytes.length) throw Error("Log changed");
  return bytes;
}

function fingerprint(fd, end) {
  return hash(block(fd, Math.max(0, end - 256), end));
}

// Find a block spanning midnight in a rotated file without reading all of yesterday.
function tailStart(file, midnight) {
  let end = file.size;
  while (end > 0) {
    const pos = Math.max(0, end - 65536);
    const lines = block(file.fd, pos, end).toString().split("\n");
    if (lines.slice(1, -1).some(line => {
      const match = LOG_LINE.exec(line);
      return match && timestamp(match) < midnight;
    })) {
      // Keep a block of overlap for interleaved writes around the boundary.
      const overlap = Math.max(0, pos - 65536);
      if (!overlap) return 0;
      const newline = block(file.fd, overlap, pos).indexOf(10);
      if (newline >= 0) return overlap + newline + 1;
    }
    end = pos;
  }
  return 0;
}

function advance(file, from, state, midnight, through) {
  let pending = Buffer.alloc(0);
  let offset = from;
  for (let pos = from; pos < file.size; pos += 131072) {
    const bytes = Buffer.concat([pending, block(file.fd, pos, Math.min(file.size, pos + 131072))]);
    let start = 0;
    for (let end; (end = bytes.indexOf(10, start)) >= 0; start = end + 1) {
      const match = LOG_LINE.exec(bytes.toString("utf8", start, end));
      offset += end + 1 - start;
      if (!match) continue;
      const occurred = timestamp(match);
      if (occurred > through * 1000) return offset - (end + 1 - start);
      if (occurred <= midnight) state.covered = true;
      if (!(occurred >= midnight)) continue;
      const [, address, , , , , , method, target, status, agent, browser] = match;
      if (browser !== undefined) state.hasBrowserLog = true;
      if (method !== "GET" || (status !== "200" && status !== "304") || !isPublicPageRequest(target, agent)) continue;
      state.pageRequests++;
      const ip = address.toLowerCase().replace(/^::ffff:(?=\d+\.)/, "");
      if (isIP(ip)) state.ips.add(hash(state.salt + ip));
      if (browser?.startsWith(state.date + "_")) {
        state.browsers.add(hash(state.salt + browser));
        state.identifiedPageRequests++;
      }
      if (state.ips.size > MAX_UNIQUE || state.browsers.size > MAX_UNIQUE) throw Error("Unique budget exceeded");
    }
    pending = bytes.subarray(start);
    if (pending.length > 1048576) throw Error("Oversized log line");
  }
  return offset;
}

function restore(path, files, date) {
  try {
    const { digest, data } = JSON.parse(readFileSync(path, "utf8"));
    if (hash(JSON.stringify(data)) !== digest || data.version !== 1 || data.date !== date) return;
    for (const [key, cursor] of Object.entries(data.cursors)) {
      const file = files.find(f => f.key === key);
      if (!file || file.size < cursor.end || fingerprint(file.fd, cursor.end) !== cursor.tail) return;
    }
    return { ...data, ips: new Set(data.ips), browsers: new Set(data.browsers) };
  } catch (error) {
    if (!(error instanceof SyntaxError) && error.code !== "ENOENT") throw error;
  }
}

export function refresh(logPath, dir, now) {
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  const through = Math.floor(now / 1000);
  const date = new Date(now + SHANGHAI_OFFSET_MS).toISOString().slice(0, 10);
  const midnight = Date.parse(date + "T00:00:00+08:00");
  const checkpoint = join(dir, "checkpoint.json");
  const files = [];
  try {
    for (const path of [logPath, logPath + ".1", logPath + ".2"]) {
      let fd;
      try { fd = openSync(path, "r"); }
      catch (error) {
        if (files.length && error.code === "ENOENT") break;
        throw error;
      }
      const file = { path, fd };
      files.push(file);
      const info = fstatSync(fd);
      file.key = identity(info);
      file.size = info.size;
    }
    const prior = restore(checkpoint, files, date);
    const state = prior ?? {
      version: 1, date, salt: randomBytes(24).toString("hex"), cursors: {},
      pageRequests: 0, identifiedPageRequests: 0, ips: new Set(), browsers: new Set(),
      hasBrowserLog: false, covered: false,
    };
    const previouslyActive = prior?.cursors[files[0].key];
    let scanned = 0;
    for (const file of files) {
      const cursor = state.cursors[file.key];
      if (!cursor && state.covered && file !== files[0] && (!prior || previouslyActive)) break;
      const from = cursor?.end ?? (file === files[0] ? 0 : tailStart(file, midnight));
      const end = advance(file, from, state, midnight, through);
      scanned += end - from;
      state.cursors[file.key] = { end, tail: fingerprint(file.fd, end) };
    }
    if (!state.covered) throw Error("Missing day boundary");
    for (const file of files) {
      const current = statSync(file.path);
      if (identity(current) !== file.key || current.size < file.size) throw Error("Rotation in progress");
    }
    const snapshot = {
      date, through, pageRequests: state.pageRequests, uniqueIps: state.ips.size,
      uniqueBrowsers: state.hasBrowserLog ? state.browsers.size : null,
      identifiedPageRequests: state.hasBrowserLog ? state.identifiedPageRequests : null,
    };
    const data = { ...state, ips: [...state.ips], browsers: [...state.browsers] };
    if (!prior || scanned) atomic(checkpoint, { digest: hash(JSON.stringify(data)), data });
    atomic(join(dir, "snapshot.json"), snapshot);
    return { snapshot, scanned, resumed: !!prior };
  } finally {
    for (const file of files) closeSync(file.fd);
  }
}

if (import.meta.main || process.env.pm_exec_path?.endsWith("/site-traffic-worker.mjs")) {
  function tick() {
    try {
      const result = refresh(LOG_PATH, directory, Date.now());
      atomic(join(directory, "ready.json"), { pid: process.pid, through: result.snapshot.through, scanned: result.scanned });
    } catch (error) {
      console.error("Traffic refresh failed", error.code ?? error.name);
    }
  }
  tick();
  setInterval(tick, 30000);
}
