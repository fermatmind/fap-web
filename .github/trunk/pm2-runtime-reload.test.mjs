import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, copyFileSync, readFileSync, rmSync, unlinkSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { KEYS, writeConfig } from './content-release-runtime.mjs';

for (const failReload of [false, true]) {
  test(`existing PM2 workers load active credentials and clear them on LKG rollback (fallback=${failReload})`, () => {
    const root = mkdtempSync(path.join(tmpdir(), 'pm2-reload-'));
    try {
      mkdirSync(path.join(root, '.next/standalone'), { recursive: true });
      copyFileSync('ecosystem.config.cjs', path.join(root, 'ecosystem.config.cjs'));
      const runtimeFile = path.join(root, '.next/standalone/.content-release-runtime.json');
      const credentials = { [KEYS[0]]: 'fixture-active-signing-secret', [KEYS[1]]: 'https://redis.example.test', [KEYS[2]]: 'fixture-token' };
      writeConfig(runtimeFile, credentials);
      const fake = path.join(root, 'pm2');
      writeFileSync(fake, `#!/usr/bin/env node
const fs = require('node:fs');
const path = require('node:path');
const [command, target, ...flags] = process.argv.slice(2);
const root = process.env.APP_DIR;
if (command === 'jlist') {
  console.log(JSON.stringify(Array.from({length: 2}, () => ({ name: 'fap-web', pm2_env: { status: 'online', exec_mode: 'cluster_mode', pm_exec_path: path.join(root, '.next/standalone/server.js') } }))));
} else if (command === 'reload' || command === 'restart') {
  if (command === 'reload' && process.env.FAIL_RELOAD === '1') process.exit(1);
  if (target !== path.join(root, 'ecosystem.config.cjs') || flags.join(' ') !== '--only fap-web --update-env') process.exit(2);
  fs.writeFileSync(path.join(root, 'worker-env.json'), JSON.stringify(require(target).apps[0].env));
} else { process.exit(3); }
`, { mode: 0o755 });
      const run = () => {
        const result = spawnSync('bash', ['scripts/rolling_reload_pm2.sh', 'fap-web'], {
          encoding: 'utf8', env: { ...process.env, APP_DIR: root, PM2_BIN: fake, PM2_INSTANCES: '2', FAIL_RELOAD: failReload ? '1' : '0' },
        });
        assert.equal(result.status, 0, result.stderr + result.stdout);
        return JSON.parse(readFileSync(path.join(root, 'worker-env.json'), 'utf8'));
      };
      const active = run();
      for (const key of KEYS) assert.equal(active[key], credentials[key]);
      unlinkSync(runtimeFile);
      const rollback = run();
      for (const key of KEYS) assert.equal(rollback[key], '');
    } finally { rmSync(root, { recursive: true, force: true }); }
  });
}

test('deployment and rollback require a verified handoff before persistence', () => {
  const script = readFileSync('scripts/deploy_web_pm2.sh', 'utf8');
  const start = script.indexOf('DEPLOY_SHA="$DEPLOY_SHA" APP_DIR="$APP_DIR" PM2_BIN="pm2"');
  assert.ok(start > 0 && script.indexOf('pm2 save') > start);
  assert.doesNotMatch(script, /pm2 (restart|delete) /);
});

test('a live deployment never falls back to a destructive restart on drift or unreadable state', () => {
  const root = mkdtempSync(path.join(tmpdir(), 'pm2-drift-'));
  try {
    const sha = 'a'.repeat(40);
    mkdirSync(path.join(root, '.next/standalone'), { recursive: true });
    writeFileSync(path.join(root, '.next/standalone/REVISION'), sha);
    copyFileSync('ecosystem.config.cjs', path.join(root, 'ecosystem.config.cjs'));
    const fake = path.join(root, 'pm2');
    writeFileSync(fake, `#!/bin/sh
echo "$1" >> "$APP_DIR/commands"
echo "$STATE"
`, { mode: 0o755 });
    for (const state of ['[]', 'invalid', '[{"name":"fap-web","pm_id":0}]']) {
      const result = spawnSync('bash', ['scripts/rolling_reload_pm2.sh', 'fap-web'], {
        encoding: 'utf8', env: { ...process.env, APP_DIR: root, PM2_BIN: fake, PM2_INSTANCES: '2', DEPLOY_SHA: sha, STATE: state },
      });
      assert.notEqual(result.status, 0);
      assert.match(result.stderr, /PM2 handoff stopped/);
    }
    assert.equal(readFileSync(path.join(root, 'commands'), 'utf8'), 'jlist\njlist\njlist\n');
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test('release handoff preserves a serving peer and restores revoked credentials one slot at a time', () => {
  const root = mkdtempSync(path.join(tmpdir(), 'pm2-slots-'));
  try {
    const sha = 'a'.repeat(40);
    const active = path.join(root, '.next/standalone');
    mkdirSync(active, { recursive: true });
    writeFileSync(path.join(active, 'REVISION'), sha);
    copyFileSync('ecosystem.config.cjs', path.join(root, 'ecosystem.config.cjs'));
    const mock = path.join(root, 'host.cjs');
    writeFileSync(mock, `
const fs = require('node:fs');
const { EventEmitter } = require('node:events');
const dir = process.env.APP_DIR, active = fs.realpathSync(dir + '/.next/standalone');
const bad = process.env.BAD;
const timers = require('node:timers/promises');
const sleep = timers.setTimeout;
timers.setTimeout = async ms => {
  if(ms !== 20000) return sleep(ms);
  fs.appendFileSync(dir+'/actions', 'warm\\n');
};
const rows = [0,1].map(id => ({
  pm_id:id, pid:id+10, name:'fap-web',
  pm2_env:{max_memory_restart:2000*1048576,exec_mode:'cluster_mode', status:bad.includes(String(id)) ? 'errored' : 'online',
    pm_exec_path:dir+'/.next/standalone/server.js'}
}));
const read = fs.readFileSync, link = fs.readlinkSync, list = fs.readdirSync;
fs.readlinkSync = (p,...args) => p.startsWith('/proc/') ? (p.endsWith('/cwd') ? active : 'socket:[' + p.split('/')[2] + ']') : link(p,...args);
fs.readdirSync = (p,...args) => p.startsWith('/proc/') ? ['1'] : list(p,...args);
const exists = fs.existsSync;
fs.existsSync = p => p.startsWith('/proc/') ? rows.some(r=>p==='/proc/'+r.pid) : exists(p);
fs.readFileSync = (p,...args) => p==='/proc/net/tcp'
 ? rows.map(r=>'0: 0100007F:0BB8 0100007F:'+ (4096+r.pid).toString(16).toUpperCase() +' 01 0 0 0 0 0 '+r.pid).join('\\n')
 : read(p,...args);
let cursor=0;
require('node:http').get = (options, receive) => {
  const res = new EventEmitter();
  res.statusCode=200; res.socket={localPort:4096+rows[cursor++%2].pid};
  queueMicrotask(()=>{receive(res);res.emit('data', JSON.stringify({revision:process.env.DEPLOY_SHA}));res.emit('end');});
  return new EventEmitter();
};
require('node:child_process').spawnSync = (_,args,opts) => {
  if(args[0]==='jlist') return {status:0,stdout:JSON.stringify(rows)};
  const row=rows[Number(args[1])];
  if(!row || args.join(' ')!=='reload '+row.pm_id+' --update-env --max-memory-restart 2300M') throw Error('unexpected mutation');
  fs.appendFileSync(dir+'/actions', row.pm_id + ':' + (opts.env.CONTENT_RELEASE_REVALIDATE_SECRET === 'fixture-active-signing-secret' ? 'fixture' : opts.env.CONTENT_RELEASE_REVALIDATE_SECRET === '' ? 'cleared' : 'invalid') + '\\n');
  row.pid+=10;
  Object.assign(row.pm2_env,opts.env,{env:opts.env,max_memory_restart:(process.env.FAIL==="stale"?2000:2300)*1048576,status:process.env.FAIL==="yes" ? 'errored':'online'});
  return {status:0};
};
`);
    const exercise = (bad, restore, fail, expected, actions) => {
      writeFileSync(path.join(root, 'actions'), '');
      const result = spawnSync('bash', ['scripts/rolling_reload_pm2.sh', 'fap-web'], {
        encoding: 'utf8', timeout: 8000, env: { ...process.env, NODE_OPTIONS: '--require=' + mock,
          APP_DIR: root, PM2_BIN: process.execPath, DEPLOY_SHA: sha, PM2_INSTANCES: '2',
          BAD: bad, PM2_LKG_RESTORE: restore, FAIL: fail },
      });
      assert.equal(result.status, expected, result.stderr);
      assert.equal(readFileSync(path.join(root, 'actions'), 'utf8'), actions);
    };
    const file = path.join(active, '.content-release-runtime.json');
    writeConfig(file, { [KEYS[0]]:'fixture-active-signing-secret', [KEYS[1]]:'https://redis.example.test', [KEYS[2]]:'fixture-token' });
    exercise('', '0', '', 0, '0:fixture\nwarm\n1:fixture\n');
    exercise('', '0', 'yes', 1, '0:fixture\n');
    exercise('', '0', 'stale', 1, '0:fixture\n');
    unlinkSync(file);
    exercise('1', '1', '', 0, '1:cleared\n0:cleared\n');
    exercise('01', '0', '', 1, '');
    exercise('01', '1', '', 0, '0:cleared\n1:cleared\n');
  } finally { rmSync(root, { recursive: true, force: true }); }
});
