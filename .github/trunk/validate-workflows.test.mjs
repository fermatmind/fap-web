import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

import { validateWorkflowSet } from "./validate-workflows.mjs";

function fixture(extra = false) {
  const root = mkdtempSync(join(tmpdir(), "trunk-workflows-"));
  const dir = join(root, ".github/workflows");
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "ci.yml"), "on:\n  push:\n");
  writeFileSync(join(dir, "deploy.yml"), "on:\n  workflow_run:\n");
  writeFileSync(join(dir, "nightly.yml"), "on:\n  schedule:\n");
  writeFileSync(join(dir, "recovery.yml"), "on:\n  workflow_dispatch:\n");
  if (extra) writeFileSync(join(dir, "legacy.yml"), "on:\n  workflow_dispatch:\n");
  return root;
}

test("accepts exactly four final workflows with recovery as the only manual entry", () => {
  assert.equal(validateWorkflowSet(fixture(), "final").valid, true);
});

test("allows legacy entries only during transition", () => {
  const root = fixture(true);
  assert.equal(validateWorkflowSet(root, "transition").valid, true);
  assert.equal(validateWorkflowSet(root, "final").valid, false);
});


test("every selected contract shard installs pinned Node before dependencies", () => {
  const ci = readFileSync(new URL("../workflows/ci.yml", import.meta.url), "utf8");
  const shard = ci.split("  contract-shards:\n")[1].split("\n  contracts:\n")[0];
  assert.match(shard, /if: needs\.classify\.outputs\.contracts_required == 'true'/);
  const nodeStep = shard.match(/      - uses: actions\/setup-node[^\n]*\n([\s\S]*?)(?=      - )/)[1];
  assert.match(nodeStep, /node-version: 24/);
  assert.doesNotMatch(nodeStep, /\bif:/, "docs-only selected contracts also need Node 24");
  assert.ok(shard.indexOf("actions/setup-node") < shard.indexOf("install-dependencies.sh"));
});


test("browser modes start after classification and independently of release build and contracts", () => {
  const ci = readFileSync(new URL("../workflows/ci.yml", import.meta.url), "utf8");
  const build = ci.split("  build:\n")[1].split("\n  browser-tests:\n")[0];
  const browser = ci.split("  browser-tests:\n")[1].split("\n  contract-shards:\n")[0];
  assert.doesNotMatch(build, /playwright|run-changed-tests/);
  assert.match(browser, /^    needs: classify$/m);
  const condition = browser.match(/if: \$\{\{ (.+) \}\}/)[1];
  assert.match(condition, /!cancelled\(\)/, "skipped contract shards must not implicitly skip selected browser tests");
  const evaluate = new Function("needs", "cancelled", `return ${condition};`);
  assert.doesNotMatch(condition, /needs\.(build|contracts)/);
  const needs = {
    classify: { result: "success", outputs: { browser_tests_required: 'true' } },
    build: { result: "success" }, contracts: { result: "success" },
  };
  const selected = (jobs = needs, cancelled = false) => evaluate(jobs, () => cancelled);
  assert.equal(selected(), true);
  assert.equal(selected(needs, true), false);
  assert.equal(selected({ ...needs, classify: { ...needs.classify, outputs: { browser_tests_required: 'false' } } }), false);
  for (const result of ["failure", "cancelled", "skipped"]) {
    assert.equal(selected({ ...needs, classify: { ...needs.classify, result } }), false);
    assert.equal(selected({ ...needs, build: {result}, contracts: {result} }), true);
  }
  assert.match(browser, /CHANGED_TEST_CLASSIFICATION: trunk-path-classification.json/);
  assert.match(browser, /actions\/download-artifact@/);
  assert.match(browser, /^      fail-fast: false$/m);
  assert.match(browser, /server_mode: \[default, production\]/);
  assert.match(browser, /PLAYWRIGHT_SERVER_MODE: \$\{\{ matrix\.server_mode \}\}/);
  assert.match(browser, /NEXT_PUBLIC_API_URL: http:\/\/127\.0\.0\.1:8000/);
  assert.doesNotMatch(browser, /concurrency:|fap-web-production-api-read|continue-on-error|--grep/);
  assert.match(browser, /run-changed-tests\.mjs '[^'\n]+' '[^'\n]+' e2e\n/);
  assert.equal((browser.match(/run-changed-tests\.mjs/g) ?? []).length, 1);
});

test("exact-SHA receipt rejects failed, cancelled or missing selected browser modes", () => {
  const ci = readFileSync(new URL("../workflows/ci.yml", import.meta.url), "utf8");
  const receipt = ci.split("  validation-receipt:\n")[1];
  assert.match(receipt, /needs: \[classify, build, contracts, browser-tests\]/);
  assert.match(receipt, /BROWSER_TESTS_REQUIRED: \$\{\{ needs\.classify\.outputs\.browser_tests_required \}\}/);
  const filter = receipt.match(/jq -e --argjson browsers "\$BROWSER_TESTS_REQUIRED" '([^']+)'/)[1];
  const evaluate = (required, browser, overrides = {}) => spawnSync("jq", [
    "-e", "--argjson", "browsers", JSON.stringify(required), filter,
  ], {input: JSON.stringify({
    classify: {result: "success"}, build: {result: "success"}, contracts: {result: "success"},
    "browser-tests": {result: browser}, ...overrides,
  }), encoding: "utf8"}).status === 0;
  assert.equal(evaluate(true, "success"), true);
  assert.equal(evaluate(false, "skipped"), true);
  for (const result of ["failure", "cancelled", "skipped", undefined]) {
    assert.equal(evaluate(true, result), false, `required browser result: ${result}`);
  }
  for (const result of ["success", "failure", "cancelled", undefined]) {
    assert.equal(evaluate(false, result), false, `unselected browser result: ${result}`);
  }
  for (const job of ["classify", "build", "contracts"]) {
    for (const result of ["failure", "cancelled", "skipped"]) {
      assert.equal(evaluate(true, "success", {[job]: {result}}), false);
    }
  }
});

test('failed or cancelled main CI never admits a staging deployment', () => {
  const deploy = readFileSync(new URL('../workflows/deploy.yml', import.meta.url), 'utf8');
  const policy = deploy.split('  policy:\n')[1].split('\n  staging:')[0];
  const staging = deploy.split('  staging:\n')[1].split('\n  production:')[0];
  const condition = policy.match(/^    if: >-\n((?:      .+\n)+)/m)[1].trim();
  const allowed = new Function('github', `return ${condition}`);
  const run = {head_branch: 'main', event: 'push', conclusion: 'success', run_attempt: 1};
  assert.equal(allowed({event: {workflow_run: run}, run_attempt: 1}), true);
  for (const conclusion of ['failure', 'cancelled', 'skipped']) {
    assert.equal(allowed({event: {workflow_run: {...run, conclusion}}, run_attempt: 1}), false);
  }
  assert.match(staging, /^    needs: policy$/m);
  assert.match(staging, /^    if: needs\.policy\.outputs\.deploy == 'true'$/m);
});

test('push security scans do not launch scheduled regressions or cancel other event/SHA runs', () => {
  const source = readFileSync(new URL('../workflows/nightly.yml', import.meta.url), 'utf8');
  assert.match(source, /on:\n  push:\n    branches: \[main\]\n  schedule:\n    - cron: "31 2 \* \* \*"\n      timezone: "Asia\/Shanghai"/);
  assert.doesNotMatch(source, /workflow_dispatch:|paths-ignore:|continue-on-error:/);
  assert.match(source, /group: nightly-\$\{\{ github.repository \}\}-\$\{\{ github.event_name \}\}-\$\{\{ github.sha \}\}\n  cancel-in-progress: false/);
  const job = name => source.split(`\n  ${name}:\n`)[1].split(/\n  [a-z][\w-]*:\n/)[0];
  const condition = name => job(name).match(/^    if: (.+)$/m)[1].replace(/^\$\{\{ (.*) \}\}$/, '$1');
  const evaluate = (name, event, result = 'success', selected = 'true', cancelled = false) => new Function('github', 'needs', 'cancelled', `return ${condition(name)}`)(
    { event_name: event }, { classify: { result, outputs: { codeql: selected } } }, () => cancelled,
  );
  assert.equal(evaluate('classify', 'push'), true);
  assert.equal(evaluate('classify', 'schedule'), false);
  for (const name of ['full-regression', 'browser-regression', 'certificate-expiry']) {
    assert.equal(evaluate(name, 'push'), false);
    assert.equal(evaluate(name, 'schedule'), true);
  }
  assert.match(job('codeql'), /needs: classify/);
  assert.equal(evaluate('codeql', 'push'), true);
  assert.equal(evaluate('codeql', 'push', 'success', 'false'), false);
  assert.equal(evaluate('codeql', 'schedule', 'skipped'), true);
  assert.equal(evaluate('codeql', 'push', 'success', 'true', true), false);
  for (const result of ['failure', 'cancelled', 'skipped']) assert.equal(evaluate('codeql', 'push', result), false);
  const dependencies = job('alert').match(/needs: \[([^\]]+)\]/)[1].split(', ');
  assert.deepEqual(dependencies, ['classify', 'full-regression', 'browser-regression', 'codeql', 'certificate-expiry']);
  assert.equal(condition('alert'), 'failure()');
  // GitHub failure() sees failed ancestors even when the other jobs were intentionally skipped.
  const alert = new Function('failure', `return ${condition('alert')}`);
  for (const failed of dependencies) {
    const results = dependencies.map(name => name === failed ? 'failure' : 'skipped');
    assert.equal(alert(() => results.includes('failure')), true, failed);
  }
  assert.equal(alert(() => false), false);
  assert.match(job('full-regression'), /name: nightly-diagnostics-\$\{\{ github.sha \}\}/);
  assert.match(job('codeql'), /languages: javascript-typescript/);
});

test('Nightly push classification executes the real exact-SHA diff and rejects an invalid baseline', async () => {
  const { rmSync } = await import('node:fs');
  const root = mkdtempSync(join(tmpdir(), 'nightly-paths-'));
  try {
    const dir = join(root, '.github/trunk'); mkdirSync(dir, {recursive: true});
    writeFileSync(join(dir, 'classify-paths.mjs'), readFileSync(new URL('./classify-paths.mjs', import.meta.url)));
    const git = (...args) => {
      const result = spawnSync('git', args, {cwd: root, encoding: 'utf8'});
      assert.equal(result.status, 0, result.stderr); return result.stdout.trim();
    };
    git('init', '-q'); git('add', '.');
    const commit = () => { git('-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid', 'commit', '-qm', 'fixture'); return git('rev-parse', 'HEAD'); };
    let base = commit();
    const source = readFileSync(new URL('../workflows/nightly.yml', import.meta.url), 'utf8');
    const script = source.match(/node --input-type=module <<'JS'\n([\s\S]*?)\n          JS/)[1].replace(/^          /gm, '');
    const output = join(root, 'output');
    for (const [path, expected] of [['guide.md', 'false'], ['probe.test.mjs', 'true']]) {
      writeFileSync(join(root, path), 'fixture'); git('add', path); const head = commit();
      writeFileSync(output, '');
      const run = spawnSync(process.execPath, ['--input-type=module', '--eval', script], {
        cwd: root, encoding: 'utf8', env: {...process.env, PUSH_BEFORE: base, GITHUB_SHA: head, GITHUB_OUTPUT: output},
      });
      assert.equal(run.status, 0, run.stderr);
      assert.equal(readFileSync(output, 'utf8'), `codeql=${expected}\n`);
      base = head;
    }
    const invalid = spawnSync(process.execPath, ['--input-type=module', '--eval', script], {
      cwd: root, encoding: 'utf8', env: {...process.env, PUSH_BEFORE: '0'.repeat(40), GITHUB_SHA: base, GITHUB_OUTPUT: output},
    });
    assert.notEqual(invalid.status, 0); assert.match(invalid.stderr, /Invalid scan baseline/);
  } finally { rmSync(root, {recursive: true, force: true}); }
});

test('exact-SHA receipt preserves large classification artifacts without process-sized environment values', async () => {
  const { rmSync } = await import('node:fs');
  const ci = readFileSync(new URL('../workflows/ci.yml', import.meta.url), 'utf8');
  const receipt = ci.split('  validation-receipt:\n')[1];
  assert.match(receipt, /actions\/download-artifact@37930b1c2abaa49bbe596cd826c3c89aef350131/);
  assert.match(receipt, /name: trunk-classification-\$\{\{ github\.sha \}\}/);
  assert.doesNotMatch(receipt, /toJSON\(needs\)|CLASSIFICATION:/);
  const resultTemplate = receipt.match(/RESULTS: >-\n            ([^\n]+)/)[1];
  const statuses = {classify: 'success', build: 'success', contracts: 'success', 'browser-tests': 'skipped'};
  const results = resultTemplate.replace(/\$\{\{ needs\.([\w-]+)\.result \}\}/g, (_, job) => statuses[job]);
  assert.ok(Buffer.byteLength(results) < 1024);
  assert.deepEqual(JSON.parse(results), Object.fromEntries(Object.entries(statuses).map(([job, result]) => [job, {result}])));
  const script = receipt.match(/        run: \|\n([\s\S]*?)\n      - uses:/)[1].replace(/^          /gm, '');
  const root = mkdtempSync(join(tmpdir(), 'trunk-large-classification-'));
  const sha = 'a'.repeat(40);
  const classification = {
    schema_version: 'fermatmind.trunk-path-classification.v1', candidate_sha: sha,
    paths: Array.from({length: 2500}, (_, i) => `lib/questionnaires/result-content/${'x'.repeat(64)}-${i}.json`),
    test_selection: {files: Array.from({length: 1500}, (_, i) => `tests/contracts/${'y'.repeat(64)}-${i}.test.ts`)},
  };
  assert.ok(Buffer.byteLength(JSON.stringify(classification)) > 128 * 1024);
  const file = join(root, 'trunk-path-classification.json');
  const run = () => spawnSync('bash', ['-c', script], {
    cwd: root, encoding: 'utf8',
    env: {...process.env, RESULTS: results, BROWSER_TESTS_REQUIRED: 'false', GITHUB_SHA: sha, GITHUB_RUN_ID: '12345'},
  });
  try {
    writeFileSync(file, JSON.stringify(classification));
    const valid = run(); assert.equal(valid.status, 0, valid.stderr);
    const output = JSON.parse(readFileSync(join(root, 'trunk-validation.json'), 'utf8'));
    assert.equal(output.sha, sha); assert.equal(output.ci_run_id, '12345'); assert.equal(output.result, 'success');
    assert.deepEqual(output.classification, classification);
    for (const bad of [{...classification, candidate_sha: 'b'.repeat(40)}, {...classification, schema_version: 'other'}]) {
      rmSync(join(root, 'trunk-validation.json'), {force: true});
      writeFileSync(file, JSON.stringify(bad)); assert.notEqual(run().status, 0);
    }
    rmSync(file); assert.notEqual(run().status, 0);
  } finally { rmSync(root, {recursive: true, force: true}); }
});
