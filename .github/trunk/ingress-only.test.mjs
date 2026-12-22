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
