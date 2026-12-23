import {test} from 'node:test';
import assert from 'node:assert/strict';
import {acceptedGateway} from './retained-ingress.mjs';
test('require successful exact parent gateway, never infer from a Web smoke',()=>{
  const sha='a'.repeat(40);
  const run={head_sha:sha,head_branch:'main',event:'workflow_run',run_attempt:1,conclusion:'success'};
  const job={name:'Apply changed ingress config after exact production smoke',conclusion:'success',
    steps:[{name:'Preflight, apply atomically, and verify public ingress',conclusion:'success'}]};
  assert.ok(acceptedGateway(run,[job],sha));
  for(const jobs of [[],[job,job],[{...job,steps:[]}],[{...job,conclusion:'skipped'}]]) assert.ok(!acceptedGateway(run,jobs,sha));
  for(const change of [{head_sha:'b'.repeat(40)},{head_branch:'topic'},{run_attempt:2},{conclusion:'failure'}]) assert.ok(!acceptedGateway({...run,...change},[job],sha));
});
