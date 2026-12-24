import {test} from 'node:test';
import assert from 'node:assert/strict';
import {onlyIngress,gatewayDiff} from './ingress-only.mjs';
test('only an exact ingress diff can retain running Web',()=>{
  const config='deploy/openresty/fap-web-public.conf';
  assert.ok(onlyIngress([config,'.github/workflows/deploy.yml']));
  assert.ok(!onlyIngress([]));
  assert.ok(!onlyIngress(['.github/workflows/deploy.yml']));
  for(const other of ['app/page.tsx','ecosystem.config.js','package.json','public/images/global-history/foo.png','deploy/openresty/nginx.conf']) {
    assert.ok(!onlyIngress([config,other]));
  }
  assert.throws(()=>gatewayDiff('', 'main'));
});

test('renewal requires the gateway config and excludes any Web change', () => {
  const tools = ['scripts/ops/renew-ingress-candidate.sh', 'scripts/ops/test-ingress-renewal.py'];
  const renewal = ['deploy/openresty/fap-web-public.conf', ...tools];
  assert.ok(onlyIngress(renewal));
  assert.ok(!onlyIngress(tools));
  assert.ok(!onlyIngress([...renewal, 'next.config.mjs']));
  assert.ok(!onlyIngress([...renewal, 'scripts/ops/renew-other.sh']));
});
