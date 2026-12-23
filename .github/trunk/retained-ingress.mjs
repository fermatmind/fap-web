import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {gatewayDiff} from './ingress-only.mjs';

const jobName='Apply changed ingress config after exact production smoke';
export function acceptedGateway(run, jobs, parent) {
  return run?.head_sha===parent && run.head_branch==='main' && run.event==='workflow_run'
    && run.run_attempt===1 && run.conclusion==='success'
    && jobs.filter(j=>j.name===jobName && j.conclusion==='success' &&
      j.steps?.some(s=>s.name==='Preflight, apply atomically, and verify public ingress' && s.conclusion==='success')).length===1;
}
export function alreadyApplied(active, head, live, api) {
  const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim();
  const config='deploy/openresty/fap-web-public.conf';
  if(!/^[a-f0-9]{40}$/.test(head) || git('rev-parse','HEAD')!==head ||
    createHash('sha256').update(readFileSync(config)).digest('hex')!==live) return false;
  const parent=git('rev-parse',head+'^1');
  if(!gatewayDiff(active,parent) || git('diff','--no-renames','--name-only',parent,head,'--',
    'deploy/openresty','public/images/global-history','scripts/ops/install-history-avatars.sh','scripts/ops/web-public-ingress.sh')) return false;
  const runs=api('workflows/deploy.yml/runs?head_sha='+parent+'&per_page=10').workflow_runs;
  return runs.some(run=>run.conclusion==='success' && Number.isSafeInteger(run.id) &&
    acceptedGateway(run,api('runs/'+run.id+'/attempts/1/jobs?per_page=100').jobs,parent));
}
if(import.meta.url==='file://'+process.argv[1]) {
  try {
    const env=process.env;
    const api=path=>JSON.parse(execFileSync('gh',['api','repos/'+env.GITHUB_REPOSITORY+'/actions/'+path],{encoding:'utf8',timeout:15000}));
    if(alreadyApplied(env.ACTIVE_SHA,env.DEPLOY_SHA,env.LIVE_HASH,api)) console.log('matched=true');
  } catch { console.warn('Existing gateway could not be verified. Keep the production approval.'); }
}
