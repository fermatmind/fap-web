import base64
from pathlib import Path
import re
import runpy
import tempfile
import unittest
from unittest.mock import patch
import zlib

mod = runpy.run_path("scripts/ops/ingress-timer.py")
state = mod['renew'].__globals__
source = Path('deploy/openresty/fap-web-public.conf').read_text()
prefix, body, suffix = mod['split'](source)
expiry = mod['parse'](body)[0]
fresh = body.replace(str(expiry), str(expiry + 86000))
now = expiry - 86000


class Timer(unittest.TestCase):
    def test_only_trust_data_changes(self):
        self.assertEqual(mod['compose'](source, fresh, now), prefix + fresh + suffix)

    def test_reject_unsafe_data(self):
        for bad in [body, fresh+'return 403;\n', fresh.replace('geo $fm_net_shap', 'geo $fm_net_other'),
                    fresh.replace(str(expiry+86000), str(now+180000)),
                    re.sub(r'  [0-9.]+/\d+ 1;', '  127.0.0.1/32 1;', fresh, count=1),
                    fresh.replace('# shap count 50', '# shap count 1') if '# shap count 50' in fresh
                    else re.sub('# shap count [0-9]+','# shap count 0',fresh)]:
            with self.assertRaises((ValueError, TypeError)):
                mod['compose'](source,bad,now)

    def test_proof(self):
        run = dict(id=123, head_sha='a'*40, head_repository=dict(full_name=mod['REPO']),
                   head_branch='main', event='schedule', run_attempt=1, path='.github/workflows/deploy.yml')
        jobs = dict(jobs=[dict(name='CIDR proof 7-'+mod['digest'](fresh), conclusion='success')])
        report = dict(app=dict(slug='github-actions'), head_sha=run['head_sha'], conclusion='success',
                      output=dict(text=base64.b64encode(zlib.compress(fresh.encode())).decode()))
        with patch.dict(state, github=lambda path: jobs if 'actions' in path else report):
            self.assertEqual(mod['download'](run), fresh)
            for change in [dict(head_branch='other'),dict(event='pull_request'),dict(path='other')]:
                with self.assertRaises(ValueError):
                    mod['download'](run | change)
            report['output']['text'] = base64.b64encode(zlib.compress(body.encode())).decode()
            with self.assertRaises(ValueError):
                mod['download'](run)

    def test_rollback(self):
        for fail in ['syntax', 'reload', 'health']:
            with tempfile.TemporaryDirectory() as d:
                live = Path(d)/'live'
                live.write_text(source)
                def command(*args):
                    if live.read_text()!=source and (('-t' in args and fail=='syntax')
                            or ('reload' in args and fail=='reload')):
                        raise RuntimeError(fail)
                with patch.dict(state, STATE=Path(d),LIVE=live,command=command,
                                health=lambda n: n==expiry or fail!='health'), patch('time.sleep'):
                    with self.assertRaises(RuntimeError):
                        mod['apply']('fixture', source, prefix+fresh+suffix)
                    self.assertEqual(live.read_text(),source)
                    self.assertFalse((Path(d)/'pending').exists())

    def test_double_failure_preserves_evidence(self):
        with tempfile.TemporaryDirectory() as d:
            def fail(*args):
                raise RuntimeError('unavailable')
            with patch.dict(state,STATE=Path(d),activate=fail), self.assertRaises(RuntimeError):
                mod['apply']('fixture',source,prefix+fresh+suffix)
            self.assertEqual((Path(d)/'previous').read_text(),source)
            self.assertTrue((Path(d)/'pending').exists())


if __name__ == '__main__':
    unittest.main()
