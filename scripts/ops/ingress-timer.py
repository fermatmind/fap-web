"""OpenResty snapshot relay. Only typed network data crosses the trust boundary."""
import base64
import fcntl
import hashlib
import ipaddress
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import time
import urllib.request
import zlib

REPO = 'fermatmind/fap-web'
API = 'https://api.github.com/repos/' + REPO
ROOT = Path('/opt/fermatmind/openresty/conf.d')
LIVE = ROOT / 'fermatmind.com.conf'
STATE = Path('/var/lib/fm-ingress-renew')
BEGIN = '# BEGIN verified networks\n'
END = '# END verified networks'
PROVIDERS = 'google ads googleproxy bing oai chat perplex puser apple duck shap mirendil kimi kimisearch kimiuser baidu yandex you'.split()
IMAGE = '1panel/openresty@sha256:ee8c5117c291c7384a381c32068e1d9a50adc8bf392f9157c42d14bedbbe018b'


def require(ok, message):
    if not ok:
        raise ValueError(message)


def digest(data):
    return hashlib.sha256(data.encode()).hexdigest()


def split(text):
    prefix, rest = text.split(BEGIN)
    body, suffix = rest.split(END)
    return prefix + BEGIN, body, END + suffix


def parse(body):
    lines = iter(body.splitlines())
    expiry = int(re.fullmatch(r'map \$host \$fm_verified_until \{ default ([0-9]{10}); \}', next(lines))[1])
    sizes = {}
    for name in PROVIDERS:
        count = int(re.fullmatch('# '+name+r' count ([0-9]{1,4})', next(lines))[1])
        require(0 < count <= 4096 and next(lines) == 'geo $fm_net_'+name+' {' and
                next(lines) == '  default 0;', 'bad pool')
        nets = set()
        while (line := next(lines)) != '}':
            net = ipaddress.ip_network(re.fullmatch(r'  ([a-f0-9.:/]+) 1;', line)[1])
            require(net.is_global and net.prefixlen >= (12 if net.version == 4 else 28)
                    and str(net) not in nets, 'invalid network')
            nets.add(str(net))
        require(0 < len(nets) <= count, 'invalid pool size')
        if name == 'you':
            require(nets == {'68.67.112.0/24'}, 'static network drift')
        sizes[name] = count, len(nets)
    require(next(lines, None) is None and body.endswith('\n'), 'unexpected input')
    return expiry, sizes


def compose(current, body, now):
    prefix, old, suffix = split(current)
    expiry, previous = parse(old)
    new, sizes = parse(body)
    require(max(expiry, now+86400) < new <= now+172800, 'expired or replayed snapshot')
    for name in PROVIDERS:
        for before, after in zip(previous[name], sizes[name]):
            require(before*.8 <= after <= before*2, 'abnormal change: '+name)
    return prefix + body + suffix


def github(path, data=None):
    headers = {'Accept': 'application/vnd.github+json', 'User-Agent': 'FermatMind-Ingress-Renew'}
    if data:
        headers['Authorization'] = 'Bearer '+os.environ['GH_TOKEN']
        headers['Content-Type'] = 'application/json'
    request = urllib.request.Request(API+path, json.dumps(data).encode() if data else None, headers)
    with urllib.request.urlopen(request, timeout=25) as response:
        require(response.url == API+path, 'unexpected redirect')
        return json.loads(response.read(2_000_000))


def publish(filename):
    body = split(Path(filename).read_text())[1]
    parse(body)
    encoded = base64.b64encode(zlib.compress(body.encode())).decode()
    result = github('/check-runs', dict(name='Verified crawler CIDRs', head_sha=os.environ['GITHUB_SHA'],
        status='completed', conclusion='success', output=dict(title='Public provider ranges',
        summary='Validated OpenResty network snapshot', text=encoded)))
    print('binding='+str(result['id'])+'-'+digest(body))


def download(run):
    require(run['path'] == '.github/workflows/deploy.yml' and run['head_branch'] == 'main'
            and run['run_attempt'] == 1 and run['event'] in ('schedule', 'workflow_run')
            and run['head_repository']['full_name'] == REPO, 'unexpected workflow')
    jobs = github('/actions/runs/%d/attempts/1/jobs' % run['id'])['jobs']
    match, = [m for j in jobs if j['conclusion'] == 'success'
              and (m := re.fullmatch(r'CIDR proof ([0-9]+)-([0-9a-f]{64})', j['name']))]
    check = github('/check-runs/'+match[1])
    require(check['head_sha'] == run['head_sha'] and check['app']['slug'] == 'github-actions'
            and check['conclusion'] == 'success', 'wrong producer')
    body = zlib.decompressobj().decompress(base64.b64decode(check['output']['text'],validate=True),200000).decode()
    require(digest(body) == match[2], 'unbound snapshot')
    return body


def command(*args):
    return subprocess.check_output(args, timeout=30, text=True).strip()


def container():
    cid = command('docker','ps','-q','--filter','volume='+str(ROOT))
    require(bool(re.fullmatch('[a-f0-9]{12}',cid)), 'ambiguous gateway')
    image = command('docker','inspect','--format','{{.Image}}',cid)
    require(IMAGE in json.loads(command('docker','image','inspect','--format','{{json .RepoDigests}}',image)),
            'gateway image drift')
    return cid


def atomic(path, text):
    with tempfile.NamedTemporaryFile(dir=path.parent, mode='w', delete=False) as stream:
        stream.write(text)
        stream.flush()
        os.fchmod(stream.fileno(),0o444)
        os.fsync(stream.fileno())
    os.replace(stream.name,path)


def health(expiry):
    headers = command('curl','--noproxy','*','-fsS','-m','5','--resolve','fermatmind.com:443:127.0.0.1',
                      '-D','-','https://fermatmind.com/healthz')
    return headers.endswith('ok') and 'x-fm-net-expiry: '+str(expiry) in headers.lower().splitlines()


def activate(cid, text):
    atomic(LIVE,text)
    command('docker','exec',cid,'openresty','-t')
    command('docker','exec',cid,'openresty','-s','reload')
    expiry = parse(split(text)[1])[0]
    for _ in range(10):
        time.sleep(1)
        if health(expiry) and LIVE.read_text()==text:
            return
    raise RuntimeError('live health mismatch')


def apply(cid, current, new):
    saved = STATE/'previous'
    pending = STATE/'pending'
    atomic(saved,current)
    atomic(pending,digest(new))
    try:
        activate(cid,new)
    except Exception:
        activate(cid,current)
        pending.unlink()
        raise
    pending.unlink()


def renew(seed=None):
    with open('/run/fm-ingress.lock','r') as lock:
        fcntl.flock(lock,fcntl.LOCK_EX|fcntl.LOCK_NB)
        require(not LIVE.is_symlink() and LIVE.stat().st_uid==0, 'invalid live owner')
        cid = container()
        current = LIVE.read_text()
        pending = STATE/'pending'
        if pending.exists():
            old = (STATE/'previous').read_text()
            require(current==old or digest(current)==pending.read_text(), 'recovery drift')
            activate(cid,old)
            pending.unlink()
            raise RuntimeError('interrupted update restored')
        expiry = parse(split(current)[1])[0]
        require(health(expiry), 'baseline mismatch')
        if seed:
            run = github('/actions/runs/'+str(int(seed)))
        elif expiry-time.time()>86400:
            print('healthy',expiry)
            return
        else:
            runs = github('/actions/workflows/deploy.yml/runs?event=schedule&branch=main&status=completed&per_page=3')
            run = runs['workflow_runs'][0]
        new = compose(current,download(run),time.time())
        require(LIVE.read_text()==current,'concurrent change')
        apply(cid,current,new)
        print('renewed',digest(new),parse(split(new)[1])[0])


if __name__ == '__main__':
    if sys.argv[1]=='preflight':
        body = download(github('/actions/runs/'+str(int(sys.argv[2]))))
        compose(LIVE.read_text(), body, time.time())
        print('verified snapshot',digest(body))
    elif sys.argv[1]=='publish':
        publish(sys.argv[2])
    elif sys.argv[1]=='renew':
        renew(*sys.argv[2:])
