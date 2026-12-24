import {execFileSync} from 'node:child_process';

const allowed = new Set([
  'scripts/ops/web-public-ingress.sh',
  'scripts/ops/ingress-timer.py',
  'scripts/ops/install-ingress-timer.sh',
  'scripts/ops/test-ingress-timer.py',
  'docs/seo/generated/seo-platform-11a-final-tree-projection.v1.json',
  'deploy/openresty/fap-web-public.conf',
  'scripts/ops/refresh-ingress-bots.py',
  'scripts/ops/renew-ingress-candidate.sh',
  'scripts/ops/test-ingress-renewal.py',
  'scripts/ops/test-web-public-ingress-openresty.sh',
  '.github/workflows/deploy.yml',
  '.github/trunk/production-evidence.mjs',
  '.github/trunk/admit-release.mjs',
  '.github/trunk/ingress-only.mjs',
  '.github/trunk/ingress-only.test.mjs',
]);
export function onlyIngress(paths) {
  return paths.includes('deploy/openresty/fap-web-public.conf') && paths.every(p=>allowed.has(p));
}
export function gatewayDiff(active, candidate) {
  if (![active,candidate].every(s=>/^[a-f0-9]{40}$/.test(s))) throw new Error('Invalid release identity');
  execFileSync('git',['merge-base','--is-ancestor',active,candidate]);
  const paths=execFileSync('git',['diff','--no-renames','--name-only','-z',active,candidate],{encoding:'utf8'}).split('\0').filter(Boolean);
  return onlyIngress(paths);
}
