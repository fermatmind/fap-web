import { githubProductionEvidence } from './production-evidence.mjs';
import { execFileSync, spawnSync } from 'node:child_process';
import { selectTests } from './test-consumers.mjs';
import { classifyPaths } from './classify-paths.mjs';

const productionJob = 'Production ordered activation with atomic LKG fallback';
const activationStep = 'Activate production candidate; installer restores previous release on failed smoke';
const validSha = (value) => /^[a-f0-9]{40}$/.test(value ?? '') && value !== '0'.repeat(40);

export async function productionBaseline({ listRuns, listJobs, candidateSha, skipEvidence }) {
  if (typeof candidateSha !== 'function') throw new Error('Production binding reader is required');
  for (let page = 1; ; page++) {
    const runs = await listRuns(page);
    if (!Array.isArray(runs)) throw new Error('Invalid deployment run response');
    for (const run of runs) {
      if (!['completed', 'in_progress'].includes(run.status)
        || (run.status === 'completed' && !['success', 'failure', 'cancelled'].includes(run.conclusion))
        || run.head_branch !== 'main' || run.event !== 'workflow_run' || run.run_attempt !== 1) continue;
      if (!Number.isSafeInteger(run.id)) throw new Error('Invalid deployment identity');
      const jobs = await listJobs(run.id);
      if (!Array.isArray(jobs)) throw new Error('Invalid deployment jobs response');
      const production = jobs.filter(job => job.name === productionJob);
      if (run.conclusion === 'cancelled') {
        const ingress = jobs.filter(job => job.name === 'Apply changed ingress config after exact production smoke');
        if (production.length !== 1 || production[0].conclusion !== 'success'
          || ingress.length !== 1 || ingress[0].conclusion !== 'cancelled') continue;
      }
      if (!production.length && (run.status === 'in_progress' || run.conclusion === 'failure')) continue;
      if (production.length !== 1) throw new Error('Ambiguous production job evidence');
      const job = production[0];
      if (job.conclusion === 'skipped' || (job.conclusion === 'success' && job.steps?.some(step=>step.name===activationStep && step.conclusion==='skipped'))) {
        if (skipEvidence) await skipEvidence(run,jobs);
        continue;
      }
      const activated = job.steps?.filter(step=>step.name===activationStep&&step.conclusion==='success').length===1;
      if (job.status !== 'completed' || (job.conclusion === 'failure' && !activated)) continue;
      if (!['success','failure'].includes(job.conclusion)
        || job.steps?.filter(step => step.name === activationStep && step.conclusion === 'success').length !== 1) {
        throw new Error('Successful workflow lacks production activation evidence');
      }
      const sha = await candidateSha(run,job);
      if (!validSha(sha)) throw new Error('Invalid production candidate binding');
      return { sha, runId: run.id };
    }
    if (runs.length < 100) throw new Error('No successful production activation found');
  }
}

export function classifyRelease({ pushBase, head, baseline, diffPaths, isAncestor, verifiedPreviousTests = false }) {
  if (![pushBase, head, baseline.sha].every(validSha)
    || !isAncestor(pushBase, head) || !isAncestor(baseline.sha, head)) {
    throw new Error('Indeterminate or non-forward release baseline');
  }
  const pushPaths = diffPaths(pushBase, head);
  const push = classifyPaths(pushPaths);
  const pendingPaths = diffPaths(baseline.sha, head);
  const pendingRuntime = pendingPaths.length > 0 && classifyPaths(pendingPaths).deploy;
  const classification = pendingRuntime ? classifyPaths([...pushPaths, ...pendingPaths]) : push;
  // Only reuse tests from a verified, isolated, test-only predecessor. Pending
  // runtime changes and unverified or mixed predecessors retain the full union.
  const previousPaths = verifiedPreviousTests && pendingRuntime ? diffPaths(baseline.sha, pushBase) : [];
  const reusableTests = new Set(previousPaths.length && !classifyPaths(previousPaths).deploy
    ? previousPaths.filter(path => /^tests\/e2e\/.*\.spec\.[jt]s$/.test(path)) : []);
  const pushed = new Set(pushPaths);
  const validationPaths = classification.paths.filter(path => pushed.has(path) || !reusableTests.has(path));
  return {
    ...classification,
    validation_paths: validationPaths,
    scope: {
      push_base_sha: pushBase,
      production_base_sha: baseline.sha,
      production_deploy_run_id: baseline.runId,
      validation_base_sha: pendingRuntime && isAncestor(baseline.sha, pushBase) ? baseline.sha : pushBase,
    },
  };
}

export async function resolveProductionBaseline(repository) {
  const api = (path, query) => {
    try {
      return JSON.parse(execFileSync('gh', ['api', `repos/${repository}/${path}`, '--jq', query], {
        encoding: 'utf8', timeout: 30000, stdio: ['ignore', 'pipe', 'pipe'],
      }));
    } catch {
      throw new Error('Unable to read deployment evidence from GitHub');
    }
  };
  const evidence = githubProductionEvidence(repository);
  return productionBaseline({
    candidateSha: evidence, skipEvidence: evidence.skip,
    // Read the ordered workflow history without the API status filter. The
    // resolver already verifies every terminal state and production activation
    // step locally; relying on the filtered endpoint can return a stale subset
    // and incorrectly roll the production baseline backwards.
    listRuns: (page) => api(`actions/workflows/deploy.yml/runs?per_page=100&page=${page}`, '.workflow_runs | map({id, head_sha, status, conclusion, head_branch, event, run_attempt})'),
    listJobs: (runId) => {
      const result = api(`actions/runs/${runId}/attempts/1/jobs?per_page=100`, '{total_count, jobs: [.jobs[] | {name, status, conclusion, steps: [.steps[]? | {name, conclusion}]}]}');
      if (result.total_count !== result.jobs?.length) throw new Error('Incomplete deployment jobs response');
      return result.jobs;
    },
  });
}

export function verifiedFirstAttemptCi(runs, sha) {
  return Array.isArray(runs) && runs.length === 1 && runs.every(run =>
    run.head_sha === sha && run.head_branch === 'main' && run.event === 'push'
    && run.status === 'completed' && run.conclusion === 'success' && run.run_attempt === 1);
}

function diffPaths(base, head) {
  return execFileSync('git', ['diff', '--no-renames', '--name-only', '-z', base, head], {
    encoding: 'utf8', maxBuffer: 16 * 1024 * 1024,
  }).split('\0').filter(Boolean);
}

function previousTestsVerified(repository, pushBase, baseline) {
  if (!validSha(pushBase) || pushBase === baseline.sha) return false;
  try {
    const parents = execFileSync('git', ['rev-list', '--parents', '-n', '1', pushBase], {encoding: 'utf8'}).trim().split(' ');
    if (parents.length !== 2 || parents[1] !== baseline.sha) return false;
    const paths = diffPaths(baseline.sha, pushBase);
    if (!paths.length || classifyPaths(paths).deploy || !paths.every(path => /^tests\/e2e\/.*\.spec\.[jt]s$/.test(path))) return false;
    const response = execFileSync('gh', ['api',
      `repos/${repository}/actions/workflows/ci.yml/runs?head_sha=${pushBase}&branch=main&event=push&per_page=2`,
      '--jq', '.workflow_runs'], {encoding: 'utf8', timeout: 15000, stdio: ['ignore', 'pipe', 'pipe']});
    return verifiedFirstAttemptCi(JSON.parse(response), pushBase);
  } catch {
    return false;
  }
}

async function cli() {
  const repository = process.env.GITHUB_REPOSITORY;
  if (!/^[\w.-]+\/[\w.-]+$/.test(repository ?? '')) throw new Error('Invalid repository');
  const baseline = await resolveProductionBaseline(repository);
  const classification = classifyRelease({
    pushBase: process.env.PUSH_BEFORE, head: process.env.GITHUB_SHA, baseline,
    isAncestor: (base, head) => spawnSync('git', ['merge-base', '--is-ancestor', base, head]).status === 0,
    diffPaths,
    verifiedPreviousTests: previousTestsVerified(repository, process.env.PUSH_BEFORE, baseline),
  });
  classification.candidate_sha = process.env.GITHUB_SHA;
  classification.test_selection = selectTests(classification.validation_paths);
  process.stdout.write(`${JSON.stringify(classification, null, 2)}\n`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  cli().catch((error) => { process.stderr.write(`${error.message}\n`); process.exitCode = 1; });
}
