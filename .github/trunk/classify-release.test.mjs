import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { productionBaseline, classifyRelease, verifiedFirstAttemptCi } from './classify-release.mjs';

const prod = 'a'.repeat(40), before = 'b'.repeat(40), head = 'c'.repeat(40);
const run = (id, sha = prod) => ({ id, head_sha: sha, status: 'completed', conclusion: 'success', head_branch: 'main', event: 'workflow_run', run_attempt: 1 });
const job = (conclusion = 'success') => ({ name: 'Production ordered activation with atomic LKG fallback', status: 'completed', conclusion, steps: [{ name: 'Activate production candidate; installer restores previous release on failed smoke', conclusion }] });
const scope = (pushPaths, pendingPaths) => classifyRelease({
  pushBase: before, head, baseline: { sha: prod, runId: 7 },
  isAncestor: () => true, diffPaths: (base) => base === before ? pushPaths : pendingPaths,
});

test('tests-only correction carries the unreleased runtime and its validation scope', () => {
  const result = scope(['tests/contracts/report.test.ts'], [
    'components/result/mbti/Report.tsx', 'tests/contracts/report.test.ts',
  ]);
  assert.equal(result.deploy, true);
  assert.equal(result.flags.application_ui, true);
  assert.equal(result.tests_changed, true);
  assert.equal(result.scope.validation_base_sha, prod);
  assert.equal(result.scope.push_base_sha, before);
  assert.equal(result.scope.production_deploy_run_id, 7);
});

test('only a verified test-only predecessor can omit untouched browser files', () => {
  const oldSpec = 'tests/e2e/previous.spec.ts';
  const newSpec = 'tests/e2e/current.spec.ts';
  const runtime = 'components/questionnaires/QuestionnaireRunner.tsx';
  const input = {
    pushBase: before, head, baseline: {sha: prod}, isAncestor: () => true,
    diffPaths: (base, target) => target === before ? [oldSpec]
      : base === before ? [newSpec, runtime] : [oldSpec, newSpec, runtime],
  };
  assert.deepEqual(classifyRelease(input).validation_paths, [runtime, newSpec, oldSpec]);
  const verified = classifyRelease({...input, verifiedPreviousTests: true});
  assert.deepEqual(verified.validation_paths, [runtime, newSpec]);
  assert.deepEqual(verified.paths, [runtime, newSpec, oldSpec]);
  const stillChanged = classifyRelease({...input, verifiedPreviousTests: true,
    diffPaths: (base, target) => target === before ? [oldSpec] : [oldSpec, runtime]});
  assert.deepEqual(stillChanged.validation_paths, [runtime, oldSpec]);
  const mixed = classifyRelease({...input, verifiedPreviousTests: true,
    diffPaths: (base, target) => target === before ? [oldSpec, runtime]
      : base === before ? [newSpec, runtime] : [oldSpec, newSpec, runtime]});
  assert.deepEqual(mixed.validation_paths, mixed.paths);
});

test('prior browser results require a completed exact main push CI on its first attempt', () => {
  const ci = {...run(7, before), event: 'push'};
  assert.equal(verifiedFirstAttemptCi([ci],before),true);
  for (const change of [{conclusion:'failure'},{status:'in_progress'},{head_sha:head},{head_branch:'other'},{event:'pull_request'},{run_attempt:2}]) {
    assert.equal(verifiedFirstAttemptCi([{...ci,...change}],before),false);
  }
  assert.equal(verifiedFirstAttemptCi([ci,ci],before),false);
});

test('docs-only changes after an accepted runtime release still skip deployment', () => {
  const result = scope(['docs/new.md'], ['docs/new.md', 'tests/old.test.ts']);
  assert.equal(result.deploy, false);
  assert.equal(result.tests_changed, false);
  assert.deepEqual(result.paths, ['docs/new.md']);
  assert.equal(result.scope.validation_base_sha, before);
});

test('pending ingress and content adapters keep the union of required checks', () => {
  const result = scope(['tests/fix.test.ts'], [
    'deploy/openresty/site.conf', 'lib/cms/adapter.ts',
  ]);
  assert.equal(result.flags.ingress_runtime_config, true);
  assert.equal(result.flags.content_adapter_contract, true);
  assert.equal(result.tests_changed, true);
});

test('push paths remain checked even when they cancel an unreleased change', () => {
  const result = scope(['components/Example.tsx'], []);
  assert.equal(result.deploy, true);
  assert.equal(result.scope.validation_base_sha, before);
});

test('unknown, zero, and non-forward baselines fail closed', () => {
  for (const sha of ['unknown', '0'.repeat(40), prod]) {
    assert.throws(() => classifyRelease({ pushBase: before, head, baseline: { sha }, isAncestor: () => false }), /baseline/);
  }
});

test('skip receipts and failed or rerun workflows cannot become the production baseline', async () => {
  const baseline = await productionBaseline({ candidateSha: async (run) => run.head_sha,
    listRuns: async () => [run(10, head), { ...run(9), conclusion: 'failure' }, { ...run(8), run_attempt: 2 }, run(7)],
    listJobs: async (id) => { assert.ok([10, 9, 7].includes(id)); return [job(id === 7 ? 'success' : 'skipped')]; },
  });
  assert.deepEqual(baseline, { sha: prod, runId: 7 });
});

test('timing-only or incomplete activation evidence is rejected', async () => {
  for (const jobs of [[], [job(), job()], [{ ...job(), steps: [{ name: 'Persist push-to-production timing receipt', conclusion: 'success' }] }]]) {
    await assert.rejects(productionBaseline({ candidateSha: async (run) => run.head_sha, listRuns: async () => [run(7)], listJobs: async () => jobs }));
  }
});

test('production baseline search continues past a full page of skipped releases', async () => {
  const pages = [];
  const baseline = await productionBaseline({ candidateSha: async (run) => run.head_sha,
    listRuns: async (page) => { pages.push(page); return page === 1 ? Array.from({ length: 100 }, (_, i) => run(1000 + i)) : [run(7)]; },
    listJobs: async (id) => [job(id === 7 ? 'success' : 'skipped')],
  });
  assert.deepEqual(pages, [1, 2]);
  assert.equal(baseline.runId, 7);
});

test('missing evidence and API failures cannot silently select deploy-skip', async () => {
  await assert.rejects(productionBaseline({ candidateSha: async (run) => run.head_sha, listRuns: async () => [], listJobs: async () => [] }), /No successful/);
  await assert.rejects(productionBaseline({ candidateSha: async (run) => run.head_sha, listRuns: async () => { throw new Error('unavailable'); } }), /unavailable/);
});

test('CI uses the release-aware scope for downstream test and migration selection', () => {
  const resolver = readFileSync(new URL('./classify-release.mjs', import.meta.url), 'utf8');
  const workflow = readFileSync(new URL('../workflows/ci.yml', import.meta.url), 'utf8');
  assert.match(resolver, /actions\/workflows\/deploy\.yml\/runs\?per_page=100&page=\$\{page\}/);
  assert.doesNotMatch(resolver, /runs\?status=success/);
  assert.match(workflow, /node \.github\/trunk\/classify-release\.mjs/);
  assert.match(workflow, /base_sha="\$\(jq -r \.scope\.validation_base_sha/);
  assert.match(workflow, /PUSH_BEFORE: \$\{\{ github\.event\.before \}\}/);
});

test('displayed workflow head does not replace accepted candidate; running operational tail preserves acceptance', async () => {
  const baseline = await productionBaseline({listRuns:async () => [{...run(10, before),status:'in_progress',conclusion:null}],
    listJobs:async () => [job()], candidateSha:async () => head});
  assert.deepEqual(baseline,{sha:head,runId:10});
});
test('missing production binding cannot invent a successful baseline', async () => {
  await assert.rejects(productionBaseline({listRuns:async () => [run(7)],listJobs:async () => [job()]}), /binding reader/);
});

test('cancelled ingress preserves completed production activation only', async () => {
  const cancelled = {...run(10, before), conclusion:'cancelled'};
  const ingress = {name:'Apply changed ingress config after exact production smoke', conclusion:'cancelled'};
  const baseline = jobs => productionBaseline({
    listRuns: async () => [cancelled, run(9, before)],
    listJobs: async id => id === 10 ? jobs : [job()],
    candidateSha: async run => run.id === 10 ? head : before,
  });
  assert.deepEqual(await baseline([job(), ingress]), {sha:head,runId:10});
  assert.deepEqual(await baseline([job()]), {sha:before,runId:9});
  assert.deepEqual(await baseline([{...job(), conclusion:'cancelled'}, ingress]), {sha:before,runId:9});
});
